import React from 'react';

interface StarBorderProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export const StarBorder: React.FC<StarBorderProps> = ({
  children,
  className = '',
  speed = 6,
}) => {
  return (
    <div
      className={`star-border-wrap ${className}`}
      style={{ '--star-speed': `${speed}s` } as React.CSSProperties}
    >
      <div className="star-border-beam" aria-hidden="true" />
      <div className="star-border-inner">{children}</div>
    </div>
  );
};

export default StarBorder;
