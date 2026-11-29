import React, { useRef } from 'react';
import type { Lang, ProjectItem } from '../data/content';

interface MobileWorkDeckProps {
  items: ProjectItem[];
  activeIdx: number;
  lang: Lang;
  onChange: (idx: number) => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export const MobileWorkDeck: React.FC<MobileWorkDeckProps> = ({
  items,
  activeIdx,
  lang,
  onChange,
  onOpenCaseStudy,
}) => {
  const touchStartX = useRef<number | null>(null);
  const isFa = lang === 'fa';
  const total = items.length;

  const prev = () => onChange((activeIdx - 1 + total) % total);
  const next = () => onChange((activeIdx + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) < 38) return;
    if (isFa) {
      if (diff > 0) next();
      else prev();
    } else {
      if (diff < 0) next();
      else prev();
    }
  };

  // Render active card + 2 stacked depth cards behind it (React Bits CardSwap aesthetic)
  const visibleOffsets = [2, 1, 0];

  return (
    <div
      className="mobile-deck"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="mobile-deck-stage">
        {visibleOffsets.map((offset) => {
          const idx = (activeIdx + offset) % total;
          const item = items[idx];
          const previewSrc = item.gallery?.[0]?.src ?? item.poster;
          const isFront = offset === 0;

          return (
            <div
              key={`${item.id}-${offset}`}
              className={`mobile-deck-card mobile-deck-card--depth-${offset}`}
              onClick={() => (isFront ? onOpenCaseStudy(item) : onChange(idx))}
              role={isFront ? 'button' : undefined}
              tabIndex={isFront ? 0 : -1}
              aria-hidden={!isFront}
            >
              <div className="mobile-deck-chrome" dir="ltr">
                <span className="chrome-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="chrome-tag">{item.tag}</span>
              </div>

              <div className="mobile-deck-media">
                <img
                  src={previewSrc}
                  alt={item.title}
                  loading={isFront ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>

              <div className="mobile-deck-caption">
                <div>
                  <span className="mobile-deck-idx">{item.index}</span>
                  <strong className="mobile-deck-name">{item.title}</strong>
                </div>
                <span className="mobile-deck-metric">{item.metricValue}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mobile-deck-controls" dir="ltr">
        <button
          type="button"
          className="mobile-deck-btn"
          onClick={isFa ? next : prev}
          aria-label="Previous project"
        >
          ←
        </button>

        <div className="mobile-deck-dots" role="tablist" aria-label="Projects">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              aria-label={item.title}
              className={`mobile-deck-dot${idx === activeIdx ? ' is-active' : ''}`}
              onClick={() => onChange(idx)}
            />
          ))}
        </div>

        <button
          type="button"
          className="mobile-deck-btn"
          onClick={isFa ? prev : next}
          aria-label="Next project"
        >
          →
        </button>
      </div>
    </div>
  );
};

export default MobileWorkDeck;
