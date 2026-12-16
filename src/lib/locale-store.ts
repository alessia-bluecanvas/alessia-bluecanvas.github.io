export type Locale = "it" | "en";

export const DEFAULT_LOCALE: Locale = "it";

const STORAGE_KEY = "blue-canvas-locale";

let currentLocale: Locale = DEFAULT_LOCALE;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribeLocale(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getLocaleSnapshot(): Locale {
  return currentLocale;
}

export function getServerLocaleSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

export function setStoredLocale(next: Locale): void {
  if (currentLocale === next) return;
  currentLocale = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage quota or private mode restrictions
    }
    document.documentElement.lang = next;
  }
  notify();
}

export function hydrateLocaleFromStorage(): void {
  if (typeof window === "undefined") return;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "it") {
      if (saved !== currentLocale) {
        currentLocale = saved;
        notify();
      }
      document.documentElement.lang = saved;
      return;
    }
  } catch {
    // Ignore storage access restrictions
  }
  document.documentElement.lang = currentLocale;
}
