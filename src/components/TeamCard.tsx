import React, { useRef } from 'react';
import type { TeamMember } from '../data/content';

interface TeamCardProps {
  member: TeamMember;
  ctaLabel: string;
  isTouch: boolean;
  onOpenProfile: () => void;
}

/**
 * GPU-safe Progressive Bottom Blur Portrait Card.
 * Clicking anywhere on the card opens the Swiss editorial monograph profile modal.
 */
export const TeamCard: React.FC<TeamCardProps> = ({
  member,
  ctaLabel,
  isTouch,
  onOpenProfile,
}) => {
  const cardRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (isTouch || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const gx = ((e.clientX - rect.left) / rect.width) * 100;
    const gy = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty('--gx', `${gx.toFixed(1)}%`);
    cardRef.current.style.setProperty('--gy', `${gy.toFixed(1)}%`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenProfile();
    }
  };

  return (
    <div className="team-card-slot reveal">
      <article
        ref={cardRef}
        className="team-card"
        role="button"
        tabIndex={0}
        aria-label={`${member.name} — ${ctaLabel}`}
        onClick={onOpenProfile}
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointerMove}
      >
        {/* Sharp Portrait Base */}
        <img
          src={member.photo}
          alt={member.name}
          className="team-card-photo"
          width={600}
          height={790}
          loading="lazy"
          decoding="async"
        />

        {/* Seamless Progressive Bottom Blur Layer (masked blurred portrait + scrim) */}
        <div className="progressive-blur" aria-hidden="true">
          <img
            src={member.photo}
            alt=""
            className="team-card-photo-blur"
            width={600}
            height={790}
            loading="lazy"
            decoding="async"
          />
          <div className="pb-scrim" />
        </div>

        {/* Subtle cursor-following specular sheen (CSS vars only, zero re-renders) */}
        {!isTouch && <div className="team-card-glare" aria-hidden="true" />}

        {/* Top subtle index & handle */}
        <div className="team-card-top">
          <span className="team-card-index">{member.index}</span>
          <span className="team-card-handle" dir="ltr">
            {member.handle}
          </span>
        </div>

        {/* Crisp Floating Editorial Footer over Blurred Zone */}
        <div className="team-card-content">
          <div className="team-card-meta">
            <h3 className="team-card-name">{member.name}</h3>
            <p className="team-card-role">{member.role}</p>
          </div>

          <span className="team-card-pill">
            <span>{ctaLabel}</span>
            <span className="team-pill-arrow" aria-hidden="true">
              ↗
            </span>
          </span>
        </div>
      </article>
    </div>
  );
};
