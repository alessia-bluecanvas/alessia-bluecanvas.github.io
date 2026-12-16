import { DEFAULT_LOCALE, type Locale } from "@/lib/locale-store";

export interface BehanceItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  description: string;
  url: string;
  isPlaceholderUrl: boolean;
  aspect: "landscape" | "portrait" | "square";
  motif:
    | "grid-type"
    | "kinetic-rings"
    | "editorial-poster"
    | "ui-dial"
    | "monogram-study"
    | "chromatic-wave";
}

export interface BehanceConfig {
  profileUrl: string;
  profileHandle: string;
  isPlaceholderProfile: boolean;
  configurationNote: string;
  items: BehanceItem[];
}

const behanceByLocale: Record<Locale, BehanceConfig> = {
  it: {
    profileUrl: "https://www.behance.net/",
    profileHandle: "behance.net/bluecanvasdesign",
    isPlaceholderProfile: true,
    configurationNote:
      "Configura il profilo Behance reale e gli URL dei progetti in src/data/behance.ts. Nessuno scraping né link fittizi spacciati per reali.",
    items: [
      {
        id: "swiss-kinetic-grid",
        index: "EXP.01",
        title: "Sistemi tipografici modulari",
        category: "Tipografia",
        year: "2026",
        description:
          "Esplorazione di variazioni ottiche di peso su griglie svizzere rigorose a 12 colonne.",
        url: "https://www.behance.net/",
        isPlaceholderUrl: true,
        aspect: "portrait",
        motif: "grid-type",
      },
      {
        id: "tactile-audio-interface",
        index: "EXP.02",
        title: "Micro-UI a selettore tattile",
        category: "Esplorazione UI",
        year: "2026",
        description:
          "Controlli rotativi ispirati all'hardware tradotti in input browser accessibili.",
        url: "https://www.behance.net/",
        isPlaceholderUrl: true,
        aspect: "landscape",
        motif: "ui-dial",
      },
      {
        id: "organic-geometry-study",
        index: "EXP.03",
        title: "Armoniche di fase",
        category: "Studio di movimento",
        year: "2025",
        description:
          "Coreografia di tracciati vettoriali tra coordinate rigide e tensioni Bézier organiche.",
        url: "https://www.behance.net/",
        isPlaceholderUrl: true,
        aspect: "square",
        motif: "kinetic-rings",
      },
      {
        id: "exhibition-catalog-concept",
        index: "EXP.04",
        title: "Catalogo mostra d'archivio",
        category: "Concept design",
        year: "2025",
        description:
          "Catalogo museale digitale che unisce annotazioni d'archivio e ampio spazio negativo.",
        url: "https://www.behance.net/",
        isPlaceholderUrl: true,
        aspect: "portrait",
        motif: "editorial-poster",
      },
      {
        id: "blue-canvas-mark-studies",
        index: "EXP.05",
        title: "Monogrammi generativi",
        category: "Progetto personale",
        year: "2025",
        description:
          "Costruzione di marchi identitari personali a partire da primitive geometriche e piani ripiegati.",
        url: "https://www.behance.net/",
        isPlaceholderUrl: true,
        aspect: "square",
        motif: "monogram-study",
      },
      {
        id: "vermilion-rhythm",
        index: "EXP.06",
        title: "Misura cromatica",
        category: "Esperimento visivo",
        year: "2024",
        description:
          "Studio su come un singolo accento ad alta energia orienti lo sguardo in layout monocromatici.",
        url: "https://www.behance.net/",
        isPlaceholderUrl: true,
        aspect: "landscape",
        motif: "chromatic-wave",
      },
    ],
  },
  en: {
    profileUrl: "https://www.behance.net/",
    profileHandle: "behance.net/bluecanvasdesign",
    isPlaceholderProfile: true,
    configurationNote:
      "Configure real Behance profile and project URLs in src/data/behance.ts. No scraping or fake live links are fabricated.",
    items: [
      {
        id: "swiss-kinetic-grid",
        index: "EXP.01",
        title: "Modular Type Systems",
        category: "Typography",
        year: "2026",
        description:
          "Exploring variable optical weight shifts on strict 12-column Swiss poster grids.",
        url: "https://www.behance.net/",
        isPlaceholderUrl: true,
        aspect: "portrait",
        motif: "grid-type",
      },
      {
        id: "tactile-audio-interface",
        index: "EXP.02",
        title: "Tactile Dial Micro-UI",
        category: "UI exploration",
        year: "2026",
        description:
          "Hardware-inspired rotational controls translated into accessible browser inputs.",
        url: "https://www.behance.net/",
        isPlaceholderUrl: true,
        aspect: "landscape",
        motif: "ui-dial",
      },
      {
        id: "organic-geometry-study",
        index: "EXP.03",
        title: "Phase Harmonics",
        category: "Motion study",
        year: "2025",
        description:
          "Vector stroke choreography contrasting rigid coordinates with organic Bezier tension.",
        url: "https://www.behance.net/",
        isPlaceholderUrl: true,
        aspect: "square",
        motif: "kinetic-rings",
      },
      {
        id: "exhibition-catalog-concept",
        index: "EXP.04",
        title: "Archival Exhibition Web",
        category: "Concept design",
        year: "2025",
        description:
          "Digital museum catalog pairing archival annotations with generous negative space.",
        url: "https://www.behance.net/",
        isPlaceholderUrl: true,
        aspect: "portrait",
        motif: "editorial-poster",
      },
      {
        id: "blue-canvas-mark-studies",
        index: "EXP.05",
        title: "Generative Monograms",
        category: "Personal project",
        year: "2025",
        description:
          "Constructing personal identity marks from geometric primitives and folded planes.",
        url: "https://www.behance.net/",
        isPlaceholderUrl: true,
        aspect: "square",
        motif: "monogram-study",
      },
      {
        id: "vermilion-rhythm",
        index: "EXP.06",
        title: "Chromatic Restraint",
        category: "Visual experiment",
        year: "2024",
        description:
          "Testing how a single high-energy accent directs attention across monochrome layouts.",
        url: "https://www.behance.net/",
        isPlaceholderUrl: true,
        aspect: "landscape",
        motif: "chromatic-wave",
      },
    ],
  },
};

export function getBehanceConfig(locale: Locale = DEFAULT_LOCALE): BehanceConfig {
  return behanceByLocale[locale];
}

export const behanceConfig = behanceByLocale[DEFAULT_LOCALE];
