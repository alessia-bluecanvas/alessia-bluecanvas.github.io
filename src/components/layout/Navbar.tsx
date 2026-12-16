"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { getPersonalInfo } from "@/data/personal";
import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";
import { ScrollProgress } from "./ScrollProgress";
import { LanguageSwitch } from "./LanguageSwitch";

export function Navbar() {
  const { locale } = useLocale();
  const copy = getSiteCopy(locale);
  const info = getPersonalInfo(locale);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = copy.nav.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [isHome, copy.nav]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const resolveHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  const isNavItemActive = (id: string) => {
    if (isHome) return activeSection === id;
    if (id === "work" && pathname.startsWith("/work")) return true;
    if (id === "cv" && pathname === "/cv") return true;
    return false;
  };

  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-40 border-b border-border bg-paper/95 backdrop-blur-sm">
        <div className="editorial-container flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-3 text-ink focus-visible:outline-vermilion"
            aria-label={`${info.studioName} — ${info.realName}, ${copy.navAria.homeLabel}`}
          >
            <span
              aria-hidden="true"
              className="grid h-7 w-7 grid-cols-2 overflow-hidden rounded-[2px] border border-ink bg-paper transition-transform duration-200 group-hover:rotate-3"
            >
              <span className="border-r border-ink bg-paper" />
              <span className="bg-vermilion" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-sm font-semibold tracking-tight text-ink">
                {info.studioName}
              </span>
              <span className="font-mono-tech text-[11px] text-muted-text">
                {info.realName}
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-4 md:flex">
            <nav aria-label={copy.navAria.primary}>
              <ul className="flex items-center gap-1 lg:gap-2">
                {copy.nav.map((item) => {
                  const active = isNavItemActive(item.id);
                  return (
                    <li key={item.id}>
                      <Link
                        href={resolveHref(item.id)}
                        aria-current={active ? "location" : undefined}
                        className={`group relative flex items-baseline gap-1.5 rounded-[2px] px-2.5 py-2 text-sm transition-colors duration-200 ${
                          active
                            ? "font-medium text-ink"
                            : "text-muted-text hover:text-ink"
                        }`}
                      >
                        <span
                          className={`font-mono-tech text-[10px] transition-colors ${
                            active
                              ? "text-vermilion-ink"
                              : "text-muted group-hover:text-vermilion-ink"
                          }`}
                        >
                          {item.index}
                        </span>
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-2.5 bottom-1 h-[2px] origin-left bg-vermilion transition-transform duration-200 ${
                            active
                              ? "scale-x-100"
                              : "scale-x-0 group-hover:scale-x-100"
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-l border-border pl-4">
              <LanguageSwitch />
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <LanguageSwitch compact />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={
                menuOpen ? copy.navAria.closeMenu : copy.navAria.openMenu
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-border text-ink transition-colors hover:border-ink"
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav
            id="mobile-navigation-panel"
            aria-label={copy.navAria.mobile}
            className="border-t border-border bg-paper md:hidden"
          >
            <ul className="editorial-container divide-y divide-border py-2">
              {copy.nav.map((item) => {
                const active = isNavItemActive(item.id);
                return (
                  <li key={item.id}>
                    <Link
                      href={resolveHref(item.id)}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "location" : undefined}
                      className="flex min-h-12 items-center justify-between py-3 text-base text-ink"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono-tech text-xs text-vermilion-ink">
                          {item.index}
                        </span>
                        <span className="font-display font-medium">
                          {item.label}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-[1px] ${
                          active ? "bg-vermilion" : "bg-border"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : null}
      </header>
    </>
  );
}
