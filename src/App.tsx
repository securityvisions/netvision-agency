import React, { useEffect, useMemo, useState } from 'react';
import { CONTENT, type Lang, type ProjectItem } from './data/content';
import FlexCarousel from './components/reactbits/FlexCarousel';
import FolderFloat from './components/reactbits/FolderFloat';
import Magnet from './components/reactbits/Magnet';
import ClickSpark from './components/reactbits/ClickSpark';
import SpotlightCard from './components/reactbits/SpotlightCard';
import CountUp from './components/reactbits/CountUp';
import LogoLoop from './components/reactbits/LogoLoop';
import DecryptedText from './components/reactbits/DecryptedText';
import ScrollManifesto from './components/ScrollManifesto';
import SpeedBenchmark from './components/SpeedBenchmark';
import CinematicPreloader from './components/CinematicPreloader';
import ProjectCaseStudyModal from './components/ProjectCaseStudyModal';
import ProjectAuditWizard from './components/ProjectAuditWizard';
import FaqSection from './components/FaqSection';
import TehranClock from './components/TehranClock';
import { TeamCard } from './components/TeamCard';
import { TeamProfileModal } from './components/TeamProfileModal';

const STORAGE_KEY = 'netvision-lang';

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'fa';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'en' ? 'en' : 'fa';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [isDarkNav, setIsDarkNav] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [activeWorkIdx, setActiveWorkIdx] = useState<number>(0);
  const [activeTeamIdx, setActiveTeamIdx] = useState<number | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [caseStudyProject, setCaseStudyProject] = useState<ProjectItem | null>(null);
  const [auditWizardOpen, setAuditWizardOpen] = useState(false);
  const [auditInitialTopic, setAuditInitialTopic] = useState<string | undefined>(undefined);
  const [isTouch, setIsTouch] = useState(false);

  const openAuditWizard = (topic?: string) => {
    setAuditInitialTopic(topic);
    setAuditWizardOpen(true);
  };

  const t = CONTENT[lang];

  const carouselItems = useMemo(
    () =>
      t.work.items.map((item) => ({
        src: item.poster,
        alt: item.title,
        title: item.title,
        subtitle: item.industry,
      })),
    [t.work.items]
  );

  const currentProject = t.work.items[activeWorkIdx] ?? t.work.items[0];
  const currentGallery = currentProject.gallery ?? [];

  useEffect(() => {
    setLightboxIdx(null);
  }, [activeWorkIdx]);

  useEffect(() => {
    if (lightboxIdx === null || !currentGallery.length) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      else if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % currentGallery.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + currentGallery.length) % currentGallery.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, currentGallery.length]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title = t.metaTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, t.metaTitle]);

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    const sync = () => setIsTouch(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const heroEl = document.getElementById('top');
    if (!heroEl || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsDarkNav(!entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(heroEl);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const ids = ['work', 'services', 'approach', 'team', 'contact'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-32% 0px -56% 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const toggleLang = () => setLang((prev) => (prev === 'fa' ? 'en' : 'fa'));

  return (
    <ClickSpark
      sparkColor="#ffffff"
      sparkSize={8}
      sparkRadius={16}
      sparkCount={7}
      duration={320}
      easing="ease-out"
      disabled={isTouch}
    >
      <div className="page-shell">
        {/* One-time subtle editorial curtain preloader */}
        <CinematicPreloader />

        {/* Subtle monochrome editorial film grain */}
        <div className="film-grain" aria-hidden="true" />

        {/* Floating Top Glass Tab -> Dark Pill on Scroll (Exact Hero.jpg) */}
        <header className={`site-header${isDarkNav ? ' is-dark' : ''}`}>
          <nav className="floating-nav" aria-label={lang === 'fa' ? 'ناوبری اصلی' : 'Primary navigation'}>
            <a href="#work" className={`nav-link${activeSection === 'work' ? ' is-active' : ''}`}>
              {t.nav.work}
            </a>
            <a href="#services" className={`nav-link${activeSection === 'services' ? ' is-active' : ''}`}>
              {t.nav.services}
            </a>
            <a href="#approach" className={`nav-link${activeSection === 'approach' ? ' is-active' : ''}`}>
              {t.nav.approach}
            </a>
            <a href="#team" className={`nav-link${activeSection === 'team' ? ' is-active' : ''}`}>
              {t.nav.team}
            </a>
            <a href="#contact" className={`nav-link${activeSection === 'contact' ? ' is-active' : ''}`}>
              {t.nav.contact}
            </a>
            <span className="nav-divider" aria-hidden="true" />
            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLang}
              aria-label={t.nav.toggleAria}
            >
              {t.nav.toggleLabel}
            </button>
          </nav>
        </header>

        <main>
          {/* SECTION 1: HERO (Exact Hero.jpg — Geist display + motion-blurred horse) */}
          <section className="hero" id="top" aria-label="NetVision Studio Hero">
            <div className="hero-media" aria-hidden="true">
              <picture>
                <source srcSet="./assets/hero-horse.webp" type="image/webp" />
                <img
                  src="./assets/hero-horse.jpg"
                  alt=""
                  className="hero-bg-img"
                  width={1000}
                  height={1250}
                  decoding="async"
                  fetchPriority="high"
                />
              </picture>
              <div className="hero-mist" />
            </div>

            <div className="hero-inner">
              <div className="hero-meta">
                <span className="hero-meta-item">{t.hero.studioLabel}</span>
                <span className="hero-meta-item hero-status">
                  <span className="status-dot" aria-hidden="true" />
                  {t.hero.statusLabel}
                </span>
              </div>

              <div className="hero-brand-wrap">
                <h1 className="hero-brand" dir="ltr">
                  Netvision
                </h1>
              </div>

              <div className="hero-bottom">
                <p className="hero-lead">{t.hero.lead}</p>

                <div className="hero-cta-wrap">
                  <Magnet padding={44} magnetStrength={5} maxOffset={12} disabled={isTouch}>
                    <a href="#work" className="hero-cta">
                      <span className="hero-cta-pill">{t.hero.cta}</span>
                      <span className="hero-cta-arrow" aria-hidden="true">
                        ↓
                      </span>
                    </a>
                  </Magnet>
                </div>

                <div className="hero-bottom-spacer" aria-hidden="true" />
              </div>
            </div>
          </section>

          {/* SECTION 1.5: TRUST & PROOF STRIP — Architectural CountUp Ledger + Monochrome LogoLoop */}
          <section className="trust-strip-section" aria-label={lang === 'fa' ? 'آمار و برندهای همکار' : 'Metrics & Clients'}>
            <div className="container">
              <div className="trust-stats-card reveal">
                <div className="trust-stats-grid">
                  {t.trustStrip.stats.map((stat, idx) => {
                    const faIdx = ['۰۱', '۰۲', '۰۳', '۰۴'][idx] ?? `۰${idx + 1}`;
                    const enIdx = `0${idx + 1}`;
                    return (
                      <div className="trust-stat-item" key={stat.label}>
                        <div className="trust-stat-top">
                          <span className="trust-stat-idx">{lang === 'fa' ? faIdx : enIdx}</span>
                          <span className="trust-stat-dot" aria-hidden="true" />
                        </div>
                        <span className="trust-stat-val">
                          <CountUp
                            to={stat.to}
                            prefix={stat.prefix}
                            suffix={stat.suffix}
                            separator={stat.separator}
                            usePersianDigits={lang === 'fa'}
                          />
                        </span>
                        <span className="trust-stat-label">{stat.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="trust-marquee-band">
              <div className="container">
                <span className="trust-marquee-caption">
                  {lang === 'fa' ? 'مورد اعتماد برندهای سلامت، صنعتی و B2B' : 'TRUSTED BY HEALTHCARE, INDUSTRIAL & B2B BRANDS'}
                </span>
              </div>
              <LogoLoop items={t.trustStrip.clients} speedSeconds={34} />
            </div>
          </section>

          {/* SECTION 2: SELECTED WORK — WebGL Liquid-Glass FlexCarousel + Synced Editorial Ledger */}
          <section className="section work-section" id="work" aria-labelledby="work-heading">
            <div className="container">
              <div className="section-header reveal">
                <div className="section-eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  <span>{t.work.eyebrow}</span>
                </div>
                <div className="section-heading-row">
                  <h2 className="section-title" id="work-heading">
                    {lang === 'fa' ? (
                      t.work.headingFa
                    ) : (
                      <span className="editorial-pair" dir="ltr">
                        <span className="pair-sans">{t.work.headingSans}</span>
                        <em className="pair-serif">{t.work.headingSerif}</em>
                      </span>
                    )}
                  </h2>
                  {lang === 'fa' && (
                    <span className="editorial-pair editorial-pair-sub" dir="ltr" aria-hidden="true">
                      <span className="pair-sans">{t.work.headingSans}</span>
                      <em className="pair-serif">{t.work.headingSerif}</em>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Full-bleed WebGL FlexCarousel Gallery */}
            <div className="work-carousel-stage reveal" dir="ltr">
              <FlexCarousel
                items={carouselItems}
                preset="liquid"
                intro="rise"
                fit="portrait"
                cardHeight={0.72}
                gap={18}
                radius={8}
                dispersion={0.2}
                squeeze={0.18}
                focusOnClick
                captions={false}
                captureWheel={false}
                onChange={(index) => setActiveWorkIdx(index % t.work.items.length)}
              />
              <div className="carousel-gesture-hint" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
                {lang === 'fa'
                  ? 'برای مرور بکشید · برای بزرگ‌نمایی روی کارت کلیک کنید'
                  : 'Drag to explore · Click any card to focus'}
              </div>
            </div>

            {/* Synced Active Project Editorial Ledger */}
            <div className="container">
              <div className="work-ledger work-ledger-animate" key={currentProject.id}>
                <div className="work-ledger-main">
                  <div className="work-top-meta">
                    <span className="work-index">{currentProject.index}</span>
                    <span className="work-industry">{currentProject.industry}</span>
                    <DecryptedText text={currentProject.tag} className="work-tag-pill" />
                  </div>

                  <h3 className="work-title">
                    {currentProject.title}
                    {currentProject.titleEn && (
                      <span className="work-title-en" dir="ltr">
                        {currentProject.titleEn}
                      </span>
                    )}
                  </h3>

                  <p className="work-desc">{currentProject.description}</p>

                  <div className="work-ledger-actions">
                    <button
                      type="button"
                      className="work-case-btn"
                      onClick={() => setCaseStudyProject(currentProject)}
                    >
                      <span>{t.work.caseStudyBtn}</span>
                      <span className="btn-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </button>
                  </div>
                </div>

                <div className="work-ledger-metric">
                  <span className="metric-value" dir={currentProject.id === 'xenterra' ? 'ltr' : undefined}>
                    {currentProject.metricValue}
                  </span>
                  <span className="metric-label">{currentProject.metricLabel}</span>
                </div>
              </div>

              {/* High-res Project Screenshots Strip (when available) */}
              {currentGallery.length > 0 && (
                <div className="work-gallery-block" key={`${currentProject.id}-gallery`}>
                  <div className="work-gallery-header">
                    <span className="work-gallery-label">
                      {lang === 'fa' ? 'نمایی از صفحات پروژه' : 'Project Screens'}
                    </span>
                    <span className="work-gallery-hint">
                      {lang === 'fa' ? 'برای مشاهده تمام‌صفحه روی هر تصویر کلیک کنید' : 'Click any screen to inspect full-size'}
                    </span>
                  </div>
                  <div className="work-gallery-grid">
                    {currentGallery.map((shot, idx) => (
                      <button
                        type="button"
                        key={shot.src}
                        className="work-shot-card"
                        onClick={() => setLightboxIdx(idx)}
                        aria-label={shot.caption}
                      >
                        <div className="work-shot-media">
                          <img
                            src={shot.src}
                            alt={shot.caption}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="work-shot-zoom" aria-hidden="true">
                            ↗
                          </span>
                        </div>
                        <span className="work-shot-caption">{shot.caption}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Compact 5-project index strip */}
              <div className="work-index-strip reveal" role="list">
                {t.work.items.map((item, idx) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`work-index-pill${idx === activeWorkIdx ? ' is-current' : ''}`}
                    onClick={() => setActiveWorkIdx(idx)}
                  >
                    <span className="pill-num">{item.index}</span>
                    <span className="pill-name">{item.title}</span>
                    <span className="pill-metric">{item.metricValue}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* EDITORIAL SCROLL-ILLUMINATED MANIFESTO */}
          <ScrollManifesto eyebrow={t.manifesto.eyebrow} text={t.manifesto.text} />

          {/* SECTION 3: SERVICES — 2-Row Editorial Bento Postage Stamps */}
          <section className="section services-section" id="services" aria-labelledby="services-heading">
            <div className="container">
              <div className="services-header reveal">
                <div className="section-eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  <span>{lang === 'fa' ? 'خدمات تخصصی استودیو' : 'Studio Capabilities'}</span>
                </div>
                <div className="services-header-row">
                  <h2 className="services-display-title" id="services-heading" dir="ltr">
                    Services
                  </h2>
                  <span className="services-count-tag" dir="ltr">
                    01 — 06
                  </span>
                </div>
              </div>

              <div className="services-bento-grid">
                {t.services.items.map((srv, idx) => {
                  const isWide = idx === 0 || idx === 5;
                  return (
                    <article
                      className={`stamp-card${isWide ? ' stamp-card--wide' : ''} reveal`}
                      key={srv.num}
                    >
                      <div className="stamp-top">
                        <div className="stamp-meta-bar">
                          <svg
                            className="stamp-mark"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                          >
                            <circle cx="9.5" cy="9.5" r="3.2" stroke="currentColor" strokeWidth="1.6" />
                            <circle cx="14.5" cy="9.5" r="3.2" stroke="currentColor" strokeWidth="1.6" />
                            <circle cx="9.5" cy="14.5" r="3.2" stroke="currentColor" strokeWidth="1.6" />
                            <circle cx="14.5" cy="14.5" r="3.2" stroke="currentColor" strokeWidth="1.6" />
                          </svg>
                          <span className="stamp-num">{srv.num}</span>
                        </div>

                        <div className="stamp-copy">
                          <h3 className="stamp-title">{srv.title}</h3>
                          <p className="stamp-desc">{srv.desc}</p>
                        </div>
                      </div>

                      <div className="stamp-art" aria-hidden="true">
                        <img
                          src={srv.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          width={640}
                          height={427}
                        />
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION 4: APPROACH — SpotlightCard Pillars + FolderFloat Deliverables */}
          <section className="section approach-section" id="approach" aria-labelledby="approach-heading">
            <div className="container">
              <div className="section-header reveal">
                <div className="section-eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  <span>{t.approach.eyebrow}</span>
                </div>
                <div className="section-heading-row">
                  <h2 className="section-title" id="approach-heading">
                    {lang === 'fa' ? (
                      t.approach.headingFa
                    ) : (
                      <span className="editorial-pair" dir="ltr">
                        <span className="pair-sans">{t.approach.headingSans}</span>
                        <em className="pair-serif">{t.approach.headingSerif}</em>
                      </span>
                    )}
                  </h2>
                  {lang === 'fa' && (
                    <span className="editorial-pair editorial-pair-sub" dir="ltr" aria-hidden="true">
                      <span className="pair-sans">{t.approach.headingSans}</span>
                      <em className="pair-serif">{t.approach.headingSerif}</em>
                    </span>
                  )}
                </div>
              </div>

              <div className="approach-spotlight-grid">
                {t.approach.items.map((col) => (
                  <SpotlightCard
                    key={col.num}
                    className="approach-spotlight-card reveal"
                    spotlightColor="rgba(255, 255, 255, 0.14)"
                    borderGlow={0.75}
                    intensity={0.45}
                    grain={0.04}
                    theme="dark"
                  >
                    <span className="approach-num">{col.num}</span>
                    <h3 className="approach-title">{col.title}</h3>
                    <p className="approach-desc">{col.desc}</p>
                  </SpotlightCard>
                ))}
              </div>

              {/* Interactive Before/After Speed Benchmark */}
              <SpeedBenchmark lang={lang} onOpenAudit={() => openAuditWizard()} />

              {/* Interactive React Bits FolderFloat Showcase */}
              <div className="deliverables-band reveal">
                <div className="deliverables-copy">
                  <div className="editorial-pair editorial-pair-md" dir="ltr">
                    <span className="pair-sans">Standard</span>
                    <em className="pair-serif">Deliverables</em>
                  </div>
                  <p className="deliverables-hint">{t.approach.folderHint}</p>
                </div>

                <div className="deliverables-folder-wrap" dir="ltr">
                  <FolderFloat
                    key={lang}
                    items={t.approach.folderItems}
                    label={t.approach.folderLabel}
                    sublabel={t.approach.folderSublabel}
                    trigger={isTouch ? 'click' : 'hover'}
                    folderColor="#18181B"
                    frontColor="#27272A"
                    paperColor="#F4F4F5"
                    itemColor="#FFFFFF"
                    itemTextColor="#09090B"
                    labelColor="#FFFFFF"
                    width={206}
                    height={148}
                    spread={190}
                    lift={28}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4.5: OUR TEAM — 4 Progressive Bottom Blur Portrait Cards (beUI 3D Tilt) */}
          <section className="section team-section" id="team" aria-labelledby="team-heading">
            <div className="container">
              <div className="section-header reveal">
                <div className="section-eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  <span>{t.teamSection.eyebrow}</span>
                </div>
                <div className="section-heading-row">
                  <h2 className="section-title" id="team-heading">
                    {lang === 'fa' ? (
                      t.teamSection.headingFa
                    ) : (
                      <span className="editorial-pair" dir="ltr">
                        <span className="pair-sans">{t.teamSection.headingSans}</span>
                        <em className="pair-serif">{t.teamSection.headingSerif}</em>
                      </span>
                    )}
                  </h2>
                  {lang === 'fa' && (
                    <span className="editorial-pair editorial-pair-sub" dir="ltr" aria-hidden="true">
                      <span className="pair-sans">{t.teamSection.headingSans}</span>
                      <em className="pair-serif">{t.teamSection.headingSerif}</em>
                    </span>
                  )}
                </div>
                <p className="team-section-sub">{t.teamSection.subtitle}</p>
              </div>

              <div className="team-grid">
                {t.teamSection.members.map((member, idx) => (
                  <TeamCard
                    key={member.handle}
                    member={member}
                    ctaLabel={t.teamSection.ctaLabel}
                    isTouch={isTouch}
                    onOpenProfile={() => setActiveTeamIdx(idx)}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 4.8: EDITORIAL FAQ */}
          <FaqSection
            lang={lang}
            eyebrow={t.faq.eyebrow}
            headingFa={t.faq.headingFa}
            headingSans={t.faq.headingSans}
            headingSerif={t.faq.headingSerif}
            items={t.faq.items}
            onOpenAudit={() => openAuditWizard()}
          />
        </main>

        {/* Project Case Study Drawer / Modal */}
        <ProjectCaseStudyModal
          project={caseStudyProject}
          lang={lang}
          onClose={() => setCaseStudyProject(null)}
          onOpenAudit={(topic) => openAuditWizard(topic)}
          onOpenScreenshot={(idx) => setLightboxIdx(idx)}
        />

        {/* 2-Step Quick Project Brief & Free Audit Wizard */}
        <ProjectAuditWizard
          open={auditWizardOpen}
          lang={lang}
          initialTopic={auditInitialTopic}
          onClose={() => setAuditWizardOpen(false)}
        />

        {/* Swiss Editorial Monograph Modal for Team Member Profile */}
        <TeamProfileModal
          members={t.teamSection.members}
          activeIndex={activeTeamIdx}
          lang={lang}
          onClose={() => setActiveTeamIdx(null)}
          onSelectIndex={setActiveTeamIdx}
        />

        {/* Fullscreen Project Screenshot Lightbox */}
        {lightboxIdx !== null && currentGallery[lightboxIdx] && (
          <div
            className="work-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={currentGallery[lightboxIdx].caption}
            onClick={() => setLightboxIdx(null)}
          >
            <div className="work-lightbox-shell" onClick={(e) => e.stopPropagation()}>
              <div className="work-lightbox-top">
                <div className="work-lightbox-meta">
                  <span className="work-lightbox-project">{currentProject.title}</span>
                  <span className="work-lightbox-count" dir="ltr">
                    {lightboxIdx + 1} / {currentGallery.length}
                  </span>
                </div>
                <div className="work-lightbox-controls" dir="ltr">
                  {currentGallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="work-lightbox-btn"
                        onClick={() =>
                          setLightboxIdx(
                            (lightboxIdx - 1 + currentGallery.length) % currentGallery.length
                          )
                        }
                        aria-label="Previous screenshot"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        className="work-lightbox-btn"
                        onClick={() => setLightboxIdx((lightboxIdx + 1) % currentGallery.length)}
                        aria-label="Next screenshot"
                      >
                        →
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    className="work-lightbox-btn"
                    onClick={() => setLightboxIdx(null)}
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="work-lightbox-stage">
                <img
                  src={currentGallery[lightboxIdx].src}
                  alt={currentGallery[lightboxIdx].caption}
                  className="work-lightbox-img"
                />
              </div>

              <p className="work-lightbox-caption">{currentGallery[lightboxIdx].caption}</p>
            </div>
          </div>
        )}

        {/* SECTION 5: FOOTER — Full-bleed Monochrome Horse Canvas + Complete Sitemap & Monumental Wordmark */}
        <footer className="footer-section" id="contact" aria-labelledby="collab-heading">
          <div className="footer-frame">
            <div className="footer-canvas">
              {/* Full-bleed background photo across the entire footer */}
              <div className="footer-bg-media" aria-hidden="true">
                <picture>
                  <source srcSet="./assets/footer-horse.webp" type="image/webp" />
                  <img
                    src="./assets/footer-horse.jpg"
                    alt=""
                    className="footer-bg-img"
                    width={960}
                    height={1515}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <div className="footer-bg-scrim" />
              </div>

              <div className="footer-inner">
                {/* Top 3-column editorial grid: Sitemap · Let's Collab CTA · Contact & Social */}
                <div className="footer-top-grid">
                  {/* Column 1: Complete Page Navigation */}
                  <nav
                    className="footer-nav-col reveal"
                    aria-label={lang === 'fa' ? 'لینک بخش‌های صفحه' : 'Footer navigation'}
                  >
                    <span className="footer-col-label">{t.footer.navHeading}</span>
                    <ul className="footer-nav-list">
                      <li>
                        <a href="#top" className="footer-nav-link">
                          <span className="footer-nav-idx">{lang === 'fa' ? '۰۰' : '00'}</span>
                          <span>{t.footer.homeLabel}</span>
                        </a>
                      </li>
                      <li>
                        <a href="#work" className="footer-nav-link">
                          <span className="footer-nav-idx">{lang === 'fa' ? '۰۱' : '01'}</span>
                          <span>{t.nav.work}</span>
                        </a>
                      </li>
                      <li>
                        <a href="#services" className="footer-nav-link">
                          <span className="footer-nav-idx">{lang === 'fa' ? '۰۲' : '02'}</span>
                          <span>{t.nav.services}</span>
                        </a>
                      </li>
                      <li>
                        <a href="#approach" className="footer-nav-link">
                          <span className="footer-nav-idx">{lang === 'fa' ? '۰۳' : '03'}</span>
                          <span>{t.nav.approach}</span>
                        </a>
                      </li>
                      <li>
                        <a href="#team" className="footer-nav-link">
                          <span className="footer-nav-idx">{lang === 'fa' ? '۰۴' : '04'}</span>
                          <span>{t.nav.team}</span>
                        </a>
                      </li>
                      <li>
                        <a href="#faq" className="footer-nav-link">
                          <span className="footer-nav-idx">{lang === 'fa' ? '۰۵' : '05'}</span>
                          <span>{lang === 'fa' ? 'سؤالات پرتکرار' : 'FAQ'}</span>
                        </a>
                      </li>
                      <li>
                        <a href="#contact" className="footer-nav-link">
                          <span className="footer-nav-idx">{lang === 'fa' ? '۰۶' : '06'}</span>
                          <span>{t.nav.contact}</span>
                        </a>
                      </li>
                    </ul>
                  </nav>

                  {/* Column 2: Center Hero CTA — Let's Collab */}
                  <div className="footer-cta-block reveal">
                    <div className="footer-status-row">
                      <span className="footer-status-pill">
                        <span className="footer-status-dot" aria-hidden="true" />
                        <span>{t.footer.status}</span>
                      </span>
                      <TehranClock />
                    </div>

                    <h2 className="footer-collab-title" id="collab-heading" dir="ltr">
                      <span className="collab-sans">Let’s</span>
                      <em className="collab-serif">Collab</em>
                    </h2>

                    <p className="footer-note">{t.footer.note}</p>

                    <div className="footer-actions">
                      <Magnet padding={40} magnetStrength={5} maxOffset={10} disabled={isTouch}>
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => openAuditWizard()}
                        >
                          <span>{lang === 'fa' ? 'برآورد سریع و بررسی رایگان' : 'Quick Brief & Free Audit'}</span>
                          <span className="btn-arrow" aria-hidden="true">
                            ↗
                          </span>
                        </button>
                      </Magnet>

                      <Magnet padding={40} magnetStrength={5} maxOffset={10} disabled={isTouch}>
                        <a
                          href="https://wa.me/989908837633"
                          className="btn btn-secondary"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{t.footer.whatsappBtn}</span>
                          <span className="btn-arrow" aria-hidden="true">
                            ↗
                          </span>
                        </a>
                      </Magnet>

                      <Magnet padding={40} magnetStrength={5} maxOffset={10} disabled={isTouch}>
                        <a href="mailto:pouyaraisinasab@gmail.com" className="btn btn-secondary">
                          <span>{t.footer.emailBtn}</span>
                          <span className="btn-arrow" aria-hidden="true">
                            ↗
                          </span>
                        </a>
                      </Magnet>
                    </div>
                  </div>

                  {/* Column 3: Social Icons + Direct Contact Info */}
                  <div className="footer-contact-col reveal">
                    <span className="footer-col-label">{t.footer.contactHeading}</span>

                    <div className="footer-social-row" dir="ltr">
                      <a
                        href="https://wa.me/989908837633"
                        className="footer-social-btn"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                        title="WhatsApp"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                        </svg>
                      </a>
                      <a
                        href="mailto:pouyaraisinasab@gmail.com"
                        className="footer-social-btn"
                        aria-label="Email"
                        title="Email"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                      </a>
                      <a
                        href="tel:+989908837633"
                        className="footer-social-btn"
                        aria-label="Phone"
                        title="Phone"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      </a>
                      <button
                        type="button"
                        className="footer-social-btn footer-lang-btn"
                        onClick={toggleLang}
                        aria-label={t.nav.toggleAria}
                        title={t.nav.toggleAria}
                      >
                        {t.nav.toggleLabel}
                      </button>
                    </div>

                    <div className="footer-contact-details">
                      <a href="mailto:pouyaraisinasab@gmail.com" className="footer-contact-line" dir="ltr">
                        pouyaraisinasab@gmail.com
                      </a>
                      <a href="tel:+989908837633" className="footer-contact-line" dir="ltr">
                        0990 883 7633
                      </a>
                      <span className="footer-location">{t.footer.location}</span>
                    </div>
                  </div>
                </div>

                {/* Monumental Translucent Wordmark */}
                <div className="footer-wordmark-wrap" dir="ltr">
                  <a
                    href="#top"
                    className="footer-wordmark"
                    aria-label={t.footer.backToTop}
                  >
                    Netvision
                  </a>
                </div>

                {/* Bottom Legal Bar */}
                <div className="footer-legal">
                  <span>{t.footer.copyright}</span>
                  <a href="#top" className="back-to-top">
                    {t.footer.backToTop}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </ClickSpark>
  );
}
