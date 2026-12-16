"use client";

import Link from "next/link";
import { ArrowRight, Download, FileText } from "lucide-react";
import { getCvData } from "@/data/cv";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function ResumeSection() {
  const { locale } = useLocale();
  const cvCopy = getSiteCopy(locale).sections.cv;
  const cv = getCvData(locale);

  return (
    <section
      id="cv"
      aria-labelledby="cv-heading"
      className="section-spacing section-rule bg-paper-alt/40"
    >
      <div className="editorial-container">
        <SectionHeader
          id="cv-heading"
          index={cvCopy.index}
          eyebrow={cvCopy.eyebrow}
          title={cvCopy.title}
          intro={cvCopy.intro}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between border-b border-ink pb-2">
              <h3 className="micro-label text-ink">
                {cvCopy.experienceHeading}
              </h3>
              <span className="font-mono-tech text-[11px] text-muted-text">
                {cv.lastUpdated}
              </span>
            </div>

            <ol className="relative space-y-8 border-l border-border pl-6 pt-2">
              {cv.experience.map((entry) => (
                <li key={entry.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-[1px] border border-ink ${
                      entry.isCurrent ? "bg-vermilion" : "bg-paper"
                    }`}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono-tech text-xs text-vermilion-ink">
                      {entry.period}
                    </span>
                    <span className="font-mono-tech text-[11px] text-muted-text">
                      {entry.location}
                    </span>
                  </div>
                  <h4 className="mt-1 font-display text-xl font-medium text-ink">
                    {entry.role}
                  </h4>
                  <p className="text-sm font-medium text-muted-text">
                    {entry.organization}
                  </p>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-text">
                    {entry.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col justify-between gap-6 border border-border bg-paper p-6 lg:col-span-5 md:p-8">
            <div className="space-y-6">
              <div className="space-y-3 border-b border-border pb-5">
                <h3 className="micro-label text-vermilion-ink">
                  {cvCopy.educationHeading}
                </h3>
                {cv.education.map((edu) => (
                  <div key={edu.id} className="text-sm">
                    <p className="font-mono-tech text-[11px] text-muted-text">
                      {edu.period}
                    </p>
                    <p className="font-medium text-ink">{edu.degree}</p>
                    <p className="text-muted-text">{edu.institution}</p>
                  </div>
                ))}
                {cv.certifications.map((cert) => (
                  <div key={cert.id} className="pt-2 text-sm">
                    <p className="font-mono-tech text-[11px] text-muted-text">
                      {cert.year} · {cvCopy.certificationSuffix}
                    </p>
                    <p className="font-medium text-ink">{cert.title}</p>
                    <p className="text-muted-text">{cert.issuer}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <h3 className="micro-label text-muted-text">
                    {cvCopy.languagesHeading}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-sm">
                    {cv.languages.map((lang) => (
                      <li key={lang.language} className="text-ink">
                        <span className="font-medium">{lang.language}</span>
                        <span className="block text-xs text-muted-text">
                          {lang.proficiency}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="micro-label text-muted-text">
                    {cvCopy.availabilityHeading}
                  </h3>
                  <p className="mt-2.5 text-sm font-medium text-ink">
                    {cv.availability.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-text">
                    {cv.availability.details}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-border pt-6">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/cv"
                  className="group inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[2px] bg-ink px-4 py-3 text-sm font-medium text-paper transition-colors hover:bg-vermilion"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{cvCopy.viewFullCta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                {cv.pdfAvailable ? (
                  <a
                    href={cv.pdfPath}
                    download
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[2px] border border-ink px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-paper-alt"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{cvCopy.downloadCta}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title={cv.pdfUnavailableReason}
                    className="inline-flex min-h-12 flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-[2px] border border-border bg-paper-alt px-4 py-3 text-sm text-muted-text"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{cvCopy.pdfUnavailableButton}</span>
                  </button>
                )}
              </div>

              {!cv.pdfAvailable ? (
                <p className="font-mono-tech text-[11px] leading-relaxed text-muted-text">
                  {cvCopy.pdfUnavailableNote}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
