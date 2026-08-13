import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const techStack = [
  'HTML & CSS',
  'JavaScript',
  'TypeScript',
  'React.js',
  'React Native',
  'Python',
  'FastAPI',
  'PostgreSQL',
  'MongoDB',
  'Supabase',
];

export default function Loader({ onComplete }) {
  const containerRef = useRef(null);
  const leftCurtainRef = useRef(null);
  const rightCurtainRef = useRef(null);
  const spotlightRef = useRef(null);
  const textRef = useRef(null);
  
  const [currentWord, setCurrentWord] = useState(techStack[0]);
  const [isUnmounted, setIsUnmounted] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      gsap.to(spotlightRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.8,
        ease: 'power3.out',
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    gsap.set(spotlightRef.current, {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => setIsUnmounted(true),
    });

    tl.to({ val: 0 }, {
      val: techStack.length - 1,
      duration: 2.0,
      ease: `steps(${techStack.length - 1})`,
      onUpdate: function () {
        setCurrentWord(techStack[Math.round(this.targets()[0].val)]);
      },
    });

    tl.to({}, { duration: 0.4 });

    tl.to(textRef.current, {
      y: -30,
      opacity: 0,
      duration: 0.5,
      ease: 'power2.inOut',
    }, 'fadeOut');
    
    tl.to(spotlightRef.current, {
      opacity: 0,
      duration: 0.5,
    }, 'fadeOut');

    tl.add(() => onComplete(), 'fadeOut+=0.2');

    tl.to(leftCurtainRef.current, {
      xPercent: -100,
      duration: 1.4,
      ease: 'power4.inOut',
    }, 'open');
    
    tl.to(rightCurtainRef.current, {
      xPercent: 100,
      duration: 1.4,
      ease: 'power4.inOut',
    }, 'open');

  }, { scope: containerRef });

  if (isUnmounted) return null;

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] pointer-events-none flex">
      {/* Curtains */}
      <div ref={leftCurtainRef} className="w-1/2 h-full bg-surface relative pointer-events-auto border-r border-border/50" />
      <div ref={rightCurtainRef} className="w-1/2 h-full bg-surface relative pointer-events-auto" />

      {/* Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* Soft Spotlight */}
        <div
          ref={spotlightRef}
          className="pointer-events-none absolute w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] rounded-full opacity-[0.08] -translate-x-1/2 -translate-y-1/2"
          style={{
            background: 'radial-gradient(circle, #7c6ff7 0%, transparent 70%)',
            filter: 'blur(50px)',
          }}
        />

        {/* Text */}
        <div ref={textRef} className="relative z-10 flex flex-col items-center justify-center text-center select-none">
          <span className="font-body font-medium text-text-muted mb-6 tracking-[0.2em] text-xs uppercase">
            Initializing Stack
          </span>
          <h1 className="font-display text-text-primary leading-[0.9]" style={{ fontSize: 'clamp(4rem, 12vw, 10rem)' }}>
            <span className="italic">{currentWord}</span>
          </h1>
        </div>
      </div>
    </div>
  );
}
