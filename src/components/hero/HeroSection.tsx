"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { getPersonalInfo } from "@/data/personal";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { AnimatedBrain } from "./AnimatedBrain";
import { ReducedMotionFallback } from "@/components/shared/ReducedMotionFallback";

export function HeroSection() {
  const { locale } = useLocale();
  const copy = getSiteCopy(locale);
  const info = getPersonalInfo(locale);

  const runwayRef = useRef<HTMLElement | null>(null);
  const [activeStage, setActiveStage] = useState<0 | 1 | 2>(0);
  const [manualMode, setManualMode] = useState(false);

  const handleStageSelect = useCallback((stage: 0 | 1 | 2) => {
    setManualMode(true);
    setActiveStage(stage);
  }, []);

  const handleScrollStageChange = useCallback((stage: 0 | 1 | 2) => {
    setActiveStage(stage);
  }, []);

  const currentPhase = copy.hero.phases[activeStage] ?? copy.hero.phases[0];

  return (
    <section
      id="top"
      ref={runwayRef}
      aria-label={copy.hero.sectionAria}
      className="relative border-b border-border bg-paper lg:min-h-[250vh]"
    >
      <div className="editorial-container py-10 md:py-14 lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100dvh-4rem)] lg:flex-col lg:justify-between lg:py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <p className="micro-label text-muted-text">{copy.hero.eyebrow}</p>
          <div className="flex items-center gap-4">
            <span className="font-mono-tech text-xs text-ink">
              {info.realName}
            </span>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <span className="font-mono-tech text-xs text-vermilion-ink">
              {info.role}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 py-6 lg:grid-cols-12 lg:gap-8 lg:py-4">
          <div className="space-y-5 lg:col-span-5">
            <div className="space-y-3.5">
              <p className="font-mono-tech text-xs uppercase tracking-widest text-vermilion-ink">
                {info.studioName}
              </p>
              <h1 className="headline-hero text-ink">{info.headline}</h1>
              <p className="max-w-lg text-base leading-relaxed text-muted-text md:text-lg">
                {info.subheadline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-[2px] bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors duration-200 hover:bg-vermilion hover:text-paper"
              >
                <span>{copy.hero.ctaPrimary}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#process"
                className="inline-flex min-h-12 items-center gap-2 rounded-[2px] border border-ink px-5 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:bg-paper-alt"
              >
                <span>{copy.hero.ctaSecondary}</span>
              </a>
            </div>

            <div className="border-t border-border pt-4">
              <div className="mb-2 flex items-baseline justify-between gap-2">
                <h2
                  id="hero-phases-heading"
                  className="font-display text-lg font-medium text-ink md:text-xl"
                >
                  {copy.hero.phasesHeading}
                </h2>
                {manualMode ? (
                  <button
                    type="button"
                    onClick={() => setManualMode(false)}
                    className="hidden font-mono-tech text-[11px] underline decoration-border underline-offset-4 hover:text-vermilion-ink lg:inline-block"
                  >
                    {copy.hero.resumeScrollSync}
                  </button>
                ) : null}
              </div>

              <div className="pb-1.5">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-vermilion-ink">
                  {copy.hero.phasePrefix} {currentPhase.number} —{" "}
                  {currentPhase.label}
                </span>
              </div>

              <div className="min-h-[3.25rem]">
                <p
                  className={`text-sm leading-relaxed md:text-base ${
                    activeStage === 2
                      ? "font-display text-lg font-medium text-ink md:text-xl"
                      : "text-muted-text"
                  }`}
                >
                  {currentPhase.caption}
                </p>
              </div>

              <div
                role="group"
                aria-labelledby="hero-phases-heading"
                className="mt-3.5 grid grid-cols-3 gap-2"
              >
                {copy.hero.phases.map((phase, idx) => {
                  const stageIndex = idx as 0 | 1 | 2;
                  const isActive = activeStage === stageIndex;
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      onClick={() => handleStageSelect(stageIndex)}
                      aria-pressed={isActive}
                      className={`min-h-11 rounded-[2px] border px-2.5 py-2 text-left transition-colors duration-200 ${
                        isActive
                          ? "border-ink bg-ink text-paper"
                          : "border-border bg-paper text-ink hover:border-ink"
                      }`}
                    >
                      <span
                        className={`block font-mono-tech text-[10px] ${
                          isActive ? "text-vermilion" : "text-muted-text"
                        }`}
                      >
                        {phase.number}
                      </span>
                      <span className="block font-display text-xs font-medium">
                        {phase.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-2.5">
                <ReducedMotionFallback label={copy.hero.reducedMotionHint} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-[2px] border border-border bg-paper-alt/65 p-3 drafting-grid sm:p-5">
              <AnimatedBrain
                runwayRef={runwayRef}
                activeStage={activeStage}
                manualMode={manualMode}
                onStageChange={handleScrollStageChange}
              />

              {activeStage === 1 ? (
                <div className="mt-4 grid grid-cols-1 gap-3 border-t border-border pt-4 sm:grid-cols-2 lg:hidden">
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-ink">
                      {copy.hero.mobileAnalyticalHeading}
                    </p>
                    <p className="mt-1 text-xs text-muted-text">
                      {copy.hero.analyticalTags.join(" · ")}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-vermilion-ink">
                      {copy.hero.mobileCreativeHeading}
                    </p>
                    <p className="mt-1 text-xs text-muted-text">
                      {copy.hero.creativeTags.join(" · ")}
                    </p>
                  </div>
                </div>
              ) : null}

              <div
                className={`mt-3 flex items-center justify-between gap-3 border-t border-border pt-3 transition-opacity duration-300 ${
                  activeStage === 2 ? "opacity-100" : "opacity-65"
                }`}
              >
                <span className="font-display text-sm font-medium text-ink sm:text-base">
                  {currentPhase.bannerCaption}
                </span>
                <span className="font-mono-tech text-[11px] text-muted-text">
                  0{activeStage + 1} / 03
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-4">
          <a
            href="#process"
            className="group inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-muted-text transition-colors hover:text-ink"
          >
            <ArrowDownRight
              className="h-4 w-4 text-vermilion transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
            <span>{copy.hero.scrollCue}</span>
          </a>

          <div
            aria-hidden="true"
            className="hidden items-center gap-2 font-mono-tech text-[11px] text-muted-text sm:flex"
          >
            <span>{copy.hero.scrollProgressLabel}</span>
            <span className="inline-flex gap-1">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className={`h-1.5 w-6 rounded-[1px] transition-colors ${
                    activeStage === dot ? "bg-vermilion" : "bg-border"
                  }`}
                />
              ))}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
