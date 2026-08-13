import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { FiX, FiGithub, FiExternalLink, FiArrowRight, FiPlay, FiImage } from 'react-icons/fi';

export default function ProjectDetail({ project, onClose, nextProject }) {
  const containerRef = useRef(null);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  useEffect(() => {
    if (!project?.media?.length) return;

    const currentMedia = project.media[activeMediaIndex];
    let timer;

    // Only auto-advance if it's an image or placeholder without a real video playing
    if (currentMedia.type !== 'video' || !currentMedia.url) {
      timer = setTimeout(() => {
        setActiveMediaIndex((prev) => (prev + 1) % project.media.length);
      }, 800);
    }

    return () => clearTimeout(timer);
  }, [activeMediaIndex, project]);

  useEffect(() => {
    // Lock body scroll
    document.body.style.overflow = 'hidden';
    
    // Animate in
    gsap.fromTo(containerRef.current,
      { y: '100%' },
      { y: '0%', duration: 0.8, ease: 'power4.inOut' }
    );

    // Keyboard navigation (ESC to close)
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleClose = () => {
    gsap.to(containerRef.current, {
      y: '100%',
      duration: 0.6,
      ease: 'power3.in',
      onComplete: onClose
    });
  };

  if (!project || !project.caseStudy) return null;

  const { caseStudy } = project;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-50 bg-bg overflow-y-auto overflow-x-hidden selection:bg-accent selection:text-white"
      data-lenis-prevent="true"
    >
      {/* Top Bar Navigation */}
      <div className="fixed top-0 left-0 right-0 h-24 flex items-center justify-between px-6 md:px-12 z-10 bg-bg/90 backdrop-blur-md">
        <span className="font-mono text-sm tracking-widest text-text-muted uppercase">
          [ Case Study ]
        </span>
        <button 
          onClick={handleClose}
          className="group flex items-center justify-center w-12 h-12 rounded-full border border-border hover:border-accent transition-colors duration-300"
        >
          <FiX className="text-2xl text-text-primary group-hover:text-accent transition-colors" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-28 pb-32">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-text-primary uppercase leading-[0.9] tracking-tight">
            {project.title}
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24 border-t border-border pt-8">
            <div className="md:col-span-1 flex flex-col gap-8">
              <div>
                <p className="text-xs font-mono text-text-muted mb-2 uppercase tracking-widest">Role</p>
                <p className="text-lg font-medium text-text-primary">Full Stack Developer</p>
              </div>
              <div>
                <p className="text-xs font-mono text-text-muted mb-2 uppercase tracking-widest">Context</p>
                <p className="text-lg font-medium text-text-primary">{project.org || 'Independent'}</p>
              </div>
              <div>
                <p className="text-xs font-mono text-text-muted mb-2 uppercase tracking-widest">Timeline</p>
                <p className="text-lg font-medium text-text-primary">{project.period}</p>
              </div>
              
              <div className="flex gap-4 pt-4 border-t border-border/50">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-accent transition-colors">
                    <FiGithub className="text-lg" /> Code
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-accent transition-colors">
                    <FiExternalLink className="text-lg" /> {project.demo.endsWith('.apk') ? 'Download APK' : 'Live Demo'}
                  </a>
                )}
              </div>
            </div>

            {/* Brutalist Stacked Media Deck */}
            <div className={`md:col-span-3 pb-12 pr-4 md:pr-12 ${project.layout === 'mobile' ? 'flex flex-col items-center' : ''}`}>
              <div className={`relative ${project.layout === 'mobile' ? 'w-[85vw] max-w-[320px]' : 'w-full aspect-[16/10] md:aspect-video'}`}>
                
                {/* Hidden placeholder to force the container to perfectly wrap the mobile image aspect ratio */}
                {project.layout === 'mobile' && project.media?.[0]?.url && (
                  <img src={project.media[0].url} className="w-full h-auto opacity-0 pointer-events-none" alt="" />
                )}

                {project.media?.map((m, idx) => {
                  const distance = (idx - activeMediaIndex + project.media.length) % project.media.length;
                  const isFront = distance === 0;

                  return (
                    <div 
                      key={idx}
                      className="absolute inset-0 w-full h-full bg-surface border-2 md:border-4 border-text-primary transition-all duration-150 ease-in-out cursor-pointer"
                      onClick={() => setActiveMediaIndex((prev) => (prev + 1) % project.media.length)}
                      style={{ 
                        boxShadow: isFront ? `12px 12px 0px ${project.color}` : 'none',
                        zIndex: project.media.length - distance,
                        transform: `translate(${distance * 12}px, ${distance * 12}px) scale(${1 - distance * 0.03})`,
                        opacity: distance > 2 ? 0 : 1,
                      }}
                    >
                      {m.url ? (
                        m.type === 'video' ? (
                          <video 
                            src={m.url} 
                            autoPlay={isFront}
                            loop={false}
                            muted 
                            playsInline 
                            className="w-full h-full object-cover"
                            onEnded={() => setActiveMediaIndex((prev) => (prev + 1) % project.media.length)}
                          />
                        ) : (
                          <img src={m.url} alt={`${project.title} screenshot ${idx}`} className="w-full h-full object-cover" />
                        )
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#111]">
                          <span className="w-20 h-20 border-2 border-text-muted rounded-full mb-6 flex items-center justify-center">
                            {m.type === 'video' ? (
                              <FiPlay className="text-4xl text-text-muted ml-2" />
                            ) : (
                              <FiImage className="text-4xl text-text-muted" />
                            )}
                          </span>
                          <h3 className="font-display text-2xl md:text-4xl text-text-muted opacity-50 tracking-widest mb-4 uppercase">{m.placeholder}</h3>
                          <p className="text-text-muted font-mono text-xs max-w-xs">Update the url in portfolio.js</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-center gap-2 mt-8">
                {project.media?.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveMediaIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${idx === activeMediaIndex ? 'w-8 bg-text-primary' : 'w-2 bg-border'}`}
                  />
                ))}
              </div>
            </div>
          </div>

        {/* Overview */}
        <div className="max-w-3xl mx-auto mb-24">
          <h2 className="text-xl font-bold uppercase tracking-widest mb-6 border-b border-text-primary inline-block pb-2">Overview</h2>
          <p className="text-2xl md:text-3xl text-text-primary font-light leading-relaxed">
            {caseStudy.overview}
          </p>
        </div>

        {/* Problem / Solution Brutalist Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-24">
          <div className="bg-surface p-8 md:p-12 border-2 border-text-primary relative group hover:-translate-y-2 transition-transform duration-300" style={{ boxShadow: `8px 8px 0px rgba(255,255,255,0.05)` }}>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-3">
              <span className="w-2 h-2 bg-[#f43f5e] rounded-full"></span>
              The Problem
            </h3>
            <p className="text-text-secondary leading-loose text-lg">
              {caseStudy.problem}
            </p>
          </div>
          <div className="bg-text-primary text-bg p-8 md:p-12 border-2 border-text-primary relative group hover:-translate-y-2 transition-transform duration-300" style={{ boxShadow: `8px 8px 0px ${project.color}` }}>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-3" style={{ color: project.color }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: project.color }}></span>
              The Solution
            </h3>
            <p className="text-bg/80 leading-loose text-lg font-medium">
              {caseStudy.solution}
            </p>
          </div>
        </div>

        {/* Results */}
        <div className="mb-24">
          <h2 className="text-xl font-bold text-center uppercase tracking-widest mb-12">The Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {caseStudy.results.map((result, idx) => (
              <div 
                key={idx}
                className="bg-[#f59e0b] text-black p-8 text-center border-2 border-black relative transform hover:-translate-y-1 transition-transform"
                style={{ boxShadow: '6px 6px 0px rgba(255,255,255,0.1)' }}
              >
                <div className="font-display text-5xl md:text-6xl font-bold mb-2 tracking-tighter">{result.value}</div>
                <div className="font-mono text-xs uppercase tracking-widest font-bold opacity-80">{result.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="text-center mb-32 border-t border-border pt-16">
          <h2 className="text-sm font-bold uppercase tracking-widest mb-8 text-text-muted">Tech Stack</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {project.tech.map((t) => (
              <span key={t} className="px-6 py-3 border border-border rounded-full text-sm font-medium hover:border-text-primary transition-colors">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
