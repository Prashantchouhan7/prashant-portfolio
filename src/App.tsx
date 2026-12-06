import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { Light3DBackground } from './components/Light3DBackground';
import { CursorSpotlight } from './components/CursorSpotlight';
import { IntroPreloader } from './components/IntroPreloader';
import { TechMarquee } from './components/TechMarquee';
import { ScrollProgress } from './components/ScrollProgress';
import { GeminiChatbot } from './components/GeminiChatbot';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SectionDivider } from './components/SectionDivider';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 dark:bg-[#030712] dark:text-slate-100 flex flex-col font-sans selection:bg-emerald-500/20 selection:text-emerald-700 dark:selection:text-emerald-400 relative transition-colors duration-300">
      {/* Signature SVG Monogram Stroke-Draw Preloader */}
      <IntroPreloader />

      {/* Slim Emerald Top Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Interactive Pointer Spotlight (Desktop fine pointer only) */}
      <CursorSpotlight />

      {/* Light 3D Professional Background */}
      <Light3DBackground />

      {/* Top Navbar with 1-Click Theme Switcher */}
      <Navbar
        onOpenResumeModal={() => setIsResumeOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
      />

      {/* Main Single-Page Content */}
      <main className="flex-1 w-full relative z-10">
        <Hero onOpenChat={() => setIsChatOpen(true)} />
        <TechMarquee />
        <About />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Education />
        <SectionDivider />
        <Contact />
      </main>

      {/* Footer */}
      <div className="relative z-10">
        <SectionDivider />
        <Footer />
      </div>

      {/* Gemini AI Multi-turn Chatbot (Strictly trained on Prashant Chouhan) */}
      <GeminiChatbot
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen(!isChatOpen)}
        onClose={() => setIsChatOpen(false)}
      />

      {/* Floating Direct WhatsApp Action (arrives in Prashant's WhatsApp app) */}
      <FloatingWhatsApp />

      {/* Resume Preview Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
