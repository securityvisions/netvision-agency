import React, { useEffect, useRef } from 'react';

interface NetVisionLogoProps {
  className?: string;
  size?: number;
  /** Fill color for the body; defaults to currentColor so it adapts to light/dark themes */
  bodyColor?: string;
  /** Fill color for the eyes */
  eyeColor?: string;
  /** Enable subtle cursor eye-tracking & natural blinking */
  animated?: boolean;
  ariaLabel?: string;
}

export const NetVisionLogo: React.FC<NetVisionLogoProps> = ({
  className = '',
  size = 26,
  bodyColor = 'currentColor',
  eyeColor = 'var(--nv-logo-eye, #FFFFFF)',
  animated = true,
  ariaLabel,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!animated || typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (reduced || isCoarse) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const flush = () => {
      rafId = 0;
      const el = svgRef.current;
      if (!el) return;
      el.style.setProperty('--eye-x', `${targetX.toFixed(2)}px`);
      el.style.setProperty('--eye-y', `${targetY.toFixed(2)}px`);
    };

    const onMove = (e: PointerEvent) => {
      const el = svgRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(1, Math.hypot(dx, dy) / 260);
      // Max 3.2 SVG units horizontally, 2.6 vertically so eyes stay comfortably inside the silhouette
      targetX = Math.cos(angle) * 3.2 * dist;
      targetY = Math.sin(angle) * 2.6 * dist;
      if (!rafId) rafId = window.requestAnimationFrame(flush);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(flush);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [animated]);

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      width={size}
      height={size}
      fill="none"
      className={`nv-logo-mark${animated ? ' is-animated' : ''}${className ? ` ${className}` : ''}`}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      role={ariaLabel ? 'img' : undefined}
    >
      <path
        d="M22 96V56C22 33.9 39.9 18 62 18C84.1 18 98 33.9 98 56V96C98 100.4 94.4 104 90 104H73C68.6 104 65 100.4 65 96V64C65 59.6 62.3 56.5 58.5 56.5C54.7 56.5 52 59.6 52 64V96C52 100.4 48.4 104 44 104H30C25.6 104 22 100.4 22 96Z"
        fill={bodyColor}
      />
      <g className="nv-logo-eyes-track">
        <g className="nv-logo-eyes-blink">
          <ellipse
            cx="66"
            cy="39"
            rx="5.2"
            ry="7.4"
            transform="rotate(-6 66 39)"
            fill={eyeColor}
          />
          <ellipse
            cx="81.5"
            cy="38"
            rx="5.2"
            ry="7.4"
            transform="rotate(-6 81.5 38)"
            fill={eyeColor}
          />
        </g>
      </g>
    </svg>
  );
};

export default NetVisionLogo;
