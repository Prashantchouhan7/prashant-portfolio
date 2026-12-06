import React from 'react';

interface SectionDividerProps {
  className?: string;
  glow?: boolean;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  className = '',
  glow = true,
}) => {
  return (
    <div
      className={`relative w-full flex items-center justify-center overflow-hidden py-1 pointer-events-none select-none z-10 ${className}`}
      aria-hidden="true"
    >
      {/* Soft ambient center glow */}
      {glow && (
        <div className="absolute top-1/2 -translate-y-1/2 w-72 sm:w-[480px] h-3 bg-emerald-500/15 blur-lg rounded-full pointer-events-none" />
      )}

      {/* Main horizontal gradient rule */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative w-full h-[1px]">
          {/* Base slate gradient rule */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-300/80 dark:via-slate-700/60 to-transparent" />
          
          {/* Vibrant emerald/teal highlight gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/40 via-50% to-transparent" />

          {/* Animated dynamic traveling energy pulse */}
          <div className="absolute inset-y-0 w-24 sm:w-36 bg-gradient-to-r from-transparent via-emerald-400 dark:via-emerald-300 to-transparent blur-[1px] animate-traveling-beam opacity-80" />

          {/* Micro center diamond precision point */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 border border-emerald-500/60 bg-white dark:bg-[#030712] shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
        </div>
      </div>
    </div>
  );
};
