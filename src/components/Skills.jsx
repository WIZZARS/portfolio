import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.fromTo(
        '.skills-header',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: '.skills-header', start: 'top 85%', once: true } }
      );
      gsap.fromTo(
        '.skills-heading .mask-inner',
        { y: '110%' },
        { y: '0%', duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.skills-header', start: 'top 85%', once: true } }
      );

      gsap.fromTo(
        '.skill-category',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.skills-grid', start: 'top 80%', once: true } }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section id="skills" ref={sectionRef} className="py-28 md:py-40 bg-surface border-t border-border/40">
      <div className="section-container">
        <div className="skills-header mb-20 md:mb-28">
          <p className="section-label">Toolkit</p>
          <h2 className="skills-heading section-heading">
            <span className="mask-wrap"><span className="mask-inner block">Skills<span className="text-accent">.</span></span></span>
          </h2>
        </div>

        <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {skills.map((cat) => (
            <div key={cat.category} className="skill-category flex flex-col">
              <h3 className="font-display text-2xl text-text-primary mb-6 border-b border-border pb-4">
                {cat.category}
              </h3>
              <ul className="flex flex-col gap-3">
                {cat.items.map((skill) => (
                  <li key={skill} className="text-text-muted text-base font-body font-light group flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-border group-hover:bg-accent transition-colors" />
                    <span className="group-hover:text-text-primary transition-colors">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
