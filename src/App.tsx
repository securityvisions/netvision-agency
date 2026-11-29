import React, { useEffect, useMemo, useState } from 'react';
import { CONTENT, type Lang } from './data/content';
import FlexCarousel from './components/reactbits/FlexCarousel';
import FolderFloat from './components/reactbits/FolderFloat';
import Magnet from './components/reactbits/Magnet';
import ClickSpark from './components/reactbits/ClickSpark';
import SpotlightCard from './components/reactbits/SpotlightCard';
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
  const [isTouch, setIsTouch] = useState(false);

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
              <div className="work-ledger reveal" key={currentProject.id}>
                <div className="work-ledger-main">
                  <div className="work-top-meta">
                    <span className="work-index">{currentProject.index}</span>
                    <span className="work-industry">{currentProject.industry}</span>
                    <span className="work-tag-pill" dir="ltr">
                      {currentProject.tag}
                    </span>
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
                </div>

                <div className="work-ledger-metric">
                  <span className="metric-value" dir={currentProject.id === 'xenterra' ? 'ltr' : undefined}>
                    {currentProject.metricValue}
                  </span>
                  <span className="metric-label">{currentProject.metricLabel}</span>
                </div>
              </div>

              {/* Compact 4-project index strip */}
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
        </main>

        {/* Swiss Editorial Monograph Modal for Team Member Profile */}
        <TeamProfileModal
          members={t.teamSection.members}
          activeIndex={activeTeamIdx}
          lang={lang}
          onClose={() => setActiveTeamIdx(null)}
          onSelectIndex={setActiveTeamIdx}
        />

        {/* SECTION 5: FOOTER & LET'S COLLAB (Exact body 3.png asymmetric composition) */}
        <footer className="footer-section" id="contact" aria-labelledby="collab-heading">
          <div className="footer-stage" dir="ltr">
            <div className="footer-horse-col">
              <div className="footer-horse-card">
                <picture>
                  <source srcSet="./assets/footer-horse.webp" type="image/webp" />
                  <img
                    src="./assets/footer-horse.jpg"
                    alt=""
                    className="footer-horse-img"
                    width={960}
                    height={1515}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>

            <div className="footer-content-col" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
              <div className="footer-cta-block reveal">
                <h2 className="footer-collab-title" id="collab-heading" dir="ltr">
                  <span className="collab-sans">Let’s</span>
                  <em className="collab-serif">Collab</em>
                </h2>

                <p className="footer-note">{t.footer.note}</p>

                <div className="footer-actions">
                  <Magnet padding={40} magnetStrength={5} maxOffset={10} disabled={isTouch}>
                    <a
                      href="https://wa.me/989908837633"
                      className="btn btn-primary"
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

                <div className="footer-direct-contact">
                  <a href="tel:+989908837633" dir="ltr">
                    0990 883 7633
                  </a>
                  <span className="contact-sep" aria-hidden="true">
                    ·
                  </span>
                  <a href="mailto:pouyaraisinasab@gmail.com" dir="ltr">
                    pouyaraisinasab@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <a
              href="#top"
              className="footer-wordmark"
              dir="ltr"
              aria-label={t.footer.backToTop}
            >
              Netvision
            </a>
          </div>

          <div className="container">
            <div className="footer-legal">
              <span>{t.footer.copyright}</span>
              <a href="#top" className="back-to-top">
                {t.footer.backToTop}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </ClickSpark>
  );
}
