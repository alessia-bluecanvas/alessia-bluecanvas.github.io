"use client";

import { useEffect, useRef, useState } from "react";
import { animate, createScope, svg } from "animejs";
import { getDoubleDiamondPhases, type DiamondPhaseId } from "@/data/process";
import { getPersonalInfo } from "@/data/personal";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ReducedMotionFallback } from "@/components/shared/ReducedMotionFallback";
import { GenerativeStudioTile } from "@/components/about/GenerativeStudioTile";
import { ProcessStage } from "./ProcessStage";
import {
  PHASE_ORDER,
  playDiamondEntryDraw,
  startDiamondTracer,
  transitionDiamondPhase,
} from "./ProcessTimeline";
import { MOTION } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function DoubleDiamond() {
  const { locale } = useLocale();
  const siteCopy = getSiteCopy(locale);
  const processCopy = siteCopy.sections.process;
  const aboutCopy = siteCopy.sections.about;
  const info = getPersonalInfo(locale);
  const phases = getDoubleDiamondPhases(locale);

  const sectionRef = useRef<HTMLElement | null>(null);
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const diagramRef = useRef<HTMLDivElement | null>(null);
  const uxSvgRef = useRef<SVGSVGElement | null>(null);
  const philosophySvgRef = useRef<SVGSVGElement | null>(null);
  const [activePhase, setActivePhase] = useState<DiamondPhaseId>("discover");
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

  const currentPhaseIndex = Math.max(0, PHASE_ORDER.indexOf(activePhase));
  const currentPhase =
    phases.find((p) => p.id === activePhase) ?? phases[0]!;

  useEffect(() => {
    const diagram = diagramRef.current;
    if (!diagram || reducedMotion) return;

    const scope = createScope({ root: diagram });
    let entryObserver: IntersectionObserver | null = null;
    let tracerAnim: ReturnType<typeof startDiamondTracer> = null;
    let hasDrawn = false;

    scope.add(() => {
      entryObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting) {
            if (!hasDrawn) {
              playDiamondEntryDraw(diagram);
              hasDrawn = true;
            }
            if (!tracerAnim) {
              tracerAnim = startDiamondTracer(diagram);
            } else {
              tracerAnim.play();
            }
          } else if (tracerAnim) {
            tracerAnim.pause();
          }
        },
        { threshold: 0.15 }
      );
      entryObserver.observe(diagram);
    });

    return () => {
      entryObserver?.disconnect();
      scope.revert();
    };
  }, [reducedMotion]);

  // Desktop sticky scroll-driven progression across the 4 Double Diamond phases
  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway || reducedMotion) return;

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    let rafId: number | null = null;

    const syncFromScroll = () => {
      rafId = null;
      if (!mediaQuery.matches) return;

      const stickyTop = 64; // navbar height (top-16)
      const rect = runway.getBoundingClientRect();
      const scrollable = runway.offsetHeight - (window.innerHeight - stickyTop);
      if (scrollable <= 0) return;

      const scrolled = stickyTop - rect.top;
      const progress = Math.min(1, Math.max(0, scrolled / scrollable));
      const idx = Math.min(
        PHASE_ORDER.length - 1,
        Math.floor(progress * PHASE_ORDER.length)
      );
      const next = PHASE_ORDER[idx];
      if (next) {
        setActivePhase((prev) => (prev === next ? prev : next));
      }
    };

    const scheduleSync = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(syncFromScroll);
      }
    };

    syncFromScroll();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [reducedMotion]);

  useEffect(() => {
    const diagram = diagramRef.current;
    if (!diagram) return;
    transitionDiamondPhase(diagram, activePhase, reducedMotion);
  }, [activePhase, reducedMotion]);

  const handleSelectPhase = (phase: DiamondPhaseId) => {
    setActivePhase(phase);

    const runway = runwayRef.current;
    if (
      !runway ||
      reducedMotion ||
      !window.matchMedia("(min-width: 1024px)").matches
    ) {
      return;
    }

    const idx = PHASE_ORDER.indexOf(phase);
    if (idx === -1) return;

    const stickyTop = 64;
    const scrollable = runway.offsetHeight - (window.innerHeight - stickyTop);
    if (scrollable <= 0) return;

    const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
    const targetY =
      runwayTop - stickyTop + ((idx + 0.35) / PHASE_ORDER.length) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = PHASE_ORDER[(idx + 1) % PHASE_ORDER.length];
      if (next) handleSelectPhase(next);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const prev =
        PHASE_ORDER[(idx - 1 + PHASE_ORDER.length) % PHASE_ORDER.length];
      if (prev) handleSelectPhase(prev);
    }
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="section-spacing section-rule bg-paper"
    >
      <div className="editorial-container">
        <SectionHeader
          id="process-heading"
          index={processCopy.index}
          eyebrow={processCopy.eyebrow}
          title={processCopy.title}
          intro={processCopy.intro}
        />

        <div ref={runwayRef} className="lg:relative lg:min-h-[320vh]">
          <div className="lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100dvh-4rem)] lg:flex-col lg:justify-center lg:py-4">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label={processCopy.tablistAria}
                className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4 lg:w-auto lg:min-w-[600px]"
              >
                {phases.map((phase, idx) => {
                  const isSelected = activePhase === phase.id;
                  return (
                    <button
                      key={phase.id}
                      id={`process-tab-${phase.id}`}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      aria-controls={`process-panel-${phase.id}`}
                      onClick={() => handleSelectPhase(phase.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`min-h-12 rounded-[2px] border px-3.5 py-2 text-left transition-colors duration-200 ${
                        isSelected
                          ? "border-ink bg-ink text-paper"
                          : "border-border bg-paper text-ink hover:border-ink"
                      }`}
                    >
                      <span
                        className={`block font-mono-tech text-[11px] ${
                          isSelected ? "text-vermilion" : "text-vermilion-ink"
                        }`}
                      >
                        {phase.number} · {phase.movement.toUpperCase()}
                      </span>
                      <span className="mt-0.5 block font-display text-sm font-medium">
                        {phase.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="hidden items-center gap-2 font-mono-tech text-[11px] text-muted-text lg:flex"
                >
                  <span>0{currentPhaseIndex + 1} / 04</span>
                  <span className="inline-flex gap-1">
                    {PHASE_ORDER.map((phaseId) => (
                      <span
                        key={phaseId}
                        className={`h-1.5 w-5 rounded-[1px] transition-colors ${
                          activePhase === phaseId ? "bg-vermilion" : "bg-border"
                        }`}
                      />
                    ))}
                  </span>
                </div>
                <ReducedMotionFallback label={processCopy.reducedMotionHint} />
              </div>
            </div>

            <div
              ref={diagramRef}
              className="relative rounded-[2px] border border-border bg-paper-alt/70 p-4 drafting-grid md:p-5"
            >
              <div className="hidden md:block">
                <svg
                  viewBox="0 0 960 420"
                  role="img"
                  aria-label={processCopy.tablistAria}
                  className="mx-auto h-auto w-full select-none lg:max-h-[34vh]"
                >
              <defs>
                <path
                  id="dd-morph-target-discover"
                  d="M452 210 C452 192 468 180 480 184 C498 190 508 206 502 222 C496 238 476 244 464 236 C452 228 452 222 452 210 Z"
                />
                <path
                  id="dd-morph-target-define"
                  d="M480 176 L512 210 L480 244 L448 210 Z"
                />
                <path
                  id="dd-morph-target-develop"
                  d="M446 184 H514 V204 H446 Z M446 216 H476 V238 H446 Z M484 216 H514 V238 H484 Z"
                />
                <path
                  id="dd-morph-target-deliver"
                  d="M448 182 H512 V238 H448 Z"
                />
              </defs>

              <g aria-hidden="true">
                <text x="270" y="32" textAnchor="middle" fill="#575752" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace" letterSpacing="1.4">
                  {processCopy.svgDiamond1}
                </text>
                <text x="690" y="32" textAnchor="middle" fill="#575752" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace" letterSpacing="1.4">
                  {processCopy.svgDiamond2}
                </text>
                <line x1="480" y1="44" x2="480" y2="386" stroke="#D8D7D1" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="60" y1="210" x2="900" y2="210" stroke="#D8D7D1" strokeWidth="1" strokeDasharray="3 5" />
              </g>

              <g>
                <polygon
                  points="80,210 270,76 270,344"
                  fill={activePhase === "discover" ? "#FF4D24" : "#151515"}
                  fillOpacity={activePhase === "discover" ? "0.09" : "0.02"}
                  className="cursor-pointer transition-opacity"
                  onClick={() => handleSelectPhase("discover")}
                />
                <polygon
                  points="270,76 480,210 270,344"
                  fill={activePhase === "define" ? "#FF4D24" : "#151515"}
                  fillOpacity={activePhase === "define" ? "0.09" : "0.02"}
                  className="cursor-pointer transition-opacity"
                  onClick={() => handleSelectPhase("define")}
                />
                <polygon
                  points="480,210 690,76 690,344"
                  fill={activePhase === "develop" ? "#FF4D24" : "#151515"}
                  fillOpacity={activePhase === "develop" ? "0.09" : "0.02"}
                  className="cursor-pointer transition-opacity"
                  onClick={() => handleSelectPhase("develop")}
                />
                <polygon
                  points="690,76 880,210 690,344"
                  fill={activePhase === "deliver" ? "#FF4D24" : "#151515"}
                  fillOpacity={activePhase === "deliver" ? "0.09" : "0.02"}
                  className="cursor-pointer transition-opacity"
                  onClick={() => handleSelectPhase("deliver")}
                />
              </g>

              <path
                id="dd-tracer-track"
                className="dd-outline-path"
                d="M80 210 L270 76 L480 210 L690 76 L880 210 L690 344 L480 210 L270 344 Z"
                fill="none"
                stroke="#151515"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <line className="dd-outline-path" x1="270" y1="76" x2="270" y2="344" stroke="#151515" strokeWidth="1" strokeDasharray="3 4" />
              <line className="dd-outline-path" x1="690" y1="76" x2="690" y2="344" stroke="#151515" strokeWidth="1" strokeDasharray="3 4" />

              <g aria-hidden="true">
                <path className="dd-loop-path" d="M420 154 C384 50 186 50 144 148" fill="none" stroke="#C63310" strokeWidth="1.35" strokeDasharray="5 4" />
                <path d="M140 138 L144 148 L154 144" fill="none" stroke="#C63310" strokeWidth="1.4" />
                <path className="dd-loop-path" d="M816 266 C756 382 544 382 508 266" fill="none" stroke="#C63310" strokeWidth="1.35" strokeDasharray="5 4" />
                <path d="M504 276 L508 266 L518 271" fill="none" stroke="#C63310" strokeWidth="1.4" />

                <text x="270" y="60" textAnchor="middle" fill="#C63310" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
                  {processCopy.svgIterateDiscover}
                </text>
                <text x="664" y="392" textAnchor="middle" fill="#C63310" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
                  {processCopy.svgTestRefine}
                </text>
              </g>

              <g className="dd-discover-web" aria-hidden="true">
                <line x1="80" y1="210" x2="164" y2="134" stroke="#151515" strokeWidth="1" />
                <line x1="80" y1="210" x2="214" y2="104" stroke="#767671" strokeWidth="1" />
                <line x1="80" y1="210" x2="252" y2="166" stroke="#151515" strokeWidth="1" />
                <line x1="80" y1="210" x2="186" y2="286" stroke="#151515" strokeWidth="1" />
                <line x1="80" y1="210" x2="234" y2="314" stroke="#767671" strokeWidth="1" />
                <line x1="164" y1="134" x2="252" y2="166" stroke="#FF4D24" strokeWidth="1.2" strokeDasharray="2 2" />
                <line x1="186" y1="286" x2="262" y2="248" stroke="#FF4D24" strokeWidth="1.2" strokeDasharray="2 2" />
              </g>

              <g className="dd-define-clusters" aria-hidden="true">
                <circle cx="348" cy="176" r="32" fill="none" stroke="#151515" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx="352" cy="244" r="28" fill="none" stroke="#151515" strokeWidth="1.2" strokeDasharray="3 3" />
                <line x1="378" y1="186" x2="452" y2="210" stroke="#FF4D24" strokeWidth="1.6" />
                <line x1="378" y1="234" x2="452" y2="210" stroke="#FF4D24" strokeWidth="1.6" />
              </g>

              <g className="dd-develop-wireframes" aria-hidden="true">
                <rect x="556" y="132" width="56" height="40" rx="2" fill="#F4F3EE" stroke="#151515" strokeWidth="1.2" />
                <line x1="564" y1="144" x2="604" y2="144" stroke="#151515" strokeWidth="1.2" />
                <rect x="564" y="152" width="22" height="12" fill="#D8D7D1" />
                <rect x="590" y="152" width="14" height="12" fill="#FF4D24" />

                <rect x="614" y="188" width="60" height="44" rx="2" fill="#F4F3EE" stroke="#151515" strokeWidth="1.2" />
                <circle cx="628" cy="204" r="6" fill="#FF4D24" />
                <line x1="640" y1="202" x2="666" y2="202" stroke="#151515" strokeWidth="1.2" />
                <line x1="640" y1="210" x2="660" y2="210" stroke="#767671" strokeWidth="1" />
                <line x1="622" y1="222" x2="666" y2="222" stroke="#D8D7D1" strokeWidth="1.2" />

                <rect x="556" y="246" width="56" height="40" rx="2" fill="#F4F3EE" stroke="#151515" strokeWidth="1.2" />
                <rect x="564" y="254" width="40" height="8" fill="#151515" />
                <rect x="564" y="267" width="28" height="10" fill="#D8D7D1" />
              </g>

              <g className="dd-deliver-ui" aria-hidden="true">
                <rect x="728" y="162" width="118" height="96" rx="2" fill="#F4F3EE" stroke="#151515" strokeWidth="1.8" />
                <line x1="728" y1="184" x2="846" y2="184" stroke="#151515" strokeWidth="1.2" />
                <rect x="738" y="194" width="56" height="9" fill="#151515" />
                <rect x="738" y="210" width="96" height="6" fill="#D8D7D1" />
                <rect x="738" y="222" width="74" height="6" fill="#D8D7D1" />
                <rect x="738" y="236" width="44" height="14" rx="1" fill="#FF4D24" />
              </g>

              <path
                className="dd-morph-live"
                d="M452 210 C452 192 468 180 480 184 C498 190 508 206 502 222 C496 238 476 244 464 236 C452 228 452 222 452 210 Z"
                fill="#F4F3EE"
                stroke="#FF4D24"
                strokeWidth="2"
              />

              <g aria-hidden="true">
                {Array.from({ length: 8 }, (_, idx) => (
                  <circle
                    key={idx}
                    className="dd-particle"
                    cx={140 + idx * 14}
                    cy={210}
                    r={idx % 3 === 0 ? 5 : 3.8}
                    fill={idx === 2 || idx === 6 ? "#FF4D24" : "#151515"}
                  />
                ))}
              </g>

              <circle className="dd-tracer-dot" cx="0" cy="0" r="4.5" fill="#FF4D24" stroke="#F4F3EE" strokeWidth="1.5" />

              <g aria-hidden="true">
                <circle cx="80" cy="210" r="6" fill="#151515" />
                <circle cx="480" cy="210" r="7" fill="#FF4D24" stroke="#151515" strokeWidth="1.8" />
                <circle cx="880" cy="210" r="6" fill="#151515" />

                <text x="80" y="240" textAnchor="middle" fill="#151515" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
                  {processCopy.svgChallenge}
                </text>
                <text x="480" y="270" textAnchor="middle" fill="#C63310" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
                  {processCopy.svgBrief}
                </text>
                <text x="880" y="240" textAnchor="middle" fill="#151515" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
                  {processCopy.svgOutcome}
                </text>

                <text x="196" y="368" textAnchor="middle" fill={activePhase === "discover" ? "#C63310" : "#575752"} fontSize="11.5" fontWeight={activePhase === "discover" ? "600" : "400"} fontFamily="var(--font-ibm-plex-mono), monospace">
                  {processCopy.svgPhaseLabels[0]}
                </text>
                <text x="356" y="368" textAnchor="middle" fill={activePhase === "define" ? "#C63310" : "#575752"} fontSize="11.5" fontWeight={activePhase === "define" ? "600" : "400"} fontFamily="var(--font-ibm-plex-mono), monospace">
                  {processCopy.svgPhaseLabels[1]}
                </text>
                <text x="604" y="368" textAnchor="middle" fill={activePhase === "develop" ? "#C63310" : "#575752"} fontSize="11.5" fontWeight={activePhase === "develop" ? "600" : "400"} fontFamily="var(--font-ibm-plex-mono), monospace">
                  {processCopy.svgPhaseLabels[2]}
                </text>
                <text x="764" y="368" textAnchor="middle" fill={activePhase === "deliver" ? "#C63310" : "#575752"} fontSize="11.5" fontWeight={activePhase === "deliver" ? "600" : "400"} fontFamily="var(--font-ibm-plex-mono), monospace">
                  {processCopy.svgPhaseLabels[3]}
                </text>
              </g>
            </svg>
          </div>

          <div className="md:hidden">
            <svg
              viewBox="0 0 320 420"
              role="img"
              aria-label={processCopy.tablistAria}
              className="mx-auto h-auto w-full max-w-[300px]"
            >
              <polygon points="160,24 282,118 160,210 38,118" fill="none" stroke="#151515" strokeWidth="2" />
              <polygon points="160,210 282,302 160,396 38,302" fill="none" stroke="#151515" strokeWidth="2" />
              {activePhase === "discover" ? <polygon points="160,24 282,118 38,118" fill="#FF4D24" fillOpacity="0.16" /> : null}
              {activePhase === "define" ? <polygon points="38,118 282,118 160,210" fill="#FF4D24" fillOpacity="0.16" /> : null}
              {activePhase === "develop" ? <polygon points="160,210 282,302 38,302" fill="#FF4D24" fillOpacity="0.16" /> : null}
              {activePhase === "deliver" ? <polygon points="38,302 282,302 160,396" fill="#FF4D24" fillOpacity="0.16" /> : null}

              <path d="M274 316 C312 276 312 144 274 104" fill="none" stroke="#C63310" strokeWidth="1.4" strokeDasharray="4 4" />
              <circle cx="160" cy="24" r="5" fill="#151515" />
              <circle cx="160" cy="210" r="6" fill="#FF4D24" />
              <circle cx="160" cy="396" r="5" fill="#151515" />

              <text x="160" y="96" textAnchor="middle" fill="#151515" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
                {processCopy.svgPhaseLabels[0]}
              </text>
              <text x="160" y="152" textAnchor="middle" fill="#151515" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
                {processCopy.svgPhaseLabels[1]}
              </text>
              <text x="160" y="280" textAnchor="middle" fill="#151515" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
                {processCopy.svgPhaseLabels[2]}
              </text>
              <text x="160" y="338" textAnchor="middle" fill="#151515" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
                {processCopy.svgPhaseLabels[3]}
              </text>
            </svg>
          </div>

          <p className="mt-4 border-t border-border pt-3 text-xs text-muted-text">
            {processCopy.iterativeNote}
          </p>
        </div>

            <div className="mt-4">
              <ProcessStage phase={currentPhase} />
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 border-t border-border pt-10 md:grid-cols-12 md:gap-6">
          {/* UX Capabilities */}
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
              <ul className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm text-ink">
                {info.uxCapabilities.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* UI Capabilities */}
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
              <ul className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm text-ink">
                {info.uiCapabilities.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-vermilion"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Interactive Generative Tile */}
          <div className="md:col-span-4">
            <GenerativeStudioTile />
          </div>

          {/* Design Philosophy / Example */}
          <article
            onMouseEnter={() => animateMicroDraw(philosophySvgRef.current)}
            className="group flex flex-col justify-between border border-border bg-paper-alt/60 p-6 transition-colors duration-200 hover:border-ink md:col-span-12 md:p-8"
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
                <rect
                  className="micro-draw"
                  x="6"
                  y="6"
                  width="32"
                  height="40"
                  fill="none"
                  stroke="#151515"
                  strokeWidth="1.5"
                />
                <circle
                  className="micro-draw"
                  cx="58"
                  cy="26"
                  r="20"
                  fill="none"
                  stroke="#FF4D24"
                  strokeWidth="1.6"
                />
                <line
                  className="micro-draw"
                  x1="38"
                  y1="26"
                  x2="58"
                  y2="26"
                  stroke="#151515"
                  strokeWidth="1.3"
                />
              </svg>
            </div>

            <div className="mt-6 grid grid-cols-1 items-baseline gap-4 md:grid-cols-12 md:gap-8">
              <h3 className="font-display text-2xl font-medium leading-tight tracking-tight text-ink md:col-span-5 md:text-3xl">
                {info.philosophy.statement}
              </h3>
              <p className="text-sm leading-relaxed text-muted-text md:col-span-7 md:text-base">
                {info.philosophy.elaboration}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
