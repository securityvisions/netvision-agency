import React, { useEffect, useState } from 'react';
import type { Lang } from '../data/content';
import { useSensoryUI } from '../lib/sensory-ui';

interface ProjectAuditWizardProps {
  open: boolean;
  lang: Lang;
  initialTopic?: string;
  onClose: () => void;
}

const SCOPES_FA = [
  'وب‌سایت ایجنتیک و ادغام هوش مصنوعی (AI / MCP)',
  'مهاجرت از وردپرس به استک مدرن + CMS اختصاصی',
  'طراحی و هویت بصری اختصاصی (سطح جهانی)',
  'شتاب‌دهی و افزایش سرعت سایت',
  'کاتالوگ هوشمند و فروشگاه B2B',
  'ابزار کمپینی / نمایشگاهی',
  'وب‌سایت چندزبانه و صادراتی',
];

const SCOPES_EN = [
  'Agentic Website & AI Integration (RAG / MCP)',
  'WordPress → Modern Stack + Headless CMS',
  'Global-Grade Bespoke Design / Redesign',
  'Speed & Server Optimization',
  'Smart B2B Industrial Catalog',
  'Campaign & Exhibition Tool',
  'Multilingual / Export Platform',
];

const TIMELINES_FA = ['فوری (زیر ۱ ماه)', '۱ تا ۲ ماه', 'انعطاف‌پذیر / بررسی اولیه'];
const TIMELINES_EN = ['Urgent (< 1 month)', '1–2 months', 'Flexible / Free Audit'];

export const ProjectAuditWizard: React.FC<ProjectAuditWizardProps> = ({
  open,
  lang,
  initialTopic,
  onClose,
}) => {
  const isFa = lang === 'fa';
  const { playSound } = useSensoryUI();
  const scopes = isFa ? SCOPES_FA : SCOPES_EN;
  const timelines = isFa ? TIMELINES_FA : TIMELINES_EN;

  const [selectedScope, setSelectedScope] = useState<string>(scopes[0]);
  const [timeline, setTimeline] = useState<string>(timelines[1]);
  const [siteUrl, setSiteUrl] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    setSelectedScope(scopes[0]);
    setTimeline(timelines[1]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    if (open && initialTopic) {
      setNote(
        isFa
          ? `علاقه‌مند به پروژه‌ای مشابه «${initialTopic}» هستیم.`
          : `Interested in a project similar to "${initialTopic}".`
      );
    }
  }, [open, initialTopic, isFa]);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const buildMessage = () => {
    const lines = isFa
      ? [
          'سلام تیم نت‌ویژن،',
          `موضوع پروژه: ${selectedScope}`,
          `زمان‌بندی مدنظر: ${timeline}`,
          siteUrl.trim() ? `آدرس سایت فعلی: ${siteUrl.trim()}` : '',
          note.trim() ? `توضیحات: ${note.trim()}` : '',
        ]
      : [
          'Hi NetVision Studio,',
          `Project scope: ${selectedScope}`,
          `Target timeline: ${timeline}`,
          siteUrl.trim() ? `Current website: ${siteUrl.trim()}` : '',
          note.trim() ? `Notes: ${note.trim()}` : '',
        ];
    return lines.filter(Boolean).join('\n');
  };

  const whatsappUrl = `https://wa.me/989908837633?text=${encodeURIComponent(buildMessage())}`;
  const mailtoUrl = `mailto:pouyaraisinasab@gmail.com?subject=${encodeURIComponent(
    isFa ? `درخواست پروژه — ${selectedScope}` : `Project Inquiry — ${selectedScope}`
  )}&body=${encodeURIComponent(buildMessage())}`;

  return (
    <div
      className="wizard-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wizard-title"
      onClick={onClose}
    >
      <div
        className="wizard-sheet"
        dir={isFa ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="wizard-head">
          <div>
            <span className="wizard-kicker" dir="ltr">
              NETVISION · QUICK BRIEF & FREE AUDIT
            </span>
            <h3 className="wizard-title" id="wizard-title">
              {isFa ? 'شروع پروژه یا بررسی رایگان سایت' : 'Start a Project or Free Audit'}
            </h3>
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

        <div className="wizard-body">
          <div className="wizard-field">
            <label className="wizard-label">
              {isFa ? '۱. چه نوع پروژه‌ای مدنظرتان است؟' : '1. What are we building together?'}
            </label>
            <div className="wizard-chips">
              {scopes.map((scope) => (
                <button
                  type="button"
                  key={scope}
                  className={`wizard-chip${selectedScope === scope ? ' is-selected' : ''}`}
                  onClick={() => {
                    if (selectedScope !== scope) {
                      void playSound('interaction.tap', { volume: 0.65 });
                      setSelectedScope(scope);
                    }
                  }}
                >
                  {scope}
                </button>
              ))}
            </div>
          </div>

          <div className="wizard-field">
            <label className="wizard-label">
              {isFa ? '۲. بازه زمانی مطلوب' : '2. Target timeline'}
            </label>
            <div className="wizard-chips">
              {timelines.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`wizard-chip${timeline === item ? ' is-selected' : ''}`}
                  onClick={() => {
                    if (timeline !== item) {
                      void playSound('interaction.tap', { volume: 0.65 });
                      setTimeline(item);
                    }
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="wizard-inputs-row">
            <div className="wizard-field">
              <label className="wizard-label" htmlFor="wizard-site-url">
                {isFa ? '۳. آدرس سایت فعلی (اختیاری)' : '3. Current website URL (optional)'}
              </label>
              <input
                id="wizard-site-url"
                type="text"
                dir="ltr"
                className="wizard-input"
                placeholder="https://yourbrand.com"
                value={siteUrl}
                onChange={(e) => setSiteUrl(e.target.value)}
              />
            </div>

            <div className="wizard-field">
              <label className="wizard-label" htmlFor="wizard-note">
                {isFa ? '۴. توضیح کوتاه (اختیاری)' : '4. Brief note (optional)'}
              </label>
              <input
                id="wizard-note"
                type="text"
                className="wizard-input"
                placeholder={
                  isFa
                    ? 'مثلاً افزایش سرعت، کاتالوگ B2B یا بازطراحی...'
                    : 'e.g., speed optimization, B2B catalog, redesign...'
                }
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="wizard-footer">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={() => void playSound('notification.success', { volume: 0.85 })}
          >
            <span>{isFa ? 'ارسال مستقیم در واتساپ' : 'Send Brief via WhatsApp'}</span>
            <span className="btn-arrow" aria-hidden="true">
              ↗
            </span>
          </a>

          <a
            href={mailtoUrl}
            className="btn btn-secondary"
            onClick={() => void playSound('notification.success', { volume: 0.8 })}
          >
            <span>{isFa ? 'ارسال با ایمیل' : 'Send via Email'}</span>
            <span className="btn-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectAuditWizard;
