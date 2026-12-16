import { DEFAULT_LOCALE, type Locale } from "@/lib/locale-store";

export interface CvTimelineEntry {
  id: string;
  period: string;
  isCurrent?: boolean;
  role: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
  isPlaceholder: boolean;
}

export interface CvEducationEntry {
  id: string;
  period: string;
  degree: string;
  institution: string;
  focus: string;
  isPlaceholder: boolean;
}

export interface CvCertificationEntry {
  id: string;
  year: string;
  title: string;
  issuer: string;
  isPlaceholder: boolean;
}

export interface CvLanguageEntry {
  language: string;
  proficiency: string;
  isPlaceholder: boolean;
}

export interface CvData {
  lastUpdated: string;
  pdfAvailable: boolean;
  pdfPath: string;
  pdfUnavailableReason: string;
  headlineSummary: string;
  availability: {
    confirmed: boolean;
    label: string;
    details: string;
  };
  experience: CvTimelineEntry[];
  education: CvEducationEntry[];
  certifications: CvCertificationEntry[];
  skills: {
    ux: string[];
    ui: string[];
  };
  tools: string[];
  languages: CvLanguageEntry[];
}

const cvByLocale: Record<Locale, CvData> = {
  it: {
    lastUpdated: "Template pronto — aggiorna le voci in src/data/cv.ts",
    pdfAvailable: false,
    pdfPath: "/alessia-raciti-cv.pdf",
    pdfUnavailableReason:
      "Il file PDF del CV non è ancora stato caricato. Inserisci il file reale in /public/alessia-raciti-cv.pdf e imposta pdfAvailable: true in src/data/cv.ts.",
    headlineSummary:
      "UX/UI Designer attiva come Blue Canvas Design. Focalizzata nel trasformare problemi di prodotto complessi in esperienze digitali chiare, accessibili e visivamente riconoscibili.",
    availability: {
      confirmed: false,
      label: "Disponibilità in attesa di conferma",
      details:
        "Aggiorna src/data/cv.ts con la tua disponibilità attuale (es. aperta a ruoli full-time di product design, sprint freelance o collaborazioni su design system).",
    },
    experience: [
      {
        id: "exp-1",
        period: "Presente",
        isCurrent: true,
        role: "UX/UI Designer Indipendente",
        organization: "Blue Canvas Design",
        location: "Remoto / Italia [Placeholder: aggiorna città]",
        description:
          "Pratica indipendente di design di Alessia Raciti. Sostituisci questo blocco segnaposto con progetti concreti, collaborazioni e responsabilità.",
        highlights: [
          "Ricerca UX end-to-end, architettura dell'informazione e interface design",
          "Tokenizzazione di design system, layout responsive e accessibilità WCAG 2.2 AA",
          "Prototipazione interattiva e stretta collaborazione con lo sviluppo frontend",
        ],
        isPlaceholder: true,
      },
      {
        id: "exp-2",
        period: "[AAAA — AAAA]",
        role: "[Ruolo precedente — Sostituisci con posizione reale]",
        organization: "[Nome Studio / Azienda]",
        location: "[Città / Remoto]",
        description:
          "Voce segnaposto mantenuta intenzionalmente priva di aziende inventate o KPI fittizi. Inserisci qui il tuo ruolo precedente reale, il dominio di prodotto e il contributo progettuale.",
        highlights: [
          "[Aggiungi responsabilità principale o progetto rilasciato]",
          "[Aggiungi dettaglio su ricerca, sistemi o collaborazione cross-funzionale]",
        ],
        isPlaceholder: true,
      },
      {
        id: "exp-3",
        period: "[AAAA — AAAA]",
        role: "[Esperienza precedente / Tirocinio — Opzionale]",
        organization: "[Nome Organizzazione]",
        location: "[Città / Remoto]",
        description:
          "Spazio segnaposto per una precedente esperienza UX/UI, visual design o multidisciplinare. Rimuovi o duplica le voci secondo necessità in src/data/cv.ts.",
        highlights: [
          "[Aggiungi contributo in visual design, wireframing o ricerca]",
        ],
        isPlaceholder: true,
      },
    ],
    education: [
      {
        id: "edu-1",
        period: "[AAAA — AAAA]",
        degree:
          "[Laurea o Specializzazione in Design / UX / Comunicazione Visiva]",
        institution: "[Nome Università / Scuola di Design]",
        focus:
          "Voce segnaposto — sostituisci con il percorso accademico verificato di Alessia Raciti e il focus di tesi o laboratorio.",
        isPlaceholder: true,
      },
    ],
    certifications: [
      {
        id: "cert-1",
        year: "[AAAA]",
        title:
          "[Certificazione verificata in UX, Accessibilità o Product Design]",
        issuer: "[Ente certificatore — sostituisci o rimuovi se assente]",
        isPlaceholder: true,
      },
    ],
    skills: {
      ux: [
        "User Research & Interviste",
        "Architettura dell'Informazione",
        "User Journey & Service Blueprint",
        "Wireframing & Prototipazione Rapida",
        "Test di Usabilità & Sintesi",
        "Accessibilità WCAG 2.2 AA",
      ],
      ui: [
        "Interface & Interaction Design",
        "Design System & Token",
        "Tipografia Editoriale e di Prodotto",
        "Architettura di Griglie Responsive",
        "Coreografia delle Microinterazioni",
        "Handoff & Specifiche per Sviluppo",
      ],
    },
    tools: [
      "Figma",
      "FigJam",
      "Framer",
      "ProtoPie",
      "Adobe Illustrator",
      "Notion",
      "Maze",
      "Fondamenti HTML / CSS",
    ],
    languages: [
      {
        language: "Italiano",
        proficiency: "[Conferma livello — es. Madrelingua]",
        isPlaceholder: true,
      },
      {
        language: "Inglese",
        proficiency: "[Conferma livello — es. Professionale]",
        isPlaceholder: true,
      },
    ],
  },
  en: {
    lastUpdated: "Template ready — update entries in src/data/cv.ts",
    pdfAvailable: false,
    pdfPath: "/alessia-raciti-cv.pdf",
    pdfUnavailableReason:
      "The downloadable PDF résumé has not been uploaded yet. Place your real file at /public/alessia-raciti-cv.pdf and set pdfAvailable: true in src/data/cv.ts.",
    headlineSummary:
      "UX/UI Designer operating as Blue Canvas Design. Focused on turning complex product problems into clear, accessible, and visually distinctive digital experiences.",
    availability: {
      confirmed: false,
      label: "Availability status pending confirmation",
      details:
        "Update src/data/cv.ts with your current availability (e.g., open to full-time product design roles, freelance sprints, or design system collaborations).",
    },
    experience: [
      {
        id: "exp-1",
        period: "Present",
        isCurrent: true,
        role: "Independent UX/UI Designer",
        organization: "Blue Canvas Design",
        location: "Remote / Italy [Placeholder: update city]",
        description:
          "Independent design practice of Alessia Raciti. Replace this placeholder block with concrete projects, collaborations, and responsibilities.",
        highlights: [
          "End-to-end UX research, information architecture, and interface design",
          "Design system tokenization, responsive layouts, and WCAG 2.2 AA accessibility",
          "Interactive prototyping and close collaboration with frontend engineering",
        ],
        isPlaceholder: true,
      },
      {
        id: "exp-2",
        period: "[YYYY — YYYY]",
        role: "[Previous Role Title — Replace with real position]",
        organization: "[Studio / Company Name]",
        location: "[City / Remote]",
        description:
          "Placeholder entry kept intentionally free of fabricated employer names or invented KPIs. Add your authentic prior role, product domain, and design contributions here.",
        highlights: [
          "[Add key responsibility or shipped design initiative]",
          "[Add research, systems, or cross-functional collaboration detail]",
        ],
        isPlaceholder: true,
      },
      {
        id: "exp-3",
        period: "[YYYY — YYYY]",
        role: "[Earlier Role / Internship — Optional]",
        organization: "[Organization Name]",
        location: "[City / Remote]",
        description:
          "Placeholder slot for an earlier UX/UI, visual design, or multidisciplinary role. Remove or duplicate entries as needed in src/data/cv.ts.",
        highlights: [
          "[Add visual design, wireframing, or research contribution]",
        ],
        isPlaceholder: true,
      },
    ],
    education: [
      {
        id: "edu-1",
        period: "[YYYY — YYYY]",
        degree:
          "[Degree or Specialization in Design / UX / Visual Communication]",
        institution: "[University / Design School Name]",
        focus:
          "Placeholder entry — replace with Alessia Raciti's verified academic background and thesis or studio focus.",
        isPlaceholder: true,
      },
    ],
    certifications: [
      {
        id: "cert-1",
        year: "[YYYY]",
        title: "[Verified UX, Accessibility, or Product Design Certification]",
        issuer: "[Issuing Institution — replace or remove if none]",
        isPlaceholder: true,
      },
    ],
    skills: {
      ux: [
        "User Research & Interviews",
        "Information Architecture",
        "User Journeys & Service Blueprints",
        "Wireframing & Rapid Prototyping",
        "Usability Testing & Synthesis",
        "WCAG 2.2 AA Accessibility",
      ],
      ui: [
        "Interface & Interaction Design",
        "Design Systems & Tokens",
        "Editorial & Product Typography",
        "Responsive Grid Architecture",
        "Micro-interaction Choreography",
        "Developer Handoff & Specs",
      ],
    },
    tools: [
      "Figma",
      "FigJam",
      "Framer",
      "ProtoPie",
      "Adobe Illustrator",
      "Notion",
      "Maze",
      "HTML / CSS Fundamentals",
    ],
    languages: [
      {
        language: "Italian",
        proficiency: "[Confirm level — e.g., Native]",
        isPlaceholder: true,
      },
      {
        language: "English",
        proficiency: "[Confirm level — e.g., Professional working proficiency]",
        isPlaceholder: true,
      },
    ],
  },
};

export function getCvData(locale: Locale = DEFAULT_LOCALE): CvData {
  return cvByLocale[locale];
}

export const cvData = cvByLocale[DEFAULT_LOCALE];
