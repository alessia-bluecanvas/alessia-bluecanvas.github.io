import { DEFAULT_LOCALE, type Locale } from "@/lib/locale-store";

export interface SocialLink {
  id: "email" | "linkedin" | "behance" | "dribbble" | "instagram";
  label: string;
  handle: string;
  href: string;
  isPlaceholder: boolean;
  note?: string;
}

export interface CapabilityGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface PersonalInfo {
  realName: string;
  studioName: string;
  role: string;
  conceptTitle: string;
  headline: string;
  subheadline: string;
  location: string;
  email: string;
  emailIsPlaceholder: boolean;
  bioParagraph1BeforeStudio: string;
  bioParagraph1AfterStudio: string;
  bioParagraph2: string;
  availability: {
    isConfirmed: boolean;
    statusLabel: string;
    publicNote: string;
  };
  portrait: {
    hasPhoto: boolean;
    imagePath: string;
    alt: string;
    caption: string;
  };
  philosophy: {
    statement: string;
    elaboration: string;
  };
  personalQuote: {
    quote: string;
    context: string;
  };
  uxCapabilities: CapabilityGroup;
  uiCapabilities: CapabilityGroup;
  tools: { name: string; category: string }[];
  socials: SocialLink[];
}

const personalInfoByLocale: Record<Locale, PersonalInfo> = {
  it: {
    realName: "Alessia Raciti",
    studioName: "Blue Canvas Design",
    role: "UX/UI Designer",
    conceptTitle: "The Anatomy of Design",
    headline: "Dove la logica incontra l'immaginazione.",
    subheadline:
      "Progetto prodotti digitali dall'interno verso l'esterno: unisco ricerca utente, architettura dell'informazione chiara e sistemi visivi tattili affinché le idee complesse risultino naturali.",
    location:
      "Italia — Disponibile per collaborazioni da remoto [Placeholder: aggiorna città]",
    email: "hello@bluecanvasdesign.example",
    emailIsPlaceholder: true,
    bioParagraph1BeforeStudio: "Con il nome d'arte ",
    bioParagraph1AfterStudio:
      ", affronto i prodotti digitali come sistemi coerenti costruiti attorno alle abitudini reali delle persone. Il mio percorso unisce una ricerca UX metodica a una sensibilità editoriale per tipografia, ritmo del layout e interazione.",
    bioParagraph2:
      "Che si tratti di districare un flusso di prodotto complesso o di costruire un linguaggio visivo da zero, curo le ragioni alla base di ogni linea, token di spaziatura e microinterazione.",
    availability: {
      isConfirmed: false,
      statusLabel:
        "Disponibilità da confermare — aggiorna in src/data/personal.ts",
      publicNote:
        "Aperta a valutare collaborazioni UX/UI selezionate, sprint di product design e ruoli full-time in studio o team di prodotto. Scrivimi via email per verificare la disponibilità attuale.",
    },
    portrait: {
      hasPhoto: false,
      imagePath: "",
      alt: "Placeholder editoriale per il ritratto di Alessia Raciti (Blue Canvas Design)",
      caption:
        "Alessia Raciti — Blue Canvas Design. Sostituisci con un ritratto fotografico autentico in /public/images/portrait.jpg.",
    },
    philosophy: {
      statement:
        "Trasformo problemi complessi in esperienze che sembrano semplici.",
      elaboration:
        "La chiarezza non è mai un caso. È il risultato di un ascolto attento, della rimozione del rumore, della verifica delle ipotesi con persone reali e della cura profonda per ogni dettaglio tipografico e interattivo.",
    },
    personalQuote: {
      quote:
        "La struttura dà affidabilità a un'interfaccia; il calore e la cura artigianale le danno un battito.",
      context: "Principio di studio — Blue Canvas Design",
    },
    uxCapabilities: {
      id: "ux",
      index: "01",
      title: "Architettura UX & Ricerca",
      subtitle: "Dare senso prima di disegnare i pixel.",
      items: [
        "Interviste qualitative agli utenti & osservazione sul campo",
        "Architettura dell'informazione & tassonomie",
        "Service blueprint & user journey end-to-end",
        "Wireframing low-fidelity & validazione dei flussi",
        "Test di usabilità moderati & sintesi degli insight",
        "Audit di accessibilità WCAG 2.2 AA",
      ],
    },
    uiCapabilities: {
      id: "ui",
      index: "02",
      title: "Cura UI & Design System",
      subtitle: "Trasformare le decisioni in un linguaggio visivo coerente.",
      items: [
        "Sistemi tipografici editoriali e di prodotto",
        "Librerie di componenti scalabili & design token",
        "Prototipazione interattiva & coreografia delle microinterazioni",
        "Architettura di layout responsive multi-breakpoint",
        "Gerarchia visiva & chiarezza nella data visualization",
        "Specifiche pronte per lo sviluppo & documentazione di handoff",
      ],
    },
    tools: [
      { name: "Figma", category: "Interfacce & Sistemi" },
      { name: "FigJam", category: "Workshop & Flussi" },
      { name: "Framer / ProtoPie", category: "Prototipazione Interattiva" },
      { name: "Maze / Useberry", category: "Test di Usabilità" },
      { name: "Notion", category: "Repository di Ricerca" },
      { name: "HTML / CSS / Tokens", category: "Ponte Design-Codice" },
      { name: "Illustrator", category: "Vettoriale & Iconografia" },
      { name: "Stark / axe", category: "Verifica Accessibilità" },
    ],
    socials: [
      {
        id: "email",
        label: "Email",
        handle: "hello@bluecanvasdesign.example",
        href: "mailto:hello@bluecanvasdesign.example",
        isPlaceholder: true,
        note: "Sostituisci con il tuo indirizzo email reale in src/data/personal.ts",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "linkedin.com/in/alessia-raciti",
        href: "https://www.linkedin.com/",
        isPlaceholder: true,
        note: "Sostituisci con l'URL esatto del tuo profilo LinkedIn",
      },
      {
        id: "behance",
        label: "Behance",
        handle: "behance.net/bluecanvasdesign",
        href: "https://www.behance.net/",
        isPlaceholder: true,
        note: "Sostituisci con l'URL esatto del tuo portfolio Behance",
      },
      {
        id: "dribbble",
        label: "Dribbble",
        handle: "dribbble.com/bluecanvasdesign",
        href: "https://dribbble.com/",
        isPlaceholder: true,
        note: "Opzionale — rimuovi o sostituisci con il tuo URL reale",
      },
    ],
  },
  en: {
    realName: "Alessia Raciti",
    studioName: "Blue Canvas Design",
    role: "UX/UI Designer",
    conceptTitle: "The Anatomy of Design",
    headline: "Where logic meets imagination.",
    subheadline:
      "I design digital products from the inside out—connecting user research, clear information architecture, and tactile visual systems so complex ideas feel effortless.",
    location:
      "Italy — Available for remote collaboration [Placeholder: update city]",
    email: "hello@bluecanvasdesign.example",
    emailIsPlaceholder: true,
    bioParagraph1BeforeStudio: "Working under the artistic moniker ",
    bioParagraph1AfterStudio:
      ", I approach digital products as coherent systems built for real human habits. My background balances methodical user research with a strong editorial eye for typography, layout rhythm, and tactile interaction.",
    bioParagraph2:
      "Whether untangling a complex product flow or crafting a visual design language from scratch, I care about the reasons behind every line, spacing token, and micro-interaction.",
    availability: {
      isConfirmed: false,
      statusLabel: "Availability unconfirmed — update in src/data/personal.ts",
      publicNote:
        "Open to discussing select UX/UI collaborations, product design sprints, and full-time studio or product team roles. Please reach out via email to verify current scheduling.",
    },
    portrait: {
      hasPhoto: false,
      imagePath: "",
      alt: "Editorial portrait placeholder for Alessia Raciti (Blue Canvas Design)",
      caption:
        "Alessia Raciti — Blue Canvas Design. Replace with an authentic studio portrait in /public/images/portrait.jpg.",
    },
    philosophy: {
      statement: "I turn complex problems into experiences that feel simple.",
      elaboration:
        "Clarity is never an accident. It is the result of listening carefully, stripping away noise, testing assumptions with real people, and caring deeply about every typographic and interactive detail.",
    },
    personalQuote: {
      quote:
        "Structure gives an interface trustworthiness; warmth and craft give it a pulse.",
      context: "Studio principle — Blue Canvas Design",
    },
    uxCapabilities: {
      id: "ux",
      index: "01",
      title: "UX Architecture & Research",
      subtitle: "Making sense before making pixels.",
      items: [
        "Qualitative user interviews & contextual inquiry",
        "Information architecture & taxonomy modeling",
        "Service blueprints & end-to-end user journeys",
        "Low-fidelity wireframing & flow validation",
        "Moderated usability testing & synthesis",
        "WCAG 2.2 AA accessibility auditing",
      ],
    },
    uiCapabilities: {
      id: "ui",
      index: "02",
      title: "UI Craft & Design Systems",
      subtitle: "Turning decisions into cohesive visual language.",
      items: [
        "Editorial & product typography systems",
        "Scalable component libraries & design tokens",
        "Interactive prototyping & micro-interaction choreography",
        "Responsive multi-breakpoint layout architecture",
        "Visual hierarchy & data visualization clarity",
        "Developer-ready specs & handoff documentation",
      ],
    },
    tools: [
      { name: "Figma", category: "Interface & Systems" },
      { name: "FigJam", category: "Workshops & Flows" },
      { name: "Framer / ProtoPie", category: "Interaction Prototyping" },
      { name: "Maze / Useberry", category: "Usability Testing" },
      { name: "Notion", category: "Research Repository" },
      { name: "HTML / CSS / Tokens", category: "Design-to-Code Bridge" },
      { name: "Illustrator", category: "Vector & Iconography" },
      { name: "Stark / axe", category: "Accessibility Verification" },
    ],
    socials: [
      {
        id: "email",
        label: "Email",
        handle: "hello@bluecanvasdesign.example",
        href: "mailto:hello@bluecanvasdesign.example",
        isPlaceholder: true,
        note: "Replace with your real email address in src/data/personal.ts",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "linkedin.com/in/alessia-raciti",
        href: "https://www.linkedin.com/",
        isPlaceholder: true,
        note: "Replace with your exact LinkedIn profile URL",
      },
      {
        id: "behance",
        label: "Behance",
        handle: "behance.net/bluecanvasdesign",
        href: "https://www.behance.net/",
        isPlaceholder: true,
        note: "Replace with your exact Behance portfolio URL",
      },
      {
        id: "dribbble",
        label: "Dribbble",
        handle: "dribbble.com/bluecanvasdesign",
        href: "https://dribbble.com/",
        isPlaceholder: true,
        note: "Optional — remove or replace with your real URL",
      },
    ],
  },
};

export function getPersonalInfo(locale: Locale = DEFAULT_LOCALE): PersonalInfo {
  return personalInfoByLocale[locale];
}

export const personalInfo = personalInfoByLocale[DEFAULT_LOCALE];
