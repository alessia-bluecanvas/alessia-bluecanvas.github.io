import { DEFAULT_LOCALE, type Locale } from "@/lib/locale-store";

const cvByLocale = {
  it: {
    headlineSummary:
      "Mi occupo di ricerca UX e progettazione di interfacce per siti e app. Il trasferimento da Firenze a Bergamo mi ha dato l’occasione di fare della mia passione per la grafica un lavoro.",
    experience: [
      {
        id: "leather-goods",
        period: "2022–2024",
        role: "Addetta alla colorazione in pelletteria",
        description:
          "Coloravo i componenti in pelle che l’azienda forniva a marchi come Louis Vuitton.",
      },
    ],
    education: [
      {
        id: "boolean",
        period: "Giugno – dicembre 2026",
        degree: "Master in UX/UI Design",
        institution: "Boolean Careers",
      },
      {
        id: "unifi-archaeology",
        period: "2018–2021",
        degree: "Laurea Triennale in Archeologia",
        institution: "Università degli Studi di Firenze",
      },
    ],
  },
  en: {
    headlineSummary:
      "I work on user research and interface design for websites and apps. Moving from Florence to Bergamo gave me the chance to turn my interest in graphic design into a career.",
    experience: [
      {
        id: "leather-goods",
        period: "2022–2024",
        role: "Leather coloring technician",
        description:
          "I colored leather components for a manufacturer that supplied brands such as Louis Vuitton.",
      },
    ],
    education: [
      {
        id: "boolean",
        period: "June – December 2026",
        degree: "Master in UX/UI Design",
        institution: "Boolean Careers",
      },
      {
        id: "unifi-archaeology",
        period: "2018–2021",
        degree: "Bachelor’s Degree in Archaeology",
        institution: "University of Florence",
      },
    ],
  },
};

export function getCvData(locale: Locale = DEFAULT_LOCALE) {
  return cvByLocale[locale];
}
