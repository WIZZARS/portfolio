import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { education } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.fromTo(
        '.edu-header',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: '.edu-header', start: 'top 85%', once: true } }
      );
      gsap.fromTo(
        '.edu-heading .mask-inner',
        { y: '110%' },
        { y: '0%', duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.edu-header', start: 'top 85%', once: true } }
      );

      gsap.fromTo(
        '.edu-item',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.2, duration: 0.8, scrollTrigger: { trigger: '.edu-list', start: 'top 80%', once: true } }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section id="education" ref={sectionRef} className="py-28 md:py-40 bg-surface border-t border-border/40">
      <div className="section-container">
        <div className="edu-header mb-20 md:mb-28">
          <p className="section-label">Background</p>
          <h2 className="edu-heading section-heading">
            <span className="mask-wrap"><span className="mask-inner block">Education<span className="text-accent">.</span></span></span>
          </h2>
        </div>

        <div className="edu-list grid grid-cols-1 md:grid-cols-2 gap-16">
          {education.map((edu, idx) => (
            <div key={edu.id} className="edu-item group flex flex-col relative">
              <span className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">
                {idx === 0 ? 'Current' : 'Completed'}
              </span>
              <h3 className="font-display text-4xl text-text-primary mb-3">
                {edu.institution}
              </h3>
              <p className="text-text-primary font-medium text-lg mb-2">{edu.degree}</p>
              <p className="text-text-muted font-light mb-6">{edu.field}</p>
              <div className="flex gap-4 text-text-subtle text-sm mt-auto pt-6 border-t border-border">
                <span>{edu.period}</span>
                <span>·</span>
                <span>{edu.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
