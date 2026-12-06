import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { TechIcon } from './TechIcon';
import { ArchitectureConsole } from './ArchitectureConsole';
import {
  ArrowDownToLine,
  ArrowRight,
  ExternalLink,
  FileText,
  Github,
  Linkedin
} from 'lucide-react';

interface HeroProps {
  onOpenChat?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenChat }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktopLayout, setIsDesktopLayout] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktopLayout(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const enableParallax = !shouldReduceMotion && isDesktopLayout;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const consoleParallaxY = useTransform(scrollYProgress, [0, 1], [0, enableParallax ? 42 : 0]);
  const glowParallaxY = useTransform(scrollYProgress, [0, 1], [0, enableParallax ? -56 : 0]);

  const slidingTitles = [
    {
      role: 'Junior Software Engineer',
      action: 'building',
      highlight1: 'Multi-Agent RAG',
      color1: 'text-emerald-600 dark:text-emerald-400',
      highlight2: 'LangGraph',
      color2: 'text-teal-600 dark:text-teal-400',
      highlight3: 'FastAPI',
      color3: 'text-sky-600 dark:text-sky-400',
      suffix: 'chatbots.'
    },
    {
      role: 'Junior Software Engineer',
      action: 'scaling',
      highlight1: 'AWS Lambda',
      color1: 'text-amber-600 dark:text-amber-400',
      highlight2: 'Amazon SQS',
      color2: 'text-sky-600 dark:text-sky-400',
      highlight3: 'Serverless',
      color3: 'text-emerald-600 dark:text-emerald-400',
      suffix: 'pipelines.'
    },
    {
      role: 'Junior Software Engineer',
      action: 'implementing',
      highlight1: 'Model Context Protocol',
      color1: 'text-emerald-600 dark:text-emerald-400',
      highlight2: '(MCP)',
      color2: 'text-purple-600 dark:text-purple-400',
      highlight3: 'PostgreSQL',
      color3: 'text-blue-600 dark:text-blue-400',
      suffix: 'servers.'
    },
    {
      role: 'Junior Software Engineer',
      action: 'developing',
      highlight1: 'Python Backends',
      color1: 'text-emerald-600 dark:text-emerald-400',
      highlight2: 'REST APIs',
      color2: 'text-teal-600 dark:text-teal-400',
      highlight3: 'Docker',
      color3: 'text-blue-600 dark:text-blue-400',
      suffix: 'microservices.'
    },
    {
      role: 'Junior Software Engineer',
      action: 'engineering',
      highlight1: 'Async Crawlers',
      color1: 'text-emerald-600 dark:text-emerald-400',
      highlight2: 'Patchright',
      color2: 'text-teal-600 dark:text-teal-400',
      highlight3: 'PostgreSQL',
      color3: 'text-sky-600 dark:text-sky-400',
      suffix: 'work queues.'
    }
  ];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slidingTitles.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [isPaused, slidingTitles.length]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[auto] lg:min-h-[calc(100dvh-1rem)] flex items-center pt-22 sm:pt-26 lg:pt-28 pb-12 sm:pb-16 lg:pb-24 overflow-hidden bg-transparent"
    >
      {/* Subtle technical coordinate grid */}
      <div className="absolute inset-0 bg-light-3d-grid dark:bg-dark-grid pointer-events-none -z-10 opacity-70" />

      {/* Ambient glowing radial light spots with gentle scroll parallax */}
      <motion.div
        style={{ y: glowParallaxY }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[340px] sm:w-[560px] lg:w-[700px] h-[220px] sm:h-[300px] lg:h-[380px] bg-gradient-to-tr from-emerald-500/15 via-teal-500/10 to-transparent blur-[50px] sm:blur-[90px] lg:blur-[120px] rounded-full pointer-events-none -z-10"
      />
      <div className="absolute bottom-10 right-10 w-[260px] sm:w-[360px] lg:w-[450px] h-[200px] sm:h-[280px] lg:h-[350px] bg-emerald-600/10 blur-[50px] sm:blur-[85px] lg:blur-[110px] rounded-full pointer-events-none -z-10 animate-orb-drift" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full origin-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">
          {/* Left Column: Orchestrated Stagger Entrance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            {/* Status Indicator Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-500/30 text-xs shadow-sm shadow-emerald-500/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_rgba(52,211,153,1)]" />
              </span>
              <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                {portfolioData.personal.availability}
              </span>
            </div>

            {/* Main Heading with dynamic text animation */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15] flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-2">
                  <span
                    className="animate-wave text-2xl sm:text-4xl lg:text-5xl select-none"
                    role="img"
                    aria-label="Waving hand"
                  >
                    👋
                  </span>
                  <span className="text-slate-800 dark:text-slate-100 font-extrabold">Hi, I'm</span>
                </span>{' '}
                <span className="relative inline-block group cursor-default">
                  <span className="bg-gradient-to-r from-emerald-600 via-cyan-500 to-emerald-500 dark:from-emerald-400 dark:via-cyan-300 dark:to-emerald-400 bg-clip-text text-transparent animate-gradient-wave font-black tracking-tight inline-block hover:scale-[1.02] transition-transform duration-300 filter drop-shadow-[0_0_24px_rgba(16,185,129,0.35)]">
                    {portfolioData.personal.name}
                  </span>
                  {/* Glowing dynamic highlight bar */}
                  <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-600 rounded-full animate-gradient-wave shadow-[0_0_12px_rgba(16,185,129,0.7)]" />
                </span>
              </h1>

              {/* Animated Sliding Subtitle Track */}
              <div
                className="relative group cursor-pointer select-none py-1 touch-manipulation"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onClick={() => {
                  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
                    try { navigator.vibrate(8); } catch {}
                  }
                  setSlideIndex((prev) => (prev + 1) % slidingTitles.length);
                }}
                title="Click or tap to cycle next engineering specialization"
              >
                {/* Responsive container prevents layout shifting on narrow Android screens */}
                <div className="relative overflow-hidden min-h-[4.75rem] sm:min-h-[3.75rem] md:min-h-[3.25rem] flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={slideIndex}
                      initial={{ y: 16, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -16, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300 tracking-tight leading-snug flex flex-wrap items-baseline gap-x-1.5"
                    >
                      <span className="text-slate-900 dark:text-white font-bold">
                        {slidingTitles[slideIndex].role}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 font-normal">
                        {slidingTitles[slideIndex].action}
                      </span>
                      <span
                        className={`font-extrabold ${slidingTitles[slideIndex].color1} drop-shadow-[0_0_12px_rgba(16,185,129,0.35)]`}
                      >
                        {slidingTitles[slideIndex].highlight1}
                      </span>
                      {slidingTitles[slideIndex].highlight2 && (
                        <>
                          <span className="text-slate-400 dark:text-slate-500">,</span>
                          <span
                            className={`font-extrabold ${slidingTitles[slideIndex].color2} drop-shadow-[0_0_12px_rgba(45,212,191,0.35)]`}
                          >
                            {slidingTitles[slideIndex].highlight2}
                          </span>
                        </>
                      )}
                      {slidingTitles[slideIndex].highlight3 && (
                        <>
                          <span className="text-slate-400 dark:text-slate-500">&amp;</span>
                          <span
                            className={`font-extrabold ${slidingTitles[slideIndex].color3} drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]`}
                          >
                            {slidingTitles[slideIndex].highlight3}
                          </span>
                        </>
                      )}
                      <span>{slidingTitles[slideIndex].suffix}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Sliding indicator track with smooth progress animation */}
                <div className="flex items-center gap-2 pt-1">
                  <div className="flex items-center gap-1.5">
                    {slidingTitles.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
                            try { navigator.vibrate(6); } catch {}
                          }
                          setSlideIndex(idx);
                        }}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer touch-manipulation relative overflow-hidden ${
                          slideIndex === idx
                            ? 'w-7 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.7)]'
                            : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
                        }`}
                        aria-label={`Switch to slide ${idx + 1}`}
                      >
                        {slideIndex === idx && !isPaused && (
                          <motion.span
                            initial={{ x: '-100%' }}
                            animate={{ x: '100%' }}
                            transition={{ duration: 3.4, ease: 'linear', repeat: Infinity }}
                            className="absolute inset-0 bg-white/40 block rounded-full"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                    <span>sliding animation · tap to cycle</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl text-pretty">
              {portfolioData.personal.summary}
            </p>

            {/* Quick Tech Highlights with Authentic Brand Icons */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Core Stack:</span>
              <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-medium px-2.5 py-1 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-emerald-500/40 transition-colors">
                <TechIcon name="Python" size={13} />
                <span>Python</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-medium px-2.5 py-1 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-emerald-500/40 transition-colors">
                <TechIcon name="FastAPI" size={13} />
                <span>FastAPI</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-medium px-2.5 py-1 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-emerald-500/40 transition-colors">
                <TechIcon name="LangGraph" size={13} />
                <span>LangGraph</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-medium px-2.5 py-1 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-emerald-500/40 transition-colors">
                <TechIcon name="Flask" size={13} />
                <span>Flask</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-medium px-2.5 py-1 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-emerald-500/40 transition-colors">
                <TechIcon name="Amazon SQS" size={13} />
                <span>AWS (Lambda &amp; SQS)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-medium px-2.5 py-1 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-emerald-500/40 transition-colors">
                <TechIcon name="PostgreSQL" size={13} />
                <span>PostgreSQL</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-medium px-2.5 py-1 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-emerald-500/40 transition-colors">
                <TechIcon name="Playwright" size={13} />
                <span>Playwright</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 font-medium px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/60 rounded-lg border border-emerald-300 dark:border-emerald-500/40 shadow-2xs hover:border-emerald-500/60 transition-colors">
                <TechIcon name="MCP" size={13} />
                <span>MCP Protocol</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-3">
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => scrollToSection('projects')}
                  className="relative overflow-hidden inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 text-xs sm:text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/45 transition-all cursor-pointer whitespace-nowrap touch-manipulation group"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-10 w-10 bg-white/45 blur-[2px] animate-button-sheen"
                  />
                  <span className="relative z-10">View My Work</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 rounded-xl shadow-xs transition-all cursor-pointer whitespace-nowrap touch-manipulation"
                >
                  <span>Let's Connect</span>
                </motion.button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={portfolioData.personal.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-950 dark:text-emerald-200 bg-emerald-50 hover:bg-emerald-100/90 dark:bg-emerald-950/70 dark:hover:bg-emerald-900/70 border border-emerald-300 dark:border-emerald-700/60 rounded-xl shadow-xs transition-all whitespace-nowrap active:scale-95 touch-manipulation group"
                  title="View Prashant Chouhan's Resume PDF in new tab"
                >
                  <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform shrink-0" />
                  <span>Resume (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                </a>

                <a
                  href={portfolioData.personal.resumePdfUrl}
                  download="Prashant_Chouhan_Resume.pdf"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-3.5 py-3 min-h-[44px] text-xs sm:text-sm font-semibold text-slate-700 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 rounded-xl shadow-xs transition-all whitespace-nowrap active:scale-95 touch-manipulation"
                  title="Download Prashant Chouhan's Resume PDF"
                >
                  <ArrowDownToLine className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Download PDF</span>
                </a>

                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={portfolioData.personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 rounded-xl transition-colors shadow-xs active:scale-95 touch-manipulation"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>

                  <a
                    href={portfolioData.personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 rounded-xl transition-colors shadow-xs active:scale-95 touch-manipulation"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Live Interactive Architecture Console with Entrance & Scroll Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: consoleParallaxY }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <ArchitectureConsole onOpenChat={onOpenChat} />
          </motion.div>
        </div>
      </div>

      {/* Signature prichard.hu-inspired Vertical Drawing Scroll Line Indicator (Desktop) */}
      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 0.78, y: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.55 }}
        className="hidden lg:flex flex-col items-center gap-2.5 absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer group"
        aria-label="Scroll to About section"
      >
        <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.28em]">
          Scroll
        </span>
        <span className="relative w-px h-11 overflow-hidden bg-slate-300/40 dark:bg-slate-700/40 rounded-full">
          <span className="block w-full h-full bg-gradient-to-b from-emerald-500 via-cyan-400 to-transparent animate-scroll-line" />
        </span>
      </motion.button>
    </section>
  );
};
