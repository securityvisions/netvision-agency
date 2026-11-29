import React from 'react';

interface ShinyTextProps {
  text: string;
  speed?: number;
  className?: string;
}

export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  speed = 4.5,
  className = '',
}) => {
  return (
    <span
      className={`shiny-text ${className}`}
      style={{ '--shiny-duration': `${speed}s` } as React.CSSProperties}
    >
      {text}
    </span>
  );
};

export default ShinyText;
