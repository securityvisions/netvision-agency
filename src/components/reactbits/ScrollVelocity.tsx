import React, { useEffect, useRef } from 'react';

interface ScrollVelocityProps {
  texts: string[];
  className?: string;
}

export const ScrollVelocity: React.FC<ScrollVelocityProps> = ({ texts, className = '' }) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const lastScrollRef = useRef(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    lastScrollRef.current = window.scrollY;
    const onScroll = () => {
      const curr = window.scrollY;
      const delta = curr - lastScrollRef.current;
      lastScrollRef.current = curr;
      velocityRef.current = Math.max(-18, Math.min(18, velocityRef.current + delta * 0.14));
    };

    let rafId = 0;
    const loop = () => {
      velocityRef.current *= 0.92;
      offsetRef.current -= 0.45 + Math.abs(velocityRef.current) * 0.35;
      const el = trackRef.current;
      if (el) {
        const half = el.scrollWidth / 2 || 1;
        if (Math.abs(offsetRef.current) >= half) {
          offsetRef.current += half;
        }
        el.style.transform = `translate3d(${offsetRef.current.toFixed(1)}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={`scroll-velocity ${className}`} dir="ltr" aria-hidden="true">
      <div className="scroll-velocity-track" ref={trackRef}>
        {[0, 1, 2, 3].map((dup) => (
          <div className="scroll-velocity-group" key={dup}>
            {texts.map((item, idx) => (
              <span className="scroll-velocity-item" key={`${dup}-${idx}`}>
                <span>{item}</span>
                <span className="scroll-velocity-dot">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollVelocity;
