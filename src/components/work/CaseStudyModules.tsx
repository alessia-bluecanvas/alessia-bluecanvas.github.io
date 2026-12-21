"use client";

import type {
  CaseStudyComparison,
  CaseStudyGalleryFrame,
  CaseStudyInsight,
  CaseStudyJourneyStep,
  CaseStudyToken,
} from "@/data/case-studies";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";

export function BeforeAfterComparison({
  comparison,
}: {
  comparison: CaseStudyComparison;
}) {
  const { locale } = useLocale();
  const cs = getSiteCopy(locale).caseStudy;

  return (
    <div className="space-y-4">
      <p className="micro-label text-vermilion-ink">{comparison.title}</p>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="border border-border bg-paper-alt/70 p-6">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-muted-text">
            {comparison.beforeLabel}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-text">
            {comparison.beforePoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-1.5 font-mono-tech text-xs">
                  −
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-ink bg-paper p-6">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-vermilion-ink">
            {comparison.afterLabel}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-ink">
            {comparison.afterPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 font-mono-tech text-xs text-vermilion-ink"
                >
                  +
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="text-sm text-muted-text">
        <strong className="block font-medium text-ink">
          {cs.designRationalePrefix}
        </strong>{" "}
        {comparison.rationale}
      </p>
    </div>
  );
}

export function UserJourneyMap({ steps }: { steps: CaseStudyJourneyStep[] }) {
  const { locale } = useLocale();
  const cs = getSiteCopy(locale).caseStudy;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step) => (
        <div
          key={step.stage}
          className="flex flex-col justify-between border border-border bg-paper p-5"
        >
          <div className="space-y-3">
            <p className="font-mono-tech text-xs uppercase tracking-wider text-vermilion-ink">
              {step.stage}
            </p>
            <div>
              <p className="font-mono-tech text-[10px] uppercase text-muted-text">
                {cs.userActionLabel}
              </p>
              <p className="mt-1 text-sm text-ink">{step.userAction}</p>
            </div>
            <div>
              <p className="font-mono-tech text-[10px] uppercase text-muted-text">
                {cs.frictionLabel}
              </p>
              <p className="mt-1 text-sm text-muted-text">{step.painPoint}</p>
            </div>
          </div>
          <div className="mt-4 border-t border-border pt-3">
            <p className="font-mono-tech text-[10px] uppercase text-vermilion-ink">
              {cs.opportunityLabel}
            </p>
            <p className="mt-1 text-sm font-medium text-ink">
              {step.opportunity}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function DesignTokensSpecimen({ tokens }: { tokens: CaseStudyToken[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {tokens.map((token) => (
        <div key={token.name} className="border border-border bg-paper p-4">
          {token.swatch ? (
            <div
              aria-hidden="true"
              className="mb-3 h-14 w-full rounded-[2px] border border-ink/20"
              style={{ backgroundColor: token.swatch }}
            />
          ) : null}
          <p className="font-mono-tech text-xs font-medium text-ink">
            {token.name}
          </p>
          <p className="mt-0.5 font-mono-tech text-xs text-vermilion-ink">
            {token.value}
          </p>
          <p className="mt-2 text-xs text-muted-text">{token.usage}</p>
        </div>
      ))}
    </div>
  );
}

export function InsightCards({ insights }: { insights: CaseStudyInsight[] }) {
  const { locale } = useLocale();
  const cs = getSiteCopy(locale).caseStudy;

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {insights.map((insight, idx) => (
        <article
          key={insight.id}
          className="flex flex-col justify-between border border-border bg-paper p-6"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between font-mono-tech text-[11px]">
              <span className="text-vermilion-ink">
                {cs.insightPrefix} 0{idx + 1}
              </span>
              <span className="text-muted-text">{insight.tag}</span>
            </div>
            <h3 className="font-display text-lg font-medium leading-snug text-ink">
              {insight.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-text">
              {insight.finding}
            </p>
          </div>
          <div className="mt-5 border-t border-border pt-3">
            <p className="font-mono-tech text-[10px] uppercase tracking-wider text-muted-text">
              {cs.designDecisionLabel}
            </p>
            <p className="mt-1 text-sm text-ink">{insight.implication}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ResearchFindings({
  findings,
}: {
  findings: { code: string; observation: string; source: string }[];
}) {
  return (
    <div className="divide-y divide-border border border-border bg-paper">
      {findings.map((item) => (
        <div
          key={item.code}
          className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-12 sm:items-baseline"
        >
          <span className="font-mono-tech text-xs text-vermilion-ink sm:col-span-2">
            {item.code}
          </span>
          <p className="text-sm text-ink sm:col-span-7 md:text-base">
            {item.observation}
          </p>
          <span className="font-mono-tech text-[11px] text-muted-text sm:col-span-3 sm:text-right">
            {item.source}
          </span>
        </div>
      ))}
    </div>
  );
}

export function DeviceMockups({
  type,
  screenLabels,
}: {
  type: "mobile" | "desktop" | "both";
  screenLabels: string[];
}) {
  const { locale } = useLocale();
  const cs = getSiteCopy(locale).caseStudy;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
      {(type === "mobile" || type === "both") && (
        <div
          className={`border border-border bg-paper-alt/70 p-6 drafting-grid ${
            type === "both" ? "md:col-span-5" : "md:col-span-12"
          }`}
        >
          <p className="micro-label mb-4 text-muted-text">
            {cs.mobileSpecimenLabel}
          </p>
          <div className="mx-auto flex max-w-md flex-wrap justify-center gap-4">
            {screenLabels
              .slice(0, type === "both" ? 1 : 3)
              .map((label, idx) => (
                <div
                  key={label}
                  className="w-44 rounded-[12px] border-2 border-ink bg-paper p-3"
                >
                  <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-ink/30" />
                  <p className="font-mono-tech text-[9px] text-vermilion-ink">
                    {cs.screenPrefix} 0{idx + 1}
                  </p>
                  <p className="mt-1 font-display text-xs font-medium text-ink">
                    {label}
                  </p>
                  <div className="mt-3 space-y-2">
                    <div className="h-14 rounded-[2px] border border-border bg-paper-alt" />
                    <div className="h-2.5 w-4/5 bg-ink" />
                    <div className="h-2 w-3/5 bg-border" />
                    <div className="h-6 w-full rounded-[2px] bg-vermilion/90" />
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {(type === "desktop" || type === "both") && (
        <div
          className={`border border-border bg-paper-alt/70 p-6 drafting-grid ${
            type === "both" ? "md:col-span-7" : "md:col-span-12"
          }`}
        >
          <p className="micro-label mb-4 text-muted-text">
            {cs.desktopSpecimenLabel}
          </p>
          <div className="overflow-hidden rounded-[3px] border-2 border-ink bg-paper">
            <div className="flex items-center justify-between border-b border-ink px-4 py-2">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-ink" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-vermilion" />
              </div>
              <span className="font-mono-tech text-[10px] text-muted-text">
                {cs.viewportSpecLabel}
              </span>
            </div>
            <div className="grid grid-cols-12 gap-4 p-5">
              <div className="col-span-4 space-y-2 border-r border-border pr-4">
                {screenLabels.map((label, idx) => (
                  <div
                    key={label}
                    className={`rounded-[2px] border px-2.5 py-2 font-mono-tech text-[10px] ${
                      idx === 0
                        ? "border-ink bg-ink text-paper"
                        : "border-border text-muted-text"
                    }`}
                  >
                    0{idx + 1} · {label}
                  </div>
                ))}
              </div>
              <div className="col-span-8 space-y-3">
                <div className="h-24 rounded-[2px] border border-border bg-paper-alt p-3">
                  <div className="h-2 w-24 bg-vermilion" />
                  <div className="mt-3 h-3 w-3/4 bg-ink" />
                  <div className="mt-2 h-2 w-1/2 bg-border" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-16 rounded-[2px] border border-border bg-paper" />
                  <div className="h-16 rounded-[2px] border border-border bg-paper" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectGallery({
  frames,
}: {
  frames: CaseStudyGalleryFrame[];
}) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
      {frames.map((frame) => {
        const spanClass =
          frame.aspect === "wide" ? "md:col-span-12" : "md:col-span-6";
        return (
          <figure
            key={frame.id}
            className={`border border-border bg-paper ${spanClass}`}
          >
            <div className="border-b border-border bg-paper-alt/70 p-6 drafting-grid">
              <svg
                viewBox={
                  frame.aspect === "wide" ? "0 0 840 240" : "0 0 420 220"
                }
                role="img"
                aria-label={frame.title}
                className="h-auto w-full"
              >
                <rect
                  x="12"
                  y="12"
                  width={frame.aspect === "wide" ? "816" : "396"}
                  height={frame.aspect === "wide" ? "216" : "196"}
                  fill="#F4F3EE"
                  stroke="#151515"
                  strokeWidth="1.5"
                />
                <line
                  x1="12"
                  y1="44"
                  x2={frame.aspect === "wide" ? "828" : "408"}
                  y2="44"
                  stroke="#D8D7D1"
                  strokeWidth="1"
                />
                <text
                  x="28"
                  y="32"
                  fill="#575752"
                  fontSize="10"
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                >
                  PLATE · {frame.motif.toUpperCase()}
                </text>
                {frame.aspect === "wide" ? (
                  <g>
                    <rect x="36" y="72" width="180" height="126" fill="#ECEAE3" stroke="#151515" strokeWidth="1.2" />
                    <path d="M216 135 H310" stroke="#FF4D24" strokeWidth="2" strokeDasharray="4 3" />
                    <rect x="310" y="72" width="200" height="126" fill="#F4F3EE" stroke="#151515" strokeWidth="1.5" />
                    <rect x="328" y="92" width="120" height="10" fill="#151515" />
                    <rect x="328" y="114" width="160" height="6" fill="#D8D7D1" />
                    <rect x="328" y="160" width="74" height="22" fill="#FF4D24" />
                    <path d="M510 135 H600" stroke="#151515" strokeWidth="1.5" />
                    <rect x="600" y="72" width="196" height="126" fill="#151515" />
                    <circle cx="698" cy="135" r="34" fill="none" stroke="#F4F3EE" strokeWidth="1.5" />
                    <circle cx="698" cy="135" r="10" fill="#FF4D24" />
                  </g>
                ) : (
                  <g>
                    <rect x="32" y="68" width="150" height="114" fill="#ECEAE3" stroke="#151515" strokeWidth="1.2" />
                    <rect x="206" y="68" width="176" height="50" fill="#F4F3EE" stroke="#151515" strokeWidth="1.2" />
                    <rect x="206" y="132" width="176" height="50" fill="#151515" />
                    <circle cx="107" cy="125" r="24" fill="#FF4D24" fillOpacity="0.85" />
                  </g>
                )}
              </svg>
            </div>
            <figcaption className="p-4">
              <p className="font-display text-sm font-medium text-ink">
                {frame.title}
              </p>
              <p className="mt-1 text-xs text-muted-text">{frame.caption}</p>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
