import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { WhatsAppIcon } from './FloatingWhatsApp';
import { Github, Linkedin, Mail, ArrowUp, Image as ImageIcon, Download, ExternalLink, X, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [showThumbnailModal, setShowThumbnailModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!showThumbnailModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowThumbnailModal(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showThumbnailModal]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyLink = () => {
    const fullUrl = window.location.origin + '/linkedin-thumbnail.png';
    navigator.clipboard.writeText(fullUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <footer className="bg-white/80 dark:bg-slate-950/90 border-t border-slate-200 dark:border-slate-850 backdrop-blur-sm pt-12 pb-[calc(5.75rem+env(safe-area-inset-bottom,0px))] sm:pb-12 text-slate-500 dark:text-slate-400 text-xs transition-colors">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand & Title */}
          <div className="text-center sm:text-left space-y-1">
            <a
              href="#home"
              className="text-base font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center justify-center sm:justify-start gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
              <span>{portfolioData.personal.name}</span>
            </a>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Junior Software Engineer | Backend | AI Agents | Cloud Architecture
            </p>
          </div>

          {/* Social Links & Thumbnail button */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setShowThumbnailModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/30 font-medium transition-colors cursor-pointer text-xs shadow-2xs touch-manipulation active:scale-95"
              title="Preview & Download LinkedIn Thumbnail Banner"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>LinkedIn Thumbnail</span>
            </button>

            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs touch-manipulation active:scale-95"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs touch-manipulation active:scale-95"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`https://wa.me/916263955541?text=${encodeURIComponent(
                'Hi Prashant, I came across your portfolio and wanted to connect!'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-[#25D366] dark:text-slate-400 dark:hover:text-[#25D366] hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs touch-manipulation active:scale-95"
              aria-label="Direct message on WhatsApp (+91 6263955541)"
              title="Message Prashant on WhatsApp"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs touch-manipulation active:scale-95"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer shadow-2xs touch-manipulation active:scale-95"
              title="Scroll to top"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
          <p>© 2026 {portfolioData.personal.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5 font-mono text-emerald-600 dark:text-emerald-400 font-medium">
            <span>Built with React · TypeScript · Tailwind CSS</span>
          </p>
        </div>
      </motion.div>

      {/* LinkedIn Thumbnail Modal */}
      <AnimatePresence>
        {showThumbnailModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowThumbnailModal(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="relative w-full max-w-4xl max-h-[92dvh] overflow-y-auto overscroll-contain bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:pb-6 shadow-2xl text-slate-200"
            >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30 shrink-0">
                  <ImageIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">LinkedIn &amp; Social Thumbnail Banner</h3>
                  <p className="text-[11px] sm:text-xs text-slate-400">Standard 1200 × 630 px (1.91:1) high-resolution card</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowThumbnailModal(false)}
                className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer touch-manipulation active:scale-95"
                aria-label="Close thumbnail modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Thumbnail Preview Image */}
            <div className="my-3.5 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-inner group relative">
              <img
                src="/linkedin-thumbnail.png"
                alt="Prashant Chouhan LinkedIn Portfolio Thumbnail"
                className="w-full max-h-[46vh] object-contain mx-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3 sm:p-4">
                <span className="text-[11px] sm:text-xs text-emerald-300 font-mono">1200 x 630 • Ready for LinkedIn, Twitter, &amp; OpenGraph</span>
              </div>
            </div>

            {/* Actions & Instructions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <p className="text-xs text-slate-400 text-center sm:text-left">
                💡 Perfect for your LinkedIn post image, Featured media section, or profile banner.
              </p>
              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <ExternalLink className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Link Copied!' : 'Copy Direct Link'}</span>
                </button>
                <a
                  href="/linkedin-thumbnail.png"
                  download="Prashant_Chouhan_LinkedIn_Thumbnail.png"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-emerald-500/25 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download (1200×630)</span>
                </a>
              </div>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};

