import React, { useRef, useState } from 'react';
import type { TeamMember } from '../data/content';

interface TeamCardProps {
  member: TeamMember;
  ctaLabel: string;
  isTouch: boolean;
}

/**
 * beUI-inspired 3D Tilt + Progressive Bottom Blur Portrait Card.
 * Uses 6 stepped backdrop-filter blur layers with overlapping linear-gradient masks
 * for a seamless iOS-grade Gaussian blur transition at the bottom half of the portrait.
 */
export const TeamCard: React.FC<TeamCardProps> = ({ member, ctaLabel, isTouch }) => {
  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 25, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (isTouch || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 9;
    const rx = (0.5 - py) * 9;
    setTilt({ rx, ry, gx: px * 100, gy: py * 100, active: true });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 25, active: false });
  };

  return (
    <article
      ref={cardRef}
      className={`team-card reveal${tilt.active ? ' is-tilting' : ''}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        isTouch
          ? undefined
          : {
              transform: tilt.active
                ? `perspective(960px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-4px)`
                : 'perspective(960px) rotateX(0deg) rotateY(0deg) translateY(0px)',
            }
      }
    >
      {/* Full-bleed Portrait Image */}
      <img
        src={member.photo}
        alt={member.name}
        className="team-card-photo"
        width={600}
        height={800}
        loading="lazy"
        decoding="async"
      />

      {/* Subtle beUI specular hover glare */}
      {!isTouch && (
        <div
          className="team-card-glare"
          aria-hidden="true"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.18), transparent 72%)`,
          }}
        />
      )}

      {/* Top subtle status badge */}
      <div className="team-card-top">
        <span className="team-card-index">{member.index}</span>
        <span className="team-card-handle" dir="ltr">
          {member.handle}
        </span>
      </div>

      {/* 6-Layer True Progressive Bottom Gaussian Blur */}
      <div className="progressive-blur" aria-hidden="true">
        <div className="pb-layer pb-1" />
        <div className="pb-layer pb-2" />
        <div className="pb-layer pb-3" />
        <div className="pb-layer pb-4" />
        <div className="pb-layer pb-5" />
        <div className="pb-layer pb-6" />
        <div className="pb-scrim" />
      </div>

      {/* Crisp Floating Editorial Footer over Blurred Zone */}
      <div className="team-card-content">
        <div className="team-card-meta">
          <h3 className="team-card-name">{member.name}</h3>
          <p className="team-card-role">{member.role}</p>
        </div>

        <a href="#contact" className="team-card-pill">
          <span>{ctaLabel}</span>
          <span className="team-pill-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </article>
  );
};
