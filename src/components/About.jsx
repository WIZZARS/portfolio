import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiMapPin } from 'react-icons/fi';
import { about, identity } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      gsap.fromTo(
        '.about-label',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6,
          scrollTrigger: { trigger: '.about-label', start: 'top 85%', once: true },
        }
      );

      gsap.fromTo(
        '.about-heading .mask-inner',
        { y: '110%' },
        {
          y: '0%', stagger: 0.1, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: '.about-heading', start: 'top 85%', once: true },
        }
      );

      gsap.fromTo(
        '.about-text p',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.15, duration: 0.8,
          scrollTrigger: { trigger: '.about-text', start: 'top 80%', once: true },
        }
      );

      gsap.fromTo(
        '.about-stat',
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.6,
          scrollTrigger: { trigger: '.about-stats', start: 'top 85%', once: true },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section id="about" ref={sectionRef} className="py-28 md:py-40">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-start">
          {/* Left — text */}
          <div>
            <p className="about-label section-label">About Me</p>
            <h2 className="about-heading section-heading mb-10 text-balance">
              <span className="mask-wrap"><span className="mask-inner block">Building things</span></span><br />
              <span className="mask-wrap"><span className="mask-inner block text-accent italic">that matter.</span></span>
            </h2>

            <div className="about-text space-y-6 text-text-muted text-lg md:text-xl leading-relaxed font-light">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="flex items-center gap-3 mt-8 text-text-primary text-sm font-medium">
              <FiMapPin className="text-accent flex-shrink-0" size={16} />
              <span>{identity.location} <span className="text-text-subtle font-normal">(originally from Nepal)</span></span>
            </div>
          </div>

          {/* Right — stats + code */}
          <div className="pt-4 lg:pt-24">
            <div className="about-stats grid grid-cols-2 gap-y-12 gap-x-8 mb-16">
              {[
                { value: 'React + Python', label: 'My everyday tools' },
                { value: 'Web + mobile', label: 'Things I’ve built' },
                { value: 'Coimbatore', label: 'Where I study and build' },
                { value: 'Nepal roots', label: 'A little more about me' },
              ].map((stat) => (
                <div key={stat.label} className="about-stat flex flex-col gap-2">
                  <span className="font-display text-3xl md:text-4xl text-text-primary">
                    {stat.value}
                  </span>
                  <span className="text-text-muted text-sm font-medium tracking-wide">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Premium Code Block */}
            <div className="group relative bg-surface-2/40 border border-border/60 p-8 transition-all duration-500 hover:border-accent/50 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2.5 h-2.5 rounded-full bg-text-subtle/30 group-hover:bg-[#f43f5e]/70 transition-colors duration-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-text-subtle/30 group-hover:bg-accent/80 transition-colors duration-300 delay-75" />
                <span className="w-2.5 h-2.5 rounded-full bg-text-subtle/30 group-hover:bg-emerald-400/70 transition-colors duration-300 delay-150" />
                <span className="ml-3 text-text-subtle text-xs tracking-widest uppercase font-semibold">prabik.js</span>
              </div>
              <pre className="font-mono text-sm text-text-muted leading-relaxed overflow-x-auto">
{`const prabik = {
  stack: ['React', 'FastAPI', 'Python'],
  currently: 'building E-Connect @ RBG.AI',
  learning: ['AI/ML', 'Mobile Dev'],
  coffee: true,
};`}<span className="inline-block w-2 h-4 ml-1 align-middle bg-accent cursor-blink" />
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
