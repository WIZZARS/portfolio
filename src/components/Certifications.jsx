import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { certifications } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function Certifications() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.fromTo(
        '.certs-header',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: '.certs-header', start: 'top 85%', once: true } }
      );
      gsap.fromTo(
        '.certs-heading .mask-inner',
        { y: '110%' },
        { y: '0%', duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.certs-header', start: 'top 85%', once: true } }
      );

      gsap.fromTo(
        '.cert-item',
        { opacity: 0 },
        { opacity: 1, stagger: 0.1, duration: 0.6, scrollTrigger: { trigger: '.certs-list', start: 'top 80%', once: true } }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section id="certifications" ref={sectionRef} className="py-28 md:py-40 bg-bg">
      <div className="section-container">
        <div className="certs-header mb-20 md:mb-28">
          <p className="section-label">Credentials</p>
          <h2 className="certs-heading section-heading">
            <span className="mask-wrap"><span className="mask-inner block">Certifications<span className="text-accent">.</span></span></span>
          </h2>
        </div>

        <div className="certs-list grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="cert-item relative group flex flex-col gap-1 border-b border-border pb-6 transition-transform duration-300 hover:translate-x-1.5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 -bottom-px h-px bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
              />
              <h3 className="font-display text-2xl text-text-primary group-hover:text-accent transition-colors duration-300">
                {cert.name}
              </h3>
              <div className="flex items-center gap-3 mt-2 text-sm font-medium">
                <span className="text-text-primary">{cert.issuer}</span>
                <span className="text-text-subtle text-xs px-2 py-0.5 border border-border rounded-full group-hover:border-accent/50 transition-colors duration-300">{cert.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
