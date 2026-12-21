import { DEFAULT_LOCALE, type Locale } from "@/lib/locale-store";

export type DiamondPhaseId = "discover" | "define" | "develop" | "deliver";

export interface DiamondPhase {
  id: DiamondPhaseId;
  number: string;
  title: string;
  diamond: string;
  movement: string;
  headline: string;
  summary: string;
  designerFocus: string;
  deliverables: string[];
  methodologies: string[];
  iterativeLoopNote: string;
}

const phasesByLocale: Record<Locale, DiamondPhase[]> = {
  it: [
    {
      id: "discover",
      number: "01",
      title: "Scopri",
      diamond: "Problema",
      movement: "Esplora",
      headline: "Dove si blocca chi usa il servizio?",
      summary:
        "Chiedo alle persone di mostrarmi come svolgono un’attività. Segno i passaggi in cui esitano, tornano indietro o cercano aiuto.",
      designerFocus: "Parto da un episodio recente e chiedo di ripercorrerlo.",
      deliverables: ["Traccia per le interviste", "Note e osservazioni"],
      methodologies: ["Interviste", "Osservazione", "Confronto con servizi simili"],
      iterativeLoopNote: "Se un passaggio resta poco chiaro, lo approfondisco con altre domande.",
    },
    {
      id: "define",
      number: "02",
      title: "Definisci",
      diamond: "Problema",
      movement: "Scegli",
      headline: "Che cosa va risolto prima?",
      summary:
        "Raggruppo le difficoltà per fase del percorso. Valuto quante persone le incontrano e quali impediscono di completare l’attività.",
      designerFocus: "Distinguo quello che ho osservato dalle possibili cause.",
      deliverables: ["Mappa del percorso", "Priorità di intervento"],
      methodologies: ["Analisi per temi", "Mappatura del percorso"],
      iterativeLoopNote: "Se due racconti si contraddicono, verifico in quali condizioni cambia il comportamento.",
    },
    {
      id: "develop",
      number: "03",
      title: "Sviluppa",
      diamond: "Soluzione",
      movement: "Esplora",
      headline: "Quali alternative ci sono?",
      summary:
        "Disegno più versioni della stessa schermata. Cambio l’ordine dei contenuti, i testi dei pulsanti o il numero di passaggi.",
      designerFocus: "Confronto le varianti assegnando lo stesso compito.",
      deliverables: ["Schemi di navigazione", "Prototipi interattivi"],
      methodologies: ["Schizzi", "Wireframe", "Prototipazione"],
      iterativeLoopNote: "Se tutte le versioni creano lo stesso dubbio, rivedo il percorso.",
    },
    {
      id: "deliver",
      number: "04",
      title: "Consegna",
      diamond: "Soluzione",
      movement: "Scegli",
      headline: "Si riesce a finire senza aiuto?",
      summary:
        "Osservo le persone mentre provano il prototipo. Correggo i passaggi poco chiari e documento come si comportano i componenti.",
      designerFocus: "Controllo anche la navigazione da tastiera e il contrasto dei testi.",
      deliverables: ["Risultati dei test", "Componenti e specifiche per lo sviluppo"],
      methodologies: ["Test di usabilità", "Verifiche di accessibilità"],
      iterativeLoopNote: "Dopo una modifica, ripeto il test sul passaggio interessato.",
    },
  ],
  en: [
    {
      id: "discover",
      number: "01",
      title: "Discover",
      diamond: "Problem",
      movement: "Explore",
      headline: "Where do people get stuck?",
      summary:
        "I ask people to show me how they complete a task. I note where they hesitate, go back or look for help.",
      designerFocus: "I ask people to walk me through a recent experience.",
      deliverables: ["Interview guide", "Observation notes"],
      methodologies: ["Interviews", "Observation", "Review of similar services"],
      iterativeLoopNote: "If a step is unclear, I ask follow-up questions.",
    },
    {
      id: "define",
      number: "02",
      title: "Define",
      diamond: "Problem",
      movement: "Choose",
      headline: "What needs fixing first?",
      summary:
        "I group issues by step, look at how often they come up and identify which ones prevent people from finishing the task.",
      designerFocus: "I keep observations separate from possible explanations.",
      deliverables: ["Journey map", "Prioritized list of issues"],
      methodologies: ["Thematic analysis", "Journey mapping"],
      iterativeLoopNote: "When two accounts conflict, I check what was different in each situation.",
    },
    {
      id: "develop",
      number: "03",
      title: "Develop",
      diamond: "Solution",
      movement: "Explore",
      headline: "What else could work?",
      summary:
        "I sketch different versions of the same screen, changing the order of the content, the button labels or the number of steps.",
      designerFocus: "I compare versions by giving people the same task.",
      deliverables: ["User flows", "Interactive prototypes"],
      methodologies: ["Sketching", "Wireframing", "Prototyping"],
      iterativeLoopNote: "If every version leads to the same confusion, I revisit the flow.",
    },
    {
      id: "deliver",
      number: "04",
      title: "Deliver",
      diamond: "Solution",
      movement: "Choose",
      headline: "Can people finish on their own?",
      summary:
        "I watch people try the prototype, revise any confusing steps and document how each component behaves.",
      designerFocus: "I also check keyboard navigation and text contrast.",
      deliverables: ["Test findings", "Components and developer specifications"],
      methodologies: ["Usability testing", "Accessibility checks"],
      iterativeLoopNote: "After a change, I test the affected step again.",
    },
  ],
};

export function getDoubleDiamondPhases(
  locale: Locale = DEFAULT_LOCALE
): DiamondPhase[] {
  return phasesByLocale[locale];
}

export const doubleDiamondPhases = phasesByLocale[DEFAULT_LOCALE];
