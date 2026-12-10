import React, { useEffect, useState } from 'react';
import NovelleLogo from './NovelleLogo';

const PRELOADER_KEY = 'novelle-preloader-seen';
/**
 * Pre-rename key. Still read so a returning visitor is not made to sit through the
 * 680ms curtain again; never written, so the old name cannot leak back into storage.
 */
const LEGACY_PRELOADER_KEY = 'netvision-preloader-seen';

export const CinematicPreloader: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      const seen =
        window.sessionStorage.getItem(PRELOADER_KEY) ??
        window.sessionStorage.getItem(LEGACY_PRELOADER_KEY);
      return !seen;
    } catch {
      return false;
    }
  });
  const [count, setCount] = useState(0);
  const [lifting, setLifting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    try {
      window.sessionStorage.setItem(PRELOADER_KEY, '1');
    } catch {
      // ignore storage errors
    }

    const start = performance.now();
    const duration = 680;
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setLifting(true);
        window.setTimeout(() => setVisible(false), 480);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`preloader-curtain${lifting ? ' is-lifting' : ''}`}
      aria-hidden="true"
      dir="ltr"
    >
      <div className="preloader-inner">
        <div className="preloader-brand-row">
          <NovelleLogo size={54} bodyColor="#FFFFFF" eyeColor="#09090B" animated />
          <span className="preloader-brand">Novelle</span>
        </div>
        <div className="preloader-meta">
          <span>EST. 2025 · STUDIO</span>
          <span className="preloader-count">{String(count).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  );
};

export default CinematicPreloader;
