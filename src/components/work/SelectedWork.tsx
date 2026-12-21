"use client";

import { ArrowUpRight } from "lucide-react";
import { chefOS } from "@/data/behance";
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
        />

        <a
          href={chefOS.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group grid items-center gap-6 overflow-hidden border border-ink bg-ink px-6 py-8 text-paper drafting-grid-dark sm:grid-cols-2 sm:px-12 lg:px-16"
        >
          <div>
            <h3 className="headline-hero text-paper">{chefOS.title}</h3>
            <span className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-[2px] bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors group-hover:bg-vermilion group-focus-visible:bg-vermilion">
              {workCopy.viewProject}
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
          <svg
            viewBox="0 0 420 250"
            className="mx-auto w-full max-w-md"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="210" cy="125" r="115" strokeDasharray="3 6" opacity=".55" />
            <path d="M20 125h380M210 0v250" strokeDasharray="6 6" opacity=".4" />
            <circle cx="210" cy="125" r="95" className="fill-paper" />
            <circle cx="210" cy="125" r="70" className="stroke-ink" />
            <circle cx="210" cy="125" r="54" className="fill-vermilion stroke-ink" />
            <g strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M72 44v38a14 14 0 0 0 28 0V44M86 44v164" />
              <path d="M342 208v-66h-16q0-80 22-98v164Z" className="fill-paper" />
              <path
                className="stroke-ink"
                d="M187 145v-14a17 17 0 1 1 4-33 20 20 0 0 1 38 0 17 17 0 1 1 4 33v23h-46v-9h46M201 135l-3-10m21 10 3-10"
              />
            </g>
          </svg>
        </a>

        <details className="mt-8 border-t border-border">
          <summary className="cursor-pointer py-5 font-medium hover:text-vermilion-ink">
            {workCopy.demoBannerTitle}
          </summary>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {studies.map((study, index) => (
              <ProjectCard
                key={study.slug}
                study={study}
                colSpanClass={spanPattern[index] ?? "lg:col-span-6"}
              />
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
