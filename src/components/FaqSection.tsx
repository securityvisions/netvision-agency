import React, { useState } from 'react';
import type { FaqItem, Lang } from '../data/content';

interface FaqSectionProps {
  lang: Lang;
  eyebrow: string;
  headingFa: string;
  headingSans: string;
  headingSerif: string;
  items: FaqItem[];
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  lang,
  eyebrow,
  headingFa,
  headingSans,
  headingSerif,
  items,
}) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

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
              {lang === 'fa' ? (
                headingFa
              ) : (
                <span className="editorial-pair" dir="ltr">
                  <span className="pair-sans">{headingSans}</span>
                  <em className="pair-serif">{headingSerif}</em>
                </span>
              )}
            </h2>
            {lang === 'fa' && (
              <span className="editorial-pair editorial-pair-sub" dir="ltr" aria-hidden="true">
                <span className="pair-sans">{headingSans}</span>
                <em className="pair-serif">{headingSerif}</em>
              </span>
            )}
          </div>

          <div className="faq-list">
            {items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  className={`faq-item reveal${isOpen ? ' is-open' : ''}`}
                  key={item.q}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                  >
                    <span className="faq-num">{item.num}</span>
                    <span className="faq-q">{item.q}</span>
                    <span className="faq-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <div className="faq-panel" aria-hidden={!isOpen}>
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
