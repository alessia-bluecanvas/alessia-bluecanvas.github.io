"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useLocale } from "@/context/LanguageContext";
import { getSiteCopy } from "@/data/site-copy";

interface ReducedMotionFallbackProps {
  label?: string;
}

export function ReducedMotionFallback({ label }: ReducedMotionFallbackProps) {
  const reduced = useReducedMotion();
  const { locale } = useLocale();
  const copy = getSiteCopy(locale);

  if (!reduced) return null;

  return (
    <p
      role="status"
      className="inline-flex items-center gap-2 rounded-[2px] border border-border bg-paper-alt px-2.5 py-1 font-mono-tech text-[11px] text-muted-text"
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-vermilion"
      />
      {label ?? copy.reducedMotionDefault}
    </p>
  );
}
