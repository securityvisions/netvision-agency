import React, { useEffect, useMemo, useRef, useState } from 'react';
import NetVisionLogo from './NetVisionLogo';

interface ScrollManifestoProps {
  eyebrow: string;
  text: string;
}

export const ScrollManifesto: React.FC<ScrollManifestoProps> = ({ eyebrow, text }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  const words = useMemo(() => text.trim().split(/\s+/), [text]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Smoothly illuminate from when section enters lower 82% to upper 28%
      const start = vh * 0.84;
      const end = vh * 0.28;
      const raw = (start - rect.top) / (start - end + rect.height * 0.35);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="manifesto-section"
      aria-label={eyebrow}
    >
      {/* Giant tilted background mascot quietly tracking cursor & blinking */}
      <div className="manifesto-bg-mascot" aria-hidden="true">
        <NetVisionLogo
          size={340}
          bodyColor="rgba(255, 255, 255, 0.065)"
          eyeColor="#000000"
          animated
        />
      </div>

      <div className="container">
        <div className="manifesto-inner">
          <span className="manifesto-eyebrow">{eyebrow}</span>
          <p className="manifesto-text">
            {words.map((word, idx) => {
              const wordThreshold = idx / Math.max(words.length, 1);
              const lit = progress >= wordThreshold;
              return (
                <React.Fragment key={`${idx}-${word}`}>
                  <span className={`manifesto-word${lit ? ' is-lit' : ''}`}>
                    {word}
                  </span>{' '}
                </React.Fragment>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ScrollManifesto;
