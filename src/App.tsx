import { lazy, Suspense, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PORTFOLIO_CONFIG } from './config/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Interests } from './components/Interests';
import { Journey } from './components/Journey';
import { GitHubActivity } from './components/GitHubActivity';
import { Contact } from './components/Contact';
import { ScrollToTop } from './components/ScrollToTop';

const AmbientParticlesCanvas = lazy(
  () => import('./components/three/AmbientParticlesCanvas')
);

export default function App() {
  const [resumeNotice, setResumeNotice] = useState<string | null>(null);

  const handleResumeClick = () => {
    const url = PORTFOLIO_CONFIG.socials.resumeUrl.trim();
    if (url) {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
      return;
    }

    setResumeNotice(
      `Resume PDF is configurable via PORTFOLIO_CONFIG.socials.resumeUrl — reach out at ${PORTFOLIO_CONFIG.socials.email} for a direct copy.`
    );
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08080C] text-[#F5F3FA]">
        {/* Subtle Global Ambient Depth Particles & Noise Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-subtle-noise opacity-35"
        />
        <Suspense fallback={null}>
          <AmbientParticlesCanvas />
        </Suspense>

        <Navbar />
        <main className="relative z-10">
          <Hero onResumeClick={handleResumeClick} />
          <About />
          <Projects />
          <Skills />
          <Interests />
          <Journey />
          <GitHubActivity />
          <Contact
            onResumeClick={handleResumeClick}
            resumeNotice={resumeNotice}
          />
        </main>
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}
