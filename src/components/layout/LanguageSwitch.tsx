"use client";

import { useLocale, type Locale } from "@/context/LanguageContext";

const OPTIONS: { code: Locale; label: string; ariaLabel: string }[] = [
  { code: "it", label: "IT", ariaLabel: "Passa alla lingua italiana" },
  { code: "en", label: "EN", ariaLabel: "Switch language to English" },
];

export function LanguageSwitch({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLocale();

  return (
    <div
      role="group"
      aria-label={locale === "it" ? "Selezione lingua" : "Language selector"}
      className="inline-flex items-center rounded-[2px] border border-border bg-paper p-0.5"
    >
      {OPTIONS.map((opt) => {
        const active = locale === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLocale(opt.code)}
            aria-pressed={active}
            aria-label={opt.ariaLabel}
            className={`font-mono-tech uppercase tracking-wider transition-colors duration-150 ${
              compact ? "min-h-9 min-w-9 px-2 text-[11px]" : "min-h-8 min-w-9 px-2.5 text-xs"
            } rounded-[1px] ${
              active
                ? "bg-ink font-medium text-paper"
                : "text-muted-text hover:text-ink"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
