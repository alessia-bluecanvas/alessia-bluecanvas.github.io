import { designTokens } from "./tokens";

export const MOTION = {
  microFast: designTokens.motion.micro.fast,
  micro: designTokens.motion.micro.base,
  transitionFast: designTokens.motion.transition.fast,
  transition: designTokens.motion.transition.base,
  narrative: designTokens.motion.narrative.base,
  narrativeSlow: designTokens.motion.narrative.slow,
  easeMicro: "outCubic",
  easeTransition: "outExpo",
  easeNarrative: "inOutQuart",
  easeDraw: "inOutSine",
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin = 0,
  outMax = 1
): number {
  if (inMax === inMin) return outMin;
  const normalized = clamp((value - inMin) / (inMax - inMin), 0, 1);
  return lerp(outMin, outMax, normalized);
}

/**
 * Deterministic pseudo-random generator for reproducible generative patterns
 * and Order / Chaos interpolation (zero hydration mismatch).
 */
export function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}
