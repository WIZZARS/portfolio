import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const navRef = useRef(null);
  const progressRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const nav = navRef.current;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      setScrolled(currentY > 60);

      if (!nav) return;
      if (currentY < 80) {
        gsap.to(nav, { y: 0, duration: 0.4, ease: 'power2.out' });
      } else if (currentY > lastScrollY.current + 6) {
        gsap.to(nav, { y: -90, duration: 0.4, ease: 'power2.out' });
        setMenuOpen(false);
      } else if (currentY < lastScrollY.current - 6) {
        gsap.to(nav, { y: 0, duration: 0.4, ease: 'power2.out' });
      }
      lastScrollY.current = currentY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-spy for active navigation underline
  useEffect(() => {
    const sections = navLinks
      .map((l) => ({ href: l.href, el: document.querySelector(l.href) }))
      .filter((s) => s.el);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach(({ el }) => observer.observe(el));

    // Reset active highlight when back at hero
    const heroEl = document.querySelector('#hero');
    const heroObserver = heroEl
      ? new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setActiveHref('');
          },
          { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
        )
      : null;
    if (heroEl && heroObserver) heroObserver.observe(heroEl);

    return () => {
      observer.disconnect();
      heroObserver?.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      gsap.fromTo(
        navRef.current,
        { y: -60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.2 }
      );
    },
    { scope: navRef }
  );

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: 0, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Global top scroll progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full bg-accent origin-left scale-x-0 will-change-transform"
        />
      </div>

      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 px-6 transition-all duration-500 ${
          scrolled
            ? 'py-4 bg-bg/75 backdrop-blur-md border-b border-border/40'
            : 'pt-6 pb-2 bg-transparent border-b border-transparent'
        }`}
        style={{ opacity: 0 }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="font-display font-bold text-2xl text-text-primary hover:text-accent transition-colors duration-300"
          >
            P<span className="italic">R</span>T<span className="text-accent">.</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-1 text-sm font-medium tracking-wide uppercase transition-colors duration-300 ${
                    isActive ? 'text-accent' : 'text-text-primary hover:text-accent'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-accent origin-left transition-transform duration-300 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 z-50 relative"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span
              className="block w-6 h-px bg-text-primary transition-transform duration-300"
              style={{ transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none' }}
            />
            <span
              className="block w-6 h-px bg-text-primary transition-opacity duration-300"
              style={{ opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="block w-6 h-px bg-text-primary transition-transform duration-300"
              style={{ transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }}
            />
          </button>
        </div>

        {/* Mobile menu dropdown */}
        <div
          className={`md:hidden absolute top-0 left-0 right-0 bg-bg/95 backdrop-blur-lg min-h-[45vh] flex flex-col justify-center px-8 transition-transform duration-500 ease-in-out border-b border-border ${
            menuOpen ? 'translate-y-0 shadow-2xl' : '-translate-y-full'
          }`}
        >
          <nav id="mobile-navigation" className="flex flex-col gap-6" aria-label="Mobile navigation">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                style={{ transitionDelay: menuOpen ? `${idx * 45}ms` : '0ms' }}
                className={`font-display text-4xl transition-all duration-300 ${
                  menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                } ${activeHref === link.href ? 'text-accent italic' : 'text-text-primary hover:text-accent'}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
