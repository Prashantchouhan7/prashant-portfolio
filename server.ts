import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { SYSTEM_INSTRUCTION, matchDirectQuery, TECHNICAL_ISSUE_REPLY, PRIMARY_FAST_MODEL, FALLBACK_FAST_MODEL } from './shared/chat-config.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProd = process.env.NODE_ENV === 'production';

// In development, the applet server must run on port 3000 as required by the runtime environment
function resolvePort(): number {
  const args = process.argv;
  const portIdx = args.indexOf('--port');
  if (portIdx !== -1 && args[portIdx + 1]) {
    return parseInt(args[portIdx + 1], 10);
  }
  if (!isProd) {
    return 3000;
  }
  return parseInt(process.env.APP_PORT || process.env.PORT || '3000', 10);
}

const port = resolvePort();

async function startServer() {
  const app = express();

  app.use(express.json());

  // Lazy/safe Gemini AI Client getter
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // POST /api/chat - Gemini Multi-turn Chat endpoint with SSE Streaming & Fast Response
  app.post('/api/chat', async (req, res) => {
    try {
      const { messages, stream = true } = req.body;
      if (!messages || !Array.isArray(messages) || messages.length === 0) {
        if (stream) {
          res.setHeader('Content-Type', 'text/event-stream');
          res.setHeader('Cache-Control', 'no-cache, no-transform');
          res.setHeader('Connection', 'keep-alive');
          res.write(`data: ${JSON.stringify({ text: TECHNICAL_ISSUE_REPLY })}\n\n`);
          res.write('data: [DONE]\n\n');
          return res.end();
        }
        return res.status(200).json({ reply: TECHNICAL_ISSUE_REPLY });
      }

      // Check last user message for direct deterministic answer (< 1ms instant reply)
      const lastUserMsg = [...messages].reverse().find((m) => m.role === 'user');
      const lastText = lastUserMsg?.content || '';

      const directAnswer = matchDirectQuery(lastText);
      if (directAnswer) {
        if (stream) {
          res.setHeader('Content-Type', 'text/event-stream');
          res.setHeader('Cache-Control', 'no-cache, no-transform');
          res.setHeader('Connection', 'keep-alive');
          res.write(`data: ${JSON.stringify({ text: directAnswer, model: 'direct-answer' })}\n\n`);
          res.write('data: [DONE]\n\n');
          return res.end();
        }
        return res.json({ reply: directAnswer, model: 'direct-answer' });
      }

      const ai = getAiClient();
      if (!ai) {
        if (stream) {
          res.setHeader('Content-Type', 'text/event-stream');
          res.setHeader('Cache-Control', 'no-cache, no-transform');
          res.setHeader('Connection', 'keep-alive');
          res.write(`data: ${JSON.stringify({ text: TECHNICAL_ISSUE_REPLY })}\n\n`);
          res.write('data: [DONE]\n\n');
          return res.end();
        }
        return res.status(200).json({ reply: TECHNICAL_ISSUE_REPLY });
      }

      // Convert client messages to Gemini content format
      const contents = messages.map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));

      // High-speed config: disable thinking token overhead, low temperature for fast direct token output
      const modelConfig = {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.1,
        thinkingConfig: {
          thinkingBudget: 0,
        },
      };

      if (stream) {
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache, no-transform');
        res.setHeader('Connection', 'keep-alive');
        if (res.flushHeaders) res.flushHeaders();

        try {
          const responseStream = await ai.models.generateContentStream({
            model: PRIMARY_FAST_MODEL,
            contents,
            config: modelConfig,
          });

          for await (const chunk of responseStream) {
            const text = chunk.text;
            if (text) {
              res.write(`data: ${JSON.stringify({ text })}\n\n`);
            }
          }
          res.write('data: [DONE]\n\n');
          return res.end();
        } catch (primaryErr: any) {
          console.warn(`Primary model ${PRIMARY_FAST_MODEL} failed, falling back to ${FALLBACK_FAST_MODEL}:`, primaryErr?.message);
          try {
            const fallbackStream = await ai.models.generateContentStream({
              model: FALLBACK_FAST_MODEL,
              contents,
              config: modelConfig,
            });

            for await (const chunk of fallbackStream) {
              const text = chunk.text;
              if (text) {
                res.write(`data: ${JSON.stringify({ text })}\n\n`);
              }
            }
            res.write('data: [DONE]\n\n');
            return res.end();
          } catch (fallbackErr: any) {
            console.error('All Gemini streaming models failed:', fallbackErr?.message);
            res.write(`data: ${JSON.stringify({ text: TECHNICAL_ISSUE_REPLY })}\n\n`);
            res.write('data: [DONE]\n\n');
            return res.end();
          }
        }
      }

      // Non-streaming fallback path
      let reply = '';
      let usedModel = PRIMARY_FAST_MODEL;
      try {
        const response = await ai.models.generateContent({
          model: PRIMARY_FAST_MODEL,
          contents,
          config: modelConfig,
        });
        reply = response.text || '';
      } catch (primaryErr: any) {
        console.warn(`Primary model ${PRIMARY_FAST_MODEL} failed non-streaming, trying fallback:`, primaryErr?.message);
        try {
          const fallbackResponse = await ai.models.generateContent({
            model: FALLBACK_FAST_MODEL,
            contents,
            config: modelConfig,
          });
          reply = fallbackResponse.text || '';
          usedModel = FALLBACK_FAST_MODEL;
        } catch (fallbackErr: any) {
          console.error('All Gemini models failed:', fallbackErr?.message);
        }
      }

      if (!reply) {
        return res.json({ reply: TECHNICAL_ISSUE_REPLY, model: 'fallback' });
      }

      return res.json({ reply, model: usedModel });
    } catch (err: any) {
      console.error('Error generating response:', err?.message || err);
      return res.status(200).json({ reply: TECHNICAL_ISSUE_REPLY });
    }
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'portfolio-gemini-chat' });
  });

  // Direct contact message logging endpoint
  const recentContactInquiries: Array<{
    id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    channel: string;
    timestamp: string;
  }> = [];

  app.post('/api/contact', express.json(), (req, res) => {
    const { name, email, subject, message, channel } = req.body || {};
    const inquiry = {
      id: `inquiry-${Date.now()}`,
      name: name || 'Portfolio Visitor',
      email: email || '',
      subject: subject || 'General Inquiry',
      message: message || '',
      channel: channel || 'whatsapp',
      timestamp: new Date().toISOString(),
    };
    recentContactInquiries.push(inquiry);
    console.log(
      `[Contact Inbound via ${inquiry.channel}] From: ${inquiry.name} (${inquiry.email}) | Subject: "${inquiry.subject}"`
    );
    res.json({ success: true, inquiryId: inquiry.id });
  });

  // In development, hook up Vite middleware
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve built frontend assets
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Portfolio server listening on port ${port} (mode: ${isProd ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
