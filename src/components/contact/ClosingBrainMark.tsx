"use client";

import { useEffect, useRef, useState } from "react";
import { createScope, createTimeline } from "animejs";
import { getPersonalInfo } from "@/data/personal";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { MOTION } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ClosingBrainMark() {
  const { locale } = useLocale();
  const contactCopy = getSiteCopy(locale).sections.contact;
  const info = getPersonalInfo(locale);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [assembled, setAssembled] = useState(false);
  const reducedMotion = useReducedMotion();
  const isAssembled = reducedMotion || assembled;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || reducedMotion) return;

    const scope = createScope({ root: el });
    let observer: IntersectionObserver | null = null;

    scope.add(() => {
      const leftGrid = el.querySelector<SVGGElement>(".mark-frag-left");
      const rightCurve = el.querySelector<SVGGElement>(".mark-frag-right");
      const coreNode = el.querySelector<SVGCircleElement>(".mark-frag-core");
      const frame = el.querySelector<SVGRectElement>(".mark-frame");

      if (leftGrid) leftGrid.style.transform = "translate3d(-38px, 0, 0)";
      if (rightCurve) rightCurve.style.transform = "translate3d(38px, 0, 0)";
      if (coreNode) coreNode.style.opacity = "0";
      if (frame) frame.style.opacity = "0";

      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry?.isIntersecting) return;

          const tl = createTimeline({
            defaults: { ease: MOTION.easeTransition },
          });

          if (leftGrid) {
            tl.add(leftGrid, { translateX: 0, duration: MOTION.narrative }, 0);
          }
          if (rightCurve) {
            tl.add(
              rightCurve,
              { translateX: 0, duration: MOTION.narrative },
              0
            );
          }
          if (frame) {
            tl.add(frame, { opacity: [0, 1], duration: 500 }, 420);
          }
          if (coreNode) {
            tl.add(
              coreNode,
              { opacity: [0, 1], scale: [0.4, 1], duration: 420 },
              540
            );
          }

          setAssembled(true);
          observer?.disconnect();
        },
        { threshold: 0.35 }
      );

      observer.observe(el);
    });

    return () => {
      observer?.disconnect();
      scope.revert();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={wrapRef}
      className="flex flex-col items-start justify-between gap-6 border-t border-border pt-10 sm:flex-row sm:items-center"
    >
      <div className="flex items-center gap-5">
        <svg
          viewBox="0 0 180 92"
          role="img"
          aria-label={contactCopy.closingCaption}
          className="h-20 w-40 shrink-0 overflow-visible"
        >
          <rect
            className="mark-frame"
            x="54"
            y="10"
            width="72"
            height="72"
            rx="3"
            fill="none"
            stroke="#151515"
            strokeWidth="2"
          />

          <g className="mark-frag-left">
            <rect
              x="64"
              y="20"
              width="24"
              height="52"
              fill="none"
              stroke="#151515"
              strokeWidth="1.8"
            />
            <line x1="64" y1="37" x2="88" y2="37" stroke="#151515" strokeWidth="1.4" />
            <line x1="64" y1="55" x2="88" y2="55" stroke="#151515" strokeWidth="1.4" />
          </g>

          <g className="mark-frag-right">
            <path
              d="M94 20 C110 20 118 31 118 46 C118 61 110 72 94 72 C102 64 105 55 105 46 C105 37 102 28 94 20 Z"
              fill="#FF4D24"
            />
          </g>

          <circle
            className="mark-frag-core"
            cx="88"
            cy="46"
            r="5"
            fill="#F4F3EE"
            stroke="#151515"
            strokeWidth="2"
            style={{ transformOrigin: "88px 46px" }}
          />
        </svg>

        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-wider text-vermilion-ink">
            {isAssembled
              ? contactCopy.closingComplete
              : contactCopy.closingRecomposing}
          </p>
          <p className="mt-1 font-display text-base font-medium text-ink">
            {contactCopy.closingCaption}
          </p>
          <p className="text-xs text-muted-text">
            {info.realName} · {info.conceptTitle}
          </p>
        </div>
      </div>
    </div>
  );
}
