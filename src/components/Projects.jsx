import { useCallback, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi';
import { projects } from '../data/portfolio';
import ProjectDetail from './ProjectDetail';

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project, index, onClick }) {
  const cardRef = useRef(null);
  const spotRef = useRef(null);

  const handlePointerMove = (e) => {
    const card = cardRef.current;
    const spot = spotRef.current;
    if (!card || !spot) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spot.style.background = `radial-gradient(420px circle at ${x}px ${y}px, rgba(212, 154, 118, 0.14), transparent 65%)`;
  };

  return (
    <article
      ref={cardRef}
      onClick={() => onClick(project)}
      onPointerMove={handlePointerMove}
      className="project-card relative flex-shrink-0 w-[85vw] sm:w-[500px] md:w-[600px] bg-bg p-8 md:p-12 snap-start flex flex-col justify-between group h-[500px] border border-border overflow-hidden cursor-pointer transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-accent/60"
    >
      {/* Pointer-following copper spotlight glow */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      {/* Index watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-4 right-6 font-display italic text-[7rem] leading-none text-text-primary/[0.03] group-hover:text-accent/[0.08] transition-colors duration-500"
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <h3 className="font-display text-4xl text-text-primary mb-2 group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-text-muted text-sm font-medium tracking-wide uppercase">{project.subtitle}</p>
          </div>
          <div className="flex gap-3 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub`}
                className="icon-link text-xl"
              >
                <FiGithub />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="icon-link text-xl"
              >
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
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 transition-transform duration-300 group-hover:scale-125" />
              {h}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-auto">
        <div className="flex flex-wrap gap-2 pt-8 mb-8">
          {project.tech.map((t) => (
            <span key={t} className="tag text-xs">{t}</span>
          ))}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClick(project);
          }}
          className="w-full py-4 bg-text-primary text-bg font-bold uppercase tracking-widest text-sm hover:bg-accent hover:text-bg transition-colors duration-300 flex items-center justify-center gap-2 group/btn"
        >
          View Case Study <FiArrowRight className="group-hover/btn:translate-x-1.5 transition-transform duration-300" />
        </button>
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const wrapperRef = useRef(null);
  const progressBarRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const handleCloseDetail = useCallback(() => setSelectedProject(null), []);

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
        const progressBar = progressBarRef.current;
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
            onUpdate: (self) => {
              if (progressBar) {
                progressBar.style.transform = `scaleX(${self.progress})`;
              }
            },
            onLeave: () => {
              if (progressBar) progressBar.style.transform = 'scaleX(0)';
            },
            onLeaveBack: () => {
              if (progressBar) progressBar.style.transform = 'scaleX(0)';
            },
          },
        });

        gsap.fromTo(
          '.project-card',
          { opacity: 0, x: 50 },
          {
            opacity: 1, x: 0, stagger: 0.12, duration: 0.85, ease: 'power3.out',
            scrollTrigger: { trigger: wrapper, start: 'top 72%', once: true },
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
        <div ref={wrapperRef} className="hidden md:flex items-center overflow-hidden h-screen bg-bg relative">
          <div className="section-container w-full">
            <div ref={trackRef} className="flex w-max gap-8 md:gap-12 pl-4 md:pl-24 pr-[50vw]">
              {projects.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} onClick={setSelectedProject} />
              ))}
              <div className="flex-shrink-0 w-32 flex items-center justify-center">
                <FiArrowRight className="text-text-subtle text-4xl" />
              </div>
            </div>
          </div>

          {/* Horizontal progress indicator inside pinned section */}
          <div className="absolute bottom-10 left-12 right-12 h-[2px] bg-border/40 overflow-hidden">
            <div
              ref={progressBarRef}
              className="proj-progress h-full w-full bg-accent origin-left scale-x-0 will-change-transform"
            />
          </div>
        </div>

        {/* Mobile grid */}
        <div className="proj-mobile-grid md:hidden section-container bg-surface">
          <div className="flex flex-col gap-6">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onClick={setSelectedProject} />
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Overlay */}
      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onClose={handleCloseDetail}
          nextProject={projects[(projects.findIndex((p) => p.id === selectedProject.id) + 1) % projects.length]}
          onSelectProject={setSelectedProject}
        />
      )}
    </>
  );
}
