import React, { useEffect } from 'react';
import type { Lang, ProjectItem } from '../data/content';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
  onOpenAudit: (presetTopic?: string) => void;
  onOpenScreenshot: (idx: number) => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  lang,
  onClose,
  onOpenAudit,
  onOpenScreenshot,
}) => {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isFa = lang === 'fa';
  const gallery = project.gallery ?? [];

  return (
    <div
      className="cs-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cs-modal-title"
      onClick={onClose}
    >
      <div
        className="cs-sheet"
        dir={isFa ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cs-top-bar">
          <div className="cs-kicker-row">
            <span className="cs-index">{project.index}</span>
            <span className="cs-industry">{project.industry}</span>
            <span className="cs-tag" dir="ltr">
              {project.tag}
            </span>
          </div>
          <button
            type="button"
            className="cs-close-btn"
            onClick={onClose}
            aria-label={isFa ? 'بستن' : 'Close'}
          >
            ✕
          </button>
        </div>

        <div className="cs-scroll-body">
          <div className="cs-hero-head">
            <div className="cs-title-col">
              <h3 className="cs-title" id="cs-modal-title">
                {project.title}
                {project.titleEn && (
                  <span className="cs-title-en" dir="ltr">
                    {project.titleEn}
                  </span>
                )}
              </h3>
              <p className="cs-summary">{project.description}</p>
            </div>

            <div className="cs-metric-box">
              <span className="cs-metric-val" dir={project.id === 'xenterra' ? 'ltr' : undefined}>
                {project.metricValue}
              </span>
              <span className="cs-metric-lbl">{project.metricLabel}</span>
            </div>
          </div>

          <div className="cs-pillars-grid">
            <div className="cs-pillar">
              <span className="cs-pillar-label">{isFa ? '۰۱ · چالش اصلی' : '01 · THE CHALLENGE'}</span>
              <p className="cs-pillar-text">{project.caseStudy.challenge}</p>
            </div>

            <div className="cs-pillar">
              <span className="cs-pillar-label">{isFa ? '۰۲ · معماری و اجرا' : '02 · ARCHITECTURE'}</span>
              <p className="cs-pillar-text">{project.caseStudy.solution}</p>
            </div>

            <div className="cs-pillar">
              <span className="cs-pillar-label">{isFa ? '۰۳ · خروجی و دستاورد' : '03 · IMPACT'}</span>
              <ul className="cs-outcomes-list">
                {project.caseStudy.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="cs-stack-row">
            <span className="cs-stack-label">{isFa ? 'تکنولوژی و استانداردها' : 'Stack & Standards'}</span>
            <div className="cs-stack-pills" dir="ltr">
              {project.caseStudy.stack.map((tech) => (
                <span className="cs-stack-pill" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {gallery.length > 0 && (
            <div className="cs-gallery">
              <span className="cs-stack-label">
                {isFa ? 'تصاویر منتخب پروژه (کلیک برای بزرگ‌نمایی)' : 'Selected Screens (Click to Expand)'}
              </span>
              <div className="cs-gallery-grid">
                {gallery.map((shot, idx) => (
                  <button
                    type="button"
                    key={shot.src}
                    className="cs-shot-btn"
                    onClick={() => {
                      onClose();
                      onOpenScreenshot(idx);
                    }}
                  >
                    <img src={shot.src} alt={shot.caption} loading="lazy" decoding="async" />
                    <span>{shot.caption}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="cs-footer-bar">
          <span className="cs-footer-hint">
            {isFa
              ? 'پروژه مشابهی در ذهن دارید؟ بررسی اولیه رایگان است.'
              : 'Planning something similar? Initial technical review is free.'}
          </span>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onClose();
              onOpenAudit(project.title);
            }}
          >
            <span>{isFa ? 'شروع پروژه مشابه' : 'Start a Similar Project'}</span>
            <span className="btn-arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCaseStudyModal;
