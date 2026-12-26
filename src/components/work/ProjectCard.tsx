"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/data/case-studies";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { CaseStudyArtwork } from "./CaseStudyArtwork";

interface ProjectCardProps {
  study: CaseStudy;
  colSpanClass: string;
}

export function ProjectCard({ study, colSpanClass }: ProjectCardProps) {
  const { locale } = useLocale();
  const workCopy = getSiteCopy(locale).sections.work;
  const isFeaturedWide = colSpanClass.includes("lg:col-span-12");

  return (
    <article
      className={`group flex flex-col justify-between border border-border bg-paper transition-colors duration-300 hover:border-ink ${colSpanClass}`}
    >
      <Link
        href={`/work/${study.slug}`}
        className="flex h-full flex-col focus-visible:outline-vermilion"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs font-medium text-vermilion-ink">
              {study.number}
            </span>
            <span className="micro-label text-ink">{study.category}</span>
          </div>
          <div className="flex items-center gap-2.5">
            {study.isDemo ? (
              <span className="rounded-[2px] border border-border bg-paper-alt px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-muted-text">
                {workCopy.demoBadge}
              </span>
            ) : null}
            <span className="font-mono-tech text-xs text-muted-text">
              {study.year}
            </span>
          </div>
        </div>

        <div
          className={
            isFeaturedWide
              ? "grid flex-1 grid-cols-1 lg:grid-cols-12"
              : "flex flex-1 flex-col"
          }
        >
          <div
            className={`relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-paper-alt ${
              isFeaturedWide
                ? "lg:col-span-7 lg:aspect-auto lg:border-b-0 lg:border-r"
                : ""
            }`}
          >
            <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transform-none">
              <CaseStudyArtwork motif={study.coverMotif} title={study.title} />
            </div>
          </div>

          <div
            className={`flex flex-1 flex-col justify-between gap-6 p-5 md:p-7 ${
              isFeaturedWide ? "lg:col-span-5 lg:p-8" : ""
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-medium tracking-tight text-ink transition-colors duration-200 group-hover:text-vermilion-ink md:text-3xl">
                  {study.title}
                </h3>
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-border text-ink transition-all duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-text md:text-base">
                {study.problemSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs">
              <span className="font-mono-tech text-muted-text">
                {workCopy.rolePrefix}{" "}
                <span className="text-ink">{study.role}</span>
              </span>
              <span className="inline-flex items-center gap-1 font-mono-tech uppercase tracking-wider text-ink underline decoration-border underline-offset-4 transition-colors group-hover:text-vermilion-ink group-hover:decoration-vermilion">
                {workCopy.readCaseStudy}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
