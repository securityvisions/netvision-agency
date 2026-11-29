import React, { useEffect, useRef, useState } from 'react';

interface OdometerCounterProps {
  value: string;
  className?: string;
}

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const EN_DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export const OdometerCounter: React.FC<OdometerCounterProps> = ({ value, className = '' }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      setActive(true);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const chars = Array.from(value);

  return (
    <span ref={ref} className={`odo-wrap ${className}`} dir="ltr" aria-label={value}>
      {chars.map((ch, idx) => {
        const faIdx = FA_DIGITS.indexOf(ch);
        const enIdx = EN_DIGITS.indexOf(ch);
        const isFaDigit = faIdx !== -1;
        const isEnDigit = enIdx !== -1;

        if (!isFaDigit && !isEnDigit) {
          return (
            <span className="odo-static" key={`${idx}-${ch}`}>
              {ch}
            </span>
          );
        }

        const digitList = isFaDigit ? FA_DIGITS : EN_DIGITS;
        const target = isFaDigit ? faIdx : enIdx;

        return (
          <span className="odo-digit-window" key={`${idx}-${ch}`} aria-hidden="true">
            {/* Invisible ghost of the exact target glyph so narrow Persian digits keep natural kerning */}
            <span className="odo-digit-sizer">{ch}</span>
            <span
              className="odo-digit-reel"
              style={{
                transform: active
                  ? `translate(-50%, -${target * 10}%)`
                  : 'translate(-50%, 0%)',
                transitionDelay: `${idx * 70}ms`,
              }}
            >
              {digitList.map((d) => (
                <span className="odo-digit-cell" key={d}>
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
};

export default OdometerCounter;
