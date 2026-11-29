import React, { useState } from 'react';
import type { FaqItem, Lang } from '../data/content';
import { useSensoryUI } from '../lib/sensory-ui';

interface FaqSectionProps {
  lang: Lang;
  eyebrow: string;
  headingFa: string;
  headingSans: string;
  headingSerif: string;
  items: FaqItem[];
  onOpenAudit: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  lang,
  eyebrow,
  headingFa,
  headingSans,
  headingSerif,
  items,
  onOpenAudit,
}) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { playSound } = useSensoryUI();
  const isFa = lang === 'fa';

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <div className="faq-layout">
          <div className="faq-header-col reveal">
            <div className="section-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="section-title" id="faq-heading">
              {isFa ? (
                headingFa
              ) : (
                <span className="editorial-pair" dir="ltr">
                  <span className="pair-sans">{headingSans}</span>
                  <em className="pair-serif">{headingSerif}</em>
                </span>
              )}
            </h2>
            {isFa && (
              <span className="editorial-pair editorial-pair-sub" dir="ltr" aria-hidden="true">
                <span className="pair-sans">{headingSans}</span>
                <em className="pair-serif">{headingSerif}</em>
              </span>
            )}

            <p className="faq-lead">
              {isFa
                ? 'پاسخ شفاف و مستقیم به پرتکرارترین پرسش‌ها پیش از شروع همکاری.'
                : 'Clear, direct answers to the most common questions before we start.'}
            </p>

            <button type="button" className="faq-ask-btn" onClick={onOpenAudit}>
              <span>{isFa ? 'سؤال دیگری دارید؟ گفت‌وگو با ما' : 'Have another question? Ask us'}</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          </div>

          <div className="faq-list reveal">
            {items.map((item, idx) => {
              const isOpen = openIdx === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  className={`faq-item${isOpen ? ' is-open' : ''}`}
                  key={item.num}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => {
                      void playSound(isOpen ? 'interaction.subtle' : 'interaction.tap', {
                        volume: isOpen ? 0.52 : 0.68,
                      });
                      setOpenIdx(isOpen ? null : idx);
                    }}
                  >
                    <span className="faq-num">{item.num}</span>
                    <span className="faq-q">{item.q}</span>
                    <span className="faq-icon-circle" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                        <path d="M8 3.2v9.6M3.2 8h9.6" />
                      </svg>
                    </span>
                  </button>
                  <div className="faq-panel" id={panelId}>
                    <div className="faq-panel-inner">
                      <p className="faq-a">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
