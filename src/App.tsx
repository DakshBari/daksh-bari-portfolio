import { lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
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
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Interests />
          <Journey />
          <GitHubActivity />
          <Contact />
        </main>
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}
