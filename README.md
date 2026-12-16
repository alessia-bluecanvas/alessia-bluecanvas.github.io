# The Anatomy of Design — Blue Canvas Design

Editorial UX/UI Designer portfolio for **Alessia Raciti** (*Blue Canvas Design*).  
Built around a cohesive narrative: **“Where logic meets imagination.”**

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Static & SSG routes)
- **Language:** TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling:** Tailwind CSS v4 + CSS custom properties design system (`src/app/globals.css`, `src/lib/tokens.ts`)
- **Motion Engine:** Anime.js v4 (`animate`, `createTimeline`, `createScope`, `onScroll`, `svg.createDrawable`, `svg.morphTo`, `svg.createMotionPath`, `stagger`)
- **Typography (Self-Hosted):** Space Grotesk Variable, Inter Variable, IBM Plex Mono (`@fontsource-variable/*` & `@fontsource/*` — zero external font requests)
- **Icons:** Lucide React (strictly functional UI indicators only)

---

## Narrative & Section Architecture

| # | Section | Key Components | Highlights |
|---|---|---|---|
| `00` | **Hero — The Designer's Brain** | `HeroSection`, `AnimatedBrain`, `BrainAnatomy`, `BrainMorphTimeline` | Bespoke scientific-editorial brain SVG. Phase I draws contours & sulci; Phase II splits into Analytical vs. Creative lenses; Phase III merges into functional UI + Double Diamond preview (*“Good design happens where both meet.”*). Reversible scroll sync on desktop + accessible phase buttons on mobile/keyboard. |
| `01` | **About Me** | `AboutBentoGrid`, `GenerativeStudioTile` | Asymmetric Swiss bento grid: archival portrait plate, philosophy with hover SVG draw, UX & UI capabilities, tabular toolkit (no arbitrary skill bars), interactive generative lab tile, and ink-black personal principle plate. |
| `02` | **Design Process — Double Diamond** | `DoubleDiamond`, `ProcessStage`, `ProcessTimeline` | Interactive Design Council Double Diamond with progressive SVG drawing, motion-path tracer, SVG shape morphing, scroll sync, click/touch/keyboard (`ArrowLeft`/`ArrowRight`) tabs, non-linear return loops, and vertical mobile adaptation. |
| `03` | **Selected Work** | `SelectedWork`, `ProjectCard`, `CaseStudyLayout`, `CaseStudyModules` | Asymmetric bento showcase of 4 explicitly labeled demonstration case studies (`/work/[slug]`), each containing all 15 editorial sections plus reusable modules (`BeforeAfterComparison`, `UserJourneyMap`, `DesignTokensSpecimen`, `DeviceMockups`, `InsightCards`, `ResearchFindings`, `ProjectGallery`). |
| `04` | **Behance — Playground** | `BehanceGallery` | *“Outside the brief.”* Experimental masonry gallery with custom editorial vector plates and configurable Behance links. |
| `05` | **Order / Chaos Specimen** | `OrderChaosExperiment` | Deterministic Anime.js interpolation between a rigid 6×4 Swiss grid and organic dispersion controlled via an accessible slider and presets (*“Creativity needs structure. Structure needs creativity.”*). |
| `06` | **CV — The Professional Side** | `ResumeSection`, `src/app/cv/page.tsx` | Minimal vertical editorial timeline, full printable `/cv` route, and honest unavailable state for the PDF download until a real file is added. |
| `07` | **Contact & Closing Mark** | `ContactSection`, `ContactForm`, `ClosingBrainMark` | Typographic contact section, copy-email action, accessible client-side validation with transparent `mailto:` / copy-brief handoff (no fake server submission), and closing brain-fragment-to-monogram animation. |

---

## Replacing Placeholders & Demo Content

All content is centralized under `src/data/` so nothing is hardcoded across components and future Italian localization is straightforward:

1. **Personal details, email, availability, and social links:** `src/data/personal.ts`
   - Update `email`, `emailIsPlaceholder: false`, `location`, `availability`, and `socials`.
   - Add a real portrait photo at `/public/images/portrait.jpg` and render it inside `AboutBentoGrid.tsx`.
2. **Case studies (4 demonstration templates):** `src/data/case-studies.ts`
   - Replace the 4 demo entries (`Vela Pay`, `CuraLink`, `Atelier Forma`, `Helios Ops`) with verified real projects, screens, outcomes, and optional `prototypeLink.href` URLs.
3. **Behance Playground items & profile URL:** `src/data/behance.ts`
   - Set `profileUrl`, `profileHandle`, `isPlaceholderProfile: false`, and each project's real Behance URL.
4. **Curriculum Vitae & PDF download:** `src/data/cv.ts`
   - Replace bracketed experience, education, certification, and language entries with verified history.
   - Drop the real PDF at `/public/alessia-raciti-cv.pdf` and set `pdfAvailable: true`.
5. **Global copy & bilingual switcher (`it` default / `en`):** `src/data/site-copy.ts`, `src/lib/locale-store.ts`, `src/context/LanguageContext.tsx`, and `src/components/layout/LanguageSwitch.tsx`
   - Italian (`it`) is active by default on first visit; users can switch between `IT` and `EN` from the navbar (persisted in `localStorage` and synchronized with `<html lang>`).

---

## Development & Verification Commands

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Static verification
npm run typecheck
npm run lint
npm run build

# Run production server locally
npm run start
```

---

## Accessibility & Performance Design

- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), skip-to-content link, and visible `#FF4D24` focus outlines (`:focus-visible`).
- Contrast-checked palette: `#151515` ink on `#F4F3EE` paper (~16.5:1), darkened `#575752` muted body text (~6.5:1), and `#C63310` deep vermilion for small text links (>5.3:1), reserving `#FF4D24` for graphical markers, large highlights, and dark-surface contrast.
- Full `prefers-reduced-motion: reduce` support via `useReducedMotion` and `ReducedMotionFallback`.
- Localized `createScope` cleanup for all Anime.js v4 animations and automatic off-screen pausing of continuous tracer motion.
