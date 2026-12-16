"use client";

import { useEffect, useRef } from "react";
import { createScope, onScroll } from "animejs";
import { BrainAnatomy } from "./BrainAnatomy";
import {
  animateBrainToStage,
  applyBrainScrollProgress,
  playBrainIntro,
} from "./BrainMorphTimeline";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface AnimatedBrainProps {
  runwayRef: React.RefObject<HTMLElement | null>;
  activeStage: 0 | 1 | 2;
  manualMode: boolean;
  onStageChange: (stage: 0 | 1 | 2) => void;
}

export function AnimatedBrain({
  runwayRef,
  activeStage,
  manualMode,
  onStageChange,
}: AnimatedBrainProps) {
  const svgWrapRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<0 | 1 | 2>(activeStage);

  useEffect(() => {
    stageRef.current = activeStage;
  }, [activeStage]);

  // 1. One-time Phase 1 contour drawing on mount (never re-triggered by stage clicks)
  useEffect(() => {
    const container = svgWrapRef.current;
    if (!container) return;

    applyBrainScrollProgress(container, 0);

    if (reducedMotion) return;

    const scope = createScope({ root: container });
    scope.add(() => {
      playBrainIntro(container);
    });

    return () => {
      scope.revert();
    };
  }, [reducedMotion]);

  // 2. Desktop Anime.js v4 reversible scroll synchronization
  useEffect(() => {
    const container = svgWrapRef.current;
    const runway = runwayRef.current;
    if (!container || !runway || reducedMotion || manualMode) return;

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (!isDesktop) return;

    const scrollObserver = onScroll({
      target: runway,
      enter: "top top",
      leave: "bottom bottom",
      sync: true,
      onUpdate: (self) => {
        const nextStage = applyBrainScrollProgress(container, self.progress);
        if (nextStage !== stageRef.current) {
          stageRef.current = nextStage;
          onStageChange(nextStage);
        }
      },
    });

    return () => {
      scrollObserver.revert();
    };
  }, [runwayRef, reducedMotion, manualMode, onStageChange]);

  // 3. Discrete transition for mobile tabs, reduced motion, or explicit manual selection
  useEffect(() => {
    const container = svgWrapRef.current;
    if (!container) return;

    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1024px)").matches;

    if (!isDesktop || reducedMotion || manualMode) {
      animateBrainToStage(container, activeStage, reducedMotion);
    }
  }, [activeStage, reducedMotion, manualMode]);

  return (
    <div ref={svgWrapRef} className="relative w-full">
      <BrainAnatomy activeStage={activeStage} />
    </div>
  );
}
