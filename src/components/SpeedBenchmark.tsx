import React, { useState } from 'react';
import type { Lang } from '../data/content';
import { useSensoryUI } from '../lib/sensory-ui';

interface SpeedBenchmarkProps {
  lang: Lang;
  onOpenAudit: () => void;
}

export const SpeedBenchmark: React.FC<SpeedBenchmarkProps> = ({ lang, onOpenAudit }) => {
  const [mode, setMode] = useState<'after' | 'before'>('after');
  const { playSound } = useSensoryUI();

  const isFa = lang === 'fa';
  const isAfter = mode === 'after';

  const metrics = isAfter
    ? [
        {
          label: isFa ? 'زمان بارگذاری کامل' : 'Full Page Load',
          value: isFa ? '۰.۳۱ ثانیه' : '0.31s',
          bar: 96,
        },
        {
          label: isFa ? 'امتیاز Lighthouse' : 'Lighthouse Score',
          value: isFa ? '۹۹ / ۱۰۰' : '99 / 100',
          bar: 99,
        },
        {
          label: isFa ? 'تست‌های خودکار و پایداری' : 'Automated QA & Stability',
          value: isFa ? '۲۷ تست · ۵۷ ریلیز' : '27 Tests · 57 Releases',
          bar: 100,
        },
      ]
    : [
        {
          label: isFa ? 'زمان بارگذاری کامل' : 'Full Page Load',
          value: isFa ? '۸.۴ ثانیه' : '8.40s',
          bar: 18,
        },
        {
          label: isFa ? 'امتیاز Lighthouse' : 'Lighthouse Score',
          value: isFa ? '۳۸ / ۱۰۰' : '38 / 100',
          bar: 38,
        },
        {
          label: isFa ? 'ریزش بازدیدکننده موبایل' : 'Mobile Bounce Risk',
          value: isFa ? '+۵۳٪ ریزش' : '53%+ Drop-off',
          bar: 24,
        },
      ];

  return (
    <div className="benchmark-card reveal">
      <div className="benchmark-head">
        <div className="benchmark-title-group">
          <span className="benchmark-kicker" dir="ltr">
            REAL CASE BENCHMARK · DARIA SEPEHR
          </span>
          <h3 className="benchmark-title">
            {isFa
              ? 'مقایسه واقعی قبل و بعد از مهندسی سرعت نت‌ویژن'
              : 'Real Before & After NetVision Speed Engineering'}
          </h3>
        </div>

        <div className="benchmark-switch" role="tablist" aria-label={isFa ? 'مقایسه قبل و بعد' : 'Before and after toggle'}>
          <button
            type="button"
            role="tab"
            aria-selected={!isAfter}
            className={`benchmark-tab${!isAfter ? ' is-active' : ''}`}
            onClick={() => {
              if (mode !== 'before') {
                void playSound('interaction.toggle', { volume: 0.62 });
                setMode('before');
              }
            }}
          >
            {isFa ? 'قبل از نت‌ویژن' : 'Before'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isAfter}
            className={`benchmark-tab${isAfter ? ' is-active' : ''}`}
            onClick={() => {
              if (mode !== 'after') {
                void playSound('notification.success', { volume: 0.65 });
                setMode('after');
              }
            }}
          >
            {isFa ? 'بعد از نت‌ویژن (۲۷×)' : 'After (27× Faster)'}
          </button>
        </div>
      </div>

      <div className="benchmark-bars">
        {metrics.map((m) => (
          <div className="benchmark-row" key={m.label}>
            <div className="benchmark-row-meta">
              <span className="benchmark-row-label">{m.label}</span>
              <span className={`benchmark-row-value${isAfter ? ' is-after' : ' is-before'}`}>
                {m.value}
              </span>
            </div>
            <div className="benchmark-track">
              <div
                className={`benchmark-fill${isAfter ? ' is-after' : ' is-before'}`}
                style={{ width: `${m.bar}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="benchmark-foot">
        <span className="benchmark-note">
          {isFa
            ? 'سایت فعلی شما چند ثانیه طول می‌کشد تا در موبایل باز شود؟'
            : 'How many seconds does your current site take to load on mobile?'}
        </span>
        <button type="button" className="benchmark-cta" onClick={onOpenAudit}>
          <span>{isFa ? 'درخواست بررسی رایگان سایت' : 'Request Free Site Audit'}</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </div>
  );
};

export default SpeedBenchmark;
