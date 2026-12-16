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
      diamond: "Spazio del problema",
      movement: "Divergenza",
      headline: "Comprendere il problema prima di dare per scontata la risposta.",
      summary:
        "Aprire al massimo l'inquadratura per osservare i comportamenti reali, far emergere i vincoli nascosti e mettere in discussione il brief iniziale attraverso ricerca primaria e secondaria.",
      designerFocus:
        "I segnali si espandono in un campo aperto di osservazioni, casi limite e pattern umani emergenti.",
      deliverables: [
        "Piano di ricerca & tracce d'intervista",
        "Trascrizioni & diari comportamentali",
        "Analisi competitiva e dell'ecosistema",
      ],
      methodologies: [
        "User research",
        "Interviste",
        "Analisi competitiva",
        "Osservazione",
        "Desk research",
      ],
      iterativeLoopNote:
        "Le evidenze emerse qui rivelano spesso che il brief iniziale nasconde un collo di bottiglia più profondo.",
    },
    {
      id: "define",
      number: "02",
      title: "Definisci",
      diamond: "Spazio del problema",
      movement: "Convergenza",
      headline: "Dare una direzione nitida alla complessità.",
      summary:
        "Sintetizzare le osservazioni grezze in evidenze strutturate: raggruppare i temi, eliminare il rumore e formulare con precisione il problema prioritario da risolvere.",
      designerFocus:
        "I nodi sparsi convergono in cluster coerenti, punti di attrito prioritari e un problem statement condiviso.",
      deliverables: [
        "Sintesi per affinità & cluster tematici",
        "User journey end-to-end & mappa degli attriti",
        "Problem statement chiaro & principi progettuali",
      ],
      methodologies: [
        "Affinity mapping",
        "Personas (quando appropriate)",
        "Journey mapping",
        "Problem statement",
        "Opportunity mapping",
      ],
      iterativeLoopNote:
        "Se stakeholder o evidenze contraddicono l'ipotesi, si torna brevemente a Scopri per verificare i punti ciechi.",
    },
    {
      id: "develop",
      number: "03",
      title: "Sviluppa",
      diamond: "Spazio della soluzione",
      movement: "Divergenza",
      headline: "Esplorare più direzioni strutturali e visive.",
      summary:
        "Generare architetture di interfaccia, modelli di interazione e ipotesi visive differenti anziché fermarsi al primo layout rassicurante.",
      designerFocus:
        "Un singolo problema chiaro si dirama in wireframe comparativi, componenti modulari e prototipi verificabili.",
      deliverables: [
        "Architettura dell'informazione & task flow",
        "Esplorazioni wireframe comparative",
        "Prototipi interattivi low e mid-fidelity",
      ],
      methodologies: [
        "Ideazione",
        "Architettura dell'informazione",
        "Wireframing",
        "Prototipazione",
        "Esplorazione visiva",
      ],
      iterativeLoopNote:
        "I prototipi restano deliberatamente malleabili per scartare presto le direzioni deboli senza attaccamento ai costi sostenuti.",
    },
    {
      id: "deliver",
      number: "04",
      title: "Consegna",
      diamond: "Spazio della soluzione",
      movement: "Convergenza",
      headline: "Validare, rifinire e concretizzare con precisione.",
      summary:
        "Testare le soluzioni con utenti reali, perfezionare cura visiva e accessibilità WCAG, sistematizzare i token e collaborare a stretto contatto con lo sviluppo.",
      designerFocus:
        "Le alternative si stabilizzano in un sistema di interfaccia calmo, robusto e pronto per la produzione e le iterazioni future.",
      deliverables: [
        "Sintesi test di usabilità & rifiniture",
        "Libreria di componenti accessibile & token",
        "Specifiche annotate & handoff per sviluppatori",
      ],
      methodologies: [
        "Test di usabilità",
        "Iterazione",
        "Design system",
        "Accessibilità",
        "Developer handoff",
      ],
      iterativeLoopNote:
        "Ciò che emerge dai test rientra direttamente in Sviluppa — o persino in Scopri — ogni volta che l'uso reale sorprende il team.",
    },
  ],
  en: [
    {
      id: "discover",
      number: "01",
      title: "Discover",
      diamond: "Problem Space",
      movement: "Diverge",
      headline: "Understand the problem before assuming the answer.",
      summary:
        "Opening the frame wide to observe real behavior, uncover hidden constraints, and challenge initial briefs through primary and secondary research.",
      designerFocus:
        "Signals expand into an open field of observations, edge cases, and emerging human patterns.",
      deliverables: [
        "Research plan & discussion guides",
        "Interview transcripts & behavioral logs",
        "Competitive & ecosystem audit",
      ],
      methodologies: [
        "User research",
        "Interviews",
        "Competitor analysis",
        "Observation",
        "Desk research",
      ],
      iterativeLoopNote:
        "Findings here frequently reveal that the stated brief masks a more fundamental user bottleneck.",
    },
    {
      id: "define",
      number: "02",
      title: "Define",
      diamond: "Problem Space",
      movement: "Converge",
      headline: "Give sharp direction to complexity.",
      summary:
        "Synthesizing raw observations into structured evidence—clustering themes, pruning noise, and framing the exact problem worth solving.",
      designerFocus:
        "Scattered nodes converge into coherent clusters, prioritized friction points, and a shared problem statement.",
      deliverables: [
        "Affinity synthesis & thematic clusters",
        "End-to-end journey & friction map",
        "Clear problem statement & design principles",
      ],
      methodologies: [
        "Affinity mapping",
        "Personas (when appropriate)",
        "Journey mapping",
        "Problem statement",
        "Opportunity mapping",
      ],
      iterativeLoopNote:
        "If stakeholders or evidence contradict the hypothesis, return briefly to Discover to validate blind spots.",
    },
    {
      id: "develop",
      number: "03",
      title: "Develop",
      diamond: "Solution Space",
      movement: "Diverge",
      headline: "Explore multiple structural and visual directions.",
      summary:
        "Generating distinct interface architectures, interaction models, and visual hypotheses rather than settling on the first comfortable layout.",
      designerFocus:
        "A single clear problem branches into competing wireframes, modular components, and testable prototypes.",
      deliverables: [
        "Information architecture & task flows",
        "Comparative wireframe explorations",
        "Interactive low- and mid-fidelity prototypes",
      ],
      methodologies: [
        "Ideation",
        "Information architecture",
        "Wireframing",
        "Prototyping",
        "Design exploration",
      ],
      iterativeLoopNote:
        "Prototypes deliberately stay malleable so weak directions can be discarded early without sunk-cost bias.",
    },
    {
      id: "deliver",
      number: "04",
      title: "Deliver",
      diamond: "Solution Space",
      movement: "Converge",
      headline: "Validate, refine, and ship with precision.",
      summary:
        "Testing solutions with real users, tightening visual craft and WCAG accessibility, systematizing tokens, and partnering closely with engineering.",
      designerFocus:
        "Explorations lock into a calm, resilient interface system ready for real-world production and ongoing iteration.",
      deliverables: [
        "Usability test synthesis & refinements",
        "Accessible component library & tokens",
        "Annotated specs & developer handoff",
      ],
      methodologies: [
        "Usability testing",
        "Iteration",
        "Design system",
        "Accessibility",
        "Developer handoff",
      ],
      iterativeLoopNote:
        "Post-test learnings loop directly back into Develop—or even Discover—whenever real usage surprises the team.",
    },
  ],
};

export function getDoubleDiamondPhases(
  locale: Locale = DEFAULT_LOCALE
): DiamondPhase[] {
  return phasesByLocale[locale];
}

export const doubleDiamondPhases = phasesByLocale[DEFAULT_LOCALE];
