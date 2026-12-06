import React from 'react';
import { TechIcon } from './TechIcon';

const MARQUEE_ITEMS = [
  'Python',
  'FastAPI',
  'LangGraph',
  'LangChain',
  'AWS Lambda',
  'Amazon SQS',
  'Amazon S3',
  'PostgreSQL',
  'Playwright',
  'Patchright',
  'asyncio',
  'MCP',
  'Flask',
  'Docker',
  'PyPI',
  'Langfuse',
  'LiveKit',
];

/**
 * TechMarquee
 * Seamless infinite engineering stack ribbon with subtle edge fade masks and pause-on-hover.
 * Uses pure GPU transform animation for 60fps smoothness across desktop, tablet, iOS, and Android.
 */
export const TechMarquee: React.FC = () => {
  return (
    <div
      className="relative w-full overflow-hidden py-4 sm:py-5 border-y border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-950/60 backdrop-blur-sm select-none z-10"
      aria-label="Core engineering technologies"
    >
      {/* Left & Right gradient fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#f8fafc] dark:from-[#030712] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#f8fafc] dark:from-[#030712] to-transparent z-10"
      />

      {/* Seamless dual-track marquee */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((trackIdx) => (
          <div
            key={trackIdx}
            aria-hidden={trackIdx === 1}
            className="flex items-center gap-3 sm:gap-4 pr-3 sm:pr-4 shrink-0"
          >
            {MARQUEE_ITEMS.map((tech) => (
              <div
                key={`${trackIdx}-${tech}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800/90 text-xs font-semibold text-slate-700 dark:text-slate-300 shadow-2xs hover:border-emerald-500/50 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors whitespace-nowrap shrink-0"
              >
                <TechIcon name={tech} size={15} />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
