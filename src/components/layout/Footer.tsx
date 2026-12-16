"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { getPersonalInfo } from "@/data/personal";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";

export function Footer() {
  const { locale } = useLocale();
  const copy = getSiteCopy(locale);
  const info = getPersonalInfo(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-paper">
      <div className="editorial-container py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="space-y-2 md:col-span-5">
            <p className="font-display text-lg font-medium text-ink">
              {info.studioName}
            </p>
            <p className="max-w-md text-sm text-muted-text">
              {copy.footer.colophon}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 md:col-span-5 md:justify-center">
            {copy.nav.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className="font-mono-tech text-xs uppercase tracking-wider text-muted-text transition-colors hover:text-vermilion-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/cv"
              className="font-mono-tech text-xs uppercase tracking-wider text-muted-text transition-colors hover:text-vermilion-ink"
            >
              {copy.footer.fullResume}
            </Link>
          </div>

          <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
            <a
              href="#top"
              className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-border px-3 py-2 font-mono-tech text-xs uppercase tracking-wider text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              <span>{copy.footer.topLabel}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-text sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono-tech">
            © {year} {copy.footer.copyrightName}. {info.conceptTitle}.
          </p>
          <p className="font-mono-tech">{copy.footer.accessibilityNote}</p>
        </div>
      </div>
    </footer>
  );
}
