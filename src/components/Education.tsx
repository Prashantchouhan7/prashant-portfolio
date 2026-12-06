import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import {
  GraduationCap,
  Award,
  Trophy,
  Calendar,
  MapPin,
  Cloud,
  CheckCircle2,
  Sparkles,
  BookOpen
} from 'lucide-react';

type CredentialCategory = 'All' | 'Degree' | 'Certifications' | 'Hackathon & Training';

interface UnifiedCredential {
  id: string;
  category: 'Degree' | 'Certifications' | 'Hackathon & Training';
  categoryLabel: string;
  badgeLabel: string;
  icon: 'grad' | 'award' | 'cloud' | 'trophy';
  title: string;
  subtitle: string;
  organization: string;
  location?: string;
  description: string;
  tags: string[];
  footerLabel: string;
  footerValue: string;
}

export const Education: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CredentialCategory>('All');

  const credentials: UnifiedCredential[] = [
    {
      id: 'btech-cdgi',
      category: 'Degree',
      categoryLabel: 'Formal Degree',
      badgeLabel: portfolioData.education[0]?.duration || '2021 – 2025',
      icon: 'grad',
      title: portfolioData.education[0]?.degree || 'Bachelor of Technology',
      subtitle: portfolioData.education[0]?.specialization || 'Artificial Intelligence & Data Science',
      organization: portfolioData.education[0]?.institution || 'Chameli Devi Group of Institutions',
      location: portfolioData.education[0]?.location || 'Indore, Madhya Pradesh',
      description:
        'Four-year comprehensive engineering program with in-depth focus on artificial intelligence, algorithmic design, machine learning pipelines, distributed databases, and cloud software engineering.',
      tags: ['AI & Data Science', 'Algorithms', 'Distributed Databases', 'Python Computing'],
      footerLabel: 'Cumulative Grade Point Average',
      footerValue: `CGPA: ${portfolioData.education[0]?.cgpa || '7.12'}`
    },
    {
      id: 'nptel-python',
      category: 'Certifications',
      categoryLabel: 'National Certification',
      badgeLabel: portfolioData.certifications[0]?.achievement || 'Elite + Silver',
      icon: 'award',
      title: portfolioData.certifications[0]?.title || 'Python for Data Science',
      subtitle: portfolioData.certifications[0]?.issuer || 'NPTEL — IIT Madras',
      organization: 'Ministry of Education, Govt. of India',
      description:
        portfolioData.certifications[0]?.description ||
        'Comprehensive mastery in Python programming, scientific computing libraries (NumPy, Pandas), algorithmic data structures, and statistical evaluation.',
      tags: ['Scientific Python', 'NumPy & Pandas', 'Data Modeling', 'Algorithmic DS'],
      footerLabel: 'Credential Grade Status',
      footerValue: 'Elite + Silver Certified'
    },
    {
      id: 'aws-cloud',
      category: 'Certifications',
      categoryLabel: 'Cloud Accreditation',
      badgeLabel: portfolioData.certifications[1]?.achievement || 'Certified Graduate',
      icon: 'cloud',
      title: portfolioData.certifications[1]?.title || 'Cloud Foundations',
      subtitle: portfolioData.certifications[1]?.issuer || 'AWS Academy',
      organization: 'Amazon Web Services Training & Certification',
      description:
        portfolioData.certifications[1]?.description ||
        'Foundational expertise covering AWS core compute, storage, security, architecture principles, cloud economics, serverless Lambda, and managed cloud services.',
      tags: ['AWS Compute & EC2', 'Amazon S3 & SQS', 'Lambda Serverless', 'Cloud Security'],
      footerLabel: 'Industry Accreditation',
      footerValue: 'AWS Academy Graduate'
    },
    {
      id: 'hackwave-training',
      category: 'Hackathon & Training',
      categoryLabel: 'Hackathon & Training',
      badgeLabel: '36-Hour Sprint',
      icon: 'trophy',
      title: portfolioData.hackathon?.title || 'Hackwave — 36 Hours Hackathon',
      subtitle: 'Backend Prototyping & System Architecture',
      organization: portfolioData.hackathon?.organization || 'Chameli Devi Group of Institutions',
      description:
        'Engineered rapid prototype backend systems during an intensive 36-hour sprint. Complemented by intensive DSA Training and National Conference on Intelligent Systems (NCIS).',
      tags: ['36h Rapid Sprint', 'DSA Training', 'NCIS Conference', 'Backend Prototyping'],
      footerLabel: 'Sprint Status & Training',
      footerValue: 'Participant & DSA Certified'
    }
  ];

  const categories: CredentialCategory[] = ['All', 'Degree', 'Certifications', 'Hackathon & Training'];

  const filteredCredentials =
    selectedCategory === 'All'
      ? credentials
      : credentials.filter((c) => c.category === selectedCategory);

  const getCredentialIcon = (icon: UnifiedCredential['icon']) => {
    switch (icon) {
      case 'grad':
        return <GraduationCap className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'award':
        return <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'cloud':
        return <Cloud className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'trophy':
        return <Trophy className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  return (
    <section id="education" className="py-14 sm:py-20 lg:py-24 relative bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Category Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10 lg:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="space-y-2 text-left"
          >
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Academic &amp; Certifications</span>
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Education, Certifications &amp; Training
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              Verified degrees, industry cloud credentials, competitive national hackathons, and technical specialization programs.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <div className="flex overflow-x-auto sm:flex-wrap gap-1.5 p-1.5 bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs backdrop-blur-sm no-scrollbar touch-pan-x max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
                    try { navigator.vibrate(6); } catch {}
                  }
                  setSelectedCategory(cat);
                }}
                className={`relative px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap active:scale-95 touch-manipulation shrink-0 ${
                  selectedCategory === cat
                    ? 'text-slate-950 font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {selectedCategory === cat && (
                  <motion.span
                    layoutId="activeEducationFilterPill"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 bg-emerald-500 rounded-lg shadow-md shadow-emerald-500/30"
                  />
                )}
                <span className="relative z-10">
                  {cat === 'All' ? 'All Credentials (4)' : cat}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Equal-Sized Credentials Grid with 3D Tilt */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredCredentials.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="w-full h-full flex flex-col"
              >
                <Tilt3DCard
                  maxTilt={6}
                  containerClassName="w-full h-full flex-1 flex flex-col"
                  className="w-full h-full flex-1 flex flex-col"
                >
                  <div className="min-h-0 md:min-h-[390px] h-full w-full p-5 sm:p-7 rounded-2xl bg-white/90 dark:bg-slate-900/70 border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-white dark:hover:bg-slate-900/90 shadow-xl shadow-slate-900/5 dark:shadow-black/50 transition-all flex flex-col justify-between backdrop-blur-md">
                    {/* Upper Header Segment */}
                    <div className="flex-1 flex flex-col min-h-0">
                      {/* Top Pill Meta Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800/80 shrink-0">
                        <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          {item.categoryLabel}
                        </span>
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 text-[11px] font-mono text-slate-700 dark:text-slate-300">
                          {item.icon === 'grad' && <Calendar className="w-3 h-3 text-emerald-500" />}
                          {item.icon === 'award' && <Award className="w-3 h-3 text-emerald-500" />}
                          {item.icon === 'cloud' && <Cloud className="w-3 h-3 text-emerald-500" />}
                          {item.icon === 'trophy' && <Trophy className="w-3 h-3 text-emerald-500" />}
                          <span>{item.badgeLabel}</span>
                        </div>
                      </div>

                      {/* Icon + Title + Issuer */}
                      <div className="flex items-start gap-3.5 mb-3 shrink-0">
                        <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center shadow-xs shrink-0 mt-0.5">
                          {getCredentialIcon(item.icon)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug break-words">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5 break-words">
                            {item.subtitle}
                          </p>
                          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {item.location ? (
                              <>
                                <MapPin className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                <span className="truncate">{item.organization} • {item.location}</span>
                              </>
                            ) : (
                              <>
                                <BookOpen className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                <span className="truncate">{item.organization}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Description Body */}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed py-1 line-clamp-3">
                        {item.description}
                      </p>

                      {/* Tags Pill Row */}
                      <div className="flex flex-wrap content-start gap-1.5 pt-2 pb-1">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Metadata Footer with Equal Baseline */}
                    <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {item.footerLabel}
                      </span>
                      <div className="px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 font-mono font-bold text-xs shadow-xs">
                        {item.footerValue}
                      </div>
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

