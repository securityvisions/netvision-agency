import React from 'react';

interface LogoLoopItem {
  name: string;
  meta?: string;
}

interface LogoLoopProps {
  items: LogoLoopItem[];
  speedSeconds?: number;
  className?: string;
}

export const LogoLoop: React.FC<LogoLoopProps> = ({
  items,
  speedSeconds = 32,
  className = '',
}) => {
  return (
    <div
      className={`logo-loop ${className}`}
      dir="ltr"
      style={{ '--logo-loop-duration': `${speedSeconds}s` } as React.CSSProperties}
      aria-label="Client & capability strip"
    >
      <div className="logo-loop-track">
        {[0, 1].map((dup) => (
          <div className="logo-loop-group" key={dup} aria-hidden={dup === 1}>
            {items.map((item, idx) => (
              <span className="logo-loop-item" key={`${dup}-${idx}`}>
                <span className="logo-loop-name">{item.name}</span>
                {item.meta && <span className="logo-loop-meta">{item.meta}</span>}
                <span className="logo-loop-sep" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoLoop;
