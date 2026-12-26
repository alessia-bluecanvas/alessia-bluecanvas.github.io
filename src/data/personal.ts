import { DEFAULT_LOCALE, type Locale } from "@/lib/locale-store";
import { behanceProfile } from "./behance";

const profile = {
  realName: "Alessia Raciti",
  studioName: "Blue Canvas Design",
  role: "UX/UI Designer",
  conceptTitle: "The Anatomy of Design",
  email: "ales.raciti95@gmail.com",
  socials: [behanceProfile],
};

const personalInfoByLocale = {
  it: {
    ...profile,
    headline: "Progetto siti e app.",
    subheadline:
      "Studio come le persone usano un servizio, organizzo i contenuti e disegno le schermate, dai primi schizzi al prototipo.",
    location: "Bergamo, Italia",
    bio: "La grafica e il design mi appassionano fin da bambina. Prima di disegnare interfacce, coloravo pezzi di pelle per un’azienda di pelletteria.",
    bioParagraph2:
      "Nel 2026 ho completato il master in UX/UI di Boolean Careers. Oggi pubblico i miei progetti come Blue Canvas Design.",
    availability: {
      statusLabel: "Disponibile da remoto",
      publicNote: "Valuto collaborazioni su singoli progetti e posizioni UX/UI a tempo pieno.",
    },
    philosophy: {
      statement: "Come si torna indietro?",
      elaboration:
        "Se sbaglio l’indirizzo al momento dell’acquisto, voglio poterlo correggere senza ricominciare da capo. Quando disegno un modulo, progetto anche questi passaggi.",
    },
    personalNote:
      "Mi sono trasferita da Firenze a Bergamo. Qui ho conosciuto una persona capace di riconoscere e amplificare le mie capacità, dandomi la spinta per dedicarmi al design.",
    uxCapabilities: {
      title: "Ricerca e percorsi",
      items: [
        "Interviste e osservazione",
        "Architettura dell’informazione",
        "Flussi di navigazione e wireframe",
        "Test di usabilità",
      ],
    },
    uiCapabilities: {
      title: "Interfacce",
      items: [
        "Tipografia, colore e contrasto",
        "Layout per desktop e mobile",
        "Componenti e design system",
        "Prototipi interattivi",
      ],
    },
    tools: [
      { name: "Figma", category: "Interfacce e prototipazione" },
      { name: "FigJam", category: "Flussi e brainstorming" },
      { name: "Illustrator", category: "Grafica vettoriale" },
      { name: "Framer / ProtoPie", category: "Prototipi avanzati" },
      { name: "Maze / Useberry", category: "Test di usabilità" },
      { name: "Notion", category: "Organizzazione e documentazione" },
      { name: "Stark / axe", category: "Accessibilità e contrasto" },
      { name: "WordPress", category: "Piattaforme web e CMS" },
    ],
  },
  en: {
    ...profile,
    headline: "I design websites and apps.",
    subheadline:
      "I study how people use a service, organize the content and design each screen, from the first sketch to a working prototype.",
    location: "Bergamo, Italy",
    bio: "I’ve loved graphic design since childhood. Before I started designing interfaces, I worked in leather goods, coloring individual pieces.",
    bioParagraph2:
      "In 2026, I completed the UX/UI design program at Boolean Careers. I now share my work under the name Blue Canvas Design.",
    availability: {
      statusLabel: "Available for remote work",
      publicNote: "I’m open to freelance projects and full-time UX/UI roles.",
    },
    philosophy: {
      statement: "How do I go back?",
      elaboration:
        "If I spot a mistake in my address at checkout, I want to fix it without starting over. When I design a form, I plan for those moments too.",
    },
    personalNote:
      "I moved from Florence to Bergamo, where I met someone able to recognize and amplify my abilities, giving me the push to pursue design.",
    uxCapabilities: {
      title: "User research and flows",
      items: [
        "Interviews and observation",
        "Information architecture",
        "User flows and wireframes",
        "Usability testing",
      ],
    },
    uiCapabilities: {
      title: "Interface design",
      items: [
        "Typography, color and contrast",
        "Desktop and mobile layouts",
        "Components and design systems",
        "Interactive prototypes",
      ],
    },
    tools: [
      { name: "Figma", category: "Interfaces and prototyping" },
      { name: "FigJam", category: "User flows and brainstorming" },
      { name: "Illustrator", category: "Vector graphics" },
      { name: "Framer / ProtoPie", category: "Advanced prototypes" },
      { name: "Maze / Useberry", category: "Usability testing" },
      { name: "Notion", category: "Organization and documentation" },
      { name: "Stark / axe", category: "Accessibility and contrast" },
      { name: "WordPress", category: "Web platforms and CMS" },
    ],
  },
};

export function getPersonalInfo(locale: Locale = DEFAULT_LOCALE) {
  return personalInfoByLocale[locale];
}

export const personalInfo = personalInfoByLocale[DEFAULT_LOCALE];
