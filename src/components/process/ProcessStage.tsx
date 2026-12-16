"use client";

import { ArrowUpRight, RefreshCw } from "lucide-react";
import type { DiamondPhase } from "@/data/process";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";

interface ProcessStageProps {
  phase: DiamondPhase;
}

export function ProcessStage({ phase }: ProcessStageProps) {
  const { locale } = useLocale();
  const processCopy = getSiteCopy(locale).sections.process;

  return (
    <div
      role="tabpanel"
      id={`process-panel-${phase.id}`}
      aria-labelledby={`process-tab-${phase.id}`}
      className="grid grid-cols-1 gap-8 border-t border-border pt-8 lg:grid-cols-12"
    >
      <div className="space-y-4 lg:col-span-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center rounded-[2px] bg-ink px-2.5 py-1 font-mono-tech text-xs text-paper">
            {phase.number} — {phase.title.toUpperCase()}
          </span>
          <span className="rounded-[2px] border border-border bg-paper-alt px-2.5 py-1 font-mono-tech text-xs text-muted-text">
            {phase.diamond}
          </span>
          <span className="rounded-[2px] border border-vermilion/40 bg-vermilion/10 px-2.5 py-1 font-mono-tech text-xs text-vermilion-ink">
            {phase.movement}
          </span>
        </div>

        <h3 className="headline-subsection text-ink">{phase.headline}</h3>
        <p className="text-base leading-relaxed text-muted-text">
          {phase.summary}
        </p>

        <div className="flex items-start gap-2.5 rounded-[2px] border border-border bg-paper-alt/70 p-3.5 text-xs leading-relaxed text-muted-text">
          <RefreshCw
            className="mt-0.5 h-4 w-4 shrink-0 text-vermilion-ink"
            aria-hidden="true"
          />
          <span>{phase.iterativeLoopNote}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
        <div className="border border-border bg-paper p-5">
          <p className="micro-label text-vermilion-ink">
            {processCopy.methodologiesLabel}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {phase.methodologies.map((method) => (
              <li
                key={method}
                className="rounded-[2px] border border-border bg-paper-alt px-3 py-1.5 text-sm text-ink"
              >
                {method}
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-border pt-3 text-xs leading-relaxed text-muted-text">
            {phase.designerFocus}
          </p>
        </div>

        <div className="flex flex-col justify-between border border-border bg-paper p-5">
          <div>
            <p className="micro-label text-muted-text">
              {processCopy.artifactsLabel}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink">
              {phase.deliverables.map((artifact) => (
                <li key={artifact} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-vermilion"
                  />
                  <span>{artifact}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-border pt-3">
            <a
              href={processCopy.attributionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-muted-text underline decoration-border underline-offset-4 transition-colors hover:text-vermilion-ink"
            >
              <span>{processCopy.attributionLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
