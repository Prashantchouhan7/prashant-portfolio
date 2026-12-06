// Cloudflare Worker entry: handles /api/* and serves the built Vite site for everything else.
// GEMINI_API_KEY must be set as a runtime secret (Settings -> Variables and Secrets), not a build variable.
import {
  SYSTEM_INSTRUCTION,
  matchDirectQuery,
  TECHNICAL_ISSUE_REPLY,
  PRIMARY_FAST_MODEL,
  FALLBACK_FAST_MODEL,
} from '../shared/chat-config.ts';

interface Env {
  GEMINI_API_KEY?: string;
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

type ChatMessage = { role: string; content: string };

const SSE_HEADERS = {
  'Content-Type': 'text/event-stream',
  'Cache-Control': 'no-cache, no-transform',
};

const encoder = new TextEncoder();
const sseEvent = (data: unknown) => encoder.encode(`data: ${JSON.stringify(data)}\n\n`);
const SSE_DONE = encoder.encode('data: [DONE]\n\n');

function singleReply(text: string, stream: boolean, model?: string): Response {
  if (stream) {
    const body = new ReadableStream({
      start(controller) {
        controller.enqueue(sseEvent(model ? { text, model } : { text }));
        controller.enqueue(SSE_DONE);
        controller.close();
      },
    });
    return new Response(body, { headers: SSE_HEADERS });
  }
  return Response.json(model ? { reply: text, model } : { reply: text });
}

function geminiBody(messages: ChatMessage[]) {
  return JSON.stringify({
    systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
    contents: messages.map((m) => ({
      role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.content }],
    })),
    generationConfig: {
      temperature: 0.1,
      thinkingConfig: { thinkingBudget: 0 },
    },
  });
}

async function callGemini(model: string, apiKey: string, messages: ChatMessage[], stream: boolean) {
  const action = stream ? 'streamGenerateContent?alt=sse' : 'generateContent';
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:${action}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: geminiBody(messages),
    }
  );
  if (!res.ok) {
    throw new Error(`Gemini ${model} returned ${res.status}: ${await res.text()}`);
  }
  return res;
}

const extractText = (json: any): string =>
  (json?.candidates?.[0]?.content?.parts || []).map((p: any) => p?.text || '').join('');

// Convert Gemini's SSE stream into the { text } SSE format the frontend expects.
function relayStream(geminiRes: Response): Response {
  const reader = geminiRes.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  const body = new ReadableStream({
    async pull(controller) {
      try {
        const { done, value } = await reader.read();
        if (done) {
          controller.enqueue(SSE_DONE);
          controller.close();
          return;
        }
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          try {
            const text = extractText(JSON.parse(trimmed.slice(5).trim()));
            if (text) controller.enqueue(sseEvent({ text }));
          } catch {
            // ignore partial/non-JSON lines
          }
        }
      } catch (err: any) {
        console.error('Gemini stream error:', err?.message);
        controller.enqueue(sseEvent({ text: TECHNICAL_ISSUE_REPLY }));
        controller.enqueue(SSE_DONE);
        controller.close();
      }
    },
  });
  return new Response(body, { headers: SSE_HEADERS });
}

async function handleChat(request: Request, env: Env): Promise<Response> {
  let stream = true;
  try {
    const payload: any = await request.json().catch(() => ({}));
    const messages: ChatMessage[] = payload?.messages;
    stream = payload?.stream !== false;

    if (!Array.isArray(messages) || messages.length === 0) {
      return singleReply(TECHNICAL_ISSUE_REPLY, stream);
    }

    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    const direct = matchDirectQuery(lastUser?.content || '');
    if (direct) return singleReply(direct, stream, 'direct-answer');

    const apiKey = env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error('GEMINI_API_KEY is not set as a runtime secret on this Worker.');
      return singleReply(TECHNICAL_ISSUE_REPLY, stream);
    }

    for (const model of [PRIMARY_FAST_MODEL, FALLBACK_FAST_MODEL]) {
      try {
        const res = await callGemini(model, apiKey, messages, stream);
        if (stream) return relayStream(res);
        const reply = extractText(await res.json());
        if (reply) return Response.json({ reply, model });
      } catch (err: any) {
        console.warn(`Model ${model} failed:`, err?.message);
      }
    }
    return singleReply(TECHNICAL_ISSUE_REPLY, stream, 'fallback');
  } catch (err: any) {
    console.error('Chat handler error:', err?.message || err);
    return singleReply(TECHNICAL_ISSUE_REPLY, stream);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/chat' && request.method === 'POST') {
      return handleChat(request, env);
    }
    if (url.pathname === '/api/health') {
      return Response.json({ status: 'ok', service: 'portfolio-gemini-chat' });
    }
    if (url.pathname === '/api/contact' && request.method === 'POST') {
      const data: any = await request.json().catch(() => ({}));
      console.log(`[Contact Inbound via ${data?.channel || 'whatsapp'}] From: ${data?.name || 'Portfolio Visitor'} | Subject: "${data?.subject || 'General Inquiry'}"`);
      return Response.json({ success: true, inquiryId: `inquiry-${Date.now()}` });
    }
    if (url.pathname.startsWith('/api/')) {
      return Response.json({ error: 'Not found' }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};
