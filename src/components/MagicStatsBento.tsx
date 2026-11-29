import React from 'react';
import type { Lang } from '../data/content';
import SpotlightCard from './reactbits/SpotlightCard';
import StarBorder from './reactbits/StarBorder';
import OdometerCounter from './reactbits/OdometerCounter';
import ShinyText from './reactbits/ShinyText';
import LogoLoop from './reactbits/LogoLoop';

interface MagicStatsBentoProps {
  lang: Lang;
  clients: { name: string; meta: string }[];
}

export const MagicStatsBento: React.FC<MagicStatsBentoProps> = ({ lang, clients }) => {
  const isFa = lang === 'fa';

  return (
    <section
      className="trust-strip-section"
      aria-label={isFa ? 'آمار واقعی و برندهای همکار' : 'Real Metrics & Clients'}
    >
      <div className="container">
        <div className="magic-bento-head reveal">
          <div className="section-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>{isFa ? 'خروجی عددی، نه شعار تبلیغاتی' : 'MEASURABLE OUTCOMES, ZERO HYPE'}</span>
          </div>
          <ShinyText
            text={isFa ? 'استاندارد مهندسی در تراز جهانی' : 'GLOBAL-GRADE ENGINEERING PROOF'}
            className="magic-bento-shiny"
            speed={5}
          />
        </div>

        <div className="magic-bento-grid reveal">
          {/* Hero Stat Card with StarBorder + Rolling Odometer + SVG Latency Curve */}
          <StarBorder className="mb-hero-wrap" speed={7}>
            <SpotlightCard
              className="mb-card mb-card--hero"
              spotlightColor="rgba(255, 255, 255, 0.16)"
              borderGlow={0.85}
              intensity={0.5}
              grain={0.04}
              theme="dark"
            >
              <div className="mb-card-top">
                <span className="mb-idx">{isFa ? '۰۱ · شتاب واقعی' : '01 · SPEED PROOF'}</span>
                <span className="mb-pill" dir="ltr">
                  8.4s → 0.31s
                </span>
              </div>

              <div className="mb-hero-body">
                <div className="mb-hero-stat">
                  <OdometerCounter
                    value={isFa ? '۲۷×' : '27×'}
                    className="mb-num mb-num--hero"
                  />
                  <span className="mb-label mb-label--hero">
                    {isFa
                      ? 'افزایش سرعت بارگذاری واقعی در پروژه داریا سپهر سلامت'
                      : 'Real production load-speed acceleration for Daria Sepehr'}
                  </span>
                </div>

                {/* Minimal monochrome latency drop sparkline */}
                <svg
                  className="mb-sparkline"
                  viewBox="0 0 220 74"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="mbSparkFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M6 12 C 42 14, 62 56, 108 60 C 148 63, 182 64, 214 64 L 214 72 L 6 72 Z"
                    fill="url(#mbSparkFill)"
                  />
                  <path
                    d="M6 12 C 42 14, 62 56, 108 60 C 148 63, 182 64, 214 64"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="6" cy="12" r="3.5" fill="#71717A" stroke="#FFFFFF" strokeWidth="1.5" />
                  <circle cx="214" cy="64" r="4" fill="#FFFFFF" />
                </svg>
              </div>
            </SpotlightCard>
          </StarBorder>

          {/* Stat 2: 15,000+ Pharmacies */}
          <SpotlightCard
            className="mb-card"
            spotlightColor="rgba(255, 255, 255, 0.14)"
            borderGlow={0.75}
            intensity={0.45}
            grain={0.04}
            theme="dark"
          >
            <div className="mb-card-top">
              <span className="mb-idx">{isFa ? '۰۲ · مقیاس کشوری' : '02 · NATIONAL REACH'}</span>
              <span className="mb-pill">{isFa ? '۳۱ استان' : '31 Provinces'}</span>
            </div>
            <div className="mb-card-bottom">
              <OdometerCounter
                value={isFa ? '۱۵٬۰۰۰+' : '15,000+'}
                className="mb-num"
              />
              <span className="mb-label">
                {isFa
                  ? 'مرکز درمانی و داروخانه تحت پوشش در پلتفرم ولیان دارو'
                  : 'Pharmacies & medical centers served across Valean Darou'}
              </span>
            </div>
          </SpotlightCard>

          {/* Stat 3: 600+ B2B SKUs */}
          <SpotlightCard
            className="mb-card"
            spotlightColor="rgba(255, 255, 255, 0.14)"
            borderGlow={0.75}
            intensity={0.45}
            grain={0.04}
            theme="dark"
          >
            <div className="mb-card-top">
              <span className="mb-idx">{isFa ? '۰۳ · کاتالوگ B2B' : '03 · B2B COMMERCE'}</span>
              <span className="mb-pill" dir="ltr">
                SMART FILTER
              </span>
            </div>
            <div className="mb-card-bottom">
              <OdometerCounter
                value={isFa ? '۶۰۰+' : '600+'}
                className="mb-num"
              />
              <span className="mb-label">
                {isFa
                  ? 'قلم کالای تخصصی شبکه و IT با انبارداری و فیلتر هوشمند'
                  : 'Specialized networking & IT hardware SKUs architected'}
              </span>
            </div>
          </SpotlightCard>

          {/* Stat 4: 4 Languages */}
          <SpotlightCard
            className="mb-card"
            spotlightColor="rgba(255, 255, 255, 0.14)"
            borderGlow={0.75}
            intensity={0.45}
            grain={0.04}
            theme="dark"
          >
            <div className="mb-card-top">
              <span className="mb-idx">{isFa ? '۰۴ · صادراتی' : '04 · EXPORT READY'}</span>
              <span className="mb-pill" dir="ltr">
                FA · EN · AR · TR
              </span>
            </div>
            <div className="mb-card-bottom">
              <OdometerCounter
                value={isFa ? '۴' : '4'}
                className="mb-num"
              />
              <span className="mb-label">
                {isFa
                  ? 'زبان نیتیو RTL و LTR بدون به‌هم‌ریختگی در پلتفرم UHIS'
                  : 'Native RTL & LTR languages engineered for UHIS Clinics'}
              </span>
            </div>
          </SpotlightCard>

          {/* Stat 5: Wide Engineering Guarantee Strip */}
          <SpotlightCard
            className="mb-card mb-card--wide"
            spotlightColor="rgba(255, 255, 255, 0.14)"
            borderGlow={0.75}
            intensity={0.45}
            grain={0.04}
            theme="dark"
          >
            <div className="mb-guarantees">
              <div className="mb-g-item">
                <OdometerCounter value={isFa ? '۹۹/۱۰۰' : '99/100'} className="mb-g-val" />
                <span className="mb-g-lbl">{isFa ? 'امتیاز Lighthouse و سئو فنی' : 'Lighthouse & Technical SEO'}</span>
              </div>
              <div className="mb-g-sep" aria-hidden="true" />
              <div className="mb-g-item">
                <OdometerCounter value={isFa ? '۰' : '0'} className="mb-g-val" />
                <span className="mb-g-lbl">{isFa ? 'قالب آماده یا کپی جنریک' : 'Recycled Generic Templates'}</span>
              </div>
              <div className="mb-g-sep" aria-hidden="true" />
              <div className="mb-g-item">
                <OdometerCounter value={isFa ? '۱۰۰٪' : '100%'} className="mb-g-val" />
                <span className="mb-g-lbl">{isFa ? 'مالکیت سورس‌کد و CMS اختصاصی' : 'Full Source Code & CMS Ownership'}</span>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>

      <div className="trust-marquee-band">
        <div className="container">
          <span className="trust-marquee-caption">
            {isFa
              ? 'مورد اعتماد برندهای سلامت، صنعتی و B2B'
              : 'TRUSTED BY HEALTHCARE, INDUSTRIAL & B2B BRANDS'}
          </span>
        </div>
        <LogoLoop items={clients} speedSeconds={34} />
      </div>
    </section>
  );
};

export default MagicStatsBento;
