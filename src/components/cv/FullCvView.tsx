"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { getPersonalInfo } from "@/data/personal";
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
    <main id="main-content" className="editorial-container py-12 md:py-16">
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

          {cv.pdfAvailable ? (
            <a
              href={cv.pdfPath}
              download
              className="inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-vermilion"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{cvCopy.downloadCta}</span>
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-border bg-paper-alt px-4 py-2 font-mono-tech text-xs text-muted-text">
              {fp.pdfNotUploaded}
            </span>
          )}
        </div>
      </div>

      <article className="mx-auto max-w-4xl border border-ink bg-paper p-6 sm:p-10 md:p-14">
        <header className="grid grid-cols-1 gap-6 border-b border-ink pb-8 sm:grid-cols-12 sm:items-end">
          <div className="space-y-2 sm:col-span-8">
            <p className="micro-label text-vermilion-ink">
              CURRICULUM VITAE · {info.studioName}
            </p>
            <h1 className="headline-section text-ink">{info.realName}</h1>
            <p className="font-display text-lg text-muted-text">{info.role}</p>
          </div>
          <div className="space-y-1 font-mono-tech text-xs text-muted-text sm:col-span-4 sm:text-right">
            <p>{info.email}</p>
            <p>{info.location}</p>
            <p className="text-vermilion-ink">{cv.availability.label}</p>
          </div>
        </header>

        <section className="border-b border-border py-8">
          <h2 className="micro-label text-muted-text">{fp.profileHeading}</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink">
            {cv.headlineSummary}
          </p>
          <p className="mt-3 font-mono-tech text-xs text-muted-text">
            {fp.placeholderNotePrefix}{" "}
            <code className="text-ink">src/data/cv.ts</code>{" "}
            {fp.placeholderNoteSuffix}
          </p>
        </section>

        <section className="border-b border-border py-8">
          <h2 className="micro-label text-vermilion-ink">
            {fp.experienceHeading}
          </h2>
          <div className="mt-6 space-y-8">
            {cv.experience.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-2 sm:grid-cols-12"
              >
                <div className="font-mono-tech text-xs text-muted-text sm:col-span-3">
                  <p className="text-ink">{item.period}</p>
                  <p className="mt-0.5">{item.location}</p>
                </div>
                <div className="space-y-2 sm:col-span-9">
                  <h3 className="font-display text-lg font-medium text-ink">
                    {item.role} —{" "}
                    <span className="text-muted-text">{item.organization}</span>
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-text">
                    {item.description}
                  </p>
                  <ul className="space-y-1.5 pt-1 text-sm text-ink">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-vermilion"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-8 border-b border-border py-8 sm:grid-cols-2">
          <div>
            <h2 className="micro-label text-vermilion-ink">
              {fp.educationHeading}
            </h2>
            <div className="mt-4 space-y-4">
              {cv.education.map((edu) => (
                <div key={edu.id} className="space-y-1 text-sm">
                  <p className="font-mono-tech text-xs text-muted-text">
                    {edu.period}
                  </p>
                  <p className="font-medium text-ink">{edu.degree}</p>
                  <p className="text-muted-text">{edu.institution}</p>
                  <p className="text-xs leading-relaxed text-muted-text">
                    {edu.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="micro-label text-vermilion-ink">
              {fp.certificationsHeading}
            </h2>
            <div className="mt-4 space-y-4">
              {cv.certifications.map((cert) => (
                <div key={cert.id} className="space-y-1 text-sm">
                  <p className="font-mono-tech text-xs text-muted-text">
                    {cert.year}
                  </p>
                  <p className="font-medium text-ink">{cert.title}</p>
                  <p className="text-muted-text">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-8 pt-8 sm:grid-cols-3">
          <div>
            <h2 className="micro-label text-muted-text">{fp.uxHeading}</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-ink">
              {cv.skills.ux.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="micro-label text-muted-text">{fp.uiHeading}</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-ink">
              {cv.skills.ui.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <div>
              <h2 className="micro-label text-muted-text">{fp.toolsHeading}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                {cv.tools.join(" · ")}
              </p>
            </div>
            <div>
              <h2 className="micro-label text-muted-text">
                {fp.languagesHeading}
              </h2>
              <ul className="mt-3 space-y-1 text-sm text-ink">
                {cv.languages.map((lang) => (
                  <li key={lang.language}>
                    {lang.language} —{" "}
                    <span className="text-muted-text">{lang.proficiency}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
