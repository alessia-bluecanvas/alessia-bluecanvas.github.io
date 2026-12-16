"use client";

import { Info } from "lucide-react";
import { getCaseStudies } from "@/data/case-studies";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProjectCard } from "./ProjectCard";

export function SelectedWork() {
  const { locale } = useLocale();
  const workCopy = getSiteCopy(locale).sections.work;
  const studies = getCaseStudies(locale);

  const spanPattern = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-5",
    "lg:col-span-7",
  ];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="section-spacing section-rule bg-paper"
    >
      <div className="editorial-container">
        <SectionHeader
          id="work-heading"
          index={workCopy.index}
          eyebrow={workCopy.eyebrow}
          title={workCopy.title}
          intro={workCopy.intro}
        />

        <div className="mb-8 flex items-start gap-3 rounded-[2px] border border-border bg-paper-alt/85 p-4 text-xs leading-relaxed text-muted-text md:text-sm">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-vermilion-ink"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-ink">
              {workCopy.demoBannerTitle}
            </p>
            <p className="mt-1">{workCopy.demoBannerBody}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {studies.map((study, index) => (
            <ProjectCard
              key={study.slug}
              study={study}
              colSpanClass={spanPattern[index] ?? "lg:col-span-6"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
