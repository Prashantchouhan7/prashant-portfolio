import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

/**
 * IntroPreloader
 * Inspired by prichard.hu's signature SVG stroke-draw monogram preloader:
 * Draws a crisp geometric "PC" emblem via stroke-dashoffset, fills with luminous emerald/cyan,
 * and gracefully unveils the portfolio in ~1.25s. Skips immediately when prefers-reduced-motion is set.
 */
export const IntroPreloader: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return !reduced;
  });

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1250);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-50 dark:bg-[#020617] pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Ambient center glow behind monogram */}
          <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-emerald-500/20 via-teal-400/15 to-cyan-500/20 blur-[80px] pointer-events-none" />

          {/* Geometric PC Monogram SVG with stroke-draw animation */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center gap-4"
          >
            <svg
              viewBox="0 0 180 120"
              className="w-28 h-20 sm:w-36 sm:h-24 drop-shadow-[0_0_24px_rgba(16,185,129,0.4)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="pcMonogramStroke" x1="0" y1="0" x2="180" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="50%" stopColor="#14b8a6" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
                <linearGradient id="pcMonogramFill" x1="0" y1="0" x2="180" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.14" />
                </linearGradient>
              </defs>

              {/* Outer architectural hex-frame accent */}
              <path
                d="M24 14 H156 L168 26 V94 L156 106 H24 L12 94 V26 Z"
                pathLength={1}
                stroke="url(#pcMonogramStroke)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="url(#pcMonogramFill)"
                className="preloader-logo-path"
                style={{ ['--path-delay' as string]: '0s' }}
              />

              {/* Geometric "P" letterform */}
              <path
                d="M46 88 V32 H70 C81 32 88 38.5 88 48.5 C88 58.5 81 65 70 65 H56"
                pathLength={1}
                stroke="url(#pcMonogramStroke)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="preloader-logo-path"
                style={{ ['--path-delay' as string]: '0.08s' }}
              />

              {/* Geometric "C" letterform */}
              <path
                d="M138 42 C133 35.5 125.5 32 117 32 C102.5 32 93 43 93 60 C93 77 102.5 88 117 88 C125.5 88 133 84.5 138 78"
                pathLength={1}
                stroke="url(#pcMonogramStroke)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="preloader-logo-path"
                style={{ ['--path-delay' as string]: '0.16s' }}
              />
            </svg>

            {/* Minimal tracked signature label */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono font-semibold tracking-[0.28em] uppercase text-slate-600 dark:text-slate-400"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Prashant Chouhan</span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
