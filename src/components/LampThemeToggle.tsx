import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Lightbulb } from 'lucide-react';

interface BulbThemeToggleProps {
  className?: string;
  compact?: boolean;
}

export const BulbThemeToggle: React.FC<BulbThemeToggleProps> = ({ className = '', compact = false }) => {
  const { theme, toggleTheme } = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  const isLight = theme === 'light';

  const handleClick = () => {
    // Micro-haptic vibration for mobile / touch devices
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(isLight ? 20 : [15, 30]);
      } catch {}
    }
    toggleTheme();
  };

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <motion.button
        type="button"
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className={`relative flex items-center justify-center rounded-xl transition-all duration-200 cursor-pointer select-none touch-manipulation ${
          compact
            ? 'w-[44px] h-[44px] p-2 min-h-[44px] min-w-[44px]'
            : 'w-9 h-9 sm:w-9 sm:h-9 p-2 min-h-[36px] min-w-[36px]'
        } ${
          isLight
            ? 'bg-amber-50/90 hover:bg-amber-100/90 text-amber-600 border border-amber-300 shadow-sm shadow-amber-400/20'
            : 'bg-slate-900/90 hover:bg-slate-800 text-slate-400 hover:text-amber-400 border border-slate-800 shadow-sm shadow-black/30'
        }`}
        title={isLight ? 'Turn OFF bulb (Switch to Dark Theme)' : 'Turn ON bulb (Switch to Light Theme)'}
        aria-label={isLight ? 'Turn OFF bulb' : 'Turn ON bulb'}
      >
        <motion.div
          key={theme}
          initial={{ scale: 0.8, rotate: isLight ? -12 : 12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 450, damping: 22 }}
          className="relative flex items-center justify-center"
        >
          <Lightbulb
            className={`w-5 h-5 transition-all duration-300 ${
              isLight
                ? 'text-amber-500 fill-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.65)]'
                : 'text-slate-400 group-hover:text-amber-300'
            }`}
            strokeWidth={isLight ? 2.2 : 1.8}
          />

          {/* Ambient glow behind the bulb when turned ON */}
          {isLight && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1.25 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-amber-400/25 rounded-full blur-xs pointer-events-none -z-10"
            />
          )}
        </motion.div>
      </motion.button>

      {/* Subtle Tooltip on Desktop */}
      <AnimatePresence>
        {isHovered && !compact && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-slate-950/95 text-slate-100 text-[10px] font-medium border border-slate-800 shadow-xl whitespace-nowrap z-50 pointer-events-none flex items-center gap-1.5"
          >
            <span>{isLight ? '💡 Turn off bulb' : '💡 Turn on bulb'}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Backwards-compatibility alias
export const LampThemeToggle = BulbThemeToggle;
