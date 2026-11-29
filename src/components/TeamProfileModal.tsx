import React, { useEffect } from 'react';
import type { Lang, TeamMember } from '../data/content';
import { useSensoryUI } from '../lib/sensory-ui';

interface TeamProfileModalProps {
  members: TeamMember[];
  activeIndex: number | null;
  lang: Lang;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

/**
 * Swiss Editorial Monograph Spread Modal (inspired by the Blackout Studio spread).
 * Pure white gallery sheet with generous breathing room, centered mindset manifesto,
 * tilted handwritten-style signature, taste & experience ledger, and framed portrait.
 */
export const TeamProfileModal: React.FC<TeamProfileModalProps> = ({
  members,
  activeIndex,
  lang,
  onClose,
  onSelectIndex,
}) => {
  const isOpen = activeIndex !== null && Boolean(members[activeIndex]);
  const member = isOpen ? members[activeIndex!] : null;
  const { playSound } = useSensoryUI();

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % members.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + members.length) % members.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, members.length, onClose, onSelectIndex]);

  if (!isOpen || !member || activeIndex === null) return null;

  const isFa = lang === 'fa';
  const prevIdx = (activeIndex - 1 + members.length) % members.length;
  const nextIdx = (activeIndex + 1) % members.length;

  return (
    <div
      className="mono-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mono-member-name"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="mono-sheet" dir="ltr">
        {/* Text / Editorial Manifesto Column (Pure White) */}
        <div className="mono-text-col" dir={isFa ? 'rtl' : 'ltr'}>
          {/* Top micro Swiss header */}
          <div className="mono-top-bar">
            <div className="mono-micro-stack" dir="ltr">
              <span>NETVISION STUDIO</span>
              <span>PROFILE {member.index} / 04</span>
              <span>{member.handle.toUpperCase()}</span>
            </div>

            <div className="mono-controls" dir="ltr">
              <button
                type="button"
                className="mono-icon-btn"
                onClick={() => {
                  void playSound('interaction.subtle', { volume: 0.65 });
                  onSelectIndex(prevIdx);
                }}
                aria-label={isFa ? 'نفر قبلی' : 'Previous member'}
              >
                ←
              </button>
              <button
                type="button"
                className="mono-icon-btn"
                onClick={() => {
                  void playSound('interaction.subtle', { volume: 0.65 });
                  onSelectIndex(nextIdx);
                }}
                aria-label={isFa ? 'نفر بعدی' : 'Next member'}
              >
                →
              </button>
              <button
                type="button"
                className="mono-icon-btn mono-close-btn"
                onClick={onClose}
                aria-label={isFa ? 'بستن' : 'Close'}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Centered Editorial Manifesto + Overlapping Tilted Signature */}
          <div className="mono-center-block" key={member.handle}>
            <div className="mono-identity">
              <h3 className="mono-name" id="mono-member-name">
                {member.name}
              </h3>
              <span className="mono-role">{member.role}</span>
            </div>

            <div className="mono-manifesto-wrap">
              <p className="mono-manifesto">{member.mindset}</p>
              <span className="mono-signature" dir="ltr" aria-hidden="true">
                {member.signature}
              </span>
            </div>

            <p className="mono-motto">{member.motto}</p>

            {/* Taste & Track Record */}
            <div className="mono-details-grid">
              <div className="mono-detail-group">
                <span className="mono-detail-label">
                  {isFa ? 'سلیقه و وسواس‌ها' : 'TASTE & OBSESSIONS'}
                </span>
                <div className="mono-taste-pills">
                  {member.taste.map((item) => (
                    <span className="mono-taste-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mono-detail-group">
                <span className="mono-detail-label">
                  {isFa ? 'سابقه و خروجی‌ها' : 'TRACK RECORD'}
                </span>
                <ul className="mono-exp-list">
                  {member.experience.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom minimal footer inside sheet */}
          <div className="mono-bottom-bar">
            <div className="mono-member-dots" role="tablist" aria-label="Team members">
              {members.map((m, idx) => (
                <button
                  key={m.handle}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`mono-dot-btn${idx === activeIndex ? ' is-active' : ''}`}
                  onClick={() => {
                    if (idx !== activeIndex) {
                      void playSound('interaction.subtle', { volume: 0.62 });
                    }
                    onSelectIndex(idx);
                  }}
                >
                  {m.index}
                </button>
              ))}
            </div>

            <a href="#contact" className="mono-cta-link" onClick={onClose}>
              {isFa ? 'شروع پروژه با تیم ←' : 'Start a project →'}
            </a>
          </div>
        </div>

        {/* Portrait Column (Framed Editorial Mat matching Blackout Studio spread) */}
        <div className="mono-photo-col">
          <div className="mono-photo-mat" key={member.photo}>
            <img
              src={member.photo}
              alt={member.name}
              className="mono-photo-img"
              width={600}
              height={790}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
