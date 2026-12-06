import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Github, Linkedin, Menu, X, ArrowDownToLine, FileText, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { BulbThemeToggle } from './BulbThemeToggle';

interface NavbarProps {
  onOpenResumeModal?: () => void;
  onOpenChat?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal, onOpenChat }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'education', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try { navigator.vibrate(6); } catch {}
    }
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 shadow-md shadow-slate-900/5 dark:shadow-black/40 pb-3 pt-[calc(0.75rem+env(safe-area-inset-top,0px))]'
          : 'bg-transparent pb-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] sm:pb-5 sm:pt-[calc(1.25rem+env(safe-area-inset-top,0px))]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* Logo wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-2 sm:gap-2.5 group min-w-0"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.8)] group-hover:scale-125 transition-transform shrink-0" />
            <span className="font-semibold tracking-tight truncate max-w-[140px] sm:max-w-none">{portfolioData.personal.name}</span>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400/80 hidden sm:inline shrink-0">.dev</span>
          </a>

          {/* Clean text navigation links on desktop (lg: 1024px and above) */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-6 text-sm font-medium shrink-0">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`transition-colors relative py-1 px-1.5 text-xs tracking-wide shrink-0 ${
                    isActive
                      ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute bottom-0 left-1 right-1 h-0.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions & Social Links - Visible on desktop lg+ */}
          <div className="hidden lg:flex items-center gap-2 lg:gap-2.5 ml-auto lg:ml-4 xl:ml-6 pl-2 lg:pl-4 border-l border-slate-200/80 dark:border-slate-800/80 shrink-0">
            {/* Social links visible on wide desktop xl+ */}
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="hidden xl:inline-flex p-2 text-slate-600 hover:text-emerald-600 bg-white hover:bg-slate-100 dark:text-slate-400 dark:hover:text-emerald-400 dark:bg-slate-900 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-slate-800 shadow-xs"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="hidden xl:inline-flex p-2 text-slate-600 hover:text-emerald-600 bg-white hover:bg-slate-100 dark:text-slate-400 dark:hover:text-emerald-400 dark:bg-slate-900 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-slate-800 shadow-xs"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            {/* AI button */}
            {onOpenChat && (
              <motion.button
                type="button"
                onClick={onOpenChat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-950/70 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-500/40 rounded-lg transition-all shadow-xs cursor-pointer group active:scale-95"
                title="Chat with AI"
              >
                <motion.span
                  animate={{ rotate: [0, -12, 12, 0], scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 3.2, repeatDelay: 1.8 }}
                  className="text-sm select-none inline-block group-hover:scale-125 transition-transform"
                >
                  🤖
                </motion.span>
                <span className="font-extrabold tracking-wide">AI</span>
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
              </motion.button>
            )}

            {/* Resume Preview Modal */}
            {onOpenResumeModal && (
              <button
                type="button"
                onClick={onOpenResumeModal}
                className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-emerald-700 bg-white hover:bg-slate-50 dark:text-slate-300 dark:hover:text-emerald-300 dark:bg-slate-900 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg transition-all shadow-xs cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>View CV</span>
              </button>
            )}

            {/* Resume Download */}
            <a
              href={portfolioData.personal.resumePdfUrl}
              download="Prashant_Chouhan_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-all shadow-sm hover:shadow-md hover:shadow-emerald-500/25"
            >
              <ArrowDownToLine className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            {/* Bulb Icon Theme Toggle */}
            <BulbThemeToggle />
          </div>

          {/* Mobile & Tablet Header Controls (Visible below lg: 1024px) */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Quick AI button for tablets & mobile */}
            {onOpenChat && (
              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[44px] text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/40 rounded-xl touch-manipulation active:scale-95 shadow-2xs"
                title="Chat with AI"
                aria-label="Open AI Chat Assistant"
              >
                <span className="text-sm select-none">🤖</span>
                <span className="font-extrabold hidden sm:inline">AI</span>
              </button>
            )}

            {/* Compact Bulb Icon Toggle */}
            <BulbThemeToggle compact />

            <a
              href={portfolioData.personal.resumePdfUrl}
              download="Prashant_Chouhan_Resume.pdf"
              className="px-3 py-2 min-h-[44px] text-xs font-bold text-emerald-950 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-700/60 rounded-xl flex items-center justify-center gap-1.5 shadow-xs active:scale-95 touch-manipulation"
              aria-label="Download Resume"
              title="Download Resume"
            >
              <ArrowDownToLine className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 min-h-[44px] min-w-[44px] text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none cursor-pointer flex items-center justify-center active:scale-95 touch-manipulation"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-emerald-500" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer & Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop for outside tap dismissal on Android & tablets */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 top-[60px] bg-slate-950/70 backdrop-blur-sm z-40 lg:hidden touch-manipulation"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: 'spring', damping: 28, stiffness: 350 }}
              className="relative z-50 lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl px-4 sm:px-6 pt-3 pb-6 space-y-3.5 shadow-2xl max-h-[calc(100dvh-4rem)] overflow-y-auto no-scrollbar overscroll-contain"
            >
              <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.substring(1);
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`px-3.5 py-2.5 min-h-[44px] text-sm font-semibold rounded-xl transition-colors flex items-center justify-between touch-manipulation ${
                        isActive
                          ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50'
                          : 'text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <a
                    href={portfolioData.personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 min-h-[44px] min-w-[44px] text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center touch-manipulation active:scale-95"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={portfolioData.personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 min-h-[44px] min-w-[44px] text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center touch-manipulation active:scale-95"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {onOpenChat && (
                    <button
                      type="button"
                      onClick={() => { setMobileMenuOpen(false); onOpenChat(); }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/40 rounded-xl touch-manipulation active:scale-95 transition-transform"
                    >
                      <span className="text-sm select-none">🤖</span>
                      <span className="font-extrabold tracking-wide">AI</span>
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
                    </button>
                  )}
                  {onOpenResumeModal && (
                    <button
                      type="button"
                      onClick={() => { setMobileMenuOpen(false); onOpenResumeModal(); }}
                      className="px-3 py-2 min-h-[44px] text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:text-emerald-600 dark:hover:text-emerald-400 touch-manipulation active:scale-95"
                    >
                      View CV
                    </button>
                  )}
                  <a
                    href={portfolioData.personal.resumePdfUrl}
                    download="Prashant_Chouhan_Resume.pdf"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] text-xs font-bold text-slate-950 bg-emerald-400 rounded-xl shadow-xs touch-manipulation active:scale-95"
                  >
                    <ArrowDownToLine className="w-3.5 h-3.5" />
                    <span>Resume</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
