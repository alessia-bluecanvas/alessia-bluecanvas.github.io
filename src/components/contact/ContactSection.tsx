"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { getPersonalInfo } from "@/data/personal";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { ContactForm } from "./ContactForm";
import { ClosingBrainMark } from "./ClosingBrainMark";

export function ContactSection() {
  const { locale } = useLocale();
  const info = getPersonalInfo(locale);
  const contactCopy = getSiteCopy(locale).sections.contact;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(info.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.assign(`mailto:${info.email}`);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-spacing section-rule bg-paper"
    >
      <div className="editorial-container space-y-12">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs font-medium text-vermilion-ink">
              {contactCopy.index}
            </span>
            <span className="micro-label text-muted-text">
              {contactCopy.eyebrow}
            </span>
          </div>

          <h2 id="contact-heading" className="headline-hero max-w-5xl text-ink">
            {contactCopy.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="space-y-6">
              <p className="max-w-lg text-base leading-relaxed text-muted-text md:text-lg">
                {contactCopy.intro}
              </p>

              <div className="space-y-3 border-y border-ink py-6">
                <p className="micro-label text-vermilion-ink">
                  {contactCopy.directEmailLabel}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`mailto:${info.email}`}
                    className="break-all font-display text-xl font-medium text-ink underline decoration-border underline-offset-4 transition-colors hover:text-vermilion-ink hover:decoration-vermilion sm:text-2xl"
                  >
                    {info.email}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={contactCopy.copyEmailAria}
                    className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-ink px-3.5 py-2 font-mono-tech text-xs uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-paper"
                  >
                    {copiedEmail ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-vermilion"
                          aria-hidden="true"
                        />
                        <span>{contactCopy.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{contactCopy.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>
                {info.emailIsPlaceholder ? (
                  <p className="font-mono-tech text-[11px] text-muted-text">
                    {contactCopy.placeholderEmailNote}
                  </p>
                ) : null}
              </div>

              <div className="space-y-3">
                <p className="micro-label text-muted-text">
                  {contactCopy.elsewhereLabel}
                </p>
                <ul className="divide-y divide-border border-t border-border">
                  {info.socials
                    .filter((item) => item.id !== "email")
                    .map((social) => (
                      <li key={social.id}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex min-h-12 items-center justify-between gap-4 py-3 text-sm transition-colors hover:text-vermilion-ink"
                        >
                          <span className="font-display text-base font-medium text-ink group-hover:text-vermilion-ink">
                            {social.label}
                          </span>
                          <span className="flex items-center gap-2 font-mono-tech text-xs text-muted-text">
                            <span>{social.handle}</span>
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            <div className="rounded-[2px] border border-border bg-paper-alt/70 p-4 text-xs leading-relaxed text-muted-text">
              <p className="font-mono-tech uppercase tracking-wider text-ink">
                {info.availability.isConfirmed
                  ? contactCopy.availabilityConfirmed
                  : info.availability.statusLabel}
              </p>
              <p className="mt-1">{info.availability.publicNote}</p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ContactForm />
          </div>
        </div>

        <ClosingBrainMark />
      </div>
    </section>
  );
}
