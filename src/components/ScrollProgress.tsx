import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div 
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] pointer-events-none bg-slate-900/20 backdrop-blur-[1px]"
      aria-hidden="true"
    >
      <motion.div
        className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.85)] origin-left"
        style={{ scaleX }}
      />
    </div>
  );
};
