import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi';
import { identity } from '../data/portfolio';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

function splitWords(text) {
  return text.split(' ').map((word, i) => (
    <span key={i} className="mask-wrap mr-[0.3em]">
      <span className="mask-inner text-text-primary">{word}</span>
    </span>
  ));
}

export default function Hero({ isLoaded }) {
  const containerRef = useRef(null);
  const portraitLayerRef = useRef(null);
  const badgeRef = useRef(null);

  // Pointer-reactive subtle parallax depth on desktop
  useEffect(() => {
    const section = containerRef.current;
    const portrait = portraitLayerRef.current;
    const badge = badgeRef.current;
    if (!section || !portrait) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const px = gsap.quickTo(portrait, 'x', { duration: 0.7, ease: 'power3.out' });
    const py = gsap.quickTo(portrait, 'y', { duration: 0.7, ease: 'power3.out' });
    const bx = badge ? gsap.quickTo(badge, 'x', { duration: 0.85, ease: 'power3.out' }) : null;
    const by = badge ? gsap.quickTo(badge, 'y', { duration: 0.85, ease: 'power3.out' }) : null;

    const onMove = (e) => {
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      px(nx * 18);
      py(ny * 12);
      bx?.(nx * 28);
      by?.(ny * 18);
    };

    const onLeave = () => {
      px(0); py(0);
      bx?.(0); by?.(0);
    };

    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave);
    return () => {
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  useGSAP(
    () => {
      if (!isLoaded) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.hero-name .mask-inner',
        { y: '110%', rotateY: 15, transformOrigin: '0% 50%' },
        { y: '0%', rotateY: 0, stagger: 0.1, duration: 1.2 }
      )
        .fromTo(
          '.hero-role',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.8'
        )
        .fromTo(
          '.hero-tagline',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          '.hero-actions > *',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.6 },
          '-=0.6'
        )
        .fromTo(
          '.hero-scroll',
          { opacity: 0 },
          { opacity: 1, duration: 0.5 },
          '-=0.2'
        )
        .fromTo(
          '.hero-image-wrap',
          { clipPath: 'inset(100% 0 0 0)' },
          { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power4.inOut' },
          '-=1'
        )
        .fromTo(
          '.hero-image-wrap img',
          { scale: 1.16 },
          { scale: 1, duration: 1.2, ease: 'power4.out' },
          '<'
        )
        .fromTo(
          '.hero-float-badge',
          { y: 20, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.7)' },
          '-=0.5'
        );

      // Subtle floating drift on the status chip
      gsap.to('.hero-float-badge-inner', {
        y: -7,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Subtle parallax and fade-out effect on scroll for the portrait
      gsap.to('.hero-image-wrap', {
        y: 120,
        opacity: 0,
        scale: 0.92,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    },
    { scope: containerRef, dependencies: [isLoaded] }
  );

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center pt-20 overflow-x-clip"
    >
      <div className="section-container relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* Left Column: Text */}
        <div>
          {/* Eyebrow */}
          <p className="hero-role section-label">
            Based in Coimbatore, India · originally from Nepal
          </p>

          {/* Name */}
          <h1
            className="hero-name font-display leading-[0.95] tracking-tight mb-8 max-w-5xl"
            style={{ fontSize: 'clamp(3.25rem, 8vw, 7rem)' }}
          >
            {splitWords(identity.name)}
          </h1>

          {/* Role badge */}
          <div className="hero-role flex items-center gap-4 mb-8">
            <span className="h-px w-16 bg-border" />
            <span className="font-body text-lg md:text-xl font-medium text-accent">
              {identity.role}
            </span>
          </div>

          {/* Tagline */}
          <p className="hero-tagline max-w-xl text-text-muted text-lg md:text-xl leading-relaxed mb-12 text-balance font-body font-light">
            {identity.tagline}
          </p>

          {/* Action row */}
          <div className="hero-actions flex flex-wrap items-center gap-6">
            <Magnetic strength={0.22}>
              <a href="#projects" className="btn-primary">
                See My Work
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a href="#contact" className="btn-ghost">
                Get In Touch
              </a>
            </Magnetic>

            {/* Social icons */}
            <div className="flex items-center gap-5 ml-4">
              <Magnetic strength={0.35}>
                <a aria-label="GitHub profile" href={identity.github} target="_blank" rel="noopener noreferrer" className="icon-link text-2xl"><FiGithub /></a>
              </Magnetic>
              <Magnetic strength={0.35}>
                <a aria-label="LinkedIn profile" href={identity.linkedin} target="_blank" rel="noopener noreferrer" className="icon-link text-2xl"><FiLinkedin /></a>
              </Magnetic>
              <Magnetic strength={0.35}>
                <a aria-label="Send email" href={`mailto:${identity.email}`} className="icon-link text-2xl"><FiMail /></a>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Cutout Portrait */}
        <div className="hero-image-wrap relative flex justify-center lg:justify-end mt-12 lg:mt-0">
          <div className="relative w-[80vw] max-w-[420px] sm:max-w-[450px] lg:max-w-[480px] aspect-square flex items-end justify-center">
            {/* Parallax portrait */}
            <div ref={portraitLayerRef} className="relative z-10 w-full h-full will-change-transform">
              <img
                src="/prabik.png"
                alt="Prabik Raj Tripathi"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.55)]"
              />
            </div>

            {/* Subtle floating UI/UX availability badge */}
            <div
              ref={badgeRef}
              className="hero-float-badge hidden sm:block absolute bottom-6 -left-4 z-20 will-change-transform"
            >
              <div className="hero-float-badge-inner flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface/85 backdrop-blur-md border border-border/80 shadow-xl shadow-black/40">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-primary">
                  Open to build
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll absolute bottom-8 left-6 md:left-12 lg:left-20 flex items-center gap-4 text-text-subtle text-xs tracking-widest uppercase">
        <FiArrowDown className="animate-bounce text-accent" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
