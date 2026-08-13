import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi';
import { identity } from '../data/portfolio';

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
          { scale: 1.2 },
          { scale: 1, duration: 1.2, ease: 'power4.out' },
          '<'
        );

      // Subtle parallax and fade-out effect on scroll for the entire container
      gsap.to('.hero-image-wrap', {
        y: 120,
        opacity: 0,
        scale: 0.9,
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
      className="relative min-h-screen flex flex-col justify-center pt-20"
    >
      <div className="section-container relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* Left Column: Text */}
        <div>
          {/* Eyebrow */}
          <p className="hero-role section-label">
            {identity.location}
          </p>

          {/* Name */}
          <h1 className="hero-name font-display leading-[0.95] tracking-tight mb-8 max-w-5xl"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)' }}
          >
            {splitWords('Prabik Raj Tripathi')}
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
            <a href="#projects" className="btn-primary">
              See My Work
            </a>
            <a href="#contact" className="btn-ghost">
              Get In Touch
            </a>

            {/* Social icons */}
            <div className="flex items-center gap-5 ml-4">
              <a href={identity.github} target="_blank" rel="noopener noreferrer" className="icon-link text-2xl"><FiGithub /></a>
              <a href={identity.linkedin} target="_blank" rel="noopener noreferrer" className="icon-link text-2xl"><FiLinkedin /></a>
              <a href={`mailto:${identity.email}`} className="icon-link text-2xl"><FiMail /></a>
            </div>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="hero-image-wrap flex justify-center lg:justify-end mt-12 lg:mt-0">
          <div className="relative w-[75vw] h-[90vw] sm:w-[400px] sm:h-[500px] lg:w-[450px] lg:h-[560px] overflow-hidden rounded-2xl group border border-border bg-surface-2">
            <img src="/my-photo.png" alt="Prabik Raj Tripathi" className="w-full h-full object-cover" />


            {/* Decorative Overlay */}
            <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-500 pointer-events-none mix-blend-multiply" />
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
