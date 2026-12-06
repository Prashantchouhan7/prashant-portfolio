import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.05 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export const FloatingWhatsApp: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [hasClicked, setHasClicked] = useState(false);
  const [clickTime, setClickTime] = useState<string | null>(null);

  const phoneNumber = '916263955541';
  const defaultMessage = encodeURIComponent(
    'Hi Prashant, I came across your engineering portfolio and wanted to connect with you directly!'
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  const handleClick = () => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try { navigator.vibrate(10); } catch {}
    }
    setHasClicked(true);
    const now = new Date();
    setClickTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };

  return (
    <div className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] left-4 sm:left-6 z-40 flex items-center gap-2 pointer-events-auto">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex items-center justify-center gap-2.5 px-3.5 py-3 min-h-[48px] min-w-[48px] rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs shadow-lg shadow-emerald-600/30 hover:shadow-emerald-600/50 transition-all cursor-pointer border border-emerald-400/40 touch-manipulation"
        aria-label="Send direct message to Prashant on WhatsApp"
        title="Direct message to Prashant's WhatsApp (+91 6263955541)"
      >
        <div className="relative flex items-center justify-center">
          <WhatsAppIcon className="w-5 h-5 text-white" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-300 ring-2 ring-emerald-600 animate-pulse" />
        </div>

        <span className="hidden sm:inline-block font-medium tracking-wide">
          {hasClicked ? 'Message Sent' : 'Direct to WhatsApp'}
        </span>

        {/* Click verification check badge */}
        {hasClicked && (
          <span className="hidden sm:inline-flex items-center text-[10px] font-mono font-bold text-slate-950 px-1.5 py-0.5 rounded-full bg-white/90">
            ✓✓
          </span>
        )}

        {/* Small Floating Verification Indicator upon Click */}
        <AnimatePresence>
          {hasClicked && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.94 }}
              className="absolute left-0 bottom-full mb-3 px-3 py-1.5 rounded-xl bg-slate-950/95 text-emerald-300 text-[11px] font-medium border border-emerald-500/50 shadow-xl whitespace-nowrap flex items-center gap-1.5 pointer-events-none"
            >
              <span className="text-emerald-400 font-bold font-mono">✓✓</span>
              <span>Message Sent · WhatsApp Opened ({clickTime})</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hover Tooltip when not clicked (Desktop/laptop hover only) */}
        <AnimatePresence>
          {isHovered && !hasClicked && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.94 }}
              transition={{ duration: 0.18 }}
              className="hidden sm:block absolute left-0 bottom-full mb-3 px-3 py-1.5 rounded-xl bg-slate-950/95 text-slate-100 text-[11px] font-medium border border-slate-800 shadow-xl whitespace-nowrap pointer-events-none"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>Message Prashant directly on WhatsApp</span>
              </div>
              <span className="text-[10px] text-emerald-400 block font-mono mt-0.5">
                +91 6263955541 · Instant to his phone
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.a>
    </div>
  );
};
