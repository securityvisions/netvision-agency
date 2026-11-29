import React, { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  usePersianDigits?: boolean;
  separator?: string;
  className?: string;
}

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

function formatNumber(n: number, separator: string, usePersian: boolean): string {
  const rounded = Math.round(n);
  const str = separator
    ? rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator)
    : rounded.toString();
  if (!usePersian) return str;
  return str.replace(/\d/g, (d) => FA_DIGITS[Number(d)] ?? d);
}

export const CountUp: React.FC<CountUpProps> = ({
  to,
  from = 0,
  duration = 1150,
  prefix = '',
  suffix = '',
  usePersianDigits = false,
  separator = '',
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(from);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      setValue(to);
      hasAnimated.current = true;
      return;
    }

    let rafId = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        obs.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          // Smooth exponential ease-out
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          setValue(from + (to - from) * eased);
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setValue(to);
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [from, to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatNumber(value, separator, usePersianDigits)}
      {suffix}
    </span>
  );
};

export default CountUp;
