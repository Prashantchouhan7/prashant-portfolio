import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import {
  X,
  ArrowDownToLine,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Award,
  CheckCircle2,
  Code2,
  FileText,
  Layers,
  Smartphone
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const detectTouchOrMobileDevice = (): boolean => {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const isCoarseSmall =
    window.matchMedia?.('(pointer: coarse)').matches && window.innerWidth <= 1024;
  return isIOS || isAndroid || isCoarseSmall;
};

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [isTouchMobile, setIsTouchMobile] = useState<boolean>(() => detectTouchOrMobileDevice());
  const [viewMode, setViewMode] = useState<'pdf' | 'structured'>(() =>
    detectTouchOrMobileDevice() ? 'structured' : 'pdf'
  );

  useEffect(() => {
    const updateDevice = () => {
      const mobile = detectTouchOrMobileDevice();
      setIsTouchMobile(mobile);
    };
    window.addEventListener('resize', updateDevice, { passive: true });
    return () => window.removeEventListener('resize', updateDevice);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 dark:bg-slate-950/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Prashant Chouhan Resume"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="relative w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-7 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:pb-7 shadow-2xl text-left transition-colors overscroll-contain"
          >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 p-2.5 min-h-[44px] min-w-[44px] text-slate-500 hover:text-slate-800 dark:hover:text-slate-100 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer flex items-center justify-center touch-manipulation active:scale-95"
          aria-label="Close resume dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 pr-12 sm:pr-10 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {portfolioData.personal.name}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              {portfolioData.personal.title} | {portfolioData.personal.tagline}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 break-words">
              {portfolioData.personal.location} · {portfolioData.personal.phone} · {portfolioData.personal.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={portfolioData.personal.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold text-emerald-950 dark:text-emerald-200 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/70 dark:hover:bg-emerald-900/70 border border-emerald-300 dark:border-emerald-700/60 rounded-xl transition-all shadow-xs touch-manipulation active:scale-95"
              title="Open Resume PDF in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Open PDF</span>
            </a>

            <a
              href={portfolioData.personal.resumePdfUrl}
              download="Prashant_Chouhan_Resume.pdf"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-all shadow-md shadow-emerald-500/25 shrink-0 touch-manipulation active:scale-95"
            >
              <ArrowDownToLine className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* View Mode Toggle: Interactive Overview vs Authentic PDF Viewer */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 max-w-full overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setViewMode('structured')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg text-xs font-mono font-medium transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
                viewMode === 'structured'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Interactive Overview</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('pdf')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg text-xs font-mono font-medium transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
                viewMode === 'pdf'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Original PDF</span>
            </button>
          </div>

          <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 hidden sm:inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Official Resume · Latest Edition</span>
          </span>
        </div>

        {/* Body based on viewMode */}
        {viewMode === 'pdf' ? (
          <div className="mt-4 space-y-3">
            {isTouchMobile ? (
              /* iOS Safari & Android native PDF viewer card (iframes don't scroll multi-page PDFs on WebKit/mobile) */
              <div className="rounded-2xl border border-emerald-500/30 bg-slate-50 dark:bg-slate-950/90 p-6 sm:p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Native PDF Viewer Recommended on Mobile &amp; Tablet
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    iOS Safari and Android browsers render multi-page PDFs clearest in your device's native viewer. Open directly or browse the crisp Interactive Overview tab.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 pt-1">
                  <a
                    href={portfolioData.personal.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl shadow-md shadow-emerald-500/25 transition-all active:scale-95 touch-manipulation"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Native PDF Viewer</span>
                  </a>
                  <a
                    href={portfolioData.personal.resumePdfUrl}
                    download="Prashant_Chouhan_Resume.pdf"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl transition-all active:scale-95 touch-manipulation"
                  >
                    <ArrowDownToLine className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Download PDF File</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 shadow-inner">
                <iframe
                  src={`${portfolioData.personal.resumePdfUrl}#view=FitH`}
                  title="Prashant Chouhan Resume PDF"
                  className="w-full h-[66vh] border-0 bg-white"
                />
              </div>
            )}
          </div>
        ) : (
          <div className="py-5 space-y-6 text-sm">
            {/* Summary */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Professional Summary
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-xs sm:text-sm">
                {portfolioData.personal.summary}
              </p>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-slate-900 dark:text-white font-bold">Professional Experience</span>
              </h3>
              {portfolioData.experience.map((exp) => (
                <div key={exp.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 shadow-2xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">{exp.role}</span>
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">{exp.company} · {exp.location}</span>
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 w-fit">
                      {exp.duration}
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-slate-900 dark:text-white font-bold">Featured Projects</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {portfolioData.projects.map((proj) => (
                  <div key={proj.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <div className="font-bold text-xs text-slate-900 dark:text-white">{proj.title}</div>
                    <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">{proj.subtitle}</div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{proj.highlight}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Skills */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-slate-900 dark:text-white font-bold">Skills &amp; Technologies</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {portfolioData.skills.map((cat, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{cat.title}</span>
                    <div className="flex flex-wrap gap-1">
                      {cat.skills.map((s) => (
                        <span key={s.name} className="px-2 py-0.5 rounded text-[11px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-mono">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-slate-900 dark:text-white font-bold">Education</span>
                </h3>
                {portfolioData.education.map((edu) => (
                  <div key={edu.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
                    <div className="font-bold text-slate-900 dark:text-white">{edu.degree}</div>
                    <div className="text-emerald-600 dark:text-emerald-400 font-medium">{edu.specialization}</div>
                    <div className="text-slate-500 dark:text-slate-400">{edu.institution}</div>
                    <div className="text-slate-500 dark:text-slate-400 font-mono text-[11px] pt-1">
                      {edu.duration} · CGPA: {edu.cgpa}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-slate-900 dark:text-white font-bold">Certifications &amp; Activities</span>
                </h3>
                <div className="space-y-2">
                  {portfolioData.certifications.map((c) => (
                    <div key={c.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                      <div className="text-slate-900 dark:text-white font-medium">{c.title}</div>
                      {c.achievement && <div className="text-emerald-600 dark:text-emerald-400 font-semibold text-[11px] mt-0.5">{c.achievement}</div>}
                    </div>
                  ))}
                  {portfolioData.trainings.map((t) => (
                    <div key={t.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                      <div className="text-slate-900 dark:text-white font-medium">{t.title}</div>
                      <div className="text-slate-500 dark:text-slate-400 text-[11px]">{t.organization}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer actions */}
        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-medium">
            {portfolioData.personal.email}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 min-h-[40px] text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors cursor-pointer touch-manipulation active:scale-95"
            >
              Close
            </button>
            <a
              href={portfolioData.personal.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold text-emerald-900 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/70 hover:bg-emerald-100 dark:hover:bg-emerald-900/70 border border-emerald-300 dark:border-emerald-700/60 rounded-xl transition-colors shadow-2xs touch-manipulation active:scale-95"
            >
              <ExternalLink className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Open PDF</span>
            </a>
            <a
              href={portfolioData.personal.resumePdfUrl}
              download="Prashant_Chouhan_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-colors shadow-sm touch-manipulation active:scale-95"
            >
              <ArrowDownToLine className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
