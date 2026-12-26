"use client";

import { useEffect, useId, useRef, useState } from "react";
import { animate, createScope } from "animejs";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { lerp, MOTION, seededUnit } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SpecimenElement {
  id: number;
  kind: "rect" | "circle" | "bar" | "cross";
  orderX: number;
  orderY: number;
  chaosX: number;
  chaosY: number;
  chaosRotate: number;
  chaosScale: number;
  accent: boolean;
}

const ELEMENTS: SpecimenElement[] = Array.from({ length: 24 }, (_, idx) => {
  const col = idx % 6;
  const row = Math.floor(idx / 6);
  const orderX = 110 + col * 124;
  const orderY = 66 + row * 74;

  const angle = seededUnit(idx * 17 + 3) * Math.PI * 2;
  const radius = 58 + seededUnit(idx * 29 + 7) * 145;
  const chaosX = Math.max(
    56,
    Math.min(784, 420 + Math.cos(angle) * radius * 2.05)
  );
  const chaosY = Math.max(
    46,
    Math.min(314, 180 + Math.sin(angle) * radius * 0.92)
  );

  const kinds: SpecimenElement["kind"][] = ["rect", "circle", "bar", "cross"];
  return {
    id: idx,
    kind: kinds[idx % kinds.length]!,
    orderX,
    orderY,
    chaosX,
    chaosY,
    chaosRotate: Math.round((seededUnit(idx * 41 + 11) - 0.5) * 210),
    chaosScale: Number((0.65 + seededUnit(idx * 53 + 13) * 1.15).toFixed(2)),
    accent: idx === 2 || idx === 9 || idx === 14 || idx === 20,
  };
});

export function OrderChaosExperiment() {
  const { locale } = useLocale();
  const expCopy = getSiteCopy(locale).sections.experiment;
  const [value, setValue] = useState(28);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sliderId = useId();
  const reducedMotion = useReducedMotion();

  const ratio = value / 100;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const scope = createScope({ root: stage });
    scope.add(() => {
      const nodes = stage.querySelectorAll<SVGGElement>(".oc-item");
      const gridLines = stage.querySelector<SVGGElement>(".oc-grid-lines");
      const organicWave =
        stage.querySelector<SVGPathElement>(".oc-organic-wave");

      nodes.forEach((node, idx) => {
        const spec = ELEMENTS[idx];
        if (!spec) return;
        const dx = lerp(0, spec.chaosX - spec.orderX, ratio);
        const dy = lerp(0, spec.chaosY - spec.orderY, ratio);
        const rot = lerp(0, spec.chaosRotate, ratio);
        const scl = lerp(1, spec.chaosScale, ratio);

        if (reducedMotion) {
          node.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scl.toFixed(2)})`;
        } else {
          animate(node, {
            translateX: dx,
            translateY: dy,
            rotate: rot,
            scale: scl,
            duration: MOTION.transitionFast,
            ease: MOTION.easeTransition,
          });
        }
      });

      const gridOpacity = Number((1 - ratio * 0.82).toFixed(2));
      if (gridLines) {
        if (reducedMotion) {
          gridLines.style.opacity = String(gridOpacity);
        } else {
          animate(gridLines, {
            opacity: gridOpacity,
            duration: MOTION.micro,
            ease: MOTION.easeMicro,
          });
        }
      }

      if (organicWave) {
        const amp = Math.round(lerp(2, 118, ratio));
        const d = `M 40 180 C 180 ${180 - amp}, 280 ${180 + amp}, 420 180 C 560 ${180 - amp}, 660 ${180 + amp}, 800 180`;
        organicWave.setAttribute("d", d);
        organicWave.style.opacity = String(
          Number((0.18 + ratio * 0.82).toFixed(2))
        );
      }
    });

    return () => scope.revert();
  }, [ratio, reducedMotion]);

  const balanceKey =
    value <= 20
      ? "rigid"
      : value <= 45
        ? "structured"
        : value <= 75
          ? "dynamic"
          : "organic";

  const balanceLabel = expCopy.balanceLabels[balanceKey];
  const stateNote = expCopy.stateNotes[balanceKey];

  return (
    <section
      id="experiment"
      aria-labelledby="experiment-heading"
      className="section-spacing section-rule bg-paper"
    >
      <div className="editorial-container">
        <SectionHeader
          id="experiment-heading"
          index={expCopy.index}
          eyebrow={expCopy.eyebrow}
          title={expCopy.title}
          intro={expCopy.intro}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div
            ref={stageRef}
            className="relative overflow-hidden rounded-[2px] border border-ink bg-paper-alt/80 p-4 lg:col-span-8 md:p-6"
          >
            <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px] text-muted-text">
              <span>{expCopy.plateLabel}</span>
              <span className="text-ink">{balanceLabel}</span>
            </div>

            <svg
              viewBox="0 0 840 360"
              role="img"
              aria-label={`${expCopy.title} — ${balanceLabel} (${value}%)`}
              className="h-auto w-full rounded-[2px] border border-border bg-paper"
            >
              <g className="oc-grid-lines" stroke="#D8D7D1" strokeWidth="1">
                {[110, 234, 358, 482, 606, 730].map((x) => (
                  <line key={`vx-${x}`} x1={x} y1="18" x2={x} y2="342" />
                ))}
                {[66, 140, 214, 288].map((y) => (
                  <line key={`hy-${y}`} x1="28" y1={y} x2="812" y2={y} />
                ))}
              </g>

              <path
                className="oc-organic-wave"
                d="M 40 180 C 180 148, 280 212, 420 180 C 560 148, 660 212, 800 180"
                fill="none"
                stroke="#FF4D24"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              {ELEMENTS.map((el) => (
                <g
                  key={el.id}
                  className="oc-item"
                  style={{
                    transformOrigin: `${el.orderX}px ${el.orderY}px`,
                  }}
                >
                  {el.kind === "rect" ? (
                    <rect
                      x={el.orderX - 15}
                      y={el.orderY - 15}
                      width="30"
                      height="30"
                      rx={Math.round(ratio * 14)}
                      fill={el.accent ? "#FF4D24" : "#151515"}
                    />
                  ) : null}

                  {el.kind === "circle" ? (
                    <circle
                      cx={el.orderX}
                      cy={el.orderY}
                      r="14"
                      fill={el.accent ? "#FF4D24" : "#F4F3EE"}
                      stroke="#151515"
                      strokeWidth="2"
                    />
                  ) : null}

                  {el.kind === "bar" ? (
                    <rect
                      x={el.orderX - 24}
                      y={el.orderY - 5}
                      width="48"
                      height="10"
                      rx={Math.round(ratio * 5)}
                      fill={el.accent ? "#FF4D24" : "#151515"}
                    />
                  ) : null}

                  {el.kind === "cross" ? (
                    <g stroke={el.accent ? "#FF4D24" : "#151515"} strokeWidth="2.4">
                      <line x1={el.orderX - 12} y1={el.orderY} x2={el.orderX + 12} y2={el.orderY} />
                      <line x1={el.orderX} y1={el.orderY - 12} x2={el.orderX} y2={el.orderY + 12} />
                    </g>
                  ) : null}
                </g>
              ))}
            </svg>
          </div>

          <div className="flex flex-col justify-between gap-6 border border-border bg-paper p-6 lg:col-span-4 md:p-8">
            <div className="space-y-4">
              <p className="micro-label text-vermilion-ink">
                {expCopy.controlEyebrow}
              </p>
              <h3 className="font-display text-2xl font-medium leading-tight tracking-tight text-ink md:text-3xl">
                {expCopy.statement}
              </h3>
              <p
                aria-live="polite"
                className="min-h-[5.25rem] text-sm leading-relaxed text-ink"
              >
                {stateNote}
              </p>
            </div>

            <div className="space-y-4 border-t border-border pt-6">
              <div className="flex items-center justify-between font-mono-tech text-xs">
                <label
                  htmlFor={sliderId}
                  className="font-medium tracking-wider text-ink"
                >
                  {expCopy.leftLabel}
                </label>
                <span className="rounded-[2px] bg-paper-alt px-2 py-0.5 text-vermilion-ink">
                  {100 - value}% / {value}%
                </span>
                <span className="font-medium tracking-wider text-ink">
                  {expCopy.rightLabel}
                </span>
              </div>

              <input
                id={sliderId}
                type="range"
                min={0}
                max={100}
                step={1}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                aria-label={expCopy.sliderAria}
                aria-valuetext={`${100 - value}% ${expCopy.leftLabel}, ${value}% ${expCopy.rightLabel} — ${balanceLabel}`}
                className="editorial-range"
              />

              <div className="grid grid-cols-3 gap-2">
                {expCopy.presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setValue(preset.target)}
                    className={`min-h-11 rounded-[2px] border font-mono-tech text-xs uppercase tracking-wider transition-colors ${
                      value === preset.target
                        ? "border-ink bg-ink text-paper"
                        : "border-border bg-paper text-ink hover:border-ink"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <p className="text-xs leading-relaxed text-muted-text">
                {expCopy.controlBody}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8">
          <p className="micro-label text-muted-text">
            {expCopy.referencesEyebrow}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {expCopy.references.map((ref) => (
              <article
                key={ref.author}
                className="flex flex-col justify-between gap-3 border border-border bg-paper-alt/50 p-5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-sm font-medium text-ink">
                      {ref.author}
                    </h4>
                    <span className="font-mono-tech text-[11px] text-vermilion-ink">
                      {ref.year}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono-tech text-xs italic text-muted-text">
                    {ref.work}
                  </p>
                </div>
                <p className="border-t border-border/80 pt-3 text-xs leading-relaxed text-muted-text">
                  {ref.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
