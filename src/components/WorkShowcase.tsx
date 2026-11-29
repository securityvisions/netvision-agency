import React from 'react';
import type { Lang, ProjectItem } from '../data/content';
import { useSensoryUI } from '../lib/sensory-ui';

interface WorkShowcaseProps {
  items: ProjectItem[];
  activeIdx: number;
  lang: Lang;
  isTouch: boolean;
  caseStudyBtnLabel: string;
  onSelectProject: (idx: number) => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export const WorkShowcase: React.FC<WorkShowcaseProps> = ({
  items,
  activeIdx,
  lang,
  isTouch,
  caseStudyBtnLabel,
  onSelectProject,
  onOpenCaseStudy,
}) => {
  const { playSound } = useSensoryUI();
  const isFa = lang === 'fa';

  const current = items[activeIdx] ?? items[0];
  const heroImage = current.gallery?.[0]?.src ?? current.poster;
  const heroCaption = current.gallery?.[0]?.caption ?? current.title;

  const handleSelect = (idx: number) => {
    if (idx !== activeIdx) {
      void playSound('interaction.subtle', { volume: 0.55 });
      onSelectProject(idx);
    }
  };

  return (
    <div className="ws-archive">
      {/* Desktop: Architectural Hairline Index + Sticky Full-Bleed Editorial Plate */}
      <div className="ws-desktop-grid">
        <div
          className="ws-ledger"
          role="tablist"
          aria-label={isFa ? 'فهرست پروژه‌های منتخب' : 'Selected works index'}
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                key={item.id}
                className={`ws-ledger-row${isActive ? ' is-active' : ''}`}
                onClick={() => handleSelect(idx)}
                onMouseEnter={() => {
                  if (!isTouch) handleSelect(idx);
                }}
              >
                <span className="ws-ledger-idx">{item.index}</span>
                <span className="ws-ledger-body">
                  <span className="ws-ledger-title">{item.title}</span>
                  <span className="ws-ledger-industry">{item.industry}</span>
                </span>
                <span className="ws-ledger-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            );
          })}
        </div>

        <div className="ws-plate-col">
          <div className="ws-plate-sticky">
            <button
              type="button"
              className="ws-plate-frame"
              onClick={() => onOpenCaseStudy(current)}
              aria-label={`${caseStudyBtnLabel} — ${current.title}`}
            >
              <img
                key={heroImage}
                src={heroImage}
                alt={heroCaption}
                className="ws-plate-img"
                decoding="async"
              />
              <span className="ws-plate-counter" dir="ltr" aria-hidden="true">
                {String(activeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
            </button>

            <div className="ws-plate-footer" key={current.id}>
              <div className="ws-plate-copy">
                <p className="ws-plate-desc">{current.description}</p>
                <button
                  type="button"
                  className="ws-plate-link"
                  onClick={() => onOpenCaseStudy(current)}
                >
                  <span>{caseStudyBtnLabel}</span>
                  <span className="ws-plate-link-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </div>

              <div className="ws-plate-kpi">
                <span
                  className="ws-plate-kpi-val"
                  dir={current.id === 'xenterra' ? 'ltr' : undefined}
                >
                  {current.metricValue}
                </span>
                <span className="ws-plate-kpi-lbl">{current.metricLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Clean Vertical Editorial Stack of Full-Bleed Plates */}
      <div className="ws-mobile-stack">
        {items.map((item, idx) => {
          const cover = item.gallery?.[0]?.src ?? item.poster;
          return (
            <article className="ws-mobile-plate" key={item.id}>
              <button
                type="button"
                className="ws-plate-frame"
                onClick={() => {
                  onSelectProject(idx);
                  onOpenCaseStudy(item);
                }}
                aria-label={`${caseStudyBtnLabel} — ${item.title}`}
              >
                <img
                  src={cover}
                  alt={item.title}
                  className="ws-plate-img"
                  loading="lazy"
                  decoding="async"
                />
              </button>

              <div className="ws-mobile-meta">
                <div className="ws-mobile-head">
                  <span className="ws-ledger-idx">{item.index}</span>
                  <span className="ws-ledger-industry">{item.industry}</span>
                  <span
                    className="ws-mobile-kpi"
                    dir={item.id === 'xenterra' ? 'ltr' : undefined}
                  >
                    {item.metricValue}
                  </span>
                </div>
                <h3 className="ws-mobile-title">{item.title}</h3>
                <p className="ws-plate-desc">{item.description}</p>
                <button
                  type="button"
                  className="ws-plate-link"
                  onClick={() => {
                    onSelectProject(idx);
                    onOpenCaseStudy(item);
                  }}
                >
                  <span>{caseStudyBtnLabel}</span>
                  <span className="ws-plate-link-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default WorkShowcase;
