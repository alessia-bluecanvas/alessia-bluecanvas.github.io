"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CvTimeline } from "./CvTimeline";

export function ResumeSection() {
  const { locale } = useLocale();
  const copy = getSiteCopy(locale).sections.cv;

  return (
    <section
      id="cv"
      aria-labelledby="cv-heading"
      className="section-spacing section-rule bg-paper-alt/40"
    >
      <div className="editorial-container">
        <SectionHeader
          id="cv-heading"
          index={copy.index}
          eyebrow={copy.eyebrow}
          title={copy.title}
        />
        <CvTimeline locale={locale} />
        <Link
          href="/cv"
          className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-[2px] bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-vermilion-ink"
        >
          {copy.viewFullCta}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
