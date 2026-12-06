import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData, ProjectItem } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import { TechIcon } from './TechIcon';
import {
  Github,
  CheckCircle2,
  X,
  Play,
  ArrowRight,
  ExternalLink,
  Database,
  Cloud,
  FileCode,
  Layers,
  Sparkles,
  Server,
  Cpu,
  Search,
  RotateCcw,
  Check,
  ShieldCheck,
  Radio,
  Globe
} from 'lucide-react';

export type CategoryFilter = 'All' | 'AI/LLM' | 'Backend' | 'Cloud';

interface CategoryOption {
  id: CategoryFilter;
  label: string;
  icon: React.FC<{ className?: string }>;
  description: string;
}

const CATEGORIES: CategoryOption[] = [
  { id: 'All', label: 'All Projects', icon: Layers, description: 'Complete engineering portfolio' },
  { id: 'AI/LLM', label: 'AI / LLM', icon: Cpu, description: 'Agents, MCP & LLM workflows' },
  { id: 'Backend', label: 'Backend', icon: Server, description: 'Flask, REST APIs & databases' },
  { id: 'Cloud', label: 'Cloud', icon: Cloud, description: 'AWS Lambda, SQS, S3 & Docker' },
];

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [simulatingPipeline, setSimulatingPipeline] = useState(false);
  const [activePipelineStep, setActivePipelineStep] = useState<number>(-1);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const renderFeatureText = (text: string) => {
    if (text.includes('(GitHub)')) {
      const lower = text.toLowerCase();
      // Map specifically to the exact GitHub links from the resume's project section
      const isMcpServer =
        lower.includes('mcp server') || lower.includes('mcp client') || lower.includes('docuprox mcp');
      const isPythonPackage =
        lower.includes('python package') || lower.includes('docuprox api') || lower.includes('template configurations');

      const targetUrl = isMcpServer
        ? 'https://github.com/docuprox/docuprox-mcp'
        : isPythonPackage
        ? 'https://github.com/docuprox/docuprox-python-lib'
        : 'https://github.com/Prashantchouhan09';

      const repoTitle = isMcpServer
        ? 'View docuprox-mcp repository on GitHub'
        : isPythonPackage
        ? 'View docuprox-python-lib repository on GitHub'
        : 'View on GitHub';

      const parts = text.split('(GitHub)');
      return (
        <span className="leading-relaxed">
          {parts[0]}
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 font-mono font-bold hover:underline mx-1 cursor-pointer align-baseline"
            title={repoTitle}
          >
            <Github className="w-3 h-3 inline" />
            <span>GitHub</span>
            <ExternalLink className="w-2.5 h-2.5 inline" />
          </a>
          {parts[1]}
        </span>
      );
    }
    return <span>{text}</span>;
  };

  // Compute counts per category
  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      'All': portfolioData.projects.length,
      'AI/LLM': 0,
      'Backend': 0,
      'Cloud': 0,
    };
    portfolioData.projects.forEach((p) => {
      p.categories.forEach((cat) => {
        if (cat in counts) {
          counts[cat as CategoryFilter] += 1;
        }
      });
    });
    return counts;
  }, []);

  // Filter projects by active category and search query
  const filteredProjects = useMemo(() => {
    return portfolioData.projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.categories.includes(selectedCategory);

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        query === '' ||
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Determine flagship project:
  // If Cloud is selected, prefer DocuProx.
  // If Backend is selected, showcase Distributed Pharmaceutical Data Crawler.
  // Otherwise default to BitMed AI Assistant or first item.
  const flagshipProject = useMemo(() => {
    if (filteredProjects.length === 0) return null;
    if (selectedCategory === 'Cloud') {
      return filteredProjects.find((p) => p.id === 'docuprox') || filteredProjects[0];
    }
    if (selectedCategory === 'Backend') {
      return filteredProjects.find((p) => p.id === 'pharma-crawler') || filteredProjects[0];
    }
    return (
      filteredProjects.find((p) => p.id === 'bitmed') ||
      filteredProjects.find((p) => p.id === 'pharma-crawler') ||
      filteredProjects.find((p) => p.id === 'postgres-mcp') ||
      filteredProjects.find((p) => p.id === 'docuprox') ||
      filteredProjects[0]
    );
  }, [filteredProjects, selectedCategory]);

  // Projects to display in the secondary grid (excluding the flagship if one is shown)
  const secondaryProjects = useMemo(() => {
    if (!flagshipProject) return [];
    return filteredProjects.filter((p) => p.id !== flagshipProject.id);
  }, [filteredProjects, flagshipProject]);

  const triggerSimulation = () => {
    if (simulatingPipeline) return;
    setSimulatingPipeline(true);
    setActivePipelineStep(0);

    const steps = [0, 1, 2, 3];
    steps.forEach((step, index) => {
      setTimeout(() => {
        setActivePipelineStep(step);
        if (index === steps.length - 1) {
          setTimeout(() => {
            setSimulatingPipeline(false);
          }, 1200);
        }
      }, (index + 1) * 850);
    });
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'AI/LLM':
        return 'bg-purple-50 dark:bg-purple-950/70 border-purple-200 dark:border-purple-500/40 text-purple-700 dark:text-purple-300';
      case 'Cloud':
        return 'bg-sky-50 dark:bg-sky-950/70 border-sky-200 dark:border-sky-500/40 text-sky-700 dark:text-sky-300';
      case 'Backend':
      default:
        return 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-200 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300';
    }
  };

  const getProjectIcon = (project: ProjectItem) => {
    if (project.id === 'bitmed') {
      return <Cpu className="w-5 h-5 text-emerald-400" />;
    }
    if (project.id === 'pharma-crawler') {
      return <Globe className="w-5 h-5 text-sky-400" />;
    }
    if (project.categories.includes('AI/LLM') || project.id === 'postgres-mcp') {
      return <Cpu className="w-5 h-5 text-purple-400" />;
    }
    if (project.id === 'docuprox-package') {
      return <FileCode className="w-5 h-5 text-emerald-400" />;
    }
    if (project.categories.includes('Cloud')) {
      return <Cloud className="w-5 h-5 text-sky-400" />;
    }
    return <Server className="w-5 h-5 text-emerald-400" />;
  };

  const getProjectGlowColor = (project: ProjectItem) => {
    if (project.id === 'bitmed') {
      return 'rgba(16, 185, 129, 0.28)';
    }
    if (project.id === 'pharma-crawler') {
      return 'rgba(14, 165, 233, 0.26)';
    }
    if (project.categories.includes('AI/LLM') || project.id === 'postgres-mcp') {
      return 'rgba(168, 85, 247, 0.24)';
    }
    if (project.categories.includes('Cloud')) {
      return 'rgba(56, 189, 248, 0.22)';
    }
    return 'rgba(16, 185, 129, 0.22)';
  };

  const isBitMedFlagship = flagshipProject?.id === 'bitmed';
  const isDocuProxFlagship = flagshipProject?.id === 'docuprox';
  const isPostgresMCPFlagship = flagshipProject?.id === 'postgres-mcp';
  const isPharmaCrawlerFlagship = flagshipProject?.id === 'pharma-crawler';

  return (
    <section id="projects" className="py-14 sm:py-20 lg:py-24 relative bg-transparent">
      {/* Soft ambient background glow (GPU-friendly on mobile) */}
      <div className="absolute top-1/4 right-0 w-[260px] sm:w-[400px] lg:w-[500px] h-[260px] sm:h-[400px] lg:h-[500px] bg-emerald-500/10 blur-[56px] sm:blur-[110px] lg:blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[240px] sm:w-[340px] lg:w-[400px] h-[240px] sm:h-[340px] lg:h-[400px] bg-sky-500/10 blur-[56px] sm:blur-[100px] lg:blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 mb-8 sm:mb-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Portfolio Work</span>
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-1">
                Featured Engineering Projects
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Production Architectures &amp; Open Source</span>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            Real-world backend architectures, Model Context Protocol (MCP) integrations, autonomous AI agents, and asynchronous serverless workflows.
          </p>
        </motion.div>

        {/* Open Source Repositories Banner from Resume */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-emerald-50/90 via-white/95 to-sky-50/90 dark:from-emerald-500/10 dark:via-slate-900/70 dark:to-purple-500/10 border border-emerald-300/70 dark:border-emerald-500/25 shadow-sm backdrop-blur-md"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <Github className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Open Source Projects on GitHub
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-mono font-bold">
                    From Resume
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Direct GitHub links to the open-source projects featured in the resume's projects section:
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              <a
                href="https://github.com/docuprox/docuprox-python-lib"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 transition-colors shadow-2xs group"
                title="DocuProx Python Package on GitHub (docuprox/docuprox-python-lib)"
              >
                <FileCode className="w-3.5 h-3.5 text-emerald-500" />
                <span>DocuProx Package (GitHub)</span>
                <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-emerald-500" />
              </a>

              <a
                href="https://github.com/docuprox/docuprox-mcp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 transition-colors shadow-2xs group"
                title="DocuProx MCP Server on GitHub (docuprox/docuprox-mcp)"
              >
                <Radio className="w-3.5 h-3.5 text-sky-500" />
                <span>DocuProx MCP Server (GitHub)</span>
                <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-sky-500" />
              </a>

              <a
                href="https://github.com/Prashantchouhan09"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors shadow-sm"
                title="View Prashant's GitHub Profile"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Profile</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Category Filter Controls */}
        <div className="mb-10 p-2 sm:p-2.5 rounded-2xl bg-white/85 dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800/90 shadow-xl shadow-slate-900/5 dark:shadow-black/60 backdrop-blur-md">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            {/* Category Filter Tabs */}
            <div className="flex overflow-x-auto sm:flex-wrap items-center gap-1.5 sm:gap-2 no-scrollbar touch-pan-x" role="tablist" aria-label="Project categories">
              {CATEGORIES.map((cat) => {
                const IconComponent = cat.icon;
                const isActive = selectedCategory === cat.id;
                const count = categoryCounts[cat.id];

                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
                        try { navigator.vibrate(6); } catch {}
                      }
                      setSelectedCategory(cat.id);
                    }}
                    className={`group relative flex items-center gap-2 px-3 sm:px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-medium transition-all cursor-pointer shrink-0 active:scale-95 touch-manipulation ${
                      isActive
                        ? 'text-slate-950 font-bold'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectCategoryPill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 bg-emerald-500 rounded-xl shadow-md shadow-emerald-500/25 border border-emerald-400"
                      />
                    )}
                    <IconComponent
                      className={`relative z-10 w-3.5 h-3.5 transition-colors ${
                        isActive ? 'text-slate-950' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                      }`}
                    />
                    <span className="relative z-10">{cat.label}</span>
                    <span
                      className={`relative z-10 px-1.5 py-0.5 rounded-full text-[10px] font-mono transition-colors ${
                        isActive
                          ? 'bg-emerald-600 text-white font-bold'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-300'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Keyword Search & Filter Feedback */}
            <div className="flex items-center gap-2 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by tech or keyword..."
                  className="w-full pl-8.5 pr-9 py-2 sm:py-1.5 min-h-[44px] sm:min-h-[36px] text-base sm:text-xs text-slate-900 dark:text-slate-200 placeholder-slate-400 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-hidden focus:border-emerald-500 transition-colors touch-manipulation"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer touch-manipulation"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  </button>
                )}
              </div>

              {(selectedCategory !== 'All' || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  title="Reset all filters"
                  className="p-1.5 text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer shrink-0"
                  aria-label="Reset all filters"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Active Filter Status Line */}
          <div className="mt-2.5 pt-2.5 border-t border-slate-200 dark:border-slate-800/60 px-1 flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                {filteredProjects.length}
              </span>
              <span>
                {filteredProjects.length === 1 ? 'work sample' : 'work samples'} matching:
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {selectedCategory === 'All' ? 'All Categories' : selectedCategory}
              </span>
              {searchQuery && (
                <span className="text-slate-500 dark:text-slate-400">
                  containing "<span className="text-emerald-600 dark:text-emerald-300 font-mono">{searchQuery}</span>"
                </span>
              )}
            </div>

            <div className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
              Interactive architecture diagrams &amp; verifiable code samples
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 px-4 rounded-2xl bg-white/80 dark:bg-slate-900/40 border border-dashed border-slate-300 dark:border-slate-800 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center mx-auto text-slate-500 dark:text-slate-400">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">No projects found</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                No work sample matches your filter "{selectedCategory}" and search "{searchQuery}".
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Featured Showcase: Dynamically adapts to active category */}
        <AnimatePresence mode="wait">
          {flagshipProject && (
            <motion.div
              key={flagshipProject.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="mb-12"
            >
              <Tilt3DCard
                maxTilt={3.5}
                scaleOnHover={1.008}
                glowColor={isPostgresMCPFlagship ? 'rgba(168, 85, 247, 0.25)' : 'rgba(16, 185, 129, 0.22)'}
              >
                <div
                  style={{ transformStyle: 'preserve-3d' }}
                  className="rounded-2xl bg-white/90 dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800 p-4 sm:p-7 lg:p-10 relative overflow-hidden shadow-2xl shadow-slate-900/5 dark:shadow-black/70 backdrop-blur-md"
                >
                  {/* Corner ambient glow */}
                  <div
                    className={`absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl pointer-events-none ${
                      isPostgresMCPFlagship ? 'bg-purple-500/10 dark:bg-purple-500/15' : 'bg-emerald-500/10 dark:bg-emerald-500/15'
                    }`}
                  />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                        isPostgresMCPFlagship
                          ? 'bg-purple-50 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-500/40 text-purple-700 dark:text-purple-300'
                          : isBitMedFlagship
                          ? 'bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-500/50 text-emerald-800 dark:text-emerald-300'
                          : 'bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>
                        {isBitMedFlagship
                          ? 'Multi-Agent RAG Architecture Showcase'
                          : isPharmaCrawlerFlagship
                          ? 'Distributed Async Crawler Showcase'
                          : isPostgresMCPFlagship
                          ? 'AI & MCP Architecture Showcase'
                          : 'Flagship Architecture Showcase'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {flagshipProject.isOpenSource && (
                        <a
                          href={flagshipProject.githubUrl || portfolioData.personal.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                        >
                          <Github className="w-3 h-3" />
                          <span>Open Source</span>
                        </a>
                      )}
                      {flagshipProject.categories.map((c) => (
                        <span
                          key={c}
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${getCategoryBadgeClass(c)}`}
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                      {flagshipProject.title}
                    </h3>
                    <p
                      className={`text-sm font-semibold mt-1 ${
                        isPostgresMCPFlagship ? 'text-purple-600 dark:text-purple-400' : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {flagshipProject.subtitle}
                    </p>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                    {flagshipProject.description}
                  </p>

                  {/* Highlights / Features List with Interactive GitHub Links */}
                  {flagshipProject.features && (
                    <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                      {flagshipProject.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              feat.includes('(GitHub)')
                                ? 'text-emerald-500 animate-pulse'
                                : isPostgresMCPFlagship
                                ? 'text-purple-600 dark:text-purple-400'
                                : 'text-emerald-600 dark:text-emerald-400'
                            }`}
                          />
                          <div className="flex-1">{renderFeatureText(feat)}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Technologies */}
                  <div className="pt-1 flex flex-wrap gap-1.5 sm:gap-2">
                    {flagshipProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg shadow-2xs hover:border-emerald-500/40 transition-colors"
                      >
                        <TechIcon name={tech} size={14} />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div
                    style={{ transform: 'translateZ(16px)', transformStyle: 'preserve-3d' }}
                    className="pt-4 flex flex-wrap items-center gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(flagshipProject)}
                      className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer shadow-md ${
                        isPostgresMCPFlagship
                          ? 'text-slate-950 bg-purple-400 hover:bg-purple-300 shadow-purple-500/25'
                          : 'text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-emerald-500/25'
                      }`}
                    >
                      View Architecture Specs
                    </button>

                    {(isDocuProxFlagship || isPostgresMCPFlagship || isBitMedFlagship || isPharmaCrawlerFlagship) && (
                      <button
                        type="button"
                        onClick={triggerSimulation}
                        disabled={simulatingPipeline}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-xs font-semibold text-slate-200 hover:text-white bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-lg transition-colors cursor-pointer shadow-xs active:scale-95 touch-manipulation"
                      >
                        <Play
                          className={`w-3.5 h-3.5 ${
                            isPostgresMCPFlagship
                              ? 'text-purple-400'
                              : isPharmaCrawlerFlagship
                              ? 'text-sky-400'
                              : 'text-emerald-400'
                          } ${simulatingPipeline ? 'animate-spin' : ''}`}
                        />
                        <span>
                          {simulatingPipeline
                            ? 'Executing Flow...'
                            : isBitMedFlagship
                            ? 'Simulate Multi-Agent RAG Flow'
                            : isPharmaCrawlerFlagship
                            ? 'Simulate Distributed Crawl'
                            : isPostgresMCPFlagship
                            ? 'Simulate MCP Protocol Query'
                            : 'Simulate Async Pipeline'}
                        </span>
                      </button>
                    )}

                    {flagshipProject.isOpenSource && (
                      flagshipProject.openSourceLinks && flagshipProject.openSourceLinks.length > 0 ? (
                        flagshipProject.openSourceLinks.map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-950 dark:text-emerald-200 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/70 dark:hover:bg-emerald-900/70 border border-emerald-300 dark:border-emerald-700/60 rounded-lg transition-all shadow-xs"
                            title={`View ${link.label} on GitHub`}
                          >
                            <Github className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span>{link.label}</span>
                            <ExternalLink className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                          </a>
                        ))
                      ) : flagshipProject.githubUrl ? (
                        <a
                          href={flagshipProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-all shadow-xs"
                          title="View open source repository on GitHub"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Open Source on GitHub</span>
                        </a>
                      ) : null
                    )}
                  </div>
                </div>

                {/* Architecture Flow Diagram */}
                <div className="lg:col-span-6 rounded-xl bg-slate-950/90 border border-slate-800 p-4 sm:p-5 lg:p-6 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
                    <span className="font-semibold text-slate-200 flex items-center gap-2">
                      {isBitMedFlagship ? (
                        <Cpu className="w-4 h-4 text-emerald-400" />
                      ) : isPharmaCrawlerFlagship ? (
                        <Globe className="w-4 h-4 text-sky-400" />
                      ) : isPostgresMCPFlagship ? (
                        <Cpu className="w-4 h-4 text-purple-400" />
                      ) : (
                        <Server className="w-4 h-4 text-emerald-400" />
                      )}
                      <span>
                        {isBitMedFlagship
                          ? 'LangGraph Multi-Agent RAG Flow'
                          : isPharmaCrawlerFlagship
                          ? 'Distributed Async Crawler Flow'
                          : isPostgresMCPFlagship
                          ? 'Model Context Protocol (MCP) Flow'
                          : 'Asynchronous Architecture Flow'}
                      </span>
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        isBitMedFlagship
                          ? 'text-emerald-400'
                          : isPharmaCrawlerFlagship
                          ? 'text-sky-400'
                          : isPostgresMCPFlagship
                          ? 'text-purple-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {isBitMedFlagship
                        ? 'Deterministic Planner + PageIndex RAG'
                        : isPharmaCrawlerFlagship
                        ? 'SKIP LOCKED Queue + Patchright'
                        : isPostgresMCPFlagship
                        ? 'JSON-RPC Tool Spec'
                        : 'AWS Decoupled Pattern'}
                    </span>
                  </div>

                  {/* Flow Visual: BitMed, DocuProx or Postgres MCP */}
                  {isBitMedFlagship ? (
                    <div className="space-y-3 pt-2 text-xs">
                      {/* Interactive Live Query Simulator Bar */}
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-300">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Interactive Query Simulator:</span>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <button
                            type="button"
                            onClick={triggerSimulation}
                            disabled={simulatingPipeline}
                            className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/40 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            GST Invoice Ingestion
                          </button>
                          <button
                            type="button"
                            onClick={triggerSimulation}
                            disabled={simulatingPipeline}
                            className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-750 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            WhatsApp Sync
                          </button>
                          <button
                            type="button"
                            onClick={triggerSimulation}
                            disabled={simulatingPipeline}
                            className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-750 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            Langfuse Eval
                          </button>
                        </div>
                      </div>

                      {/* Step 1: FastAPI Ingestion */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 0
                            ? 'bg-emerald-950/70 border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">1. Omnichannel Request → FastAPI Backend</span>
                          <span className="text-[10px] text-emerald-400 font-mono font-medium">SSE Streaming</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Receives queries from Website, WhatsApp & Mobile channels with rate limiting & reCAPTCHA.
                        </p>
                      </div>

                      <div className="text-center text-emerald-400/80 font-mono text-[11px]">
                        ↓ intent classification & section selection
                      </div>

                      {/* Step 2: LangGraph Deterministic Planner */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 1
                            ? 'bg-emerald-950/70 border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">2. Deterministic LangGraph Planner LLM</span>
                          <span className="text-[10px] text-emerald-400 font-mono font-medium">9 Intents Classified</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Classifies user intent into structured JSON, selecting exact knowledge-base sections for routing.
                        </p>
                      </div>

                      <div className="text-center text-emerald-400/80 font-mono text-[11px]">
                        ↓ PageIndex section tree lookup in PostgreSQL
                      </div>

                      {/* Step 3: Vectorless RAG & Multimodal Grounding */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 2
                            ? 'bg-emerald-950/70 border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">3. Vectorless PageIndex RAG & Multimodal Grounding</span>
                          <span className="text-[10px] text-emerald-400 font-mono font-medium">~90 Product Guides</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Low-cost multimodal LLM synthesizes answers from guide text and UI screenshots with channel access control.
                        </p>
                      </div>

                      <div className="text-center text-emerald-400/80 font-mono text-[11px]">
                        ↓ Postgres checkpointer + Langfuse tracing
                      </div>

                      {/* Step 4: Checkpointer & Evaluation */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 3
                            ? 'bg-emerald-950/70 border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-emerald-300">4. Postgres Checkpointer & Langfuse Tracing</span>
                          <span className="text-[10px] text-emerald-400 font-mono font-medium">60/64 Pass (3.4s)</span>
                        </div>
                        <p className="text-[11px] mt-1 font-mono text-emerald-400">
                          &#123; "latency_median": "3.4s", "eval_score": "60/64", "memory": "PostgresCheckpointer" &#125;
                        </p>
                      </div>
                    </div>
                  ) : isDocuProxFlagship ? (
                    <div className="space-y-3 pt-2 text-xs">
                      {/* Step 1: Flask REST API */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 0
                            ? 'bg-emerald-950/70 border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">1. Client Request → REST API (Flask)</span>
                          <span className="text-[10px] text-emerald-400 font-mono font-medium">POST /documents</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Validates payload, enforces authentication, writes metadata.
                        </p>
                      </div>

                      <div className="text-center text-emerald-400/80 font-mono text-[11px]">
                        ↓ non-blocking queue dispatch
                      </div>

                      {/* Step 2: S3 & SQS */}
                      <div className="grid grid-cols-2 gap-3">
                        <div
                          className={`p-3 rounded-lg border transition-all ${
                            activePipelineStep === 1
                              ? 'bg-emerald-950/70 border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                              : 'bg-slate-900/60 border-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 font-semibold text-white">
                            <Cloud className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Amazon S3</span>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1">
                            Encrypted binary document storage.
                          </p>
                        </div>

                        <div
                          className={`p-3 rounded-lg border transition-all ${
                            activePipelineStep === 1
                              ? 'bg-emerald-950/70 border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                              : 'bg-slate-900/60 border-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 font-semibold text-white">
                            <Layers className="w-3.5 h-3.5 text-sky-400" />
                            <span>Amazon SQS</span>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1">
                            Reliable decoupled message queue.
                          </p>
                        </div>
                      </div>

                      <div className="text-center text-emerald-400/80 font-mono text-[11px]">
                        ↓ trigger serverless worker
                      </div>

                      {/* Step 3: AWS Lambda Worker */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 2
                            ? 'bg-emerald-950/70 border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">3. AWS Lambda Worker</span>
                          <span className="text-[10px] text-emerald-400 font-mono font-medium">Serverless Execution</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Consumes SQS message, matches template schema, extracts structured fields.
                        </p>
                      </div>

                      <div className="text-center text-emerald-400/80 font-mono text-[11px]">
                        ↓ outputs validated JSON
                      </div>

                      {/* Step 4: Structured JSON & DB */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 3
                            ? 'bg-emerald-950/70 border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-emerald-300">4. PostgreSQL &amp; Client Delivery</span>
                          <span className="text-[10px] text-emerald-400 font-mono font-medium">Final State</span>
                        </div>
                        <p className="text-[11px] mt-1 font-mono text-emerald-400">
                          &#123; "invoice_id": "INV-2026-9", "total": 1420.50, "status": "EXTRACTED" &#125;
                        </p>
                      </div>
                    </div>
                  ) : isPostgresMCPFlagship ? (
                    <div className="space-y-3 pt-2 text-xs">
                      {/* MCP Step 1: Agent Tool Request */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 0
                            ? 'bg-purple-950/70 border-purple-400 shadow-[0_0_12px_rgba(192,132,252,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">1. LLM Agent → MCP Tool Call</span>
                          <span className="text-[10px] text-purple-300 font-mono font-medium">tools/call</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Agent formulates JSON-RPC database inspection or analytical query request.
                        </p>
                      </div>

                      <div className="text-center text-purple-400/80 font-mono text-[11px]">
                        ↓ protocol validation &amp; safety checks
                      </div>

                      {/* MCP Step 2: Protocol Guardrails */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 1
                            ? 'bg-purple-950/70 border-purple-400 shadow-[0_0_12px_rgba(192,132,252,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 font-semibold text-white">
                            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                            <span>2. Guardrails &amp; AST Sanitizer</span>
                          </div>
                          <span className="text-[10px] text-purple-300 font-mono font-medium">Read-Only Guard</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Prevents destructive queries, injects parameter limits, and verifies schemas.
                        </p>
                      </div>

                      <div className="text-center text-purple-400/80 font-mono text-[11px]">
                        ↓ connection pool query execution
                      </div>

                      {/* MCP Step 3: PostgreSQL Query Execution */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 2
                            ? 'bg-purple-950/70 border-purple-400 shadow-[0_0_12px_rgba(192,132,252,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 font-semibold text-white">
                            <Database className="w-3.5 h-3.5 text-purple-400" />
                            <span>3. PostgreSQL Query Engine</span>
                          </div>
                          <span className="text-[10px] text-purple-300 font-mono font-medium">Async psycopg2</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Executes optimized schema reflection and indexed query against database.
                        </p>
                      </div>

                      <div className="text-center text-purple-400/80 font-mono text-[11px]">
                        ↓ context injection into LLM prompt
                      </div>

                      {/* MCP Step 4: Grounded Context Return */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 3
                            ? 'bg-purple-950/70 border-purple-400 shadow-[0_0_12px_rgba(192,132,252,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-purple-300">4. Grounded Context Return</span>
                          <span className="text-[10px] text-purple-400 font-mono font-medium">JSON Context</span>
                        </div>
                        <p className="text-[11px] mt-1 font-mono text-purple-300">
                          &#123; "columns": ["id", "status"], "rows": 42, "grounded": true &#125;
                        </p>
                      </div>
                    </div>
                  ) : isPharmaCrawlerFlagship ? (
                    <div className="space-y-3 pt-2 text-xs">
                      {/* Crawler Step 1 */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 0
                            ? 'bg-sky-950/70 border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">1. PostgreSQL Distributed Work Queue</span>
                          <span className="text-[10px] text-sky-400 font-mono font-medium">FOR UPDATE SKIP LOCKED</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Multiple crawler nodes claim batches in parallel with zero duplicate fetches.
                        </p>
                      </div>

                      <div className="text-center text-sky-400/80 font-mono text-[11px]">
                        ↓ bounded async tab dispatch
                      </div>

                      {/* Crawler Step 2 */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 1
                            ? 'bg-sky-950/70 border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">2. Patchright Headless Chrome + Proxies</span>
                          <span className="text-[10px] text-sky-400 font-mono font-medium">asyncio Semaphore</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Extracts 1mg.com medicines, salt compositions, interactions, and pricing concurrently.
                        </p>
                      </div>

                      <div className="text-center text-sky-400/80 font-mono text-[11px]">
                        ↓ retries &amp; status tracking
                      </div>

                      {/* Crawler Step 3 */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 2
                            ? 'bg-sky-950/70 border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">3. Fault-Tolerant Validation &amp; Retries</span>
                          <span className="text-[10px] text-sky-400 font-mono font-medium">Auto-Recovery</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Tracks crawl status per node with automatic backoff retries for transient failures.
                        </p>
                      </div>

                      <div className="text-center text-sky-400/80 font-mono text-[11px]">
                        ↓ atomic UUID upserts
                      </div>

                      {/* Crawler Step 4 */}
                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          activePipelineStep === 3
                            ? 'bg-sky-950/70 border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                            : 'bg-slate-900/60 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sky-300">4. Normalized 17-Table PostgreSQL Schema</span>
                          <span className="text-[10px] text-sky-400 font-mono font-medium">UUID Keys</span>
                        </div>
                        <p className="text-[11px] mt-1 font-mono text-sky-300">
                          &#123; "tables": 17, "upserted": "medicine + salt + substitutes", "duplicates": 0 &#125;
                        </p>
                      </div>
                    </div>
                  ) : (
                    /* Default architecture steps if other project */
                    <div className="space-y-3 pt-2 text-xs">
                      {flagshipProject.features?.slice(0, 4).map((f, i) => (
                        <div key={i} className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                          <span className="font-semibold text-white block mb-0.5">Feature {i + 1}</span>
                          <p className="text-[11px] text-slate-400">{f}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </motion.div>
      )}
    </AnimatePresence>

    {/* Secondary Project Cards Grid */}
    {secondaryProjects.length > 0 && (
      <div className="space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/90 dark:border-slate-800/90"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-6 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.7)] shrink-0" />
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
              <span>Additional Work Samples</span>
              <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300 rounded-full bg-emerald-100 dark:bg-emerald-950/90 border border-emerald-300 dark:border-emerald-500/40 shadow-2xs">
                {secondaryProjects.length}
              </span>
            </h3>
          </div>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800">
            Filtered under{' '}
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">{selectedCategory}</span>
          </span>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          <AnimatePresence mode="popLayout">
            {secondaryProjects.map((proj, pIdx) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-20px' }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: pIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="h-full flex flex-col"
              >
                <Tilt3DCard
                  maxTilt={6}
                  scaleOnHover={1.018}
                  glowColor={getProjectGlowColor(proj)}
                  containerClassName="h-full w-full flex-1 flex flex-col"
                  className="h-full w-full flex-1 flex flex-col"
                >
                  <div
                    style={{ transformStyle: 'preserve-3d' }}
                    className="h-full p-5 sm:p-7 rounded-2xl bg-white/85 dark:bg-slate-900/65 border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-white dark:hover:bg-slate-900/90 transition-all flex flex-col justify-between shadow-xl shadow-slate-900/5 dark:shadow-black/60 backdrop-blur-md"
                  >
                    <div className="space-y-4">
                      {/* Card Header: Icon & Category Badges */}
                      <div
                        style={{ transform: 'translateZ(16px)', transformStyle: 'preserve-3d' }}
                        className="flex items-center justify-between"
                      >
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-slate-950 border border-emerald-200 dark:border-slate-800 flex items-center justify-center shadow-xs">
                          {getProjectIcon(proj)}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          {proj.isOpenSource && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                              <Github className="w-2.5 h-2.5" />
                              <span>Open Source</span>
                            </span>
                          )}
                          {proj.categories.map((c) => (
                            <span
                              key={c}
                              className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded border ${getCategoryBadgeClass(
                                c
                              )}`}
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Title & Subtitle */}
                      <div style={{ transform: 'translateZ(12px)', transformStyle: 'preserve-3d' }}>
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{proj.title}</h4>
                        <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">{proj.subtitle}</p>
                        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{proj.description}</p>
                      </div>

                      {/* Highlight Box */}
                      <div
                        style={{ transform: 'translateZ(14px)', transformStyle: 'preserve-3d' }}
                        className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold block mb-1">Architecture Highlight:</span>
                        <span>{proj.highlight}</span>
                      </div>

                      {/* Tech Stack Badges */}
                      <div
                        style={{ transform: 'translateZ(10px)', transformStyle: 'preserve-3d' }}
                        className="flex flex-wrap gap-1.5 pt-1"
                      >
                        {proj.technologies.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-md shadow-2xs hover:border-emerald-500/40 transition-colors"
                          >
                            <TechIcon name={t} size={13} />
                            <span>{t}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div
                      style={{ transform: 'translateZ(16px)', transformStyle: 'preserve-3d' }}
                      className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(proj)}
                        className="group/btn text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </button>

                      {proj.isOpenSource && proj.openSourceLinks && proj.openSourceLinks.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          {proj.openSourceLinks.map((link) => (
                            <a
                              key={link.label}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg text-emerald-950 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/70 hover:bg-emerald-100 dark:hover:bg-emerald-900/70 border border-emerald-300 dark:border-emerald-700/60 transition-colors"
                              title={`View ${link.label} on GitHub`}
                            >
                              <Github className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                              <span>{link.label.replace(' (GitHub)', '')}</span>
                              <ExternalLink className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    )}
      </div>

      {/* Project Details Modal with Spring Entrance/Exit */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedProject(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto overscroll-contain rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-8 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:pb-8 shadow-2xl text-left"
            >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-400 hover:text-slate-100 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer touch-manipulation active:scale-95"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                    Project Deep-Dive
                  </span>
                  <div className="flex gap-1.5">
                    {selectedProject.categories.map((c) => (
                      <span
                        key={c}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border ${getCategoryBadgeClass(c)}`}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mt-1">{selectedProject.title}</h3>
                <p className="text-sm font-medium text-slate-400 mt-0.5">{selectedProject.subtitle}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                  Architecture Goal
                </h4>
                <p className="text-sm text-slate-300">{selectedProject.highlight}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Description</h4>
                <p className="text-sm text-slate-300 leading-relaxed">{selectedProject.description}</p>
              </div>

              {selectedProject.architectureSteps && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Execution Architecture
                  </h4>
                  <div className="space-y-2">
                    {selectedProject.architectureSteps.map((step, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs">
                        <span className="font-semibold text-emerald-300 block mb-0.5">{step.step}</span>
                        <p className="text-slate-400">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedProject.features && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Technical Implementation
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                    {selectedProject.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            feat.includes('(GitHub)') ? 'text-emerald-400' : 'text-emerald-500'
                          }`}
                        />
                        <div className="flex-1">{renderFeatureText(feat)}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Open Source Repositories (from Resume) */}
              {selectedProject.openSourceLinks && selectedProject.openSourceLinks.length > 0 && (
                <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Github className="w-4 h-4" />
                      <span>Open Source Repositories (From Resume)</span>
                    </h4>
                    <span className="text-[10px] font-mono text-slate-400">Public on GitHub</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.openSourceLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-xs"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>{link.label}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-medium text-slate-300 bg-slate-950 border border-slate-800 rounded-lg shadow-2xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                {selectedProject.isOpenSource ? (
                  <a
                    href={selectedProject.githubUrl || 'https://github.com/docuprox/docuprox-python-lib'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 min-h-[42px] text-xs font-semibold text-emerald-400 hover:text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 rounded-lg transition-colors touch-manipulation"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository on GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-400 font-mono text-center sm:text-left">
                    Production Architecture Case Study
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2.5 min-h-[42px] text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors cursor-pointer touch-manipulation"
                >
                  Close
                </button>
              </div>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
