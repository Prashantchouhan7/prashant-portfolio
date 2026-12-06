import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  Sparkles,
  Trash2,
  Minimize2,
  Maximize2,
  Copy,
  Check,
  Zap,
  ExternalLink,
  ArrowDownToLine,
  RefreshCw
} from 'lucide-react';
import { GoogleDriveIcon } from './GoogleDriveIcon';
import { portfolioData, getEffectiveResumeUrl } from '../data/portfolioData';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface FloatingReaction {
  id: string;
  emoji: string;
  x: number;
  y: number;
  rotate: number;
}

interface GeminiChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const BOT_MOODS = [
  { emoji: '🤖', label: 'AI Assistant', status: 'Active · Ready to chat' },
  { emoji: '⚡', label: 'Hyper Mode', status: 'Fast AI answers' },
  { emoji: '🚀', label: 'Launch Mode', status: 'Ready to build systems' },
  { emoji: '🧠', label: 'Deep Mind', status: 'AI & Backend mode' },
  { emoji: '✨', label: 'Magic Mode', status: 'Interactive mode' },
  { emoji: '💻', label: 'Pro Engineer', status: 'Python, AWS & MCP expert' },
];

const AVAILABLE_REACTIONS = ['👍', '❤️', '🔥', '🚀'];

const QUICK_SUGGESTIONS = [
  { label: '📄 Resume', prompt: "Can you provide Prashant's latest resume PDF link to view or download?" },
  { label: '🤖 BitMed RAG', prompt: 'Tell me about the BitMed Multi-Agent RAG Chatbot built with LangGraph and FastAPI.' },
  { label: '🕷️ Pharma Crawler', prompt: 'Tell me about the Distributed Pharmaceutical Data Crawler built with Patchright and PostgreSQL.' },
  { label: '📑 DocuProx', prompt: 'How does the DocuProx serverless platform work on AWS with Lambda and SQS?' },
  { label: '⚡ Python Stack', prompt: "Tell me about Prashant's core backend engineering skills in Python, FastAPI, Playwright, and Flask." },
  { label: '🗄️ MCP Server', prompt: 'Explain the DocuProx and PostgreSQL MCP servers Prashant engineered.' },
  { label: '🎓 Education & CGPA', prompt: "What is Prashant's education background, college, and CGPA?" },
  { label: '💼 Hire Prashant', prompt: 'What roles is Prashant available for and how can a recruiter hire or contact him?' },
];

export const GeminiChatbot: React.FC<GeminiChatbotProps> = ({
  isOpen,
  onToggle,
  onClose,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        `Hello! 👋 I'm **Prashant's AI Assistant** ✨\n\nI can answer questions about **Prashant Chouhan** (Junior Software Engineer, Aug 2025 – Present):\n- 📄 **Resume**: [Download Latest Resume PDF](${portfolioData.personal.resumePdfUrl})\n- 🤖 **Generative AI & Multi-Agent** (BitMed RAG, LangGraph, Langfuse, MCP)\n- 🕷️ **Distributed Crawling** (Patchright / Playwright, asyncio, PostgreSQL SKIP LOCKED)\n- ☁️ **Cloud & Serverless** (DocuProx on AWS Lambda, SQS, S3, Docker)\n- 📂 **Open-Source GitHub** ([DocuProx Python Library](https://github.com/docuprox/docuprox-python-lib), [DocuProx MCP Server](https://github.com/docuprox/docuprox-mcp))\n- 🎓 **Education** (B.Tech in AI & Data Science, CGPA 7.12)\n\n*Tap any quick question below or ask me anything!*`,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [moodIndex, setMoodIndex] = useState(0);
  const [reactions, setReactions] = useState<Record<string, Record<string, number>>>({});
  const [floatingReactions, setFloatingReactions] = useState<FloatingReaction[]>([]);
  const [triggerHovered, setTriggerHovered] = useState(false);
  const [sparkleParticles, setSparkleParticles] = useState<{ id: string; emoji: string }[]>([]);
  const [mobileViewportStyle, setMobileViewportStyle] = useState<React.CSSProperties | undefined>(undefined);

  const handleTriggerHover = () => {
    setTriggerHovered(true);
    const emojis = ['✨', '🚀', '💡', '🔥', '⚡', '🤖'];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    setSparkleParticles((prev) => [
      ...prev.slice(-2),
      { id: `${Date.now()}-${Math.random()}`, emoji: randomEmoji }
    ]);
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const currentMood = BOT_MOODS[moodIndex];

  const cycleMood = () => {
    setMoodIndex((prev) => (prev + 1) % BOT_MOODS.length);
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try { navigator.vibrate(20); } catch {}
    }
  };

  const handleReaction = (msgId: string, emoji: string, e?: React.MouseEvent) => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try { navigator.vibrate(15); } catch {}
    }

    const rect = (e?.currentTarget as HTMLElement)?.getBoundingClientRect();
    const containerRect = chatContainerRef.current?.getBoundingClientRect();

    let x = 120;
    let y = 100;
    if (rect && containerRect) {
      x = Math.max(20, Math.min(containerRect.width - 40, rect.left - containerRect.left + 10));
      y = Math.max(60, containerRect.bottom - rect.top);
    }

    const newFloating: FloatingReaction = {
      id: `${Date.now()}-${Math.random()}`,
      emoji,
      x,
      y,
      rotate: (Math.random() - 0.5) * 40,
    };

    setFloatingReactions((prev) => [...prev, newFloating]);
    setTimeout(() => {
      setFloatingReactions((prev) => prev.filter((item) => item.id !== newFloating.id));
    }, 950);

    setReactions((prev) => {
      const msgReactions = prev[msgId] || {};
      const current = msgReactions[emoji] || 0;
      return {
        ...prev,
        [msgId]: {
          ...msgReactions,
          [emoji]: current + 1,
        },
      };
    });
  };

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  // Focus input on desktop when opened; lock body scroll & track iOS/Android soft keyboard via visualViewport on mobile
  useEffect(() => {
    if (!isOpen) {
      setMobileViewportStyle(undefined);
      return;
    }

    const isMobileWidth = () => window.innerWidth < 640;

    // Avoid jarring automatic keyboard pop on iOS/Android; focus automatically on desktop/tablets
    if (!isMobileWidth()) {
      setTimeout(() => textareaRef.current?.focus(), 200);
    }

    const prevOverflow = document.body.style.overflow;
    if (isMobileWidth()) {
      document.body.style.overflow = 'hidden';
    }

    const updateViewport = () => {
      if (!isMobileWidth()) {
        setMobileViewportStyle(undefined);
        return;
      }
      const vv = window.visualViewport;
      if (vv) {
        const keyboardOpen = window.innerHeight - vv.height > 120;
        const topOffset = Math.max(8, vv.offsetTop + 8);
        const availableHeight = Math.max(280, vv.height - (keyboardOpen ? 16 : 92));
        setMobileViewportStyle({
          top: `${topOffset}px`,
          bottom: 'auto',
          height: `${availableHeight}px`,
          maxHeight: `${availableHeight}px`,
        });
      }
    };

    updateViewport();
    const vv = window.visualViewport;
    vv?.addEventListener('resize', updateViewport);
    vv?.addEventListener('scroll', updateViewport);
    window.addEventListener('resize', updateViewport);

    const handleKeyEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyEsc);

    return () => {
      document.body.style.overflow = prevOverflow;
      vv?.removeEventListener('resize', updateViewport);
      vv?.removeEventListener('scroll', updateViewport);
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('keydown', handleKeyEsc);
    };
  }, [isOpen, onClose]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Client-side instant matcher for direct factual queries (~0ms instant latency)
  const checkInstantFact = (query: string): string | null => {
    const text = query.toLowerCase().trim();

    // CGPA query: "only give the cgpa"
    if (
      text === 'cgpa' ||
      text === 'cgpa?' ||
      /\b(cgpa|pointer|grades?|marks?|percentage)\b/i.test(text)
    ) {
      return '7.12';
    }

    // Birth date
    if (
      /\b(birth\s*date|date\s*of\s*birth|dob|birthday|born)\b/i.test(text)
    ) {
      return '13/07/2001';
    }

    // Resume query
    if (/\b(resume|cv|biodata)\b/i.test(text)) {
      return `📄 Here is Prashant Chouhan's latest official resume:\n\n💾 **Direct PDF Download**:\n[Download Latest Resume PDF](${portfolioData.personal.resumePdfUrl})\n\nFeel free to explore his backend engineering, AI systems, distributed crawling, and cloud infrastructure experience! 🚀✨`;
    }

    // Tech stack & skills
    if (/\b(tech\s*stack|skills|technologies|tools|languages|playwright|patchright)\b/i.test(text) || text.includes('python stack')) {
      return "⚡ **Prashant's Core Technical Stack**:\n- **Languages & Backend**: Python, SQL, FastAPI, Flask, asyncio, SSE Streaming\n- **Generative AI & LLMs**: LangGraph, LangChain, Multi-Agent RAG, MCP (Model Context Protocol), Prompt Tuning, Langfuse\n- **Cloud & DevOps**: AWS (Lambda, SQS, S3, ECR, EC2, CLI), Docker, Azure Pipelines\n- **Databases & Tools**: PostgreSQL, MySQL, REST API, Postman, LiveKit, PyPI, Playwright / Patchright";
    }

    // Projects: Distributed Pharmaceutical Data Crawler
    if (/\b(pharma|crawler|1mg|patchright|skip\s*locked|17[\s-]*table)\b/i.test(text)) {
      return "🕷️ **Distributed Pharmaceutical Data Crawler**:\n- **Overview**: Async, distributed crawler extracting medicine, salt, drug interaction, and pricing data from 1mg.com.\n- **Distributed Queue**: Uses a PostgreSQL work queue (`FOR UPDATE SKIP LOCKED`) so multiple nodes crawl in parallel with zero duplicate fetches.\n- **Fault-Tolerant Engine**: Patchright (Playwright) headless Chrome with proxies, bounded async tabs, retries, and status tracking.\n- **Database Schema**: Normalized 17-table PostgreSQL schema with UUID keys and atomic upserts for medicine, salt, and substitute links.\n- **Tech**: Python, Patchright (Playwright), PostgreSQL, asyncio.";
    }

    // Projects: BitMed
    if (/\b(bitmed)\b/i.test(text)) {
      return "🤖 **BitMed AI Assistant** (Multi-Agent RAG Chatbot):\n- **Purpose**: Customer-facing assistant for pharmacy billing and POS software handling sales, troubleshooting, booking demos, and human handoff.\n- **Architecture**: Deterministic LangGraph pipeline with 9 classified intents, multimodal UI grounding, PageIndex vectorless RAG over ~90 PostgreSQL product guides, and Langfuse tracing.\n- **Performance**: 60/64 passing evaluation cases at 3.4s median latency.\n- **Tech**: Python, LangGraph, LangChain, FastAPI, AWS Lambda, PostgreSQL, OpenRouter.";
    }

    // Projects: DocuProx
    if (/\b(docuprox)\b/i.test(text)) {
      return "📄 **DocuProx – Document Processing Platform**:\n- **Overview**: Serverless pipeline extracting structured JSON from documents using template configurations.\n- **Architecture**: REST APIs pushing metadata to Amazon SQS and files to Amazon S3, with asynchronous AWS Lambda worker parsing into JSON/CSV.\n- **Open Source Links (from Resume)**:\n  - 📦 [DocuProx Python Library (GitHub)](https://github.com/docuprox/docuprox-python-lib)\n  - 🔌 [DocuProx MCP Server (GitHub)](https://github.com/docuprox/docuprox-mcp)";
    }

    // Projects: MCP
    if (/\b(mcp|model\s*context\s*protocol)\b/i.test(text)) {
      return "🔌 **Model Context Protocol (MCP) Servers**:\n1. **DocuProx MCP Server**: Connects local LLM clients to DocuProx template workflows ([GitHub Repository](https://github.com/docuprox/docuprox-mcp))\n2. **PostgreSQL MCP Server**: Read-safety guarded MCP service enabling AI agents to inspect schemas and run queries safely.";
    }

    // General projects list
    if (text === 'projects' || text === 'projects?' || /\b(featured\s*projects|all\s*projects)\b/i.test(text)) {
      return "🚀 **Featured Projects from Prashant's Latest Resume**:\n1. 📄 **DocuProx – Document Processing Platform**: Serverless AWS Lambda + SQS + S3 ([Python Package GitHub](https://github.com/docuprox/docuprox-python-lib) · [MCP Server GitHub](https://github.com/docuprox/docuprox-mcp))\n2. 🤖 **BitMed AI Assistant**: Multi-Agent RAG Chatbot (LangGraph + FastAPI + AWS Lambda + PostgreSQL)\n3. 🕷️ **Distributed Pharmaceutical Data Crawler**: Async Patchright + PostgreSQL `SKIP LOCKED` queue + 17-table schema\n4. 🗄️ **PostgreSQL MCP Server**: Read-safety guarded MCP service for AI agents";
    }

    // GitHub
    if (/\b(github|git)\b/i.test(text)) {
      return "🐙 **Prashant's GitHub**: [github.com/Prashantchouhan09](https://github.com/Prashantchouhan09)\n\nOpen-source repos from his resume:\n- [docuprox/docuprox-python-lib](https://github.com/docuprox/docuprox-python-lib)\n- [docuprox/docuprox-mcp](https://github.com/docuprox/docuprox-mcp)";
    }

    // LinkedIn
    if (/\b(linkedin)\b/i.test(text)) {
      return "💼 **Prashant's LinkedIn**: [linkedin.com/in/prashant-chouhan-o04](https://linkedin.com/in/prashant-chouhan-o04)\n\nFeel free to connect with Prashant for software engineering and backend roles!";
    }

    // Education
    if (/\b(education|college|university|degree|cdgi)\b/i.test(text)) {
      return "🎓 **Education Background**:\n- **Degree**: Bachelor of Technology (B.Tech) in Artificial Intelligence and Data Science\n- **Institution**: Chameli Devi Group of Institutions (CDGI), Indore\n- **Timeline**: Sep 2021 – Jun 2025\n- **CGPA**: **7.12**\n- **Key Certifications**: NPTEL Python for Data Science (Elite + Silver), AWS Academy Cloud Foundations Graduate";
    }

    // Work Experience
    if (/\b(experience|work|job|role|company|xccelerance)\b/i.test(text)) {
      return "💼 **Current Experience**:\n- **Role**: Junior Software Engineer\n- **Company**: Xccelerance Technologies (Indore, MP, India)\n- **Duration**: **Aug 2025 – Present**\n- **Key Contributions**: Python backends (FastAPI, Flask), AI agents with LangGraph, distributed crawlers (Patchright + PostgreSQL), MCP servers, AWS cloud services (Lambda, SQS, S3, ECR), and PyPI package publishing.";
    }

    // Email
    if (/^(what is your |what's your |your )?email(\??)$/i.test(text) || text === 'email') {
      return 'prashantchouhan771@gmail.com';
    }

    // Phone / WhatsApp / Hire
    if (/\b(whatsapp|wa)\b/i.test(text)) {
      return 'You can message Prashant directly on WhatsApp at +91 6263955541 (Chat link: https://wa.me/916263955541)';
    }

    if (/^(what is your |what's your |your )?(phone|mobile|phone number|contact number)(\??)$/i.test(text) || text === 'phone') {
      return '+91 6263955541';
    }

    if (/\b(hire|contact|reach\s*out|call|phone|email)\b/i.test(text)) {
      return "📬 **How to Contact or Hire Prashant**:\n- 📧 **Email**: prashantchouhan771@gmail.com\n- 📱 **Phone**: +91 6263955541\n- 💬 **WhatsApp**: [Chat on WhatsApp](https://wa.me/916263955541)\n- 💼 **LinkedIn**: [Prashant Chouhan](https://linkedin.com/in/prashant-chouhan-o04)\n- 📍 **Location**: Indore, Madhya Pradesh, India\n- 🚀 **Availability**: Open to Backend Development and Software Engineering roles!";
    }

    return null;
  };

  const TECHNICAL_ISSUE_REPLY =
    "I am currently facing a technical issue. Please feel free to reach out to Prashant directly on WhatsApp at +91 6263955541 or via email at prashantchouhan771@gmail.com.";

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputValue('');

    // Instant local answer check: responds immediately with 0ms delay!
    const instantFact = checkInstantFact(text);
    if (instantFact) {
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: instantFact,
        timestamp: new Date(),
      };
      setMessages([...newMessages, assistantMsg]);
      return;
    }

    setIsLoading(true);

    const assistantMsgId = `assistant-${Date.now()}`;
    // Pre-insert streaming assistant message placeholder
    setMessages((prev) => [
      ...prev,
      {
        id: assistantMsgId,
        role: 'assistant',
        content: '',
        timestamp: new Date(),
      },
    ]);

    try {
      const apiMessages = newMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'text/event-stream',
        },
        body: JSON.stringify({
          messages: apiMessages,
          stream: true,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      // Check if response is an SSE stream
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('text/event-stream') && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulatedText = '';
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith('data: ')) continue;
            const dataStr = trimmed.slice(6).trim();
            if (dataStr === '[DONE]') continue;

            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.text) {
                accumulatedText += parsed.text;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantMsgId ? { ...m, content: accumulatedText } : m
                  )
                );
              }
            } catch {
              // Ignore partial JSON parsing glitches in stream
            }
          }
        }

        if (!accumulatedText.trim()) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId ? { ...m, content: TECHNICAL_ISSUE_REPLY } : m
            )
          );
        }
      } else {
        // Fallback for non-streaming response
        const data = await res.json();
        const replyContent = data.reply || TECHNICAL_ISSUE_REPLY;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId ? { ...m, content: replyContent } : m
          )
        );
      }
    } catch (err: any) {
      console.warn('Chat service error, providing fallback:', err?.message || err);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId ? { ...m, content: TECHNICAL_ISSUE_REPLY } : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content:
          "✨ Conversation cleared! Feel free to ask any question regarding **Prashant Chouhan's** background, projects, or technical skills!",
        timestamp: new Date(),
      },
    ]);
  };

  // Helper to parse links [label](url) and inline text
  const parseLineWithLinks = (text: string) => {
    const linkRegex = /\[(.*?)\]\((.*?)\)/g;
    const segments: React.ReactNode[] = [];
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        segments.push(parseBoldAndCode(text.substring(lastIndex, match.index)));
      }

      const label = match[1];
      const url = match[2];
      const isDrive = url.includes('drive.google.com');
      const isPdf = url.endsWith('.pdf');

      if (isDrive) {
        segments.push(
          <a
            key={`drive-${match.index}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 my-0.5 rounded-lg text-xs font-semibold bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/40 transition-colors shadow-2xs"
            title="Open Prashant Chouhan's Resume on Google Drive"
          >
            <GoogleDriveIcon className="w-3.5 h-3.5" />
            <span>{label || 'Google Drive Resume'}</span>
          </a>
        );
      } else if (isPdf) {
        segments.push(
          <a
            key={`pdf-${match.index}`}
            href={url}
            download
            className="inline-flex items-center gap-1.5 px-2.5 py-1 my-0.5 rounded-lg text-xs font-bold bg-emerald-400 text-slate-950 hover:bg-emerald-300 transition-colors shadow-2xs ml-1"
          >
            <ArrowDownToLine className="w-3.5 h-3.5" />
            <span>{label || 'Download PDF'}</span>
          </a>
        );
      } else {
        segments.push(
          <a
            key={`link-${match.index}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-emerald-400 underline hover:text-emerald-300 font-medium"
          >
            <span>{label}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        );
      }

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      segments.push(parseBoldAndCode(text.substring(lastIndex)));
    }

    return segments.length > 0 ? segments : parseBoldAndCode(text);
  };

  const parseBoldAndCode = (str: string) => {
    const parts = str.split(/(\*\*.*?\*\*|`.*?`)/g);
    return parts.map((part, pIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={pIdx} className="font-semibold text-slate-100">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={pIdx}
            className="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 font-mono text-xs border border-slate-700/60"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  // Markdown helper for formatting messages
  const renderFormattedContent = (content: string) => {
    const paragraphs = content.split('\n');
    return (
      <div className="space-y-1.5 text-sm leading-relaxed">
        {paragraphs.map((para, i) => {
          if (!para.trim()) return <div key={i} className="h-1" />;

          const isBullet = para.trim().startsWith('- ') || para.trim().startsWith('* ');
          const cleanPara = isBullet ? para.trim().substring(2) : para;
          const renderedLine = parseLineWithLinks(cleanPara);

          if (isBullet) {
            return (
              <div key={i} className="flex items-start gap-2 pl-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                <span className="text-slate-300">{renderedLine}</span>
              </div>
            );
          }

          return (
            <p key={i} className="text-slate-300">
              {renderedLine}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <>
      {/* Floating Toggle Button (Bottom-Right with safe area insets) */}
      <div className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-4 sm:right-6 z-50">
        {/* Floating Sparks on Hover */}
        <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-36 flex justify-center z-10">
          <AnimatePresence>
            {sparkleParticles.map((sp) => (
              <motion.span
                key={sp.id}
                initial={{ opacity: 1, y: 10, scale: 0.6 }}
                animate={{ opacity: 0, y: -40, scale: 1.3 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                onAnimationComplete={() => {
                  setSparkleParticles((prev) => prev.filter((p) => p.id !== sp.id));
                }}
                className="absolute text-xl select-none"
              >
                {sp.emoji}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* Outer glowing pulsing halo */}
        {!isOpen && (
          <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400 opacity-50 blur-md group-hover:opacity-90 transition-all duration-300 animate-pulse -z-10" />
        )}

        <motion.button
          type="button"
          onClick={() => {
            if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
              try { navigator.vibrate(15); } catch {}
            }
            onToggle();
          }}
          onMouseEnter={handleTriggerHover}
          onMouseLeave={() => setTriggerHovered(false)}
          whileHover={{ scale: 1.06, y: -2 }}
          whileTap={{ scale: 0.94 }}
          className={`relative group flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-full font-bold text-sm transition-all shadow-xl backdrop-blur-md cursor-pointer select-none touch-manipulation ${
            isOpen
              ? 'bg-slate-900 text-emerald-400 border border-emerald-500/50 shadow-emerald-950/40'
              : 'bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 text-slate-950 shadow-emerald-500/30 hover:shadow-emerald-500/50'
          }`}
          aria-label={isOpen ? 'Close AI Chatbot' : 'Open AI Chatbot'}
        >
          {isOpen ? (
            <>
              <X className="w-5 h-5 text-emerald-400 transition-transform group-hover:rotate-90" />
              <span className="text-slate-200 font-bold tracking-wider">Close</span>
            </>
          ) : (
            <>
              <div className="relative text-2xl flex items-center">
                <motion.span
                  animate={
                    triggerHovered
                      ? { rotate: [0, -15, 15, 0], scale: [1, 1.2, 1] }
                      : { rotate: [0, -6, 6, 0] }
                  }
                  transition={{ repeat: triggerHovered ? 0 : Infinity, duration: 2.8, repeatDelay: 2 }}
                  className="inline-block select-none"
                >
                  🤖
                </motion.span>
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-slate-950 ring-2 ring-emerald-200 animate-ping" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-300" />
              </div>

              <span className="tracking-wide flex items-center gap-1 font-bold text-sm">
                <span>AI Chat</span>
                <Sparkles className="w-3.5 h-3.5" />
              </span>
            </>
          )}

          {!isOpen && (
            <span className="absolute -top-2.5 -right-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950 text-emerald-400 border border-emerald-500/50 shadow-md flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Online</span>
            </span>
          )}
        </motion.button>
      </div>

      {/* Chat Window Dialog - Fully dynamic on mobile, Android keyboards, & tablets */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={chatContainerRef}
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            style={mobileViewportStyle}
            className={`fixed z-50 flex flex-col rounded-2xl bg-slate-950/95 border border-slate-800 shadow-2xl backdrop-blur-2xl overflow-hidden transition-all duration-200 bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] sm:bottom-22 left-3 right-3 sm:left-auto sm:right-6 ${
              isExpanded
                ? 'w-auto sm:w-[min(600px,calc(100vw-2rem))] h-[calc(100dvh-6rem)] max-h-[780px]'
                : 'w-auto sm:w-[min(420px,calc(100vw-2rem))] md:w-[450px] h-[min(540px,calc(100dvh-6rem))] max-h-[calc(100dvh-6rem)]'
            }`}
            role="dialog"
            aria-label="Prashant Chouhan AI Chatbot"
          >
            {/* Floating Animated Reaction Emojis Burst */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden z-40">
              <AnimatePresence>
                {floatingReactions.map((f) => (
                  <motion.div
                    key={f.id}
                    initial={{ opacity: 1, y: 0, scale: 0.7, rotate: f.rotate }}
                    animate={{ opacity: 0, y: -70, scale: 1.4, rotate: f.rotate * 1.5 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: 'easeOut' }}
                    className="absolute text-2xl select-none filter drop-shadow-md"
                    style={{ left: f.x, bottom: f.y }}
                  >
                    {f.emoji}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Header */}
            <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {/* Interactive Mood Avatar Button */}
                <motion.button
                  type="button"
                  onClick={cycleMood}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="relative w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-lg shrink-0 cursor-pointer shadow-xs"
                  title="Click to change avatar mood!"
                  aria-label="Change AI avatar mood"
                >
                  <span className="select-none">{currentMood.emoji}</span>
                  <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-slate-950" />
                </motion.button>

                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-semibold text-slate-100">
                      Prashant AI
                    </h3>
                    <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Active
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-1">
                    {isLoading ? (
                      <span className="text-emerald-400 font-medium">Typing...</span>
                    ) : (
                      <span>{currentMood.status}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1">
                {/* Single Best Ultra-Fast Model Badge */}
                <div
                  title="Powered by Google Gemini 3.1 Flash Lite for ultra-fast, low-latency answers"
                  className="px-2 py-1 rounded-lg text-[10px] font-mono flex items-center gap-1 sm:gap-1.5 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 select-none shadow-2xs shrink-0"
                >
                  <Zap className="w-3 h-3 text-emerald-400 animate-pulse shrink-0" />
                  <span>
                    <span className="hidden xs:inline">Fast Reply · </span>3.1 Lite
                  </span>
                </div>

                {/* Clear Chat */}
                <button
                  type="button"
                  onClick={clearChat}
                  title="Clear conversation"
                  className="p-2 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer active:scale-95 touch-manipulation"
                  aria-label="Clear chat"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                {/* Expand / Minimize */}
                <button
                  type="button"
                  onClick={() => setIsExpanded(!isExpanded)}
                  title={isExpanded ? 'Shrink window' : 'Expand window'}
                  className="p-2 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors hidden sm:flex cursor-pointer active:scale-95 touch-manipulation"
                  aria-label="Toggle expand"
                >
                  {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>

                {/* Close */}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer active:scale-95 touch-manipulation"
                  aria-label="Close chat window"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scope Notice Banner with Latest Resume PDF Link */}
            <div className="px-3.5 py-1.5 bg-emerald-950/30 border-b border-emerald-900/30 flex items-center justify-between text-[11px] text-emerald-300/90 font-medium">
              <span className="truncate flex items-center gap-1">
                <span>🤖 Resume &amp; Project Assistant</span>
              </span>
              <a
                href={getEffectiveResumeUrl('pdf')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-mono text-emerald-400 hover:underline flex items-center gap-1 shrink-0 ml-2 font-semibold"
                title="Open Prashant's Latest Resume PDF"
              >
                <ArrowDownToLine className="w-3 h-3" />
                <span>Latest Resume PDF</span>
              </a>
            </div>

            {/* Messages Thread */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 scroll-smooth">
              {messages.map((message) => {
                const isAssistant = message.role === 'assistant';
                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-start gap-2 ${isAssistant ? 'justify-start' : 'justify-end'}`}
                  >
                    {isAssistant && (
                      <div className="w-6 h-6 rounded-lg bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center text-xs shrink-0 mt-0.5 select-none shadow-xs">
                        {currentMood.emoji}
                      </div>
                    )}

                    <div
                      className={`relative group max-w-[85%] rounded-2xl p-3 ${
                        isAssistant
                          ? 'bg-slate-900/90 text-slate-200 border border-slate-800 shadow-sm'
                          : 'bg-emerald-600 text-slate-950 font-medium shadow-sm'
                      }`}
                    >
                      {/* Copy action for assistant response */}
                      {isAssistant && (
                        <button
                          type="button"
                          onClick={() => handleCopy(message.id, message.content)}
                          className="absolute top-2 right-2 p-1 rounded bg-slate-800/80 text-slate-400 hover:text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          title="Copy response"
                        >
                          {copiedId === message.id ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      )}

                      {/* Content */}
                      {isAssistant ? (
                        renderFormattedContent(message.content)
                      ) : (
                        <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                      )}

                      {/* Interactive Reactions */}
                      {isAssistant && (
                        <div className="mt-2 pt-1.5 border-t border-slate-800/60 flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1">
                            {AVAILABLE_REACTIONS.map((em) => {
                              const count = reactions[message.id]?.[em] || 0;
                              return (
                                <button
                                  key={em}
                                  type="button"
                                  onClick={(e) => handleReaction(message.id, em, e)}
                                  className={`px-1.5 py-0.5 rounded text-[11px] transition-all cursor-pointer flex items-center gap-0.5 active:scale-90 ${
                                    count > 0
                                      ? 'bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-bold'
                                      : 'bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                                  }`}
                                  title={`React with ${em}`}
                                >
                                  <span className="select-none">{em}</span>
                                  {count > 0 && <span>{count}</span>}
                                </button>
                              );
                            })}
                          </div>

                          <span className="text-[9px] text-slate-500 font-mono">
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      )}

                      {!isAssistant && (
                        <span className="block text-[9px] mt-1 text-right font-mono text-emerald-950/70 font-semibold">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Typing indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-2 justify-start"
                >
                  <div className="w-6 h-6 rounded-lg bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center text-xs shrink-0 mt-0.5 select-none">
                    {currentMood.emoji}
                  </div>

                  <div className="bg-slate-900/90 border border-emerald-500/30 rounded-2xl px-3.5 py-2 shadow-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.32s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.16s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" />
                    <span className="text-xs text-emerald-300 font-medium ml-1">Thinking...</span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick interactive suggestions chips (single neat row) */}
            <div className="px-3 pt-2 pb-1 border-t border-slate-850 bg-slate-900/70">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 touch-pan-x">
                {QUICK_SUGGESTIONS.map((chip, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendMessage(chip.prompt)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-950 hover:bg-emerald-950/90 border border-slate-800 hover:border-emerald-500/40 text-slate-300 hover:text-emerald-300 transition-all shadow-2xs whitespace-nowrap cursor-pointer touch-manipulation shrink-0 active:scale-95"
                  >
                    <span>{chip.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Clean Input Bar */}
            <div className="p-3 bg-slate-900/95 border-t border-slate-800">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="relative flex items-center gap-2"
              >
                <textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about skills, projects, or resume... 💬"
                  rows={1}
                  disabled={isLoading}
                  className="flex-1 bg-slate-950 border border-slate-800 focus:border-emerald-500/60 rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-slate-100 placeholder-slate-500 resize-none outline-none focus:ring-1 focus:ring-emerald-500/40 transition-all disabled:opacity-50 touch-manipulation"
                  style={{ minHeight: '44px', maxHeight: '90px' }}
                />

                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="p-3 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md shadow-emerald-500/20 shrink-0 cursor-pointer touch-manipulation active:scale-95"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>Press Enter to send</span>
                <span>Powered by Gemini</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
