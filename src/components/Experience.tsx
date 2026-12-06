import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import { TechIcon } from './TechIcon';
import { Building, Calendar, CheckCircle2, MapPin, Sparkles, Terminal } from 'lucide-react';

export const Experience: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="py-14 sm:py-20 lg:py-24 relative bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="space-y-2 mb-8 sm:mb-10 lg:mb-12"
        >
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Career Pathway</span>
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Professional Engineering Experience
          </h2>
        </motion.div>

        {/* Experience Timeline Card with Scroll-Linked Drawing Line */}
        <div
          ref={timelineRef}
          className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-800 space-y-12"
        >
          {/* Scroll-driven emerald progress rail */}
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-[-2px] top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-emerald-400 via-teal-400 to-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.65)] pointer-events-none"
          />
          {/* Animated vertical energy laser beam traversing the timeline */}
          <div className="absolute left-[-2px] top-0 w-[2px] h-32 bg-gradient-to-b from-transparent via-emerald-400 to-transparent blur-[1px] animate-glow-line-vertical pointer-events-none" />

          {portfolioData.experience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Node Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-2 w-4 h-4 rounded-full bg-emerald-500 border-4 border-slate-100 dark:border-[#070c18] shadow-[0_0_14px_rgba(52,211,153,0.9)] group-hover:scale-125 transition-transform duration-300" />

              <Tilt3DCard maxTilt={5}>
                <div className="rounded-2xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800 p-5 sm:p-8 hover:border-emerald-500/50 hover:bg-white dark:hover:bg-slate-900/90 shadow-xl shadow-slate-900/5 dark:shadow-black/50 transition-all backdrop-blur-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                        {exp.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                        <span className="inline-flex items-center gap-1.5">
                          <Building className="w-4 h-4 shrink-0" />
                          <span>{exp.company}</span>
                        </span>
                        {exp.location && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            <span>{exp.location}</span>
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-800 dark:text-emerald-300 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/30 rounded-full w-fit shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{exp.duration || 'Aug 2025 – Present'}</span>
                      <span className="text-emerald-400 dark:text-emerald-600">·</span>
                      <span>Full-Time</span>
                    </div>
                  </div>

                  {/* Role Description */}
                  <p className="mt-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Key Responsibilities */}
                  <div className="mt-6 space-y-2.5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Key Engineering Contributions:
                    </h4>
                    <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <motion.li
                          key={rIdx}
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: '-20px' }}
                          transition={{ duration: 0.35, delay: rIdx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                          className="flex items-start gap-2.5"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                          <span className="leading-normal">{resp}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology Badges */}
                  <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Technologies &amp; Cloud Tools:</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, tIdx) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.25, delay: Math.min(tIdx * 0.03, 0.35) }}
                          whileHover={{ y: -2, scale: 1.05 }}
                          className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors shadow-2xs group cursor-default"
                        >
                          <TechIcon name={tech} size={14} />
                          <span>{tech}</span>
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
