"use client";

import Image from "next/image";
import portrait from "@/assets/alessia-raciti.webp";
import { behanceProfile } from "@/data/behance";
import { getPersonalInfo } from "@/data/personal";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function AboutBentoGrid() {
  const { locale } = useLocale();
  const info = getPersonalInfo(locale);
  const aboutCopy = getSiteCopy(locale).sections.about;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-spacing section-rule bg-paper"
    >
      <div className="editorial-container">
        <SectionHeader
          id="about-heading"
          index={aboutCopy.index}
          eyebrow={aboutCopy.eyebrow}
          title={aboutCopy.title}
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {/* Tile 1: Main Designer Portrait & Introduction */}
          <article className="grid grid-cols-1 gap-6 border border-border bg-paper p-6 sm:grid-cols-12 md:col-span-12 md:p-8 lg:col-span-7">
            <div className="sm:col-span-5">
              <figure className="flex flex-col">
                <div className="relative overflow-hidden rounded-[2px] border border-ink bg-paper-alt">
                  <Image
                    src={portrait}
                    alt={info.realName}
                    sizes="(min-width: 768px) 22vw, (min-width: 640px) 36vw, 90vw"
                    className="aspect-square w-full object-cover"
                  />
                  <span aria-hidden="true" className="absolute bottom-0 right-0 size-4 bg-vermilion" />
                </div>
                <figcaption className="mt-2 font-mono-tech text-[11px] text-muted-text">
                  <a href={behanceProfile.href} className="underline underline-offset-4 hover:text-vermilion-ink">
                    Behance ↗
                  </a>
                </figcaption>
              </figure>
            </div>

            <div className="flex flex-col justify-between gap-6 sm:col-span-7">
              <div className="space-y-4">
                <p className="micro-label text-vermilion-ink">
                  {aboutCopy.profileEyebrow}
                </p>
                <h3 className="headline-subsection text-ink">
                  {info.realName}
                </h3>
                <p className="text-sm leading-relaxed text-muted-text md:text-base">
                  {info.bio}
                </p>
                <p className="text-sm leading-relaxed text-muted-text md:text-base">
                  {info.bioParagraph2}
                </p>
              </div>

              <div className="border-t border-border pt-4">
                <dl className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="font-mono-tech uppercase tracking-wider text-muted-text">
                      {aboutCopy.practiceLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium text-ink">{info.role}</dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech uppercase tracking-wider text-muted-text">
                      {aboutCopy.baseLabel}
                    </dt>
                    <dd className="mt-0.5 text-ink">{info.location}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>

          {/* Tile 2: Personal Statement */}
          <article className="flex flex-col justify-center bg-ink p-6 text-paper md:col-span-12 md:p-8 lg:col-span-5 drafting-grid-dark">
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-vermilion">
              {aboutCopy.personalNoteEyebrow}
            </span>
            <p className="my-5 font-display text-xl font-medium leading-snug tracking-tight text-paper md:text-2xl">
              {info.personalNote}
            </p>
          </article>

          {/* Tile 3: Tools & Working Stack */}
          <article className="border border-border bg-paper p-6 md:col-span-12 md:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
              <h3 className="font-display text-lg font-medium text-ink">
                {aboutCopy.toolsTitle}
              </h3>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {info.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex items-baseline justify-between gap-3 border-b border-border/70 py-2 text-sm"
                >
                  <span className="font-medium text-ink">{tool.name}</span>
                  <span className="font-mono-tech text-[11px] text-muted-text">
                    {tool.category}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
