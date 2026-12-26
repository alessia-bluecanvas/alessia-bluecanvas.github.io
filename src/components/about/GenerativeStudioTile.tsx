"use client";

import { useEffect, useRef, useState } from "react";
import { animate, createScope, stagger } from "animejs";
import { Shuffle } from "lucide-react";
import { MOTION, seededUnit } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useLocale } from "@/context/LanguageContext";
import { getSiteCopy } from "@/data/site-copy";

const NODE_COUNT = 16;

interface NodeSpec {
  id: number;
  baseX: number;
  baseY: number;
  radius: number;
  accent: boolean;
}

const BASE_NODES: NodeSpec[] = Array.from({ length: NODE_COUNT }, (_, idx) => {
  const col = idx % 4;
  const row = Math.floor(idx / 4);
  return {
    id: idx,
    baseX: 46 + col * 62,
    baseY: 40 + row * 48,
    radius: idx % 5 === 0 ? 7 : 4.5,
    accent: idx === 5 || idx === 10 || idx === 14,
  };
});

export function GenerativeStudioTile() {
  const { locale } = useLocale();
  const aboutCopy = getSiteCopy(locale).sections.about;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [seed, setSeed] = useState(1);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scope = createScope({ root: el });
    scope.add(() => {
      const circles = el.querySelectorAll<SVGCircleElement>(".gen-node");
      const lines = el.querySelectorAll<SVGLineElement>(".gen-link");

      circles.forEach((circle, idx) => {
        const dx = (seededUnit(seed * 31 + idx * 7) - 0.5) * 34;
        const dy = (seededUnit(seed * 47 + idx * 11) - 0.5) * 26;
        const scale = 0.75 + seededUnit(seed * 19 + idx * 13) * 0.75;

        if (reducedMotion) {
          circle.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(2)})`;
        } else {
          animate(circle, {
            translateX: dx,
            translateY: dy,
            scale,
            duration: MOTION.transition,
            delay: stagger(18, { start: 0 }),
            ease: MOTION.easeTransition,
          });
        }
      });

      if (!reducedMotion && lines.length > 0) {
        animate(lines, {
          opacity: [0.25, 0.8],
          duration: MOTION.transitionFast,
          delay: stagger(20),
          ease: MOTION.easeMicro,
        });
      }
    });

    return () => scope.revert();
  }, [seed, reducedMotion]);

  const handlePointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    if (reducedMotion) return;
    const svgEl = event.currentTarget;
    const rect = svgEl.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    const ring = svgEl.querySelector<SVGCircleElement>(".gen-focus-ring");
    if (ring) {
      animate(ring, {
        translateX: relX * 56,
        translateY: relY * 42,
        duration: MOTION.micro,
        ease: MOTION.easeMicro,
      });
    }
  };

  return (
    <div
      ref={containerRef}
      className="flex h-full flex-col justify-between border border-border bg-paper-alt/80 p-5 md:p-6"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="micro-label text-vermilion-ink">
              {aboutCopy.studioLabEyebrow}
            </p>
            <h3 className="mt-1 font-display text-xl font-medium text-ink">
              {aboutCopy.studioLabTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setSeed((s) => s + 1)}
            aria-label={aboutCopy.studioLabButtonAria}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-[2px] border border-ink bg-paper px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{aboutCopy.studioLabButton}</span>
          </button>
        </div>

        <p className="text-xs leading-relaxed text-muted-text">
          {aboutCopy.studioLabDescription}
        </p>
      </div>

      <div className="my-4 overflow-hidden rounded-[2px] border border-border bg-paper drafting-grid">
        <svg
          viewBox="0 0 280 220"
          role="img"
          aria-label={aboutCopy.studioLabTitle}
          onPointerMove={handlePointerMove}
          onClick={() => setSeed((s) => s + 1)}
          className="h-40 w-full cursor-pointer sm:h-44"
        >
          <g stroke="#D8D7D1" strokeWidth="1">
            <line className="gen-link" x1="46" y1="40" x2="232" y2="184" />
            <line className="gen-link" x1="232" y1="40" x2="46" y2="184" />
            <line className="gen-link" x1="108" y1="40" x2="108" y2="184" />
            <line className="gen-link" x1="170" y1="40" x2="170" y2="184" />
          </g>

          <path
            d={`M 24 ${112 + (seed % 3) * 8} Q 96 ${46 + (seed % 4) * 10} 148 112 T 258 ${96 + (seed % 3) * 12}`}
            fill="none"
            stroke="#FF4D24"
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />

          <circle
            className="gen-focus-ring"
            cx="140"
            cy="110"
            r="34"
            fill="none"
            stroke="#151515"
            strokeWidth="1"
            strokeDasharray="2 3"
          />

          {BASE_NODES.map((node) => (
            <circle
              key={node.id}
              className="gen-node"
              cx={node.baseX}
              cy={node.baseY}
              r={node.radius}
              fill={
                node.accent ? "#FF4D24" : node.id % 2 === 0 ? "#151515" : "#F4F3EE"
              }
              stroke="#151515"
              strokeWidth="1.4"
              style={{ transformOrigin: `${node.baseX}px ${node.baseY}px` }}
            />
          ))}
        </svg>
      </div>

      <div className="flex items-center justify-between text-xs text-muted-text">
        <span className="font-mono-tech">
          {aboutCopy.studioLabState} #{String(seed).padStart(2, "0")}
        </span>
        <span>{aboutCopy.studioLabHint}</span>
      </div>
    </div>
  );
}
