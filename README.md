# The Anatomy of Design — Blue Canvas Design

Italian and English UX/UI portfolio for **Alessia Raciti** (*Blue Canvas Design*).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Static & SSG routes)
- **Language:** TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling:** Tailwind CSS v4 + CSS custom properties design system (`src/app/globals.css`, `src/lib/tokens.ts`)
- **Motion Engine:** Anime.js v4 (`animate`, `createTimeline`, `createScope`, `onScroll`, `svg.createDrawable`, `svg.morphTo`, `svg.createMotionPath`, `stagger`)
- **Typography (Self-Hosted):** Space Grotesk Variable, Inter Variable, IBM Plex Mono (`@fontsource-variable/*` & `@fontsource/*` — zero external font requests)
- **Icons:** Lucide React (strictly functional UI indicators only)

---

## Portfolio content

Italian is the default language. The language switch stores the choice locally and updates the document language.

| Content | Source |
|---|---|
| Profile, contact details, skills and tools | `src/data/personal.ts` |
| Portrait | `src/assets/alessia-raciti.webp` |
| Labels and page copy | `src/data/site-copy.ts` |
| Double Diamond steps | `src/data/process.ts` |
| Chef OS, Behance profile and graphic studies | `src/data/behance.ts` |
| Fictional case studies | `src/data/case-studies.it.ts` and `src/data/case-studies.ts` |
| Education and experience | `src/data/cv.ts` |

The homepage and printable `/cv` page share the same timeline. The print button opens the browser’s print dialog, which also supports saving as PDF.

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
