"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";

export function NotFoundView() {
  const { locale } = useLocale();
  const nf = getSiteCopy(locale).notFound;

  return (
    <main
      id="main-content"
      className="editorial-container flex flex-1 flex-col justify-center py-20"
    >
      <p className="micro-label text-vermilion-ink">{nf.eyebrow}</p>
      <h1 className="headline-hero mt-4 max-w-2xl text-ink">{nf.title}</h1>
      <p className="mt-4 max-w-lg text-base text-muted-text">{nf.body}</p>
      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-vermilion"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{nf.cta}</span>
        </Link>
      </div>
    </main>
  );
}
