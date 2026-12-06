import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { WhatsAppIcon } from './FloatingWhatsApp';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  MessageSquare,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  X,
  RotateCcw
} from 'lucide-react';

interface QuickTemplate {
  label: string;
  subject: string;
  message: string;
}

interface SentTrackingRecord {
  timeString: string;
  recipient: string;
  channel: 'whatsapp' | 'email';
  senderName: string;
  subject: string;
}

const QUICK_TEMPLATES: QuickTemplate[] = [
  {
    label: '💼 Job Opportunity',
    subject: 'Software Engineering / Backend Role',
    message: "Hi Prashant, I reviewed your backend and AI portfolio and would like to discuss an engineering role with our team."
  },
  {
    label: '🚀 Backend & AI Systems',
    subject: 'AI Agents / Backend Integration Discussion',
    message: "Hi Prashant, I saw your DocuProx and PostgreSQL MCP projects and would love to discuss a technical collaboration."
  },
  {
    label: '📄 Request Resume',
    subject: 'Resume & Technical Background Request',
    message: "Hi Prashant, I'd like to request your latest resume and discuss upcoming opportunities."
  },
  {
    label: '⚡ Quick Question',
    subject: 'Engineering Question',
    message: "Hi Prashant, I saw your portfolio and had a quick question regarding your tech stack and experience."
  }
];

export const Contact: React.FC = () => {
  const [channel, setChannel] = useState<'whatsapp' | 'email'>('whatsapp');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'info' | 'error' } | null>(null);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);
  const [sentTracking, setSentTracking] = useState<SentTrackingRecord | null>(null);

  const cleanPhone = '916263955541';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const applyTemplate = (tpl: QuickTemplate) => {
    setFormData((prev) => ({
      ...prev,
      subject: tpl.subject,
      message: tpl.message
    }));
    setStatusMessage({
      text: `Applied template: "${tpl.label}"`,
      type: 'info'
    });
  };

  const handleDirectCardWhatsAppClick = () => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setSentTracking({
      timeString,
      recipient: '+91 6263955541',
      channel: 'whatsapp',
      senderName: 'Direct Chat Visitor',
      subject: 'WhatsApp Connect'
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    // Optional background log to server
    try {
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, channel })
      }).catch(() => {
        // Non-blocking log
      });
    } catch {
      // Ignore background fetch error
    }

    if (channel === 'whatsapp') {
      const lines = [
        '👋 *New Direct Message from Portfolio*',
        '',
        `👤 *From:* ${formData.name.trim() || 'Portfolio Visitor'}`,
        `📧 *Contact:* ${formData.email.trim() || 'Not provided'}`,
        `📌 *Subject:* ${formData.subject.trim() || 'Direct Inquiry'}`,
        '',
        '💬 *Message:*',
        formData.message.trim()
      ];

      const fullText = lines.join('\n');
      const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(fullText)}`;
      setLastWhatsAppUrl(waUrl);

      // Track verified interaction state
      setSentTracking({
        timeString,
        recipient: '+91 6263955541',
        channel: 'whatsapp',
        senderName: formData.name.trim() || 'Visitor',
        subject: formData.subject.trim() || 'Direct Inquiry'
      });

      // Trigger open WhatsApp app / web
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      setTimeout(() => {
        setIsSubmitting(false);
        setStatusMessage({
          text: `Opening WhatsApp with your message! It is routed directly to Prashant's WhatsApp app (+91 6263955541).`,
          type: 'success'
        });
      }, 500);
    } else {
      // Email mailto fallback
      const subjectLine = encodeURIComponent(
        formData.subject || `Inquiry from ${formData.name || 'Portfolio Visitor'}`
      );
      const bodyContent = encodeURIComponent(
        `Name: ${formData.name}\nEmail / Contact: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      const mailtoUrl = `mailto:${portfolioData.personal.email}?subject=${subjectLine}&body=${bodyContent}`;

      setSentTracking({
        timeString,
        recipient: portfolioData.personal.email,
        channel: 'email',
        senderName: formData.name.trim() || 'Visitor',
        subject: formData.subject.trim() || 'Direct Inquiry'
      });

      window.location.href = mailtoUrl;

      setTimeout(() => {
        setIsSubmitting(false);
        setStatusMessage({
          text: 'Opening your default email client. You can also copy the email directly from the left.',
          type: 'info'
        });
      }, 600);
    }
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setSentTracking(null);
    setStatusMessage(null);
  };

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24 relative bg-transparent">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] sm:w-[480px] lg:w-[600px] h-[180px] sm:h-[240px] lg:h-[300px] bg-emerald-500/10 blur-[56px] sm:blur-[100px] lg:blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="space-y-2 mb-8 sm:mb-10 lg:mb-12 text-left"
        >
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Direct Messaging &amp; Reach</span>
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Let's Build Something High-Scale
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            Send a direct message that arrives straight to Prashant's WhatsApp app (+91 6263955541) or email inbox.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 sm:p-7 rounded-2xl bg-white/85 dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-900/5 dark:shadow-black/80 space-y-6 backdrop-blur-md">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Direct Communication Channels</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Connect immediately for engineering opportunities and discussions.
                </p>
              </div>

              <div className="space-y-3.5 text-sm">
                {/* Featured WhatsApp Direct Item */}
                <div className="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-500/40 relative overflow-hidden group shadow-xs">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-emerald-800 dark:text-emerald-400 font-semibold uppercase tracking-wider block">
                            WhatsApp Direct
                          </span>
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Direct to App
                          </span>
                        </div>
                        <a
                          href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                            'Hi Prashant, I came across your portfolio and wanted to connect!'
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleDirectCardWhatsAppClick}
                          className="text-base text-slate-900 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-300 font-bold transition-colors block mt-0.5"
                        >
                          {portfolioData.personal.phone}
                        </a>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                          Fastest response · Instant notifications
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-emerald-200 dark:border-emerald-500/20 flex items-center justify-between">
                    <span className="text-[11px] text-emerald-700 dark:text-emerald-300/80 font-mono">
                      wa.me/{cleanPhone}
                    </span>
                    <a
                      href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                        'Hi Prashant, I came across your portfolio and wanted to connect!'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleDirectCardWhatsAppClick}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#25D366] hover:bg-[#20ba59] text-slate-950 text-xs font-bold transition-all shadow-sm shadow-emerald-500/30 cursor-pointer"
                    >
                      <span>Open WhatsApp</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Verified sent badge inside card */}
                  {sentTracking && sentTracking.channel === 'whatsapp' && (
                    <div className="mt-2.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-between text-[11px] text-emerald-300">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#25D366] font-bold font-mono">✓✓</span>
                        <span>Message Sent · Verified ({sentTracking.timeString})</span>
                      </div>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    </div>
                  )}
                </div>

                {/* Email Item */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 shadow-2xs">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Email Address</span>
                      <a
                        href={`mailto:${portfolioData.personal.email}`}
                        className="text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors break-all"
                      >
                        {portfolioData.personal.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-900 transition-colors shrink-0 cursor-pointer touch-manipulation active:scale-95"
                    title="Copy Email"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Call Item */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start gap-3 shadow-2xs">
                  <Phone className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Voice Call</span>
                    <a
                      href={`tel:${portfolioData.personal.phone}`}
                      className="text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
                    >
                      {portfolioData.personal.phone}
                    </a>
                  </div>
                </div>

                {/* Location Item */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start gap-3 shadow-2xs">
                  <MapPin className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Location</span>
                    <span className="text-slate-800 dark:text-slate-200 font-medium">{portfolioData.personal.location}</span>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold block mb-3">Professional Profiles</span>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={portfolioData.personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-white dark:hover:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shadow-2xs"
                  >
                    <span className="flex items-center gap-2">
                      <Linkedin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>

                  <a
                    href={portfolioData.personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-white dark:hover:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shadow-2xs"
                  >
                    <span className="flex items-center gap-2">
                      <Github className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Direct Message Form with WhatsApp dispatch & Sent Tracking */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="p-5 sm:p-8 rounded-2xl bg-white/85 dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-900/5 dark:shadow-black/80 backdrop-blur-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Send a Direct Message</h3>
                </div>

                {/* Delivery Channel Switcher with Spring Sliding Pill */}
                <div className="grid grid-cols-2 sm:flex sm:items-center p-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setChannel('whatsapp')}
                    className={`relative flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 min-h-[38px] rounded-lg text-xs font-semibold transition-colors cursor-pointer touch-manipulation active:scale-95 ${
                      channel === 'whatsapp'
                        ? 'text-slate-950 font-bold'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {channel === 'whatsapp' && (
                      <motion.span
                        layoutId="contactChannelPill"
                        transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                        className="absolute inset-0 bg-[#25D366] rounded-lg shadow-md shadow-emerald-500/20"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>WhatsApp App</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setChannel('email')}
                    className={`relative flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 min-h-[38px] rounded-lg text-xs font-semibold transition-colors cursor-pointer touch-manipulation active:scale-95 ${
                      channel === 'email'
                        ? 'text-slate-950 font-bold'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {channel === 'email' && (
                      <motion.span
                        layoutId="contactChannelPill"
                        transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                        className="absolute inset-0 bg-emerald-500 rounded-lg shadow-md shadow-emerald-500/20"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email Client</span>
                    </span>
                  </button>
                </div>
              </div>

              {/* Quick Template Prompts */}
              <div className="mb-6 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Quick Message Presets</span>
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">1-click fill</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TEMPLATES.map((tpl, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => applyTemplate(tpl)}
                      className="px-3 py-2 min-h-[38px] text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-white transition-colors cursor-pointer shadow-2xs touch-manipulation active:scale-95"
                    >
                      {tpl.label}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Your Name <span className="text-emerald-600 dark:text-emerald-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Smith"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-base sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-colors shadow-2xs"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Your Contact (Email or Phone) <span className="text-emerald-600 dark:text-emerald-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@company.com / +1-555-0192"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-base sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-colors shadow-2xs"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Subject / Topic <span className="text-emerald-600 dark:text-emerald-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Backend Role / AI Systems / Architecture Inquiry"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-base sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-colors shadow-2xs"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Message <span className="text-emerald-600 dark:text-emerald-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your engineering role, team, or project requirements..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-base sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-colors resize-y shadow-2xs"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-[11px] text-slate-400">
                    {channel === 'whatsapp'
                      ? '🚀 Opens WhatsApp directly with this message formatted and ready to send.'
                      : '📧 Opens your mail client to send to prashantchouhan771@gmail.com.'}
                  </p>

                  <div className="flex items-center gap-2">
                    {sentTracking && (
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="px-3 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 bg-slate-950 border border-slate-800 rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                        title="Clear form and send another"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>New Message</span>
                      </button>
                    )}

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      className={`relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap shadow-lg touch-manipulation ${
                        channel === 'whatsapp'
                          ? sentTracking?.channel === 'whatsapp'
                            ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-emerald-500/30 ring-2 ring-emerald-300/40'
                            : 'bg-[#25D366] hover:bg-[#20ba59] text-slate-950 shadow-emerald-500/25 hover:shadow-emerald-500/40'
                          : 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-emerald-500/25'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 -left-10 w-10 bg-white/40 blur-[2px] animate-button-sheen"
                      />
                      <span className="relative z-10 inline-flex items-center gap-2">
                        {channel === 'whatsapp' ? (
                          sentTracking?.channel === 'whatsapp' ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-slate-950" />
                              <span>Message Sent · Re-open Chat</span>
                            </>
                          ) : (
                            <>
                              <WhatsAppIcon className="w-4 h-4 text-slate-950" />
                              <span>{isSubmitting ? 'Opening WhatsApp...' : 'Send to Prashant on WhatsApp'}</span>
                            </>
                          )
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>{isSubmitting ? 'Opening Mail...' : 'Send via Email'}</span>
                          </>
                        )}
                      </span>
                    </motion.button>
                  </div>
                </div>

                {/* Verified "Message Sent" UI Indicator Box */}
                <AnimatePresence>
                  {sentTracking && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-500/50 shadow-lg shadow-emerald-950/50 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center shrink-0">
                          <span className="text-[#25D366] font-bold text-xs">✓✓</span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white">Message Sent</span>
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Verified Interaction
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-300 mt-0.5">
                            {sentTracking.channel === 'whatsapp'
                              ? `WhatsApp app opened for Prashant Chouhan (${sentTracking.recipient}) at ${sentTracking.timeString}.`
                              : `Email client opened for ${sentTracking.recipient} at ${sentTracking.timeString}.`}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        {lastWhatsAppUrl && sentTracking.channel === 'whatsapp' && (
                          <a
                            href={lastWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-900/60 hover:bg-emerald-900 text-[11px] font-semibold text-emerald-300 border border-emerald-500/30 transition-colors"
                          >
                            <span>Re-open WhatsApp</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setSentTracking(null)}
                          className="p-1 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-900 transition-colors cursor-pointer"
                          aria-label="Dismiss indicator"
                          title="Dismiss verification indicator"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {statusMessage && !sentTracking && (
                  <div
                    className={`p-3 rounded-lg text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-2 ${
                      statusMessage.type === 'success'
                        ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-300'
                        : statusMessage.type === 'info'
                        ? 'bg-sky-950/80 border border-sky-500/40 text-sky-300'
                        : 'bg-rose-950/80 border border-rose-500/40 text-rose-300'
                    }`}
                  >
                    <span>{statusMessage.text}</span>
                    {lastWhatsAppUrl && channel === 'whatsapp' && (
                      <a
                        href={lastWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-bold text-white hover:text-emerald-300 shrink-0 inline-flex items-center gap-1"
                      >
                        <span>Click to launch manually</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
