import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi';
import { identity } from '../data/portfolio';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${identity.email}`;
    }
  };

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.fromTo(
        '.contact-content > *',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.contact-content', start: 'top 80%', once: true },
        }
      );
    },
    { scope: sectionRef }
  );

  const contactLinks = [
    { icon: FiMail, label: 'Email', href: `mailto:${identity.email}`, display: identity.email },
    { icon: FiPhone, label: 'Phone', href: `tel:${identity.phone[0].replace(/\s/g, '')}`, display: identity.phone[0] },
    { icon: FiLinkedin, label: 'LinkedIn', href: identity.linkedin, display: 'linkedin.com/in/prabik' },
    { icon: FiGithub, label: 'GitHub', href: identity.github, display: 'github.com/WIZZARS' },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-28 md:py-40 bg-bg">
      <div className="section-container flex flex-col min-h-[60vh] justify-between">
        <div className="contact-content max-w-4xl mb-24">
          <p className="section-label">Get In Touch</p>
          <h2
            className="font-display leading-[0.9] text-text-primary tracking-tight mb-8"
            style={{ fontSize: 'clamp(3.75rem, 10vw, 7rem)' }}
          >
            Let's build<br />
            <span className="italic text-accent">together.</span>
          </h2>

          <p className="text-text-muted text-xl md:text-2xl leading-relaxed mb-12 max-w-2xl font-light">
            I’m open to thoughtful collaborations, early career opportunities, and swapping notes
            about the work and the lessons behind it.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.22}>
              <a href={`mailto:${identity.email}`} className="btn-primary text-lg">
                Say Hello
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-2.5 px-6 py-4 rounded-full border font-body text-sm font-medium transition-all duration-300 ${
                copied
                  ? 'border-accent bg-accent/15 text-accent'
                  : 'border-border text-text-muted hover:border-accent hover:text-text-primary'
              }`}
            >
              {copied ? (
                <>
                  <FiCheck size={16} />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <FiCopy size={15} />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div>
          <div className="h-px bg-border mb-8 w-full" />
          <div className="flex flex-col md:flex-row gap-12 md:gap-8 justify-between items-start md:items-center">
            {/* Links */}
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              {contactLinks.map(({ label, href, display }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-2 text-text-primary text-sm font-medium hover:text-accent transition-colors"
                >
                  <span>{label}<span className="text-text-subtle font-normal ml-2">{display}</span></span>
                  <FiArrowUpRight size={14} className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                </a>
              ))}
            </div>

            <div className="flex flex-col md:items-end text-text-subtle text-sm font-medium">
              <p className="text-text-primary font-display text-xl mb-1">Prabik Raj Tripathi</p>
              <p>© {new Date().getFullYear()} · React & Vite</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
