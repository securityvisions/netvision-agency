import React from 'react';

interface NetVisionLogoProps {
  className?: string;
  size?: number;
  /** Fill color for the body; defaults to currentColor so it adapts to light/dark themes */
  bodyColor?: string;
  /** Fill color for the eyes */
  eyeColor?: string;
  ariaLabel?: string;
}

export const NetVisionLogo: React.FC<NetVisionLogoProps> = ({
  className = '',
  size = 26,
  bodyColor = 'currentColor',
  eyeColor = 'var(--nv-logo-eye, #FFFFFF)',
  ariaLabel,
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 120 120"
    width={size}
    height={size}
    fill="none"
    className={`nv-logo-mark${className ? ` ${className}` : ''}`}
    aria-hidden={ariaLabel ? undefined : true}
    aria-label={ariaLabel}
    role={ariaLabel ? 'img' : undefined}
  >
    <path
      d="M22 96V56C22 33.9 39.9 18 62 18C84.1 18 98 33.9 98 56V96C98 100.4 94.4 104 90 104H73C68.6 104 65 100.4 65 96V64C65 59.6 62.3 56.5 58.5 56.5C54.7 56.5 52 59.6 52 64V96C52 100.4 48.4 104 44 104H30C25.6 104 22 100.4 22 96Z"
      fill={bodyColor}
    />
    <ellipse cx="66" cy="39" rx="5.2" ry="7.4" transform="rotate(-6 66 39)" fill={eyeColor} />
    <ellipse cx="81.5" cy="38" rx="5.2" ry="7.4" transform="rotate(-6 81.5 38)" fill={eyeColor} />
  </svg>
);

export default NetVisionLogo;
