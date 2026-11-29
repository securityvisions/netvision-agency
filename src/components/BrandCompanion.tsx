import React, { useEffect, useState } from 'react';
import type { Lang } from '../data/content';
import NetVisionLogo from './NetVisionLogo';
import { useSensoryUI } from '../lib/sensory-ui';

interface BrandCompanionProps {
  lang: Lang;
  activeSection: string;
  visible: boolean;
  onOpenAudit: () => void;
}

const SECTION_LINES: Record<string, { fa: string; en: string }> = {
  work: {
    fa: 'پروژه‌های واقعی، نه دموهای ساختگی.',
    en: 'Real shipped work, zero mockups.',
  },
  services: {
    fa: 'هر سیستم از صفر و اختصاصی طراحی میشه.',
    en: 'Every system built bespoke from scratch.',
  },
  'agentic-ai': {
    fa: 'می‌تونیم سایتت رو ایجنتیک کنیم — بالا امتحانش کن!',
    en: 'We make sites agentic — try the sandbox above.',
  },
  approach: {
    fa: 'سرعت زیر ۱ ثانیه خط قرمز ماست.',
    en: 'Sub-second load speed is non-negotiable.',
  },
  team: {
    fa: 'تیم کوچک، وسواس و خروجی در تراز جهانی.',
    en: 'Small senior team, global-grade craft.',
  },
  contact: {
    fa: 'آماده‌ای سایتت رو از بقیه متمایز کنیم؟',
    en: 'Ready to make your brand stand apart?',
  },
};

const EXTRA_LINES = {
  fa: [
    'سلام! من نماد نت‌ویژنم — چشمم به جزئیاته.',
    'سایت فعلیت کنده؟ بررسی اولیه‌ش رایگانه.',
    'قالب آماده و شلوغی اینجا ممنوعه.',
  ],
  en: [
    'Hey — I’m NetVision’s mark. Eyes on every detail.',
    'Slow legacy site? First technical audit is free.',
    'Zero generic templates. Pure craft.',
  ],
};

export const BrandCompanion: React.FC<BrandCompanionProps> = ({
  lang,
  activeSection,
  visible,
  onOpenAudit,
}) => {
  const isFa = lang === 'fa';
  const { playSound } = useSensoryUI();
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [customLineIdx, setCustomLineIdx] = useState<number | null>(null);
  const [dismissed, setDismissed] = useState(false);

  // Gently show contextual editorial speech when entering a new section (unless user closed it)
  useEffect(() => {
    if (!visible || dismissed || !activeSection) return;
    if (!SECTION_LINES[activeSection]) return;
    setCustomLineIdx(null);
    setBubbleOpen(true);
    const t = window.setTimeout(() => setBubbleOpen(false), 5200);
    return () => window.clearTimeout(t);
  }, [activeSection, visible, dismissed]);

  if (!visible) return null;

  const line =
    customLineIdx !== null
      ? EXTRA_LINES[lang][customLineIdx % EXTRA_LINES[lang].length]
      : SECTION_LINES[activeSection]?.[lang] ?? EXTRA_LINES[lang][0];

  const handleMascotClick = () => {
    void playSound('interaction.subtle', { volume: 0.65 });
    setDismissed(false);
    if (!bubbleOpen) {
      setBubbleOpen(true);
    } else {
      setCustomLineIdx((prev) => (prev === null ? 0 : prev + 1));
    }
  };

  return (
    <div className="nv-companion" dir={isFa ? 'rtl' : 'ltr'}>
      {bubbleOpen && (
        <div className="nv-companion-bubble" role="status" aria-live="polite">
          <p className="nv-companion-text">{line}</p>
          <div className="nv-companion-actions">
            <button
              type="button"
              className="nv-companion-cta"
              onClick={() => {
                setBubbleOpen(false);
                onOpenAudit();
              }}
            >
              {isFa ? 'بررسی رایگان سایت ↗' : 'Free Audit ↗'}
            </button>
            <button
              type="button"
              className="nv-companion-close"
              onClick={() => {
                void playSound('interaction.subtle', { volume: 0.45 });
                setBubbleOpen(false);
                setDismissed(true);
              }}
              aria-label={isFa ? 'بستن' : 'Dismiss'}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className="nv-companion-btn"
        onClick={handleMascotClick}
        aria-label={isFa ? 'گفت‌وگو با نماد نت‌ویژن' : 'Talk to NetVision mascot'}
      >
        <NetVisionLogo size={30} bodyColor="#FFFFFF" eyeColor="#09090B" animated />
      </button>
    </div>
  );
};

export default BrandCompanion;
