# Novelle Studio — Brand, Reels & Motion Design Rules (Persistent Preferences)

Whenever building Instagram Reels, motion graphics, brand content, or UI showcases for **Novelle Studio** (Persian: **نوول**) in this repository, strictly follow the **Apple Keynote × Linear Release — Tier-1 Studio Standard**:

1. **Brand Positioning (`Show, Don't Beg` — Tier-1 International Studio):**
   - **Novelle** is a full-spectrum **Independent Design, Brand, Product & Motion Studio** (Brand Identity & Logos · Design Systems & Bespoke UI Components · Digital Products & Web · Motion & Brand Content · Strategic Partnerships).
   - **NEVER** shrink Novelle into a small "WordPress replacement" shop or end Reels with needy "free website audit / comment X" sales pitches.
   - Win both general audiences (viral reach/shares) and ambitious founders through **undeniable taste, sharp marketing/growth Aha Moments, and world-class execution**.

2. **ZERO PDF / Poster Layouts:**
   - **NEVER** add top headers, bottom footers, page counters (`01/06`), or permanent full-screen browser frames around every scene.
   - Keep all active visual storytelling cleanly inside Instagram's mobile safe zone (`y = 320 .. 1540`) with generous clean negative space.

3. **Apple Keynote × Linear Release Visual Taste:**
   - Surfaces: Deep obsidian `#050507` / `#000000` and carbon `#111114` with whisper-soft directional rim-light (`Radial Specular`), paired with crisp contrast cuts to gallery white `#FAFAFA` / `#FFFFFF`.
   - Borders & Materials: Razor-sharp `1px` hairlines (`rgba(255,255,255,0.12)` / `rgba(0,0,0,0.10)`), Linear frosted glass, and studio-lit 3D metallic/glass objects (`fframes::three_d`).
   - Motion Physics: Weighted, silky, restrained (`SPRING_LINEAR = Spring { mass: 1.0, stiffness: 220.0, damping: 28.0 }`, `SPRING_SNAPPY`, `SPRING_SOFT`). Zero cartoonish bounce, zero beat-spam shaking.
   - Fonts: `Peyda` (Persian, zero `letter-spacing`, never mix Latin inside a Persian `<text>`), `Geist` / `GeistMono` (UI/wordmark/numbers), `Instrument Serif Italic` (editorial accents).
   - **STRICTLY BANNED:** Neon/Web3 outer glow halos, dirty grunge/dust overlays, cheesy dashed rubber stamps, cartoon clipart, and tacky PowerPoint tables/bar charts.

4. **Marketing Aha Moments + Constant Visual Novelty:**
   - Every Reel must deliver a **real, non-obvious marketing/growth insight** (e.g. *Built-in Virality*, *Price Anchoring*, *Free-Shipping Threshold*, *High-Intent Capture*, *Design as Distribution*) — never dry "خب که چی؟" trivia and never tabloid clickbait ("زرد").
   - Shift framing every 1.5–2.5s via Match-Cuts (`Overlap::Previous`), scale shifts, macro UI, and 3D lighting sweeps → close with the **real blinking Novelle Mascot Logo outro (`viral_reels_kit::BrandTheme::render_mark`, NEVER a plain font `"n"`)** and a calm, poised studio signature (`Brand · Design Systems · Product · Motion`).

5. **True Right-to-Left Persian Typing + Mechanical Keyboard SFX:**
   - Never pop words with centered layout jitter. Render the intact HarfBuzz-shaped Persian sentence and reveal it **right-to-left** using a stepped character `<clipPath>` + live blinking caret `|` riding the left edge, synced to real mechanical keyboard keystrokes (`/home/parsavisions/content-studio/assets/sfx/paper-camera/mech-key.wav`).

6. **Rich Peak-Locked SFX & Audio Mastering (`fframes` AudioMap):**
   - Build audio directly inside `fframes` (`AudioMap` + `AudioTrack` from `/home/parsavisions/content-studio/assets/sfx/` & `music/`). Never use external Python/ffmpeg audio-stitching scripts after `fframes render`.
   - Layer rich, tasteful studio SFX (Filmkid Pro clicks/whooshes/risers, Studio-v2 Apple taps/silk whooshes/cinema booms, mechanical keystrokes, UI confirmation chimes) locked to exact animation keyframes + beat-synced minimal music (`linear_minimal_pulse_108bpm.wav` / `glass_arpeggio_clarity.wav`), mastered cleanly to `-14.0 LUFS` / True Peak `< -1.5 dBFS` (or SFX-only when user is recording VO).

7. **Workspace Separation & Native GPU Analogue FX (`vhs-fx-kit`):**
   - Keep this repository strictly clean for the main Novelle website (`src/`, `public/`), the brand artifacts (`brand-book/`, exported brand images in `public/brand/`), the build/QA harness (`scripts/`, `tests/`, `playwright.config.ts`, `.github/`), and the project rules (`AGENTS.md`). Do NOT put Rust reel crates, `target/` build caches, or unrelated prototypes inside it — all video/reels projects live in `/home/parsavisions/content-studio/brands/novelle/social-media/` and `/home/parsavisions/content-studio/projects/`.
   - Brand gate, two commands: `npm run test:brand:install` once per machine (downloads the Chromium build the rendered-page spec drives), then `npm run build && npm run test:brand` for the source guard, the rendered-page spec and the production build.
   - For high-taste optical, CRT, Rutt-Etra scan processor, overdriven studio, VHS tape, or physical analogue transitions (all 9 Category D transitions), use the native SkSL crate `/home/parsavisions/content-studio/crates/vhs-fx-kit` (ported from `dmitrykurash/vhs-productions`, reference editor at `/home/parsavisions/content-studio/tools/vhs-productions`). Use physical signal/optical models deliberately for creative impact — never slap cheap, muddy grunge/dust overlays on top of clean UI.
