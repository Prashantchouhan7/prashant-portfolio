import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import { AnimatedCounter } from './AnimatedCounter';
import { Server, Cpu, Cloud, Database, MapPin, Mail, Phone, Sparkles, Calendar } from 'lucide-react';

export const About: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Server':
        return <Server className="w-5 h-5 text-emerald-400" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-emerald-400" />;
      case 'Cloud':
        return <Cloud className="w-5 h-5 text-emerald-400" />;
      case 'Database':
        return <Database className="w-5 h-5 text-emerald-400" />;
      default:
        return <Server className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="about" className="py-14 sm:py-20 lg:py-24 relative bg-transparent">
      {/* Soft ambient glow */}
      <div className="absolute top-12 left-10 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-emerald-500/10 blur-[56px] sm:blur-[100px] lg:blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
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
            <span>Profile Overview</span>
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Engineering Philosophy &amp; Focus
          </h2>
        </motion.div>

        {/* Narrative & Quick Bio Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-start mb-10 sm:mb-14 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-8 space-y-5 text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg"
          >
            {portfolioData.personal.aboutStory.map((paragraph, idx) => (
              <p key={idx} className="text-pretty">
                {paragraph}
              </p>
            ))}
            <div className="pt-2 text-sm text-slate-500 dark:text-slate-400 flex flex-wrap gap-y-2 gap-x-3 items-center">
              <span className="font-semibold text-slate-800 dark:text-slate-200">Core Focus:</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Multi-Agent RAG (LangGraph &amp; LangChain)</span>
              <span className="text-slate-400 dark:text-slate-700">·</span>
              <span className="text-slate-700 dark:text-slate-300">FastAPI &amp; Flask Backends</span>
              <span className="text-slate-400 dark:text-slate-700">·</span>
              <span className="text-slate-700 dark:text-slate-300">Model Context Protocol (MCP)</span>
              <span className="text-slate-400 dark:text-slate-700">·</span>
              <span className="text-slate-700 dark:text-slate-300">AWS Lambda &amp; SQS Pipelines</span>
              <span className="text-slate-400 dark:text-slate-700">·</span>
              <span className="text-slate-700 dark:text-slate-300">Patchright &amp; Async Crawlers</span>
              <span className="text-slate-400 dark:text-slate-700">·</span>
              <span className="text-slate-700 dark:text-slate-300">PostgreSQL</span>
              <span className="text-slate-400 dark:text-slate-700">·</span>
              <span className="text-slate-700 dark:text-slate-300">Docker &amp; PyPI</span>
            </div>
          </motion.div>

          {/* Quick contact / location info card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4 rounded-2xl bg-white/85 dark:bg-slate-900/70 border border-slate-200/90 dark:border-slate-800 p-6 space-y-4 shadow-xl shadow-slate-900/5 dark:shadow-black/40 backdrop-blur-md"
          >
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wide flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span>Direct Engineering Info</span>
            </h3>
            <div className="space-y-3.5 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Date of Birth</span>
                  <span className="text-slate-800 dark:text-slate-200 font-medium">{portfolioData.personal.birthDate}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Location</span>
                  <span className="text-slate-800 dark:text-slate-200 font-medium">{portfolioData.personal.location}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Email</span>
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors break-all"
                  >
                    {portfolioData.personal.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Phone / WhatsApp</span>
                  <a
                    href={`https://wa.me/916263955541?text=${encodeURIComponent(
                      'Hi Prashant, I came across your portfolio and wanted to connect!'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
                    title="Click to message Prashant on WhatsApp"
                  >
                    {portfolioData.personal.phone}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll-Triggered Engineering Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 mb-8 sm:mb-10 lg:mb-12">
          {[
            { target: 4, suffix: '', label: 'Production Architectures', sub: 'RAG, Serverless, Crawler & MCP' },
            { target: 17, suffix: '', label: 'Normalized DB Tables', sub: 'PostgreSQL UUID upsert schema' },
            { target: 9, suffix: '', label: 'LangGraph Planner Intents', sub: 'Deterministic omnichannel routing' },
            { target: 60, suffix: '/64', label: 'Eval Benchmark Passed', sub: '3.4s median streaming latency' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="p-4 sm:p-5 rounded-2xl bg-white/85 dark:bg-slate-900/65 border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/45 shadow-sm backdrop-blur-md transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400 tracking-tight">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4 Highlight Cards with 3D Tilt Effect & Staggered Motion */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
          {portfolioData.aboutHighlights.map((card, cIdx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: cIdx * 0.08 }}
              className="h-full flex flex-col"
            >
              <Tilt3DCard
                maxTilt={7}
                containerClassName="h-full w-full flex-1 flex flex-col"
                className="h-full w-full flex-1 flex flex-col"
              >
                <div className="group h-full min-h-[250px] p-5 sm:p-6 rounded-2xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-white dark:hover:bg-slate-900/90 shadow-xl shadow-slate-900/5 dark:shadow-black/40 transition-all flex flex-col justify-between backdrop-blur-md">
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
                      {getIcon(card.icon)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  {/* Skill tags */}
                  <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex flex-wrap gap-x-2 gap-y-1">
                    {card.skills.map((skill, sIdx) => (
                      <span key={skill}>
                        <span className="text-slate-700 dark:text-slate-300 font-medium">{skill}</span>
                        {sIdx < card.skills.length - 1 && <span className="text-slate-400 dark:text-slate-600 pl-2">·</span>}
                      </span>
                    ))}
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
