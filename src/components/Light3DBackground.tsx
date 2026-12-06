import React from 'react';

interface ParticleConfig {
  left: string;
  size: number;
  duration: string;
  delay: string;
  colorClass: string;
  desktopOnly?: boolean;
}

const FLOATING_PARTICLES: ParticleConfig[] = [
  { left: '8%', size: 3, duration: '19s', delay: '-2s', colorClass: 'bg-emerald-400/70 dark:bg-emerald-400/80' },
  { left: '18%', size: 2, duration: '23s', delay: '-9s', colorClass: 'bg-teal-400/60 dark:bg-cyan-400/75', desktopOnly: true },
  { left: '29%', size: 3, duration: '17s', delay: '-5s', colorClass: 'bg-sky-400/60 dark:bg-sky-400/70' },
  { left: '41%', size: 2, duration: '25s', delay: '-14s', colorClass: 'bg-emerald-400/65 dark:bg-emerald-300/75', desktopOnly: true },
  { left: '53%', size: 3, duration: '21s', delay: '-7s', colorClass: 'bg-teal-400/60 dark:bg-teal-300/75' },
  { left: '64%', size: 2, duration: '18s', delay: '-11s', colorClass: 'bg-cyan-400/60 dark:bg-cyan-400/75', desktopOnly: true },
  { left: '75%', size: 3, duration: '22s', delay: '-3s', colorClass: 'bg-emerald-400/65 dark:bg-emerald-400/80' },
  { left: '84%', size: 2, duration: '26s', delay: '-16s', colorClass: 'bg-sky-400/60 dark:bg-sky-400/70', desktopOnly: true },
  { left: '92%', size: 3, duration: '20s', delay: '-8s', colorClass: 'bg-teal-400/60 dark:bg-teal-300/75' },
  { left: '36%', size: 2, duration: '24s', delay: '-18s', colorClass: 'bg-emerald-400/55 dark:bg-emerald-300/65', desktopOnly: true },
  { left: '69%', size: 2, duration: '16s', delay: '-12s', colorClass: 'bg-cyan-400/55 dark:bg-cyan-300/70', desktopOnly: true },
];

export const Light3DBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none transform-gpu"
    >
      {/* 1. Base Studio Cyclorama Gradient (Ultra-clean Light 3D & Deep Dark Obsidian) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9] to-[#f8fafc] dark:from-[#030712] dark:via-[#070d1d] dark:to-[#030712] transition-colors duration-500" />

      {/* 2. Architectural 3D Coordinate Grid Plane */}
      <div className="absolute inset-0 bg-light-3d-grid dark:bg-dark-grid opacity-65 dark:opacity-40 transition-opacity duration-500" />

      {/* 3. Signature prichard.hu-inspired 3-Stage Orbital Atmospheric Orbs (0s, -7s, -14s staggered delays) */}
      <div
        className="absolute -top-32 sm:-top-44 -right-24 sm:-right-28 w-[320px] sm:w-[500px] lg:w-[660px] h-[320px] sm:h-[500px] lg:h-[660px] rounded-full bg-radial-[circle_closest-side,rgba(16,185,129,0.22)_0%,rgba(20,184,166,0.1)_45%,transparent_100%] dark:bg-radial-[circle_closest-side,rgba(16,185,129,0.28)_0%,rgba(6,182,212,0.12)_48%,transparent_100%] blur-[36px] sm:blur-[56px] lg:blur-[72px] pointer-events-none animate-float-orb"
        style={{ animationDelay: '0s' }}
      />

      <div
        className="absolute -bottom-28 sm:-bottom-36 -left-24 sm:-left-28 w-[300px] sm:w-[460px] lg:w-[580px] h-[300px] sm:h-[460px] lg:h-[580px] rounded-full bg-radial-[circle_closest-side,rgba(14,165,233,0.18)_0%,rgba(20,184,166,0.08)_46%,transparent_100%] dark:bg-radial-[circle_closest-side,rgba(56,189,248,0.22)_0%,rgba(16,185,129,0.1)_48%,transparent_100%] blur-[36px] sm:blur-[56px] lg:blur-[72px] pointer-events-none animate-float-orb"
        style={{ animationDelay: '-7s' }}
      />

      <div
        className="absolute top-[38%] left-[18%] sm:left-[26%] w-[240px] sm:w-[360px] lg:w-[460px] h-[240px] sm:h-[360px] lg:h-[460px] rounded-full bg-radial-[circle_closest-side,rgba(20,184,166,0.15)_0%,rgba(16,185,129,0.06)_50%,transparent_100%] dark:bg-radial-[circle_closest-side,rgba(6,182,212,0.22)_0%,rgba(16,185,129,0.08)_50%,transparent_100%] blur-[36px] sm:blur-[52px] lg:blur-[68px] pointer-events-none animate-float-orb"
        style={{ animationDelay: '-14s' }}
      />

      {/* 4. Rising Luminous Micro-Particles Layer (Pure CSS compositor-only transform + opacity) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {FLOATING_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className={`absolute top-0 rounded-full animate-particle-float shadow-[0_0_8px_rgba(16,185,129,0.5)] ${
              p.colorClass
            } ${p.desktopOnly ? 'hidden sm:block' : 'block'}`}
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              ['--particle-duration' as string]: p.duration,
              ['--particle-delay' as string]: p.delay,
            }}
          />
        ))}
      </div>

      {/* 5. Signature Architectural Glow Hairlines (Top horizontal pulse + Left vertical guide on xl desktop) */}
      <div className="fixed top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 dark:via-cyan-400/75 to-transparent pointer-events-none animate-glow-line" />
      <div className="hidden xl:block fixed top-0 left-10 w-px h-[72vh] bg-gradient-to-b from-emerald-500/40 via-cyan-400/20 to-transparent pointer-events-none animate-glow-line" />

      {/* 6. Subtle Studio Vignette */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_60%,rgba(15,23,42,0.035)] dark:bg-radial-[circle_at_center,transparent_50%,rgba(0,0,0,0.45)] pointer-events-none" />

      {/* 7. Micro Architectural Crosshairs for Blueprint Aesthetic */}
      <div className="absolute top-16 left-8 text-slate-300 dark:text-slate-800 font-mono text-xs opacity-60">+</div>
      <div className="absolute top-16 right-8 text-slate-300 dark:text-slate-800 font-mono text-xs opacity-60">+</div>
      <div className="absolute top-1/2 left-6 text-slate-300 dark:text-slate-800 font-mono text-xs opacity-50">+</div>
      <div className="absolute top-1/2 right-6 text-slate-300 dark:text-slate-800 font-mono text-xs opacity-50">+</div>
      <div className="absolute bottom-20 left-8 text-slate-300 dark:text-slate-800 font-mono text-xs opacity-60">+</div>
      <div className="absolute bottom-20 right-8 text-slate-300 dark:text-slate-800 font-mono text-xs opacity-60">+</div>
    </div>
  );
};
