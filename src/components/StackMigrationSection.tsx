import React from 'react';
import type { Lang } from '../data/content';
import SpotlightCard from './reactbits/SpotlightCard';
import StarBorder from './reactbits/StarBorder';
import ShinyText from './reactbits/ShinyText';
import ScrollVelocity from './reactbits/ScrollVelocity';

interface StackMigrationSectionProps {
  lang: Lang;
  onOpenAudit: (topic?: string) => void;
}

export const StackMigrationSection: React.FC<StackMigrationSectionProps> = ({
  lang,
  onOpenAudit,
}) => {
  const isFa = lang === 'fa';

  const oldPain = isFa
    ? [
        'وردپرس سنگین، افزونه‌های تداخلی و لود ۶ تا ۱۰ ثانیه‌ای روی موبایل',
        'قالب‌های آماده و المنتوری تکراری که دقیقاً شبیه ده‌ها سایت دیگر بازار ایران است',
        'استرس مداوم آپدیت پلاگین‌ها، به‌هم‌ریختگی ناگهانی و حفره‌های امنیتی',
        'محدودیت شدید در ساخت ابزارهای اختصاصی، کاتالوگ B2B و انیمیشن‌های روان',
      ]
    : [
        'Bloated WordPress installs, conflicting plugins & 6–10s mobile loads',
        'Recycled generic templates that look indistinguishable from competitors',
        'Constant plugin update anxiety, layout breaks & security vulnerabilities',
        'Rigid limits when building bespoke B2B catalogs or fluid 60fps UI',
      ];

  const modernWin = isFa
    ? [
        'مهاجرت بی‌دردسر به استک مدرن (Next.js / React + Headless CMS اختصاصی) بدون افت سئو',
        'دیزاین و هویت بصری ۱۰۰٪ اختصاصی در تراز سایت‌های برتر خارجی و استاندارد Awwwards',
        'پنل مدیریت فارسی، خلوت و فوق‌العاده راحت برای تیم محتوا — بدون درگیری با کد',
        'سرعت بارگذاری زیر ۱ ثانیه، امنیت واقعی، تست خودکار و مالکیت ۱۰۰٪ سورس‌کد',
      ]
    : [
        'SEO-safe migration to modern stacks (Next.js / React + Bespoke Headless CMS)',
        '100% custom visual identity & art direction at global Awwwards standards',
        'Clean, effortless CMS dashboard for your content team — zero code required',
        'Sub-second load times, rock-solid security, automated QA & full code ownership',
      ];

  const stackPills = [
    'Next.js / React',
    'Headless CMS',
    'Zero WordPress Bloat',
    'Edge CDN',
    'TypeScript',
    'SEO-Safe Migration',
    '60fps Editorial UI',
  ];

  return (
    <section
      className="section migration-section"
      id="modern-stack"
      aria-labelledby="migration-heading"
    >
      <ScrollVelocity
        texts={[
          'BEYOND WORDPRESS BLOAT',
          'GLOBAL-GRADE ART DIRECTION',
          'HEADLESS CMS',
          'ZERO GENERIC TEMPLATES',
          'SUB-SECOND SPEED',
        ]}
        className="migration-ribbon"
      />

      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>
              {isFa
                ? 'مهاجرت فنی و هویت بصری تراز اول'
                : 'MODERN STACK MIGRATION & GLOBAL DESIGN'}
            </span>
          </div>

          <div className="section-heading-row">
            <h2 className="section-title" id="migration-heading">
              {isFa ? (
                'از وردپرسِ کند و قالب‌های تکراری خسته شده‌اید؟'
              ) : (
                <span className="editorial-pair" dir="ltr">
                  <span className="pair-sans">Beyond</span>
                  <em className="pair-serif">Generic</em>
                </span>
              )}
            </h2>
            {isFa && (
              <span className="editorial-pair editorial-pair-sub" dir="ltr" aria-hidden="true">
                <span className="pair-sans">Beyond</span>
                <em className="pair-serif">WordPress</em>
              </span>
            )}
          </div>

          <p className="migration-lead">
            {isFa
              ? 'استک سایت شما را به معماری مدرن غیروردپرسی با پنل مدیریت (CMS) اختصاصی منتقل می‌کنیم و دیزاینی خلق می‌کنیم که هیچ شباهتی به قالب‌های جنریک ایران نداشته باشد — در سطح بهترین سایت‌های خارجی.'
              : 'We migrate frustrated teams off sluggish WordPress onto ultra-fast Next.js + Headless CMS architectures—paired with bespoke art direction built to international standards.'}
          </p>
        </div>

        <div className="migration-grid">
          {/* Left Card: Legacy Generic Pain */}
          <div className="migration-card migration-card--legacy reveal">
            <div className="migration-card-head">
              <span className="migration-badge migration-badge--muted">
                {isFa ? 'وضعیت رایج بازار' : 'THE USUAL TRAP'}
              </span>
              <h3 className="migration-card-title">
                {isFa ? 'وردپرسِ شلوغ و قالب‌های جنریک' : 'Sluggish WordPress & Recycled Themes'}
              </h3>
            </div>
            <ul className="migration-list migration-list--legacy">
              {oldPain.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          {/* Right Card: NetVision Modern Architecture with StarBorder */}
          <StarBorder className="migration-modern-wrap reveal" speed={6.5}>
            <SpotlightCard
              className="migration-card migration-card--modern"
              spotlightColor="rgba(255, 255, 255, 0.16)"
              borderGlow={0.85}
              intensity={0.5}
              grain={0.04}
              theme="dark"
            >
              <div className="migration-card-head">
                <ShinyText
                  text={isFa ? 'استاندارد نت‌ویژن · استک مدرن + CMS' : 'NETVISION STANDARD · MODERN STACK + CMS'}
                  className="migration-badge migration-badge--shiny"
                  speed={4}
                />
                <h3 className="migration-card-title">
                  {isFa
                    ? 'معماری اختصاصی + دیزاین در تراز جهانی'
                    : 'Bespoke Headless Stack + Global-Class Design'}
                </h3>
              </div>
              <ul className="migration-list migration-list--modern">
                {modernWin.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </SpotlightCard>
          </StarBorder>
        </div>

        <div className="migration-footer reveal">
          <div className="migration-pills" dir="ltr">
            {stackPills.map((pill) => (
              <span className="migration-pill" key={pill}>
                {pill}
              </span>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              onOpenAudit(
                isFa
                  ? 'مهاجرت از وردپرس به استک مدرن + دیزاین اختصاصی'
                  : 'WordPress Migration to Modern Stack & Redesign'
              )
            }
          >
            <span>
              {isFa ? 'مشاوره رایگان مهاجرت و بازطراحی' : 'Book Free Migration & Redesign Audit'}
            </span>
            <span className="btn-arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default StackMigrationSection;
