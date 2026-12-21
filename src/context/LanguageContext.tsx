"use client";

import { getSiteCopy } from "@/data/site-copy";
import { useEffect, useSyncExternalStore } from "react";
import {
  getLocaleSnapshot,
  getServerLocaleSnapshot,
  hydrateLocaleFromStorage,
  setStoredLocale,
  subscribeLocale,
  type Locale,
} from "@/lib/locale-store";

export type { Locale };

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    hydrateLocaleFromStorage();
  }, []);

  const { locale } = useLocale();
  return (
    <>
      <a href="#main-content" className="skip-link">
        {getSiteCopy(locale).skipLink}
      </a>
      {children}
    </>
  );
}

export function useLocale(): {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
} {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot
  );

  return {
    locale,
    setLocale: setStoredLocale,
    toggleLocale: () => setStoredLocale(locale === "it" ? "en" : "it"),
  };
}
