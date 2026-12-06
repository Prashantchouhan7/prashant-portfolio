import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate, useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

/**
 * CursorSpotlight
 * Subtle GPU-composited radial spotlight following the pointer on desktop (fine pointer devices),
 * inspired by modern developer portfolios. Auto-disabled on touch devices and reduced-motion.
 */
export const CursorSpotlight: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);

  const smoothX = useSpring(rawX, { stiffness: 180, damping: 28, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 180, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined' || shouldReduceMotion) {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia('(pointer: fine)');
    const updateEnabled = () => setEnabled(mq.matches);
    updateEnabled();

    mq.addEventListener?.('change', updateEnabled);
    return () => mq.removeEventListener?.('change', updateEnabled);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, visible, rawX, rawY]);

  const background = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, ${
    isLight ? 'rgba(16, 185, 129, 0.08)' : 'rgba(16, 185, 129, 0.12)'
  }, ${isLight ? 'rgba(20, 184, 166, 0.03)' : 'rgba(14, 165, 233, 0.05)'} 42%, transparent 72%)`;

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[5] transition-opacity duration-500"
      style={{
        background,
        opacity: visible ? 1 : 0,
      }}
    />
  );
};
