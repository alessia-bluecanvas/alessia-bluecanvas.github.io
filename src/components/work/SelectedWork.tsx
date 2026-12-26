"use client";

import { getCaseStudies } from "@/data/case-studies";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProjectCard } from "./ProjectCard";

export function SelectedWork() {
  const { locale } = useLocale();
  const workCopy = getSiteCopy(locale).sections.work;
  const studies = getCaseStudies(locale);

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
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {studies.map((study) => (
            <ProjectCard
              key={study.slug}
              study={study}
              colSpanClass="lg:col-span-6"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
