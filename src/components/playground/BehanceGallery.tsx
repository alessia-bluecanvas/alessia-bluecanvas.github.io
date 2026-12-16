"use client";

import { ArrowUpRight } from "lucide-react";
import { getBehanceConfig, type BehanceItem } from "@/data/behance";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/shared/SectionHeader";

function PlaygroundPlate({ item }: { item: BehanceItem }) {
  switch (item.motif) {
    case "grid-type":
      return (
        <svg viewBox="0 0 360 420" role="img" aria-label={item.title} className="h-full w-full">
          <rect width="360" height="420" fill="#151515" />
          <g stroke="#2C2C29" strokeWidth="1">
            <line x1="90" y1="0" x2="90" y2="420" />
            <line x1="180" y1="0" x2="180" y2="420" />
            <line x1="270" y1="0" x2="270" y2="420" />
            <line x1="0" y1="140" x2="360" y2="140" />
            <line x1="0" y1="280" x2="360" y2="280" />
          </g>
          <text x="26" y="132" fill="#F4F3EE" fontSize="118" fontWeight="700" fontFamily="var(--font-space-grotesk), sans-serif" letterSpacing="-6">
            AG
          </text>
          <rect x="26" y="168" width="144" height="16" fill="#FF4D24" />
          <text x="26" y="264" fill="#F4F3EE" fontSize="92" fontWeight="500" fontFamily="var(--font-space-grotesk), sans-serif" letterSpacing="-4">
            01.
          </text>
          <text x="26" y="388" fill="#D8D7D1" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
            SWISS MODULAR SPECIMEN
          </text>
        </svg>
      );
    case "ui-dial":
      return (
        <svg viewBox="0 0 480 300" role="img" aria-label={item.title} className="h-full w-full">
          <rect width="480" height="300" fill="#ECEAE3" />
          <circle cx="165" cy="150" r="88" fill="#F4F3EE" stroke="#151515" strokeWidth="2" />
          <circle cx="165" cy="150" r="64" fill="none" stroke="#D8D7D1" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="165" y1="150" x2="222" y2="108" stroke="#FF4D24" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="165" cy="150" r="10" fill="#151515" />
          <rect x="296" y="74" width="148" height="152" rx="2" fill="#F4F3EE" stroke="#151515" strokeWidth="1.5" />
          <rect x="316" y="102" width="108" height="10" fill="#151515" />
          <rect x="316" y="128" width="76" height="10" fill="#FF4D24" />
          <rect x="316" y="154" width="92" height="10" fill="#D8D7D1" />
          <text x="316" y="204" fill="#575752" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
            ROTARY INPUT · 72%
          </text>
        </svg>
      );
    case "kinetic-rings":
      return (
        <svg viewBox="0 0 360 360" role="img" aria-label={item.title} className="h-full w-full">
          <rect width="360" height="360" fill="#F4F3EE" />
          {[132, 108, 84, 60, 36].map((r, idx) => (
            <circle
              key={r}
              cx={180 + (idx - 2) * 8}
              cy={180 - (idx - 2) * 5}
              r={r}
              fill="none"
              stroke={idx === 1 ? "#FF4D24" : "#151515"}
              strokeWidth={idx === 1 ? "2.4" : "1.3"}
              strokeDasharray={idx % 2 === 0 ? "none" : "6 4"}
            />
          ))}
          <circle cx="180" cy="180" r="8" fill="#FF4D24" />
        </svg>
      );
    case "editorial-poster":
      return (
        <svg viewBox="0 0 360 420" role="img" aria-label={item.title} className="h-full w-full">
          <rect width="360" height="420" fill="#ECEAE3" />
          <rect x="28" y="28" width="304" height="364" fill="#F4F3EE" stroke="#151515" strokeWidth="1.6" />
          <text x="48" y="72" fill="#C63310" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
            ARCHIVE VOL. IV
          </text>
          <path d="M48 220 C110 100 250 100 312 220" fill="none" stroke="#151515" strokeWidth="2.4" />
          <path d="M48 220 C110 340 250 340 312 220" fill="#FF4D24" fillOpacity="0.16" stroke="#FF4D24" strokeWidth="1.8" />
          <line x1="48" y1="220" x2="312" y2="220" stroke="#151515" strokeWidth="1.2" />
          <text x="48" y="358" fill="#151515" fontSize="18" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            Form &amp; Negative Space
          </text>
        </svg>
      );
    case "monogram-study":
      return (
        <svg viewBox="0 0 360 360" role="img" aria-label={item.title} className="h-full w-full">
          <rect width="360" height="360" fill="#151515" />
          <rect x="76" y="76" width="96" height="208" fill="none" stroke="#F4F3EE" strokeWidth="2.2" />
          <path d="M188 76 C256 76 286 124 286 180 C286 236 256 284 188 284 Z" fill="#FF4D24" />
          <line x1="76" y1="180" x2="286" y2="180" stroke="#F4F3EE" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="172" cy="180" r="14" fill="#F4F3EE" stroke="#151515" strokeWidth="3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 480 300" role="img" aria-label={item.title} className="h-full w-full">
          <rect width="480" height="300" fill="#F4F3EE" />
          {Array.from({ length: 16 }, (_, idx) => (
            <rect
              key={idx}
              x={24 + idx * 27}
              y={54 + Math.round(Math.sin(idx * 0.65) * 32)}
              width="16"
              height="160"
              fill={idx === 10 || idx === 11 ? "#FF4D24" : "#151515"}
              fillOpacity={idx === 10 || idx === 11 ? "1" : `${0.15 + (idx % 5) * 0.16}`}
            />
          ))}
        </svg>
      );
  }
}

export function BehanceGallery() {
  const { locale } = useLocale();
  const playgroundCopy = getSiteCopy(locale).sections.playground;
  const config = getBehanceConfig(locale);

  return (
    <section
      id="playground"
      aria-labelledby="playground-heading"
      className="section-spacing section-rule bg-paper-alt/45"
    >
      <div className="editorial-container">
        <SectionHeader
          id="playground-heading"
          index={playgroundCopy.index}
          eyebrow={playgroundCopy.eyebrow}
          title={playgroundCopy.title}
          intro={playgroundCopy.intro}
        />

        <div className="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {config.items.map((item) => (
            <article
              key={item.id}
              className="group break-inside-avoid border border-border bg-paper transition-colors duration-200 hover:border-ink"
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block focus-visible:outline-vermilion"
              >
                <div className="overflow-hidden border-b border-border bg-paper-alt">
                  <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none">
                    <PlaygroundPlate item={item} />
                  </div>
                </div>
                <div className="space-y-2.5 p-5">
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px]">
                    <span className="text-vermilion-ink">
                      {item.index} · {item.category}
                    </span>
                    <span className="text-muted-text">{item.year}</span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-medium text-ink transition-colors group-hover:text-vermilion-ink">
                      {item.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-muted-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm leading-relaxed text-muted-text">
                    {item.description}
                  </p>
                </div>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-border pt-8 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-mono-tech text-xs text-ink">
              {config.profileHandle}
            </p>
            {config.isPlaceholderProfile ? (
              <p className="text-xs text-muted-text">
                {config.configurationNote}
              </p>
            ) : null}
          </div>

          <a
            href={config.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 shrink-0 items-center gap-2 rounded-[2px] bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-vermilion"
          >
            <span>{playgroundCopy.ctaLabel} ↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
