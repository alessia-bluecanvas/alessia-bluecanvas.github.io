"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Info } from "lucide-react";
import { getCaseStudyBySlug, getNextCaseStudy } from "@/data/case-studies";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { CaseStudyArtwork } from "./CaseStudyArtwork";
import {
  BeforeAfterComparison,
  DesignTokensSpecimen,
  DeviceMockups,
  InsightCards,
  ProjectGallery,
  ResearchFindings,
  UserJourneyMap,
} from "./CaseStudyModules";

interface CaseStudyLayoutProps {
  slug: string;
}

function CaseSection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 gap-6 border-t border-border py-12 md:grid-cols-12 md:gap-8 md:py-16">
      <div className="md:col-span-3">
        <div className="md:sticky md:top-24">
          <span className="font-mono-tech text-xs text-vermilion-ink">
            {number}
          </span>
          <h2 className="mt-1 font-display text-xl font-medium text-ink">
            {title}
          </h2>
        </div>
      </div>
      <div className="space-y-6 md:col-span-9">{children}</div>
    </section>
  );
}

export function CaseStudyLayout({ slug }: CaseStudyLayoutProps) {
  const { locale } = useLocale();
  const cs = getSiteCopy(locale).caseStudy;
  const study = getCaseStudyBySlug(slug, locale);

  if (!study) return null;

  const nextStudy = getNextCaseStudy(study.slug, locale);

  return (
    <article className="bg-paper">
      <div className="editorial-container py-10 md:py-16">
        <Link
          href="/#work"
          className="inline-flex min-h-11 items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-muted-text transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{cs.backToWork}</span>
        </Link>

        {study.isDemo ? (
          <div className="mt-6 flex items-start gap-3 rounded-[2px] border border-border bg-paper-alt p-4 text-xs text-muted-text">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-vermilion-ink"
              aria-hidden="true"
            />
            <p>{cs.demoNotice}</p>
          </div>
        ) : null}

        <header className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs">
              <span className="text-vermilion-ink">
                {cs.casePrefix} {study.number}
              </span>
              <span aria-hidden="true" className="text-border">
                /
              </span>
              <span className="uppercase tracking-wider text-muted-text">
                {study.category}
              </span>
              <span aria-hidden="true" className="text-border">
                /
              </span>
              <span className="text-muted-text">{study.year}</span>
            </div>
            <h1 className="headline-hero text-ink">{study.title}</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-text md:text-xl">
              {study.subtitle}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-4 border-t border-border pt-4 text-xs lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div>
              <dt className="font-mono-tech uppercase text-muted-text">
                {cs.roleLabel}
              </dt>
              <dd className="mt-1 font-medium text-ink">{study.role}</dd>
            </div>
            <div>
              <dt className="font-mono-tech uppercase text-muted-text">
                {cs.timelineLabel}
              </dt>
              <dd className="mt-1 font-medium text-ink">{study.duration}</dd>
            </div>
            {study.behanceUrl ? (
              <div className="col-span-2">
                <dt className="font-mono-tech uppercase text-muted-text">
                  {cs.behanceLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href={study.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-vermilion-ink underline underline-offset-4 transition-colors hover:text-ink"
                  >
                    <span>{cs.behanceCta}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            ) : null}
            {study.prototypeLink.href && (
              <div className="col-span-2">
                <dt className="font-mono-tech uppercase text-muted-text">
                  {cs.prototypeLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href={study.prototypeLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-vermilion-ink underline underline-offset-4"
                  >
                    <span>{study.prototypeLink.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </header>

        <div className="mt-10 overflow-hidden rounded-[2px] border border-border bg-paper-alt">
          <div className="aspect-[16/9] w-full">
            <CaseStudyArtwork motif={study.coverMotif} title={study.title} />
          </div>
        </div>

        <CaseSection number="01" title={cs.sections.s01}>
          <p className="max-w-3xl text-base leading-relaxed text-ink md:text-lg">
            {study.overview.summary}
          </p>
          <div className="grid grid-cols-1 gap-6 border border-border bg-paper-alt/60 p-6 sm:grid-cols-2">
            <div>
              <p className="micro-label text-vermilion-ink">
                {cs.deliverablesLabel}
              </p>
              <ul className="mt-3 space-y-2 text-sm text-ink">
                {study.overview.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 bg-ink" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="micro-label text-muted-text">{cs.contextLabel}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-text">
                {study.overview.teamContext}
              </p>
            </div>
          </div>
        </CaseSection>

        <CaseSection number="02" title={cs.sections.s02}>
          <p className="max-w-3xl text-base leading-relaxed text-muted-text md:text-lg">
            {study.contextAndChallenge.narrative}
          </p>
          <div className="space-y-2 border-l-2 border-vermilion pl-5">
            <p className="micro-label text-ink">{cs.constraintsLabel}</p>
            <ul className="space-y-2 text-sm text-ink">
              {study.contextAndChallenge.constraints.map((constraint) => (
                <li key={constraint}>{constraint}</li>
              ))}
            </ul>
          </div>
        </CaseSection>

        <CaseSection number="03" title={cs.sections.s03}>
          <p className="max-w-3xl text-base leading-relaxed text-ink">
            {study.myRole.summary}
          </p>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {study.myRole.responsibilities.map((item) => (
              <li
                key={item}
                className="border border-border bg-paper p-4 text-sm text-muted-text"
              >
                {item}
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection number="04" title={cs.sections.s04}>
          <p className="max-w-3xl text-base leading-relaxed text-muted-text">
            {study.research.approach}
          </p>
          <div className="flex flex-wrap gap-2">
            {study.research.methods.map((method) => (
              <span
                key={method}
                className="rounded-[2px] border border-border bg-paper-alt px-3 py-1 font-mono-tech text-xs text-ink"
              >
                {method}
              </span>
            ))}
          </div>
          <ResearchFindings findings={study.research.findings} />
        </CaseSection>

        <CaseSection number="05" title={cs.sections.s05}>
          <InsightCards insights={study.keyInsights} />
        </CaseSection>

        <CaseSection number="06" title={cs.sections.s06}>
          <blockquote className="border border-ink bg-ink p-6 font-display text-xl font-medium leading-snug text-paper md:p-8 md:text-2xl">
            “{study.problemDefinition.statement}”
          </blockquote>
          <div className="space-y-2">
            <p className="micro-label text-vermilion-ink">{cs.hmwLabel}</p>
            <ul className="space-y-2.5 text-sm text-ink md:text-base">
              {study.problemDefinition.howMightWe.map((hmw) => (
                <li
                  key={hmw}
                  className="border-b border-border pb-2.5 last:border-b-0"
                >
                  {hmw}
                </li>
              ))}
            </ul>
          </div>
        </CaseSection>

        <CaseSection number="07" title={cs.sections.s07}>
          <UserJourneyMap steps={study.userJourney} />
        </CaseSection>

        <CaseSection number="08" title={cs.sections.s08}>
          <p className="max-w-3xl text-base leading-relaxed text-muted-text">
            {study.ideation.summary}
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {study.ideation.explorations.map((exp) => (
              <div
                key={exp.label}
                className="border border-border bg-paper p-5"
              >
                <span
                  className={`inline-block rounded-[2px] px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider ${
                    exp.decision === "Selected"
                      ? "bg-ink text-paper"
                      : exp.decision === "Merged"
                        ? "bg-vermilion text-paper"
                        : "bg-paper-alt text-muted-text"
                  }`}
                >
                  {cs.decisions[exp.decision]}
                </span>
                <h3 className="mt-3 font-display text-base font-medium text-ink">
                  {exp.label}
                </h3>
                <p className="mt-2 text-sm text-muted-text">{exp.rationale}</p>
              </div>
            ))}
          </div>
        </CaseSection>

        <CaseSection number="09" title={cs.sections.s09}>
          <p className="max-w-3xl text-base leading-relaxed text-muted-text">
            {study.wireframes.summary}
          </p>
          <BeforeAfterComparison comparison={study.wireframes.comparison} />
        </CaseSection>

        <CaseSection number="10" title={cs.sections.s10}>
          <p className="max-w-3xl text-base leading-relaxed text-muted-text">
            {study.visualDesign.summary}
          </p>
          <ul className="space-y-2 text-sm text-ink">
            {study.visualDesign.principles.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-vermilion"
                />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <DeviceMockups
            type={study.visualDesign.mockupType}
            screenLabels={study.visualDesign.screenLabels}
          />
        </CaseSection>

        <CaseSection number="11" title={cs.sections.s11}>
          <p className="max-w-3xl text-base leading-relaxed text-muted-text">
            {study.designSystem.summary}
          </p>
          <DesignTokensSpecimen tokens={study.designSystem.tokens} />
          <div className="border-t border-border pt-4">
            <p className="micro-label text-muted-text">
              {cs.coreComponentsLabel}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {study.designSystem.components.map((component) => (
                <span
                  key={component}
                  className="rounded-[2px] border border-border bg-paper-alt px-3 py-1.5 text-xs text-ink"
                >
                  {component}
                </span>
              ))}
            </div>
          </div>
        </CaseSection>

        <CaseSection number="12" title={cs.sections.s12}>
          <p className="max-w-3xl text-base leading-relaxed text-muted-text">
            {study.testingAndIteration.summary}
          </p>
          <div className="space-y-4">
            {study.testingAndIteration.iterations.map((iter) => (
              <div
                key={iter.round}
                className="grid grid-cols-1 gap-4 border border-border bg-paper p-5 sm:grid-cols-12"
              >
                <span className="font-mono-tech text-xs text-vermilion-ink sm:col-span-2">
                  {iter.round}
                </span>
                <div className="sm:col-span-5">
                  <p className="font-mono-tech text-[10px] uppercase text-muted-text">
                    {cs.issueFoundLabel}
                  </p>
                  <p className="mt-1 text-sm text-muted-text">
                    {iter.issueFound}
                  </p>
                </div>
                <div className="sm:col-span-5">
                  <p className="font-mono-tech text-[10px] uppercase text-ink">
                    {cs.changeMadeLabel}
                  </p>
                  <p className="mt-1 text-sm text-ink">{iter.changeMade}</p>
                </div>
              </div>
            ))}
          </div>
        </CaseSection>

        <CaseSection number="13" title={cs.sections.s13}>
          <p className="max-w-3xl text-base leading-relaxed text-ink md:text-lg">
            {study.finalSolution.summary}
          </p>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {study.finalSolution.highlights.map((highlight) => (
              <li
                key={highlight}
                className="border border-ink bg-paper-alt/60 p-4 text-sm font-medium text-ink"
              >
                {highlight}
              </li>
            ))}
          </ul>
          <ProjectGallery frames={study.finalSolution.gallery} />
        </CaseSection>

        <CaseSection number="14" title={cs.sections.s14}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <p className="micro-label text-vermilion-ink">
                {cs.qualitativeOutcomesLabel}
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-ink">
                {study.outcomesAndLearnings.qualitativeOutcomes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="micro-label text-muted-text">
                {cs.keyLearningsLabel}
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-muted-text">
                {study.outcomesAndLearnings.learnings.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-vermilion"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CaseSection>

        {study.behanceUrl ? (
          <section className="border-t border-border py-10 md:py-12">
            <a
              href={study.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-6 border border-ink bg-ink p-6 text-paper drafting-grid-dark transition-colors hover:border-vermilion md:flex-row md:items-center md:p-8"
            >
              <div className="space-y-2">
                <p className="font-mono-tech text-xs uppercase tracking-widest text-vermilion">
                  {cs.behanceLabel}
                </p>
                <h2 className="font-display text-2xl font-medium tracking-tight text-paper md:text-3xl">
                  {cs.behanceCta}
                </h2>
                <p className="max-w-xl text-sm text-paper/80">
                  {cs.behanceCtaSub}
                </p>
              </div>
              <span className="inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-[2px] bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors group-hover:bg-vermilion group-hover:text-paper">
                <span>{cs.behanceLabel}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </section>
        ) : null}

        <section
          aria-label={cs.nextProjectLabel}
          className="border-t border-ink pt-12 md:pt-16"
        >
          <p className="micro-label text-vermilion-ink">
            {cs.nextProjectLabel}
          </p>
          <Link
            href={`/work/${nextStudy.slug}`}
            className="group mt-4 flex flex-col justify-between gap-6 border border-border bg-paper-alt/60 p-6 transition-colors hover:border-ink md:flex-row md:items-center md:p-10"
          >
            <div className="space-y-2">
              <p className="font-mono-tech text-xs text-muted-text">
                {nextStudy.number} · {nextStudy.category} ({nextStudy.year})
              </p>
              <h2 className="headline-section text-ink transition-colors group-hover:text-vermilion-ink">
                {nextStudy.title}
              </h2>
              <p className="max-w-xl text-sm text-muted-text md:text-base">
                {nextStudy.subtitle}
              </p>
            </div>
            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-[2px] bg-ink text-paper transition-colors group-hover:bg-vermilion">
              <ArrowRight
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
        </section>
      </div>
    </article>
  );
}
