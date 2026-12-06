import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import { TechIcon } from './TechIcon';
import {
  Code2,
  Cpu,
  Server,
  Cloud,
  Database,
  Terminal,
  Layers,
  Sparkles
} from 'lucide-react';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...portfolioData.skills.map((c) => c.title)];

  const handleSelectCategory = (cat: string) => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try { navigator.vibrate(6); } catch {}
    }
    setSelectedCategory(cat);
  };

  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'Languages & Backend':
      case 'Languages & Frameworks':
        return <Code2 className="w-5 h-5 text-emerald-500" />;
      case 'Generative AI & LLMs':
      case 'AI / Machine Learning':
        return <Cpu className="w-5 h-5 text-emerald-500" />;
      case 'Backend & APIs':
        return <Server className="w-5 h-5 text-emerald-500" />;
      case 'Cloud & DevOps':
        return <Cloud className="w-5 h-5 text-emerald-500" />;
      case 'Databases & Tools':
      case 'Databases':
        return <Database className="w-5 h-5 text-emerald-500" />;
      case 'Other Tools & Platforms':
        return <Terminal className="w-5 h-5 text-emerald-500" />;
      default:
        return <Layers className="w-5 h-5 text-emerald-500" />;
    }
  };

  const filteredCategories =
    selectedCategory === 'All'
      ? portfolioData.skills
      : portfolioData.skills.filter((c) => c.title === selectedCategory);

  return (
    <section id="skills" className="py-14 sm:py-20 lg:py-24 relative bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10 lg:mb-12"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Technical Competencies</span>
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Skills &amp; Engineering Stack
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              Production-hardened technical toolkit with authentic developer tools, backend runtimes, distributed cloud services, and AI architectures.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex overflow-x-auto sm:flex-wrap gap-1.5 p-1.5 bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs backdrop-blur-sm no-scrollbar touch-pan-x max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectCategory(cat)}
                className={`relative px-3 py-2 min-h-[38px] text-xs font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap active:scale-95 touch-manipulation shrink-0 ${
                  selectedCategory === cat
                    ? 'text-slate-950 font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {selectedCategory === cat && (
                  <motion.span
                    layoutId="activeSkillTabPill"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 bg-emerald-500 rounded-lg shadow-md shadow-emerald-500/30"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Skill Groups Grid with 3D Tilt & Balanced 2x2 Layout for Tablet & Desktop */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((group, gIdx) => (
              <motion.div
                key={group.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: gIdx * 0.05 }}
                className="w-full h-full flex flex-col"
              >
                <Tilt3DCard
                  maxTilt={6}
                  containerClassName="w-full h-full flex-1 flex flex-col"
                  className="w-full h-full flex-1 flex flex-col"
                >
                  <div className="min-h-0 md:min-h-[280px] h-full w-full p-5 sm:p-6 rounded-2xl bg-white/90 dark:bg-slate-900/70 border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-white dark:hover:bg-slate-900/90 shadow-xl shadow-slate-900/5 dark:shadow-black/50 transition-all flex flex-col justify-between backdrop-blur-md">
                    <div className="flex-1 flex flex-col min-h-0">
                      <div className="flex items-center gap-3 mb-4 pb-3.5 border-b border-slate-100 dark:border-slate-800/80 shrink-0">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center shadow-xs shrink-0">
                          {getCategoryIcon(group.title)}
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">{group.title}</h3>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">{group.skills.length} core tools</p>
                        </div>
                      </div>

                      {/* Skills badges with staggered entrance & spring hover */}
                      <div className="flex flex-wrap content-start gap-2.5 flex-1 py-1 overflow-y-auto no-scrollbar">
                        {group.skills.map((skill, sIdx) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 10, scale: 0.94 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: '-20px' }}
                            transition={{
                              duration: 0.3,
                              delay: Math.min(sIdx * 0.035, 0.3),
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            whileHover={{ scale: 1.06, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50/90 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:border-emerald-500/60 dark:hover:border-emerald-500/50 hover:bg-white dark:hover:bg-slate-900 shadow-2xs hover:shadow-xs transition-colors cursor-default group touch-manipulation"
                          >
                            <span className="w-4.5 h-4.5 flex items-center justify-center shrink-0 group-hover:scale-115 group-hover:rotate-6 transition-transform">
                              <TechIcon name={skill.name} size={16} />
                            </span>
                            <span className="font-medium tracking-tight">{skill.name}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                      <span className="font-mono text-slate-600 dark:text-slate-400">{group.skills.length} competencies</span>
                      <span className="font-mono text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>production ready</span>
                      </span>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

