import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi';
import { projects } from '../data/portfolio';
import ProjectDetail from './ProjectDetail';

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project, onClick }) {
  return (
    <article
      className="project-card flex-shrink-0 w-[85vw] sm:w-[500px] md:w-[600px] bg-bg p-8 md:p-12 snap-start flex flex-col justify-between group h-[500px] border border-border"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <h3 className="font-display text-4xl text-text-primary mb-2 transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-text-muted text-sm font-medium tracking-wide uppercase">{project.subtitle}</p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="icon-link text-xl">
                <FiGithub />
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="icon-link text-xl">
                <FiExternalLink />
              </a>
            )}
          </div>
        </div>

        <p className="text-text-primary text-lg font-light leading-relaxed mb-8">
          {project.description}
        </p>

        <ul className="space-y-3 hidden sm:block">
          {project.highlights.slice(0, 2).map((h, i) => (
            <li key={i} className="flex items-start gap-3 text-text-muted text-sm leading-relaxed">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto">
        <div className="flex flex-wrap gap-2 pt-8 mb-8">
          {project.tech.map((t) => (
            <span key={t} className="tag text-xs">{t}</span>
          ))}
        </div>
        
        <button 
          onClick={() => onClick(project)}
          className="w-full py-4 bg-text-primary text-bg font-bold uppercase tracking-widest text-sm hover:bg-accent hover:text-white transition-colors flex items-center justify-center gap-2 group/btn"
        >
          View Case Study <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const wrapperRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      gsap.fromTo(
        '.proj-header',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: '.proj-header', start: 'top 85%', once: true } }
      );
      gsap.fromTo(
        '.proj-heading .mask-inner',
        { y: '110%' },
        { y: '0%', duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.proj-header', start: 'top 85%', once: true } }
      );

      if (prefersReduced) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const track = trackRef.current;
        const wrapper = wrapperRef.current;
        if (!track || !wrapper) return;

        const getScrollAmount = () => -(track.scrollWidth - wrapper.offsetWidth);

        const tween = gsap.to(track, {
          x: () => getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top top',
            end: () => `+=${Math.abs(getScrollAmount()) + window.innerHeight * 0.5}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.fromTo(
          '.project-card',
          { opacity: 0, x: 50 },
          {
            opacity: 1, x: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: wrapper, start: 'top 70%', once: true },
          }
        );

        return () => { tween.scrollTrigger?.kill(); tween.kill(); };
      });

      mm.add('(max-width: 767px)', () => {
        gsap.fromTo(
          '.project-card',
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.1, duration: 0.5,
            scrollTrigger: { trigger: '.proj-mobile-grid', start: 'top 80%', once: true },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <>
    <section id="projects" ref={sectionRef} className="py-28 md:py-0 bg-surface">
      <div className="proj-header section-container mb-12 md:pt-28">
        <p className="section-label">Work</p>
        <h2 className="proj-heading section-heading">
          <span className="mask-wrap"><span className="mask-inner block">Selected Projects<span className="text-accent">.</span></span></span>
        </h2>
      </div>

      {/* Desktop horizontal scroll */}
      <div ref={wrapperRef} className="hidden md:flex items-center overflow-hidden h-screen bg-bg">
        <div className="section-container w-full">
          <div ref={trackRef} className="flex w-max gap-8 md:gap-12 pl-4 md:pl-24 pr-[50vw]">
            {projects.map((p) => <ProjectCard key={p.id} project={p} onClick={setSelectedProject} />)}
            <div className="flex-shrink-0 w-32 flex items-center justify-center">
              <FiArrowRight className="text-text-primary text-4xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile grid */}
      <div className="proj-mobile-grid md:hidden section-container bg-surface">
        <div className="flex flex-col gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onClick={setSelectedProject} />
          ))}
        </div>
      </div>

      <div className="proj-progress h-1 bg-accent/20 fixed bottom-0 left-0 right-0 z-50 origin-left scale-x-0 hidden md:block" />
    </section>
    
    {/* Case Study Overlay */}
    {selectedProject && (
      <ProjectDetail 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
        nextProject={projects[(projects.findIndex(p => p.id === selectedProject.id) + 1) % projects.length]}
      />
    )}
    </>
  );
}
