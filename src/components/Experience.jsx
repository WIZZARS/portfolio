import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      // Header animation
      gsap.fromTo(
        '.exp-header',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6,
          scrollTrigger: { trigger: '.exp-header', start: 'top 85%', once: true },
        }
      );

      // Animate the main timeline line drawing down perfectly synchronously with the center of the screen
      gsap.fromTo('.timeline-line-active',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 50%',
            end: 'bottom 50%',
            scrub: 1,
          }
        }
      );

      // Animate the branch highlights using a clip-path mask for perfect sync
      gsap.utils.toArray('.branch-active-container').forEach((container) => {
        gsap.to(container, {
          clipPath: 'inset(0 0 0% 0)',
          ease: 'none',
          scrollTrigger: {
            trigger: container.closest('.branch-wrapper'),
            start: 'top 50%',
            end: 'bottom 50%',
            scrub: 1,
          }
        });
      });

      // Light up the nodes perfectly as the line hits them (at 50% viewport)
      gsap.utils.toArray('.timeline-node').forEach((node) => {
        const isBranched = node.classList.contains('branched-node');
        const glowColor = isBranched ? 'rgba(0,240,255,0.8)' : 'rgba(124,111,247,0.8)';
        const bgColor = isBranched ? '#00f0ff' : '#7c6ff7';

        gsap.to(node, {
          backgroundColor: bgColor,
          boxShadow: `0 0 15px ${glowColor}`,
          duration: 0.3,
          scrollTrigger: {
            trigger: node,
            start: 'top 50%',
            toggleActions: 'play none none reverse',
          }
        });
      });

      // Animate year text sliding in
      gsap.utils.toArray('.year-text').forEach((year) => {
        gsap.fromTo(year,
          { x: -50, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 1, ease: 'power4.out',
            scrollTrigger: { trigger: year, start: 'top 85%' }
          }
        );
      });

      // Animate nodes popping in
      gsap.utils.toArray('.timeline-node').forEach((node) => {
        gsap.fromTo(node,
          { scale: 0 },
          { scale: 1, duration: 0.6, ease: 'back.out(2)', scrollTrigger: { trigger: node, start: 'top 85%' } }
        );
      });

      // Animate experience cards sliding up
      gsap.utils.toArray('.exp-card').forEach((card) => {
        gsap.fromTo(card,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 85%' } }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section id="experience" ref={containerRef} className="py-24 md:py-40 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <div className="exp-header mb-24 md:mb-32">
          <p className="text-accent text-sm font-body tracking-[0.2em] uppercase mb-4">Career</p>
          <h2 className="text-5xl md:text-7xl font-display text-text-primary tracking-tight">Experience.</h2>
        </div>

        <div className="timeline-container relative pb-20">
          {/* Static Background Line */}
          <div className="absolute left-[16px] md:left-[32px] top-0 bottom-0 w-[1px] bg-border/50"></div>
          {/* Active Animated Line (Scroll scrubbing) */}
          <div className="timeline-line-active absolute left-[16px] md:left-[32px] top-0 bottom-0 w-[1px] bg-accent origin-top"></div>

          <div className="space-y-32">
            {experience.map((group, groupIdx) => (
              <div key={groupIdx} className="relative">
                {/* Year Marker */}
                <div className="relative flex items-center mb-16">
                  {/* Outer circle node for the year */}
                  <div className="timeline-node absolute left-[8px] md:left-[24px] w-[17px] h-[17px] rounded-full border-2 border-text-muted bg-bg z-10"></div>
                  <h3 className="year-text font-display text-6xl md:text-8xl text-text-primary ml-16 md:ml-32 tracking-tight">
                    {group.year}
                  </h3>
                </div>

                {/* Experience Items within the year */}
                <div className={`relative branch-wrapper ${group.items.length > 1 ? 'pt-12 pb-12' : ''}`}>
                  
                  {group.items.length > 1 && (
                    <>
                      {/* --- BASE GRAY BRANCH --- */}
                      <svg className="absolute left-[16.5px] md:left-[32.5px] top-0 w-[16px] md:w-[32px] h-[48px] stroke-border/50 hidden md:block" fill="none">
                        <path d="M 0 0 C 0 24, 32 24, 32 48" strokeWidth="1" />
                      </svg>
                      <svg className="absolute left-[16.5px] md:left-[32.5px] top-0 w-[16px] h-[48px] stroke-border/50 md:hidden" fill="none">
                        <path d="M 0 0 C 0 24, 16 24, 16 48" strokeWidth="1" />
                      </svg>
                      <div className="absolute left-[32px] md:left-[64px] top-[48px] bottom-[48px] w-[1px] bg-border/50"></div>
                      <svg className="absolute left-[16.5px] md:left-[32.5px] bottom-0 w-[16px] md:w-[32px] h-[48px] stroke-border/50 hidden md:block" fill="none">
                        <path d="M 32 0 C 32 24, 0 24, 0 48" strokeWidth="1" />
                      </svg>
                      <svg className="absolute left-[16.5px] md:left-[32.5px] bottom-0 w-[16px] h-[48px] stroke-border/50 md:hidden" fill="none">
                        <path d="M 16 0 C 16 24, 0 24, 0 48" strokeWidth="1" />
                      </svg>

                      {/* --- ACTIVE CYAN HIGHLIGHT BRANCH (Masked for perfect sync) --- */}
                      <div className="absolute inset-0 branch-active-container pointer-events-none z-10" style={{ clipPath: 'inset(0 0 100% 0)' }}>
                        <svg className="absolute left-[16.5px] md:left-[32.5px] top-0 w-[16px] md:w-[32px] h-[48px] overflow-visible hidden md:block" fill="none">
                          <path d="M 0 0 C 0 24, 32 24, 32 48" stroke="#00f0ff" strokeWidth="2" style={{filter: 'drop-shadow(0 0 6px rgba(0,240,255,0.6))'}} />
                        </svg>
                        <svg className="absolute left-[16.5px] md:left-[32.5px] top-0 w-[16px] h-[48px] overflow-visible md:hidden" fill="none">
                          <path d="M 0 0 C 0 24, 16 24, 16 48" stroke="#00f0ff" strokeWidth="2" style={{filter: 'drop-shadow(0 0 6px rgba(0,240,255,0.6))'}} />
                        </svg>
                        
                        <div className="absolute left-[31.5px] md:left-[63.5px] top-[48px] bottom-[48px] w-[2px] bg-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.6)]"></div>

                        <svg className="absolute left-[16.5px] md:left-[32.5px] bottom-0 w-[16px] md:w-[32px] h-[48px] overflow-visible hidden md:block" fill="none">
                          <path d="M 32 0 C 32 24, 0 24, 0 48" stroke="#00f0ff" strokeWidth="2" style={{filter: 'drop-shadow(0 0 6px rgba(0,240,255,0.6))'}} />
                        </svg>
                        <svg className="absolute left-[16.5px] md:left-[32.5px] bottom-0 w-[16px] h-[48px] overflow-visible md:hidden" fill="none">
                          <path d="M 16 0 C 16 24, 0 24, 0 48" stroke="#00f0ff" strokeWidth="2" style={{filter: 'drop-shadow(0 0 6px rgba(0,240,255,0.6))'}} />
                        </svg>
                      </div>
                    </>
                  )}

                  <div className="space-y-24">
                    {group.items.map((item) => {
                      const isBranched = group.items.length > 1;
                      
                      return (
                        <div key={item.id} className="relative group">
                          {/* Inner dot node for the item */}
                          <div className={`timeline-node absolute top-[14px] w-[9px] h-[9px] rounded-full bg-border z-10 transition-all ${isBranched ? 'branched-node left-[28px] md:left-[60px]' : 'left-[12px] md:left-[28px]'}`}></div>
                          
                          <div className={`exp-card ${isBranched ? 'ml-16 md:ml-24 lg:ml-40' : 'ml-16 md:ml-32'}`}>
                            <div className={`grid grid-cols-1 gap-12 items-start ${item.image ? 'lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_500px]' : ''}`}>
                              
                              {/* Content Section */}
                              <div>
                                <div className="flex items-center gap-3 mb-3">
                                  {/* Company Logo / Pseudo Logo */}
                                  {item.logo ? (
                                    <div className="w-8 h-8 rounded bg-surface flex items-center justify-center border border-border overflow-hidden p-0.5">
                                      <img src={item.logo} alt={`${item.company} logo`} className="w-full h-full object-contain" />
                                    </div>
                                  ) : (
                                    <div className="w-6 h-6 rounded bg-surface flex items-center justify-center border border-border">
                                      <span className="text-[11px] text-text-primary font-bold">{item.company.charAt(0)}</span>
                                    </div>
                                  )}
                                  <h4 className="text-lg md:text-xl font-body font-medium text-text-muted">
                                    {item.company}
                                  </h4>
                                </div>
                                
                                <h3 className="text-3xl md:text-4xl font-display text-text-primary mb-3">
                                  {item.role}
                                </h3>
                                <p className="text-sm font-body text-text-subtle mb-8 tracking-wide">
                                  {item.period} <span className="mx-2 text-border">•</span> {item.type}
                                </p>

                                <ul className="space-y-4 mb-10">
                                  {item.bullets.map((bullet, i) => (
                                    <li key={i} className="text-base text-text-muted font-light leading-relaxed">
                                      {bullet}
                                    </li>
                                  ))}
                                </ul>

                                <div className="flex flex-wrap gap-2">
                                  {item.skills.map((skill) => (
                                    <span key={skill} className="px-3 py-1.5 text-xs font-medium border border-border/50 rounded-full text-text-muted bg-surface/30">
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              {/* Image Thumbnail Section */}
                              {item.image && (
                                <div className="relative w-full aspect-[4/3] rounded-xl border border-border/50 bg-surface overflow-hidden group-hover:border-accent/50 transition-colors duration-500 flex flex-col items-center justify-center p-6 shadow-xl shadow-black/10">
                                  <div className="absolute inset-0 bg-gradient-to-br from-surface to-bg opacity-50 pointer-events-none"></div>
                                  <img src={item.image} alt={item.role} className="relative z-10 w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" />
                                </div>
                              )}

                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
