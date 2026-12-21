"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { getPersonalInfo } from "@/data/personal";
import { CvTimeline } from "./CvTimeline";
import { behanceProfile } from "@/data/behance";
import { getCvData } from "@/data/cv";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";

export function FullCvView() {
  const { locale } = useLocale();
  const info = getPersonalInfo(locale);
  const cv = getCvData(locale);
  const cvCopy = getSiteCopy(locale).sections.cv;
  const fp = cvCopy.fullPage;

  return (
    <main id="main-content" className="editorial-container py-12 md:py-16 print:py-0">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <Link
          href="/#cv"
          className="inline-flex min-h-11 items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-muted-text transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{fp.backToPortfolio}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-ink px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-paper-alt"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{fp.printButton}</span>
          </button>
        </div>
      </div>

      <article className="mx-auto max-w-4xl border border-ink bg-paper p-6 sm:p-10 md:p-14 print:border-0 print:p-0">
        <header className="grid grid-cols-1 gap-6 border-b border-ink pb-8 sm:grid-cols-12 sm:items-end">
          <div className="space-y-2 sm:col-span-8">
            <p className="micro-label text-vermilion-ink">
              CURRICULUM VITAE · {info.studioName}
            </p>
            <h1 className="headline-section text-ink">{info.realName}</h1>
            <p className="font-display text-lg text-muted-text">{info.role}</p>
          </div>
          <div className="space-y-1 break-words font-mono-tech text-xs text-muted-text sm:col-span-4 sm:text-right">
            <a className="block hover:underline" href={`mailto:${info.email}`}>{info.email}</a>
            <a className="block hover:underline" href={behanceProfile.href}>
              {behanceProfile.handle}
            </a>
            <p>{info.location}</p>
            <p className="text-vermilion-ink">{info.availability.statusLabel}</p>
          </div>
        </header>

        <section className="py-8">
          <h2 className="micro-label text-muted-text">{fp.profileHeading}</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink">
            {cv.headlineSummary}
          </p>
        </section>

        <CvTimeline locale={locale} />

        <section className="mt-8 grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-3">
          {[info.uxCapabilities, info.uiCapabilities].map((group) => (
            <div key={group.title}>
              <h2 className="micro-label text-muted-text">{group.title}</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-ink">
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="micro-label text-muted-text">{fp.toolsHeading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {info.tools.map((tool) => tool.name).join(" · ")}
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
