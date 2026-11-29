import React, { useEffect, useRef, useState } from 'react';

interface DecryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
  triggerOnHover?: boolean;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·+';

export const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  className = '',
  speed = 24,
  triggerOnHover = true,
}) => {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const runDecode = () => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplay(text);
      return;
    }

    if (timerRef.current) window.clearInterval(timerRef.current);

    let iteration = 0;
    timerRef.current = window.setInterval(() => {
      iteration += 0.75;
      const next = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ' || ch === '/' || ch === '·') return ch;
          if (idx < iteration) return text[idx];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');

      setDisplay(next);
      if (iteration >= text.length) {
        setDisplay(text);
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
      }
    }, speed);
  };

  useEffect(() => {
    runDecode();
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      className={className}
      dir="ltr"
      onMouseEnter={triggerOnHover ? runDecode : undefined}
    >
      {display}
    </span>
  );
};

export default DecryptedText;
