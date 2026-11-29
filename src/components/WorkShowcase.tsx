import React, { useRef, useState } from 'react';
import type { Lang, ProjectItem } from '../data/content';
import DecryptedText from './reactbits/DecryptedText';
import { useSensoryUI } from '../lib/sensory-ui';

interface WorkShowcaseProps {
  items: ProjectItem[];
  activeIdx: number;
  lang: Lang;
  isTouch: boolean;
  caseStudyBtnLabel: string;
  onSelectProject: (idx: number) => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
  onOpenLightbox: (shotIdx: number) => void;
}

export const WorkShowcase: React.FC<WorkShowcaseProps> = ({
  items,
  activeIdx,
  lang,
  isTouch,
  caseStudyBtnLabel,
  onSelectProject,
  onOpenCaseStudy,
  onOpenLightbox,
}) => {
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { playSound } = useSensoryUI();
  const isFa = lang === 'fa';

  const current = items[activeIdx] ?? items[0];
  const gallery = current.gallery ?? [];
  const safeShotIdx = activeShotIdx < gallery.length ? activeShotIdx : 0;
  const heroImage = gallery[safeShotIdx]?.src ?? current.poster;
  const heroCaption = gallery[safeShotIdx]?.caption ?? current.title;

  const handleSelectProject = (idx: number) => {
    if (idx !== activeIdx) {
      void playSound('interaction.tap', { volume: 0.72 });
    }
    onSelectProject(idx);
    setActiveShotIdx(0);
  };

  // React Bits TiltedCard smooth 3D pointer tilt + subtle glare
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isTouch || e.pointerType !== 'mouse') return;
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 7;
    const ry = (px - 0.5) * 9;
    el.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
  };

  return (
    <div className="ws-shell">
      {/* Left/Start: Interactive Editorial Project Directory (FlowingMenu-inspired) */}
      <div className="ws-directory" role="tablist" aria-label={isFa ? 'لیست پروژه‌ها' : 'Projects list'}>
        {items.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              key={item.id}
              className={`ws-row${isActive ? ' is-active' : ''}`}
              onClick={() => handleSelectProject(idx)}
            >
              <div className="ws-row-top">
                <span className="ws-row-idx">{item.index}</span>
                <span className="ws-row-industry">{item.industry}</span>
                <span className="ws-row-metric">{item.metricValue}</span>
              </div>
              <div className="ws-row-title-line">
                <span className="ws-row-title">
                  {item.title}
                  {item.titleEn && (
                    <span className="ws-row-title-en" dir="ltr">
                      {item.titleEn}
                    </span>
                  )}
                </span>
                <span className="ws-row-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right/End: React Bits TiltedCard Widescreen Gallery Stage */}
      <div className="ws-stage-col">
        <div
          ref={stageRef}
          className="ws-tilted-stage"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div className="ws-tilted-card">
            <div className="ws-chrome" dir="ltr">
              <div className="ws-chrome-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <DecryptedText text={current.tag} className="ws-chrome-tag" />
              {gallery.length > 0 && (
                <button
                  type="button"
                  className="ws-expand-btn"
                  onClick={() => onOpenLightbox(safeShotIdx)}
                  aria-label={isFa ? 'مشاهده تمام‌صفحه' : 'Expand fullscreen'}
                >
                  <span>{isFa ? 'تمام‌صفحه' : 'Expand'}</span>
                  <span aria-hidden="true">↗</span>
                </button>
              )}
            </div>

            <div
              className="ws-viewport"
              onClick={() => gallery.length > 0 && onOpenLightbox(safeShotIdx)}
              role={gallery.length > 0 ? 'button' : undefined}
              tabIndex={gallery.length > 0 ? 0 : -1}
            >
              <img
                key={heroImage}
                src={heroImage}
                alt={heroCaption}
                className="ws-viewport-img"
                decoding="async"
              />
              <div className="ws-glare" aria-hidden="true" />
            </div>

            {/* Thumbnail screen switcher rail (when project has multiple screenshots) */}
            {gallery.length > 1 && (
              <div className="ws-thumb-rail">
                {gallery.map((shot, sIdx) => (
                  <button
                    type="button"
                    key={shot.src}
                    className={`ws-thumb-btn${sIdx === safeShotIdx ? ' is-active' : ''}`}
                    onClick={() => {
                      if (sIdx !== safeShotIdx) {
                        void playSound('interaction.subtle', { volume: 0.58 });
                      }
                      setActiveShotIdx(sIdx);
                    }}
                    aria-label={shot.caption}
                  >
                    <img src={shot.src} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
                <span className="ws-thumb-caption">{heroCaption}</span>
              </div>
            )}
          </div>
        </div>

        {/* Active Project Summary + Metric + Case Study Action */}
        <div className="ws-details" key={current.id}>
          <div className="ws-details-copy">
            <p className="ws-details-desc">{current.description}</p>
            <div className="ws-details-actions">
              <button
                type="button"
                className="ws-case-btn"
                onClick={() => onOpenCaseStudy(current)}
              >
                <span>{caseStudyBtnLabel}</span>
                <span className="btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
              {gallery.length > 0 && (
                <button
                  type="button"
                  className="ws-gallery-btn"
                  onClick={() => onOpenLightbox(safeShotIdx)}
                >
                  <span>
                    {isFa
                      ? `مشاهده ${gallery.length} تصویر پروژه`
                      : `Inspect ${gallery.length} Screens`}
                  </span>
                  <span className="btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="ws-details-metric">
            <span className="ws-metric-val" dir={current.id === 'xenterra' ? 'ltr' : undefined}>
              {current.metricValue}
            </span>
            <span className="ws-metric-lbl">{current.metricLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkShowcase;
