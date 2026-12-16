"use client";

import { useRef } from "react";
import { animate, svg } from "animejs";
import { getPersonalInfo } from "@/data/personal";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GenerativeStudioTile } from "./GenerativeStudioTile";
import { MOTION } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function AboutBentoGrid() {
  const { locale } = useLocale();
  const info = getPersonalInfo(locale);
  const aboutCopy = getSiteCopy(locale).sections.about;

  const philosophySvgRef = useRef<SVGSVGElement | null>(null);
  const uxSvgRef = useRef<SVGSVGElement | null>(null);
  const reducedMotion = useReducedMotion();

  const animateMicroDraw = (svgEl: SVGSVGElement | null) => {
    if (!svgEl || reducedMotion) return;
    const paths = svgEl.querySelectorAll<SVGGeometryElement>(".micro-draw");
    if (paths.length === 0) return;
    animate(svg.createDrawable(paths), {
      draw: ["0 0", "0 1"],
      duration: 620,
      ease: MOTION.easeDraw,
    });
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-spacing section-rule bg-paper"
    >
      <div className="editorial-container">
        <SectionHeader
          id="about-heading"
          index={aboutCopy.index}
          eyebrow={aboutCopy.eyebrow}
          title={aboutCopy.title}
          intro={aboutCopy.intro}
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {/* Tile 1: Main Designer Portrait & Introduction */}
          <article className="grid grid-cols-1 gap-6 border border-border bg-paper p-6 sm:grid-cols-12 md:col-span-7 md:p-8">
            <div className="sm:col-span-5">
              <figure className="flex h-full flex-col justify-between">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-ink bg-paper-alt drafting-grid">
                  <svg
                    viewBox="0 0 320 400"
                    role="img"
                    aria-label={info.portrait.alt}
                    className="h-full w-full"
                  >
                    <rect width="320" height="400" fill="none" />
                    <line x1="160" y1="20" x2="160" y2="380" stroke="#D8D7D1" strokeWidth="1" />
                    <line x1="20" y1="200" x2="300" y2="200" stroke="#D8D7D1" strokeWidth="1" />
                    <circle cx="160" cy="148" r="50" fill="#F4F3EE" stroke="#151515" strokeWidth="2" />
                    <path d="M160 98 A50 50 0 0 1 210 148 L160 148 Z" fill="#FF4D24" fillOpacity="0.9" />
                    <path
                      d="M72 340 C72 260 108 224 160 224 C212 224 248 260 248 340"
                      fill="#F4F3EE"
                      stroke="#151515"
                      strokeWidth="2"
                    />
                    <line x1="94" y1="286" x2="226" y2="286" stroke="#151515" strokeWidth="1.2" strokeDasharray="3 3" />
                    <text x="24" y="36" fill="#575752" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
                      {aboutCopy.portraitPlate}
                    </text>
                    <text x="24" y="378" fill="#575752" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
                      {aboutCopy.portraitPlaceholderNote}
                    </text>
                  </svg>
                </div>
                <figcaption className="mt-2 font-mono-tech text-[11px] text-muted-text">
                  {info.realName} · {info.studioName}
                </figcaption>
              </figure>
            </div>

            <div className="flex flex-col justify-between gap-6 sm:col-span-7">
              <div className="space-y-4">
                <p className="micro-label text-vermilion-ink">
                  {aboutCopy.profileEyebrow}
                </p>
                <h3 className="headline-subsection text-ink">
                  {info.realName}
                </h3>
                <p className="text-sm leading-relaxed text-muted-text md:text-base">
                  {info.bioParagraph1BeforeStudio}
                  <strong className="font-medium text-ink">
                    {info.studioName}
                  </strong>
                  {info.bioParagraph1AfterStudio}
                </p>
                <p className="text-sm leading-relaxed text-muted-text md:text-base">
                  {info.bioParagraph2}
                </p>
              </div>

              <div className="border-t border-border pt-4">
                <dl className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="font-mono-tech uppercase tracking-wider text-muted-text">
                      {aboutCopy.practiceLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium text-ink">{info.role}</dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech uppercase tracking-wider text-muted-text">
                      {aboutCopy.baseLabel}
                    </dt>
                    <dd className="mt-0.5 text-ink">{info.location}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>

          {/* Tile 2: Design Philosophy */}
          <article
            onMouseEnter={() => animateMicroDraw(philosophySvgRef.current)}
            className="group flex flex-col justify-between border border-border bg-paper-alt/60 p-6 transition-colors duration-200 hover:border-ink md:col-span-5 md:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="micro-label text-vermilion-ink">
                {aboutCopy.philosophyEyebrow}
              </p>
              <svg
                ref={philosophySvgRef}
                viewBox="0 0 88 52"
                aria-hidden="true"
                className="h-11 w-20 shrink-0"
              >
                <rect className="micro-draw" x="6" y="6" width="32" height="40" fill="none" stroke="#151515" strokeWidth="1.5" />
                <circle className="micro-draw" cx="58" cy="26" r="20" fill="none" stroke="#FF4D24" strokeWidth="1.6" />
                <line className="micro-draw" x1="38" y1="26" x2="58" y2="26" stroke="#151515" strokeWidth="1.3" />
              </svg>
            </div>

            <div className="my-6 space-y-4">
              <blockquote className="font-display text-2xl font-medium leading-tight tracking-tight text-ink md:text-3xl">
                “{info.philosophy.statement}”
              </blockquote>
              <p className="text-sm leading-relaxed text-muted-text md:text-base">
                {info.philosophy.elaboration}
              </p>
            </div>

            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-muted-text">
              {aboutCopy.philosophyFoot}
            </p>
          </article>

          {/* Tile 3: UX Capabilities */}
          <article
            onMouseEnter={() => animateMicroDraw(uxSvgRef.current)}
            className="flex flex-col justify-between border border-border bg-paper p-6 transition-colors duration-200 hover:border-ink md:col-span-4"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="micro-label text-vermilion-ink">
                    {aboutCopy.uxBadge}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-medium text-ink">
                    {info.uxCapabilities.title}
                  </h3>
                </div>
                <svg
                  ref={uxSvgRef}
                  viewBox="0 0 64 44"
                  aria-hidden="true"
                  className="h-9 w-14 shrink-0"
                >
                  <path
                    className="micro-draw"
                    d="M8 22 H26 L36 10 H56 M26 22 L36 34 H56"
                    fill="none"
                    stroke="#151515"
                    strokeWidth="1.4"
                  />
                  <circle cx="8" cy="22" r="3" fill="#FF4D24" />
                  <circle cx="56" cy="10" r="3" fill="#151515" />
                  <circle cx="56" cy="34" r="3" fill="#151515" />
                </svg>
              </div>
              <p className="mt-2 text-sm text-muted-text">
                {info.uxCapabilities.subtitle}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm text-ink">
                {info.uxCapabilities.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Tile 4: UI Capabilities */}
          <article className="group flex flex-col justify-between border border-border bg-paper p-6 transition-colors duration-200 hover:border-ink md:col-span-4">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="micro-label text-vermilion-ink">
                    {aboutCopy.uiBadge}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-medium text-ink">
                    {info.uiCapabilities.title}
                  </h3>
                </div>
                <span
                  aria-hidden="true"
                  className="font-display text-2xl font-semibold tracking-tighter text-ink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-vermilion"
                >
                  Aa
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-text">
                {info.uiCapabilities.subtitle}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm text-ink">
                {info.uiCapabilities.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-vermilion" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Tile 5: Experimental Interactive Generative Tile */}
          <div className="md:col-span-4">
            <GenerativeStudioTile />
          </div>

          {/* Tile 6: Tools & Working Stack */}
          <article className="border border-border bg-paper p-6 md:col-span-7 md:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
              <h3 className="font-display text-lg font-medium text-ink">
                {aboutCopy.toolsTitle}
              </h3>
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-muted-text">
                {aboutCopy.toolsSubtitle}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {info.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex items-baseline justify-between gap-3 border-b border-border/70 py-2 text-sm"
                >
                  <span className="font-medium text-ink">{tool.name}</span>
                  <span className="font-mono-tech text-[11px] text-muted-text">
                    {tool.category}
                  </span>
                </div>
              ))}
            </div>
          </article>

          {/* Tile 7: Personal Statement */}
          <article className="flex flex-col justify-between bg-ink p-6 text-paper md:col-span-5 md:p-8 drafting-grid-dark">
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-vermilion">
              {aboutCopy.personalNoteEyebrow}
            </span>
            <p className="my-5 font-display text-xl font-medium leading-snug tracking-tight text-paper md:text-2xl">
              “{info.personalQuote.quote}”
            </p>
            <p className="font-mono-tech text-xs text-paper/75">
              — {info.personalQuote.context}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
