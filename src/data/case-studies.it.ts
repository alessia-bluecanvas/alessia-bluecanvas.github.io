import type { CaseStudy } from "./case-studies";

export const caseStudiesIt: CaseStudy[] = [
  {
    slug: "fintech-mobile-experience",
    number: "01",
    title: "Vela Pay",
    subtitle: "Quanto posso spendere dopo aver pagato le tasse?",
    category: "App per freelance",
    year: "2026",
    role: "Lead UX/UI Designer",
    duration: "8 settimane",
    isDemo: true,
    problemSummary: "Per chi lavora in proprio, il saldo del conto comprende anche i soldi da mettere da parte per le tasse.",
    cardSpan: "wide",
    accentTone: "#FF4D24",
    coverMotif: "fintech",
    prototypeLink: {
      label: "Prototipo Figma interattivo",
      href: null,
    },
    overview: {
      summary: "Quando arriva un pagamento, Vela Pay mostra quanto accantonare e quanto resta disponibile.",
      deliverables: [
        "Sintesi interviste qualitative",
        "Modello mentale cash-flow & IA",
        "Wireframe mobile end-to-end",
        "UI kit mobile accessibile & design token",
      ],
      teamContext: "Progetto individuale per smartphone.",
    },
    contextAndChallenge: {
      narrative: "Il saldo cambia a ogni incasso. Tasse e spese fisse, invece, scadono in momenti diversi.",
      constraints: [
        "Leggibilità immediata mobile-first su viewport da 375 px senza nascondere cifre critiche",
        "Rigorosa conformità WCAG 2.2 AA per cifre tabellari e indicatori di stato",
        "Ridurre il gergo finanziario ansiogeno mantenendo precisione contabile",
      ],
    },
    myRole: {
      summary: "Il progetto copre la ricerca, la struttura della schermata iniziale e i test sul prototipo.",
      responsibilities: [
        "Strutturare le domande di ricerca attorno ad abitudini finanziarie e trigger emotivi",
        "Mappare i flussi chiave: incasso fattura, ripartizione fiscale e controllo autonomia mensile",
        "Progettare card modulari, cifre tabellari e stati di conferma sicuri",
        "Condurre walkthrough iterativi da schizzo a prototipo per verificare la comprensione",
      ],
    },
    research: {
      approach: "Il confronto parte da due abitudini diffuse, tenere un foglio di calcolo e spostare i risparmi su un secondo conto.",
      methods: [
        "Interviste contestuali",
        "Analisi di fogli di calcolo esistenti",
        "Benchmarking UX competitivo",
        "Audit euristico dei task flow",
      ],
      findings: [
        {
          code: "R-01",
          observation:
            "Gli utenti calcolano mentalmente due saldi ogni volta che aprono la banca: il saldo totale e i soldi 'davvero' spendibili.",
          source: "Pattern da walkthrough comportamentale",
        },
        {
          code: "R-02",
          observation:
            "I trasferimenti percentuali manuali vengono rimandati nelle settimane intense, accumulando stress a fine trimestre.",
          source: "Log degli attriti di routine",
        },
        {
          code: "R-03",
          observation:
            "I grafici a linee densi su schermi piccoli vengono saltati in favore di indicazioni testuali chiare sui mesi di autonomia.",
          source: "Verifica di comprensione",
        },
      ],
    },
    keyInsights: [
      {
        id: "ins-01",
        tag: "Modello Mentale",
        title: "Un solo saldo principale crea falsa sicurezza",
        finding:
          "Mostrare i fondi totali prima di sottrarre gli impegni fiscali costringe a continui calcoli mentali.",
        implication:
          "Elevare 'Disponibile da spendere' come cifra primaria, con le riserve visibili subito sotto.",
      },
      {
        id: "ins-02",
        tag: "Fiducia nell'Automazione",
        title: "L'automazione richiede anteprime trasparenti",
        finding:
          "Gli utenti desiderano ripartizioni fiscali automatiche, ma diffidano di regole opache che spostano denaro in silenzio.",
        implication:
          "Offrire una scheda di anteprima one-tap con percentuali modificabili prima che i fondi vengano accantonati.",
      },
      {
        id: "ins-03",
        tag: "Calma Visiva",
        title: "I badge di allarme rossi amplificano l'ansia economica",
        finding:
          "Segnali aggressivi su normali oscillazioni di cassa spingono gli utenti a evitare di aprire l'app.",
        implication:
          "Riservare l'accento vermiglio alle scadenze realmente urgenti; usare gerarchia monocromatica neutra per la pianificazione.",
      },
    ],
    problemDefinition: {
      statement:
        "I freelance hanno bisogno di un modo trasparente e immediato per distinguere il reddito spendibile dagli accantonamenti fiscali e di studio nel momento stesso in cui ricevono un pagamento.",
      howMightWe: [
        "Come rendere inequivocabile il saldo 'davvero spendibile' entro due secondi dall'apertura dell'app?",
        "Come automatizzare l'accantonamento fiscale mantenendo pieno controllo umano?",
        "Come visualizzare l'autonomia finanziaria variabile senza sovraccaricare gli schermi mobile?",
      ],
    },
    userJourney: [
      {
        stage: "01. Fattura pagata",
        userAction: "Riceve la notifica bancaria per un pagamento cliente.",
        painPoint: "Incertezza su quanto mettere da parte per le imposte.",
        opportunity:
          "Attivare un'anteprima immediata di ripartizione dalla notifica stessa.",
      },
      {
        stage: "02. Ripartizione",
        userAction: "Controlla le quote automatiche per tasse, risparmi e costi.",
        painPoint: "I bonifici interni tradizionali richiedono oltre 6 tocchi ripetitivi.",
        opportunity:
          "Confermare o ritoccare le percentuali con un singolo gesto reversibile.",
      },
      {
        stage: "03. Spesa quotidiana",
        userAction: "Verifica il budget prima di un acquisto.",
        painPoint: "Il saldo totale sovrastima il reale potere d'acquisto.",
        opportunity:
          "Mostrare 'Disponibile da spendere' in primo piano con chiarezza tabellare.",
      },
      {
        stage: "04. Trimestre fiscale",
        userAction: "Prepara il versamento trimestrale per il commercialista.",
        painPoint: "Rincorrere PDF e movimenti mescolati con spese personali.",
        opportunity:
          "Esportare un riepilogo pulito con liquidità già accantonata.",
      },
    ],
    ideation: {
      summary: "Tra tre versioni della schermata iniziale, quella scelta mostra prima la cifra disponibile e poi le riserve.",
      explorations: [
        {
          label: "Direzione A — Dashboard con grafici ad anello",
          decision: "Discarded",
          rationale:
            "I donut chart appesantivano lo schermo e rallentavano il confronto tra importi precisi su mobile.",
        },
        {
          label: "Direzione B — Registro ripartito a livelli",
          decision: "Selected",
          rationale:
            "Una barra proporzionale orizzontale con cifre tabellari comunicava subito Disponibile vs. Riservato.",
        },
        {
          label: "Direzione C — Feed conversazionale",
          decision: "Merged",
          rationale:
            "Integrato il linguaggio naturale sull'autonomia ('3,4 mesi coperti') nell'header strutturato della Direzione B.",
        },
      ],
    },
    wireframes: {
      summary: "Una sola schermata di conferma riunisce i sei passaggi iniziali.",
      comparison: {
        title: "Flusso di incasso e accantonamento fiscale",
        beforeLabel: "Prima — Pattern bancario frammentato",
        afterLabel: "Dopo — Scheda unificata di anteprima ripartizione",
        beforePoints: [
          "Un unico saldo aggregato nasconde le passività fiscali",
          "Richiede calcolatrice esterna per determinare le percentuali",
          "Trasferimenti manuali separati verso sottoconti secondari",
        ],
        afterPoints: [
          "Disponibile da spendere in primo piano con totale secondario sotto",
          "Ripartizione proporzionale pre-calcolata modificabile con stepper tattili",
          "Conferma in un solo passaggio con cronologia completa e annullamento",
        ],
        rationale:
          "Spostare il calcolo nel momento dell'incasso previene accumuli di debito senza togliere controllo all'utente.",
      },
    },
    visualDesign: {
      summary: "Le cifre hanno la stessa larghezza, così gli importi si possono confrontare in colonna.",
      principles: [
        "Cifre tabellari (`font-variant-numeric: tabular-nums`) su ogni saldo e riga movimento",
        "Contrasto tipografico netto tra stati Spendibile, Riservato e In attesa",
        "Target touch generosi da 48 px per tutti i controlli di ripartizione e conferma",
      ],
      mockupType: "mobile",
      screenLabels: [
        "Home Disponibile da spendere",
        "Ripartizione istantanea fattura",
        "Panoramica autonomia trimestrale",
      ],
    },
    designSystem: {
      summary: "Colori e stili numerici sono condivisi tra schede, finestre e messaggi.",
      tokens: [
        { name: "--surface-paper", value: "#F4F3EE", usage: "Sfondo mobile primario", swatch: "#F4F3EE" },
        { name: "--ink-primary", value: "#151515", usage: "Saldi, titoli, azioni chiave", swatch: "#151515" },
        { name: "--ink-muted", value: "#595954", usage: "Etichette secondarie & date", swatch: "#595954" },
        { name: "--accent-action", value: "#FF4D24", usage: "Indicatore ripartizione attiva", swatch: "#FF4D24" },
      ],
      components: [
        "Header saldo con barra proporzionale",
        "Riga stepper editabile per quote",
        "Riga transazione (importo tabellare + tag categoria)",
        "Bottom sheet di conferma reversibile",
      ],
    },
    testingAndIteration: {
      summary: "Dai test sul prototipo emerge un dubbio. È possibile recuperare i soldi accantonati?",
      iterations: [
        {
          round: "Iterazione 01",
          issueFound:
            "Gli utenti temevano che i fondi tasse fossero congelati dalla banca.",
          changeMade:
            "Rinominato 'Tasse bloccate' in 'Riserva fiscale (Accessibile)' aggiungendo un richiamo chiaro al trasferimento inverso.",
        },
        {
          round: "Iterazione 02",
          issueFound:
            "Le piccole etichette percentuali vicino alle barre avevano contrasto al limite.",
          changeMade:
            "Aumentato il corpo monospaziato a 13 px e scurito il token secondario per superare agevolmente WCAG AA.",
        },
      ],
    },
    finalSolution: {
      summary: "Prima di confermare la ripartizione, si possono modificare le percentuali e vedere il nuovo saldo.",
      highlights: [
        "Lettura immediata del saldo realmente spendibile in due secondi",
        "Anteprima trasparente della ripartizione fiscale su ogni pagamento in entrata",
        "Gerarchia monocromatica verificata WCAG, priva di gamification superflua",
      ],
      gallery: [
        {
          id: "vela-1",
          title: "Architettura dell'informazione & Modello a riserve",
          caption:
            "Mappatura degli incassi direttamente in Disponibile, Riserva fiscale e Autonomia di studio.",
          aspect: "wide",
          motif: "architecture",
        },
        {
          id: "vela-2",
          title: "Micro-flusso di conferma ripartizione",
          caption:
            "Regolazione inline delle quote senza uscire dal contesto della notifica.",
          aspect: "square",
          motif: "mobile",
        },
        {
          id: "vela-3",
          title: "Tipografia tabellare & Token contabili",
          caption:
            "Allineamento numerico coerente tra saldi, date e percentuali.",
          aspect: "square",
          motif: "tokens",
        },
      ],
    },
    outcomesAndLearnings: {
      qualitativeOutcomes: [
        "La schermata iniziale separa la cifra spendibile dai soldi accantonati.",
      ],
      learnings: [
        "La parola “bloccato” fa pensare che la somma non sia più disponibile. “Accantonato” descrive meglio cosa succede.",
      ],
    },
  },
  {
    slug: "healthcare-service-redesign",
    number: "02",
    title: "CuraLink",
    subtitle: "Prenotare una visita specialistica in quattro passaggi.",
    category: "Prenotazioni sanitarie",
    year: "2025",
    role: "UX Researcher & Product Designer",
    duration: "10 settimane",
    isDemo: true,
    problemSummary: "Per vedere le date disponibili, i pazienti devono prima interpretare i codici dell’impegnativa.",
    cardSpan: "standard",
    accentTone: "#151515",
    coverMotif: "healthcare",
    prototypeLink: {
      label: "Service blueprint & flusso navigabile",
      href: null,
    },
    overview: {
      summary: "CuraLink permette di cercare una sede e prenotare una visita per sé o per un familiare, da telefono o computer.",
      deliverables: [
        "Service blueprint tra touchpoint digitali e sportello",
        "Architettura form accessibile WCAG 2.2 AA",
        "Flusso di prenotazione progressivo & checklist pre-visita",
        "Linee guida di linguaggio chiaro",
      ],
      teamContext: "Servizio ambulatoriale online e allo sportello.",
    },
    contextAndChallenge: {
      narrative: "Il portale chiede di scegliere un reparto anche a chi conosce solo il nome della visita.",
      constraints: [
        "Utilizzabile senza sforzo da tastiera, screen reader e con zoom browser al 200%",
        "Alto impatto emotivo: errori e stati ambigui generano ansia concreta",
        "Supportare sia pazienti diretti sia familiari che prenotano per conto di terzi",
      ],
    },
    myRole: {
      summary: "Il lavoro riguarda la sequenza dei passaggi, l’accessibilità e la riscrittura dei testi.",
      responsibilities: [
        "Analizzare i percorsi di prenotazione esistenti per carico cognitivo e barriere WCAG",
        "Riprogettare la validazione multi-step con indicazioni chiare di recupero errore",
        "Creare una scheda pre-visita con documenti richiesti, digiuno e trasporti",
        "Progettare calendari ad alto contrasto con target ampi e leggibili",
      ],
    },
    research: {
      approach: "L’analisi individua i passaggi in cui è più facile commettere errori e verifica i requisiti WCAG 2.2 AA.",
      methods: [
        "Audit euristico di accessibilità",
        "Mappatura scenari caregiver",
        "Analisi di leggibilità dei testi",
        "Tassonomia degli stati di errore",
      ],
      findings: [
        {
          code: "H-01",
          observation:
            "Gli utenti abbandonano i moduli quando la formattazione del codice ricetta fallisce senza spiegare quali cifre servano.",
          source: "Audit attriti nei form",
        },
        {
          code: "H-02",
          observation:
            "I calendari nascondono le prime date libere dietro mesi vuoti, costringendo a ripetuti clic manuali.",
          source: "Analisi interazione calendario",
        },
        {
          code: "H-03",
          observation:
            "Le schermate di conferma raramente spiegano come prepararsi alla visita, generando telefonate allo sportello.",
          source: "Analisi touchpoint di servizio",
        },
      ],
    },
    keyInsights: [
      {
        id: "hc-01",
        tag: "Progressive Disclosure",
        title: "Una decisione chiara per step abbatte gli errori",
        finding:
          "Separare scelta della prestazione, scoperta della data e dati del paziente evita il sovraccarico visivo.",
        implication:
          "Sostituire moduli monolitici da 18 campi con un percorso guidato in 4 fasi con riepilogo modificabile.",
      },
      {
        id: "hc-02",
        tag: "Scoperta Date",
        title: "Mostrare subito la prima disponibilità utile",
        finding:
          "Settimane vuote costringono a ricerche frustranti quando si desidera semplicemente il primo slot disponibile.",
        implication:
          "Affiancare al calendario accessibile una fascia 'Prime disponibilità utili' selezionabile in un tocco.",
      },
      {
        id: "hc-03",
        tag: "Continuità di Cura",
        title: "Il percorso prosegue dopo la conferma",
        finding:
          "Sapere quali documenti portare conta quanto bloccare l'orario.",
        implication:
          "Generare subito una scheda pre-visita stampabile e condivisibile al termine della prenotazione.",
      },
    ],
    problemDefinition: {
      statement:
        "Pazienti e caregiver hanno bisogno di un percorso di prenotazione calmo e accessibile che traduca i requisiti clinici in passi chiari e confermi con semplicità come prepararsi alla visita.",
      howMightWe: [
        "Come aiutare i pazienti ad abbinare la ricetta alla visita corretta senza gergo medico?",
        "Come rendere rapida la scelta della data per utenti da tastiera e screen reader?",
        "Come garantire che il paziente arrivi preparato senza dover chiamare l'accettazione?",
      ],
    },
    userJourney: [
      {
        stage: "01. Inserimento ricetta",
        userAction: "Inserisce il motivo della visita o il codice impegnativa.",
        painPoint: "Errori di formato criptici senza guida visiva.",
        opportunity:
          "Mostrare una guida illustrata sul codice ricetta con input flessibile.",
      },
      {
        stage: "02. Sede e orario",
        userAction: "Confronta distanza e prime date disponibili.",
        painPoint: "Scorrere tre mesi vuoti sul calendario.",
        opportunity:
          "Evidenziare subito i primi slot liberi con indicazioni di raggiungibilità.",
      },
      {
        stage: "03. Dati paziente",
        userAction: "Conferma i contatti o prenota per un familiare.",
        painPoint: "Incertezza su quale numero riceverà i promemoria.",
        opportunity:
          "Selettore esplicito 'Per me / Per un familiare' con instradamento chiaro degli SMS.",
      },
      {
        stage: "04. Preparazione",
        userAction: "Consulta conferma e istruzioni pre-visita.",
        painPoint: "Regole di preparazione sepolte in allegati PDF.",
        opportunity:
          "Checklist strutturata con stampa in un clic ed esportazione in calendario.",
      },
    ],
    ideation: {
      summary: "Una lista permette di confrontare le sedi anche senza consultare la mappa.",
      explorations: [
        {
          label: "Ricerca cliniche basata su mappa",
          decision: "Discarded",
          rationale:
            "I cluster di pin creavano trappole da tastiera e nascondevano i tempi di attesa.",
        },
        {
          label: "Lista prime disponibilità + mappa opzionale",
          decision: "Selected",
          rationale:
            "Prioritizza disponibilità e accessibilità mantenendo chiara la posizione.",
        },
        {
          label: "Barra riepilogo persistente",
          decision: "Selected",
          rationale:
            "Rassicura l'utente a ogni step su ciò che ha selezionato prima della conferma finale.",
        },
      ],
    },
    wireframes: {
      summary: "I wireframe mostrano campi obbligatori, messaggi di errore e ordine di navigazione da tastiera.",
      comparison: {
        title: "Scoperta degli slot di appuntamento",
        beforeLabel: "Prima — Griglia mensile vuota",
        afterLabel: "Dopo — Acceleratore prime disponibilità + griglia semantica",
        beforePoints: [
          "Si apre sul mese corrente anche con zero disponibilità",
          "Solo puntini colorati distinguono date libere e occupate",
          "Indirizzo della sede nascosto fino alla schermata finale",
        ],
        afterPoints: [
          "Salta automaticamente alla prima settimana libera con 3 card rapide",
          "Disponibilità codificata tramite forma, bordo ed etichette ARIA esplicite",
          "Sede, accessibilità trasporti e note pre-visita visibili subito",
        ],
        rationale:
          "Eliminare clic a vuoto sul calendario rispetta il tempo del paziente e garantisce chiarezza non dipendente dal solo colore.",
      },
    },
    visualDesign: {
      summary: "Testi a contrasto elevato e separatori distinguono le sezioni anche con lo zoom al 200%.",
      principles: [
        "Corpo minimo di 16 px e interlinea ampia (1,6) su tutte le istruzioni cliniche",
        "Anelli di focus ben visibili (`2px solid #FF4D24` con offset) su ogni controllo",
        "Nessun affidamento esclusivo al colore per disponibilità o errori di validazione",
      ],
      mockupType: "both",
      screenLabels: [
        "Stepper guidato & Abbina ricetta",
        "Selettore slot accessibile",
        "Riepilogo pre-visita stampabile",
      ],
    },
    designSystem: {
      summary: "La libreria comprende moduli, avvisi e riepiloghi stampabili.",
      tokens: [
        { name: "--hc-canvas", value: "#F4F3EE", usage: "Sfondo carta caldo anti-abbagliamento", swatch: "#F4F3EE" },
        { name: "--hc-ink", value: "#151515", usage: "Istruzioni cliniche primarie (16,5:1)", swatch: "#151515" },
        { name: "--hc-focus", value: "#FF4D24", usage: "Focus tastiera & indicatore step", swatch: "#FF4D24" },
        { name: "--hc-border", value: "#D8D7D1", usage: "Separatori sottili di campi e card", swatch: "#D8D7D1" },
      ],
      components: [
        "Stepper accessibile con icone di stato completato",
        "Riepilogo errori inline + suggerimento di correzione",
        "Gruppo radio card per selezione orario",
        "Modulo checklist pre-visita",
      ],
    },
    testingAndIteration: {
      summary: "I test riguardano la tastiera, lo zoom e le prenotazioni per conto di altre persone.",
      iterations: [
        {
          round: "Iterazione 01",
          issueFound:
            "I caregiver esitavano davanti al campo 'Il tuo numero di telefono'.",
          changeMade:
            "Separati 'Dati del paziente' da 'Chi deve ricevere i promemoria SMS?' con microcopy trasparente.",
        },
        {
          round: "Iterazione 02",
          issueFound:
            "I pulsanti data risultavano stretti su schermi da 390 px.",
          changeMade:
            "Passaggio su mobile a card impilate alte 52 px con chiara gerarchia giorno + orario.",
        },
      ],
    },
    finalSolution: {
      summary: "Al termine della prenotazione si possono controllare i dati e stampare le istruzioni per la visita.",
      highlights: [
        "Piena operabilità da tastiera e screen reader su calendario e stepper",
        "Guida in linguaggio semplice per ricette e supporto ai caregiver",
        "Checklist pre-visita concreta e stampabile dopo la conferma",
      ],
      gallery: [
        {
          id: "hc-g1",
          title: "Service Blueprint & Touchpoint",
          caption:
            "Allineamento tra schermate di prenotazione digitale e passaggio allo sportello.",
          aspect: "wide",
          motif: "flow",
        },
        {
          id: "hc-g2",
          title: "Card selezione slot su mobile",
          caption:
            "Aree touch generose con stati di disponibilità inequivocabili.",
          aspect: "square",
          motif: "mobile",
        },
        {
          id: "hc-g3",
          title: "Colonna riepilogo desktop",
          caption:
            "Panoramica persistente della prenotazione che evita sorprese alla conferma.",
          aspect: "square",
          motif: "desktop",
        },
      ],
    },
    outcomesAndLearnings: {
      qualitativeOutcomes: [
        "Il riepilogo raccoglie data, sede e documenti da portare alla visita.",
      ],
      learnings: [
        "Un esempio accanto al campo aiuta a trovare il codice giusto sull’impegnativa.",
      ],
    },
  },
  {
    slug: "ecommerce-design-system",
    number: "03",
    title: "Atelier Forma",
    subtitle: "Un catalogo online per più marchi.",
    category: "Design system per e-commerce",
    year: "2025",
    role: "Design Systems Lead",
    duration: "12 settimane",
    isDemo: true,
    problemSummary: "Prezzi, filtri e pulsanti di acquisto cambiano da un marchio all’altro e tra telefono e computer.",
    cardSpan: "standard",
    accentTone: "#FF4D24",
    coverMotif: "ecommerce",
    prototypeLink: {
      label: "Libreria token & specifiche componenti",
      href: null,
    },
    overview: {
      summary: "Atelier Forma raccoglie in un’unica libreria i componenti del catalogo, del carrello e del pagamento.",
      deliverables: [
        "Tassonomia token multilivello (Primitivi → Semantici → Componenti)",
        "42 componenti Figma responsive documentati",
        "Architettura griglia prodotto, drawer filtri e carrello",
        "Linee guida di contribuzione e governance",
      ],
      teamContext: "Catalogo e acquisti su desktop e mobile.",
    },
    contextAndChallenge: {
      narrative: "Le foto delle collezioni occupano gran parte della pagina e rendono difficile trovare il pulsante di acquisto.",
      constraints: [
        "Sostenere sia lo storytelling editoriale ricco di immagini sia il filtraggio denso del catalogo",
        "Mantenere nomi di token rigorosamente semantici affinché le campagne stagionali non compromettano il contrasto",
        "Eliminare implementazioni duplicate di pulsanti, badge e righe prezzo tra team",
      ],
    },
    myRole: {
      summary: "Il lavoro parte dal confronto delle schermate esistenti e arriva alla documentazione dei componenti in Figma.",
      responsibilities: [
        "Inventario dell'interfaccia su PLP, PDP, ricerca e checkout",
        "Definizione scala di spaziatura, scala tipografica e coppie cromatiche verificate",
        "Progettazione di varianti Product Card adattive tra contesti editoriali e acquisto rapido",
        "Allineamento con le convenzioni frontend (CSS custom properties & pattern ARIA)",
      ],
    },
    research: {
      approach: "Il confronto tra file di design e pagine online evidenzia dove le versioni si discostano.",
      methods: [
        "Audit inventario componenti",
        "Mappatura token design-codice",
        "Euristiche di usabilità checkout",
        "Stress-test sui breakpoint responsive",
      ],
      findings: [
        {
          code: "DS-01",
          observation:
            "Sette altezze di pulsante leggermente diverse e quattro raggi di curvatura coesistevano nello stesso funnel d'acquisto.",
          source: "Inventario interfaccia",
        },
        {
          code: "DS-02",
          observation:
            "Gli overlay promozionali posizionavano testo direttamente sopra fotografie imprevedibili, fallendo i controlli di contrasto.",
          source: "Revisione QA visivo",
        },
        {
          code: "DS-03",
          observation:
            "Mancavano regole condivise su come i cataloghi desktop a 4 colonne dovessero adattarsi ai tablet da 768 px.",
          source: "Critica di handoff",
        },
      ],
    },
    keyInsights: [
      {
        id: "ec-01",
        tag: "Disciplina dei Token",
        title: "I token semantici proteggono l'identità senza rompere il contrasto",
        finding:
          "Codici esadecimali copiati manualmente nei file rendono fragili gli aggiornamenti di tema.",
        implication:
          "Collegare ogni componente a token semantici di superficie, inchiostro, bordo e accento.",
      },
      {
        id: "ec-02",
        tag: "Editoriale + Utilità",
        title: "Separare immagini e metadati garantisce leggibilità",
        finding:
          "Collocare prezzi e titoli sotto cornici pulite evita cali di contrasto sui capi chiari.",
        implication:
          "Usare cornici architettoniche sottili con piè di pagina tipografico dedicato sotto ogni foto prodotto.",
      },
      {
        id: "ec-03",
        tag: "Movimento Prevedibile",
        title: "Feedback di stato sobri battono animazioni invasive all'hover",
        finding:
          "Zoom aggressivi e badge ballerini distraggono chi confronta taglie e prezzi.",
        implication:
          "Limitare il movimento delle card a uno scale controllato di 220 ms (1,03x) e netti accenti su freccia e sottolineatura.",
      },
    ],
    problemDefinition: {
      statement:
        "I team retail di design e sviluppo necessitano di un sistema di componenti tokenizzato e condiviso che custodisca la raffinatezza editoriale mantenendo navigazione e checkout immediati.",
      howMightWe: [
        "Come unire storytelling da lookbook e utilità di catalogo dentro una sola griglia tipografica?",
        "Come rendere i nomi dei token subito leggibili sia per i designer sia per i frontend engineer?",
        "Come garantire per default contrasto e target touch minimi all'interno di ogni componente?",
      ],
    },
    userJourney: [
      {
        stage: "01. Ingresso editoriale",
        userAction: "Esplora il racconto di campagna stagionale.",
        painPoint: "Impossibile passare dalla foto editoriale alle specifiche del prodotto.",
        opportunity:
          "Richiami numerati in indice collegati fluidamente ai drawer PDP.",
      },
      {
        stage: "02. Filtri catalogo",
        userAction: "Filtra per materiale, taglia e disponibilità.",
        painPoint: "I filtri attivi spariscono durante lo scroll su mobile.",
        opportunity:
          "Barra sticky dei filtri attivi con rimozione in un singolo tocco.",
      },
      {
        stage: "03. Scheda prodotto",
        userAction: "Esamina misure, materiali e guida taglie.",
        painPoint: "Informazioni chiave sepolte in paragrafi non formattati.",
        opportunity:
          "Tabella specifiche monospaziata abbinata a selettori taglia tattili.",
      },
      {
        stage: "04. Carrello e checkout",
        userAction: "Rivede il drawer carrello e procede al pagamento.",
        painPoint: "Spese di spedizione impreviste solo all'ultima schermata.",
        opportunity:
          "Riepilogo trasparente dei costi già nel drawer laterale del carrello.",
      },
    ],
    ideation: {
      summary: "Le prove mettono a confronto schede prodotto con quantità diverse di informazioni.",
      explorations: [
        {
          label: "Card prodotto con testo in sovrimpressione",
          decision: "Discarded",
          rationale:
            "Falliva il contrasto sulle foto chiare e disturbava la silhouette dell'oggetto.",
        },
        {
          label: "Card architettoniche a filo sottile",
          decision: "Selected",
          rationale:
            "Mantiene la fotografia pura dando respiro a titolo, materiale e prezzo tabellare.",
        },
        {
          label: "Naming piatto a singolo livello",
          decision: "Discarded",
          rationale:
            "Nomi legati al colore letterale impedivano temi futuri senza riscrivere codice.",
        },
      ],
    },
    wireframes: {
      summary: "I wireframe mostrano come cambiano le colonne e la barra di navigazione a 390, 768 e 1440 pixel.",
      comparison: {
        title: "Card di catalogo e architettura filtri",
        beforeLabel: "Prima — Componenti catalogo improvvisati",
        afterLabel: "Dopo — Griglia tokenizzata e card a filo sottile",
        beforePoints: [
          "Proporzioni immagine incoerenti che spezzavano le righe",
          "Badge a basso contrasto sovrapposti alla fotografia",
          "Nessun pattern di focus tastiera condiviso tra i filtri",
        ],
        afterPoints: [
          "Rapporto editoriale bloccato 4:5 con ritmo di griglia prevedibile",
          "Barra metadati dedicata con contrasto AA garantito",
          "Anello di focus unificato e controlli semantici su tutti i drawer",
        ],
        rationale:
          "Un ritmo spaziale prevedibile lascia alla fotografia il peso emotivo, mentre i controlli restano discreti e affidabili.",
      },
    },
    visualDesign: {
      summary: "I titoli usano Space Grotesk. Prezzi e codici prodotto usano IBM Plex Mono.",
      principles: [
        "Bordi sottili da 1 px (`#D8D7D1`) al posto di ombre invadenti",
        "Raggio intenzionale di 2 px per precisione architettonica",
        "Unico accento vermiglio riservato allo stato attivo, avvisi stock e CTA primaria",
      ],
      mockupType: "desktop",
      screenLabels: [
        "Matrice architettura token",
        "Griglia catalogo editoriale",
        "Vista specifiche scheda prodotto",
      ],
    },
    designSystem: {
      summary: "A ogni variabile di Figma corrisponde una proprietà CSS.",
      tokens: [
        { name: "--af-bg-canvas", value: "#F4F3EE", usage: "Sfondo editoriale storefront", swatch: "#F4F3EE" },
        { name: "--af-text-primary", value: "#151515", usage: "Titoli prodotto e prezzi", swatch: "#151515" },
        { name: "--af-border-subtle", value: "#D8D7D1", usage: "Linee di griglia e tabelle", swatch: "#D8D7D1" },
        { name: "--af-accent-cta", value: "#FF4D24", usage: "Variante attiva & evidenza carrello", swatch: "#FF4D24" },
      ],
      components: [
        "Card prodotto editoriale (4:5 + slot aggiunta rapida)",
        "Matrice radio accessibile per selezione taglia",
        "Drawer carrello laterale con gestione focus",
        "Accordion filtri con chip attivi",
      ],
    },
    testingAndIteration: {
      summary: "Le prove includono titoli lunghi in più lingue, prodotti esauriti e schermi stretti.",
      iterations: [
        {
          round: "Iterazione 01",
          issueFound:
            "I nomi prodotto lunghi andavano a capo in modo sbilanciato accanto al prezzo.",
          changeMade:
            "Prezzo ancorato a una colonna tabellare dedicata allineata a destra con limite pulito a due righe per il titolo.",
        },
        {
          round: "Iterazione 02",
          issueFound:
            "I pulsanti di aggiunta rapida dipendevano dall'hover su desktop, penalizzando il touch.",
          changeMade:
            "Resa l'aggiunta rapida accessibile da focus tastiera e tramite trigger essenziale persistente su touch.",
        },
      ],
    },
    finalSolution: {
      summary: "I marchi possono cambiare immagini e colori mantenendo nella stessa posizione prezzi, filtri e pulsanti.",
      highlights: [
        "Corrispondenza 1:1 tra variabili Figma e CSS per un handoff fluido",
        "Regole di layout responsive a 12 colonne coerenti da 320 px a 1920 px",
        "Tipografia verificata per contrasto e flussi d'acquisto operabili da tastiera",
      ],
      gallery: [
        {
          id: "ec-g1",
          title: "Gerarchia e scala dei token",
          caption:
            "Livelli primitivi, semantici e di componente mappati su variabili CSS.",
          aspect: "wide",
          motif: "tokens",
        },
        {
          id: "ec-g2",
          title: "Regole di griglia responsive",
          caption:
            "Transizioni adattive a 2, 3 e 4 colonne senza deriva visiva.",
          aspect: "square",
          motif: "wireframe",
        },
        {
          id: "ec-g3",
          title: "Tabella specifiche PDP",
          caption:
            "Specifiche monospaziate editoriali per dimensioni, cura e materiali.",
          aspect: "square",
          motif: "desktop",
        },
      ],
    },
    outcomesAndLearnings: {
      qualitativeOutcomes: [
        "Catalogo e carrello usano gli stessi componenti per prezzi e disponibilità.",
      ],
      learnings: [
        "Per documentare una scheda prodotto servono anche esempi con titoli lunghi e articoli esauriti.",
      ],
    },
  },
  {
    slug: "digital-product-dashboard",
    number: "04",
    title: "Helios Ops",
    subtitle: "Quali anomalie della rete richiedono un intervento immediato?",
    category: "Monitoraggio energetico",
    year: "2024",
    role: "Senior UX/UI Designer",
    duration: "9 settimane",
    isDemo: true,
    problemSummary: "Con 24 grafici sullo schermo, è difficile distinguere un guasto da una variazione normale.",
    cardSpan: "wide",
    accentTone: "#151515",
    coverMotif: "dashboard",
    prototypeLink: {
      label: "Workspace interattivo di triage",
      href: null,
    },
    overview: {
      summary: "Helios Ops ordina gli avvisi per gravità e mostra i dati di ogni impianto a fianco della lista.",
      deliverables: [
        "Task analysis degli analisti & flusso di triage",
        "Architettura di densità informativa e gerarchia",
        "Grammatica personalizzata di data visualization e tabelle",
        "Pattern di ispezione e comando keyboard-first",
      ],
      teamContext: "Pannello di controllo per operatori di rete.",
    },
    contextAndChallenge: {
      narrative: "Durante un guasto, passare da un grafico all’altro fa perdere di vista gli altri allarmi.",
      constraints: [
        "Sostenere turni di monitoraggio di 8 ore senza affaticamento visivo",
        "Alta densità informativa su schermi da 1440 px+ restando ispezionabile su tablet da 768 px",
        "Differenziazione sicura anche per daltonismo tra stati nominali, di attenzione e critici",
      ],
    },
    myRole: {
      summary: "Il progetto definisce le priorità degli avvisi, le regole dei grafici e il pannello dei dettagli.",
      responsibilities: [
        "Mappare la sequenza di risposta agli incidenti dall'allerta iniziale al log di causa radice",
        "Sostituire indicatori radiali decorativi con sparkline ad alta precisione e fasce di soglia",
        "Progettare un drawer contestuale affinché gli analisti non perdano mai il contesto tra pagine",
        "Impostare uno stile dati monocromatico con marcatori vermiglio riservati alle sole anomalie",
      ],
    },
    research: {
      approach: "L’analisi segue gli operatori dal primo avviso alla verifica dei dati dell’impianto.",
      methods: [
        "Cognitive task analysis",
        "Audit data-ink ratio",
        "Mappatura dell'alert fatigue",
        "Benchmark di scansione tabellare",
      ],
      findings: [
        {
          code: "OP-01",
          observation:
            "Gli analisti impiegano gran parte dei primi due minuti semplicemente per capire quali siti siano sani e quali degradati.",
          source: "Analisi flusso di triage",
        },
        {
          code: "OP-02",
          observation:
            "Aprire il dettaglio di un nodo in una nuova scheda spezza la memoria spaziale degli allarmi vicini.",
          source: "Revisione attriti di navigazione",
        },
        {
          code: "OP-03",
          observation:
            "Palette arcobaleno rendono illeggibili i confronti multi-serie per utenti con deuteranopia.",
          source: "Audit accessibilità",
        },
      ],
    },
    keyInsights: [
      {
        id: "op-01",
        tag: "Design per Eccezioni",
        title: "Silenziare gli stati sani fa emergere subito le anomalie",
        finding:
          "Badge verdi su 40 nodi nominali creano disordine anziché rassicurazione.",
        implication:
          "Mostrare i parametri nominali in inchiostro neutro; riservare il vermiglio ad alto contrasto esclusivamente ai superamenti di soglia.",
      },
      {
        id: "op-02",
        tag: "Ispezione Contestuale",
        title: "Mantenere viva la panoramica mentre si ispeziona il dettaglio",
        finding:
          "Le transizioni a pagina intera costringono a tornare continuamente indietro durante incidenti multi-nodo.",
        implication:
          "Introdurre un pannello laterale di ispezione navigabile da tastiera accanto alla coda live delle anomalie.",
      },
      {
        id: "op-03",
        tag: "Grammatica dei Dati",
        title: "Le fasce di soglia valgono più dei numeri isolati",
        finding:
          "Un valore grezzo come '84,2 MW' dice poco senza il proprio intervallo operativo atteso.",
        implication:
          "Affiancare a ogni metrica tabellare una sparkline compatta con banda nominale e picco attuale.",
      },
    ],
    problemDefinition: {
      statement:
        "I team operativi hanno bisogno di un'interfaccia di monitoraggio guidata dalle eccezioni che elimini il rumore di routine e guidi un'analisi rapida e contestuale delle cause.",
      howMightWe: [
        "Come comunicare la salute complessiva del sistema in una singola fascia header calma?",
        "Come permettere di ispezionare la telemetria di un nodo senza perdere posizione nella coda?",
        "Come rendere leggibili gli stati senza affidarsi solo alla distinzione rosso/verde?",
      ],
    },
    userJourney: [
      {
        stage: "01. Cambio turno",
        userAction: "Verifica lo stato della flotta all'inizio del turno.",
        painPoint: "Decine di widget di pari rilevanza nascondono gli incidenti aperti.",
        opportunity:
          "Header sobrio che sintetizza eccezioni attive rispetto ai nodi nominali.",
      },
      {
        stage: "02. Triage anomalie",
        userAction: "Identifica l'allarme che richiede azione immediata.",
        painPoint: "Le severità appaiono visivamente troppo simili in tabelle lunghe.",
        opportunity:
          "Glifi geometrici distinti per severità (triangolo, rombo, punto) + marcatore vermiglio.",
      },
      {
        stage: "03. Analisi profonda",
        userAction: "Esamina il picco temporale e i log di manutenzione recenti.",
        painPoint: "Cambiare pagina fa perdere il punto nella coda.",
        opportunity:
          "Drawer split-pane con avanzamento righe da tastiera (j/k).",
      },
      {
        stage: "04. Registro mitigazione",
        userAction: "Annota l'intervento eseguito per il turno successivo.",
        painPoint: "Note disperse in chat esterne scollegate.",
        opportunity:
          "Annotazione di turno datata inline agganciata direttamente all'evento.",
      },
    ],
    ideation: {
      summary: "Una coda di avvisi e una tabella sostituiscono la griglia di indicatori.",
      explorations: [
        {
          label: "Muro simmetrico di card KPI",
          decision: "Discarded",
          rationale:
            "Riquadri identici davano a metriche secondarie lo stesso risalto dei guasti attivi.",
        },
        {
          label: "Coda eccezioni + Inspector split-pane",
          decision: "Selected",
          rationale:
            "Rispecchia il flusso reale degli analisti: scansionare eccezioni, ispezionare contesto, registrare risoluzione.",
        },
        {
          label: "Telemetria dark-mode neon",
          decision: "Discarded",
          rationale:
            "Linee luminose al neon generavano affaticamento e contrastavano con una leggibilità editoriale calma.",
        },
      ],
    },
    wireframes: {
      summary: "I wireframe verificano la leggibilità dei codici, dei livelli di gravità e dei piccoli grafici a 1024 pixel.",
      comparison: {
        title: "Panoramica monitoraggio e triage allarmi",
        beforeLabel: "Prima — Muro uniforme di widget KPI",
        afterLabel: "Dopo — Workbench guidato dalle eccezioni",
        beforePoints: [
          "16 indicatori incorniciati in competizione tra loro per attenzione",
          "Stati codificati solo rosso/verde, inaccessibili ai daltonici",
          "Ricaricamento completo di pagina per consultare ogni log di stazione",
        ],
        afterPoints: [
          "Sistemi nominali sintetizzati con discrezione; anomalie ancorate in alto a sinistra",
          "Doppia codifica dello stato tramite forma + etichetta testuale + contrasto",
          "Ispezione immediata in split-pane che preserva la posizione di scroll",
        ],
        rationale:
          "La gerarchia visiva deve riflettere l'urgenza operativa: quando tutto grida, nulla viene ascoltato.",
      },
    },
    visualDesign: {
      summary: "I dati usano IBM Plex Mono. Il colore segnala le anomalie.",
      principles: [
        "Base monocromatica con Electric Vermilion riservato ai soli superamenti di soglia",
        "Icone di stato basate sulla forma abbinate a etichette testuali conformi WCAG",
        "Allineamento tabellare su ogni timestamp, valore di carico e delta",
      ],
      mockupType: "desktop",
      screenLabels: [
        "Panoramica coda eccezioni",
        "Inspector telemetria split-pane",
        "Grammatica sparkline con soglie",
      ],
    },
    designSystem: {
      summary: "La libreria raccoglie righe di tabella, indicatori di stato e grafici compatti.",
      tokens: [
        { name: "--ops-surface", value: "#F4F3EE", usage: "Superficie di lavoro calibrata per luce diurna", swatch: "#F4F3EE" },
        { name: "--ops-ink", value: "#151515", usage: "Serie primarie & valori telemetrici", swatch: "#151515" },
        { name: "--ops-muted", value: "#595954", usage: "Baseline nominali & tacche assi", swatch: "#595954" },
        { name: "--ops-alert", value: "#FF4D24", usage: "Marcatore anomalia attiva & banda soglia", swatch: "#FF4D24" },
      ],
      components: [
        "Badge severità a doppia codifica (Forma + Etichetta)",
        "Cella sparkline con fascia di soglia",
        "Tabella telemetrica navigabile da tastiera",
        "Inspector contestuale split-pane",
      ],
    },
    testingAndIteration: {
      summary: "I test verificano quanto è facile trovare un guasto e se si rischia di chiudere un avviso per errore.",
      iterations: [
        {
          round: "Iterazione 01",
          issueFound:
            "I timestamp monospaziati competevano visivamente con i nomi dei siti.",
          changeMade:
            "Abbassato il tono dei timestamp a contrasto secondario mantenendo in grassetto gli ID dei siti.",
        },
        {
          round: "Iterazione 02",
          issueFound:
            "Su tablet da 768 px lo split-pane comprimeva troppo le colonne della tabella.",
          changeMade:
            "Convertito l'inspector in un foglio scorrevole sotto i 1024 px con chiusura tramite tasto Escape.",
        },
      ],
    },
    finalSolution: {
      summary: "Gli operatori possono esaminare un guasto senza perdere di vista gli altri avvisi.",
      highlights: [
        "Gerarchia guidata dalle eccezioni che abbatte il rumore visivo",
        "Grammatica di data visualization accessibile per forma, colore e testo",
        "Flusso di triage in split-pane che preserva sempre il contesto",
      ],
      gallery: [
        {
          id: "op-g1",
          title: "Layout Workbench & Inspector Split-Pane",
          caption:
            "Visibilità della coda sempre attiva mentre si approfondisce la diagnostica di un nodo.",
          aspect: "wide",
          motif: "desktop",
        },
        {
          id: "op-g2",
          title: "Specifica Sparkline Data-Ink",
          caption:
            "Fasce operative inline con marcatori inequivocabili di superamento soglia.",
          aspect: "square",
          motif: "architecture",
        },
        {
          id: "op-g3",
          title: "Grammatica degli stati di allerta",
          caption:
            "Simboli di stato indipendenti dal colore verificati per l'accessibilità.",
          aspect: "square",
          motif: "tokens",
        },
      ],
    },
    outcomesAndLearnings: {
      qualitativeOutcomes: [
        "La lista degli avvisi resta visibile quando si aprono i dettagli di un impianto.",
      ],
      learnings: [
        "Una sola icona per stato lascia più spazio ai dati da confrontare.",
      ],
    },
  },
];
