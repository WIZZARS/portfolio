import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Loader from './components/Loader';

// Register GSAP plugins once, globally
gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  // Lock scroll while loading
  useEffect(() => {
    if (!isLoaded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      // Refresh scroll triggers when layout becomes scrollable again
      setTimeout(() => ScrollTrigger.refresh(), 100);
    }
  }, [isLoaded]);

  // ── Lenis smooth scroll, synced with ScrollTrigger ──────────────
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    // Expose globally so Navbar anchors scroll via Lenis smoothly
    window.__lenis = lenis;

    // Sync Lenis scroll position to ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Drive Lenis via GSAP ticker so both share the same RAF loop
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once everything is loaded
    const onLoad = () => ScrollTrigger.refresh();
    if (document.readyState === 'complete') {
      onLoad();
    } else {
      window.addEventListener('load', onLoad);
    }

    return () => {
      window.removeEventListener('load', onLoad);
      gsap.ticker.remove(raf);
      delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Loader onComplete={() => setIsLoaded(true)} />
      <div className="noise-overlay relative min-h-screen">
        <Navbar />
        <main>
          <Hero isLoaded={isLoaded} />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Certifications />
          <Education />
          <Contact />
        </main>
      </div>
    </>
  );
}
