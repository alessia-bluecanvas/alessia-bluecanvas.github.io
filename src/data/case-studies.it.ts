import type { CaseStudy } from "./case-studies";
import { chefOS } from "./behance";

export const caseStudiesIt: CaseStudy[] = [
  {
    slug: "chef-os",
    number: "01",
    title: "Chef OS",
    subtitle:
      "Piattaforma gestionale web e mobile responsive per unificare tutti i processi operativi di una cucina professionale.",
    category: "Gestionale cucina e sala · Web & Mobile",
    year: "2026",
    role: "UX/UI Designer",
    duration: "6 mesi (Lug – Dic)",
    isDemo: false,
    behanceUrl: chefOS.href,
    problemSummary:
      "In cucina comande, food cost, HACCP e passaggi di consegne restano frammentati tra carta, Excel e WhatsApp, spezzando il ritmo durante il servizio.",
    cardSpan: "wide",
    accentTone: "#1D5BFF",
    coverMotif: "chefos",
    prototypeLink: {
      label: "Presentazione su Behance",
      href: null,
    },
    overview: {
      summary:
        "Chef OS unifica sala, cucina, magazzino e amministrazione in un unico flusso digitale web e mobile: semplifica la gestione quotidiana, automatizza i calcoli, adatta l’interfaccia ai diversi ruoli e garantisce tracciabilità HACCP.",
      deliverables: [
        "Sintesi ricerca qualitativa (interviste online) e quantitativa (survey)",
        "User Journey per fascia oraria, How Might We e User Flow per ruoli",
        "Definizione MVP per Sala, Cucina, Magazzino e Amministrazione",
        "Interfacce responsive Web & Mobile e componenti UI",
      ],
      teamContext:
        "Progetto completo end-to-end (Luglio – Dicembre): Psychology of UX Research, Ideation & Lean UX, User Interface.",
    },
    contextAndChallenge: {
      narrative:
        "Progettare l’esperienza utente e l’interfaccia di una piattaforma gestionale sia web che mobile, responsive, capace di unificare e semplificare tutti i processi operativi di una cucina professionale in un unico flusso integrato.",
      constraints: [
        "Interfaccia a prova di 'mani unte' e cali di Wi-Fi durante il servizio",
        "Curva di apprendimento quasi nulla (immediata quanto WhatsApp) per ridurre errori e tempi",
        "Esperienza adattata ai diversi ruoli: Amministratore e Operatore (Sala, Cucina, Magazzino)",
        "Tracciabilità e conformità HACCP sicura senza appesantire il lavoro quotidiano",
      ],
    },
    myRole: {
      summary:
        "Ho seguito l’intero processo di design: dalla ricerca qualitativa e quantitativa all’architettura per ruoli, fino alle schermate web e mobile.",
      responsibilities: [
        "Condurre interviste qualitative online e una survey quantitativa sui flussi operativi in cucina",
        "Mappare la User Journey reale lungo l’intero turno: dal Pre-Servizio (16:00) alla Chiusura (23:30)",
        "Definire lo User Flow diviso per ruolo (Amministratore e Operatore) e la Modalità Servizio",
        "Progettare il Mobile Flow per il servizio in sala (Tavoli, Comande, Ricettario e Allergeni) e la vista web per gli ordini fornitori",
      ],
    },
    research: {
      approach:
        "La ricerca ha combinato interviste qualitative online e una survey quantitativa per fotografare gli strumenti realmente usati ogni giorno e individuare dove nascono stress, errori e perdite di tempo.",
      methods: [
        "Interviste qualitative online",
        "Survey quantitativa",
        "Analisi strumenti e touchpoint",
        "Mappatura del turno operativo",
      ],
      findings: [
        {
          code: "R-01",
          observation:
            "Chat interne, appunti cartacei e fogli di calcolo coprono la maggior parte dell’operatività quotidiana: il gestionale esiste, ma la digitalizzazione reale dei processi è ancora lontana.",
          source: "Interviste qualitative",
        },
        {
          code: "R-02",
          observation:
            "La maggior parte degli operatori ricalcola ancora il food cost a mano e quasi metà del campione teme i controlli HACCP pur dedicandovi meno di un’ora a settimana: il problema non è il tempo, è il controllo.",
          source: "Survey quantitativa",
        },
        {
          code: "R-03",
          observation:
            "La gestione degli ordini fornitori è una priorità assoluta, ma l’assenza di uno strumento integrato spezza il passaggio di informazioni tra sala, cucina e direzione.",
          source: "Survey e interviste",
        },
      ],
    },
    keyInsights: [
      {
        id: "chef-ins-01",
        tag: "Controllo HACCP",
        title: "Il timore dei controlli nasce dalla mancanza di tracciabilità",
        finding:
          "Anche dedicando meno di un’ora a settimana ai registri HACCP, moduli cartacei compilati a fine turno o smarriti generano ansia costante.",
        implication:
          "Introdurre Camera HACCP: un task obbligatorio con fotocamera che registra data, ora, operatore e temperatura OCR in modo immutabile.",
      },
      {
        id: "chef-ins-02",
        tag: "Frammentazione",
        title: "Carta e WhatsApp interrompono il flusso durante il servizio",
        finding:
          "Urla verso il pass per ingredienti esauriti e consegne affidate a vocali misti a chat personali causano piatti bloccati e informazioni perse.",
        implication:
          "Inserire un Panic Button (SOS) per bloccare subito le varianti in sala e Voice-to-Task per trasformare la dettatura di chiusura in task del turno successivo.",
      },
      {
        id: "chef-ins-03",
        tag: "Ruoli & Contesto",
        title: "Amministratore e operatore hanno bisogni opposti",
        finding:
          "Una sola dashboard sovraccarica rallenta chi è in sala o ai fornelli e non risolve la gestione amministrativa degli ordini fornitori.",
        implication:
          "Separare l’accesso per ruolo: Dashboard Generale per l’Amministratore e Dashboard Operatore (Sala, Cucina, Magazzino) con Modalità Servizio dedicata.",
      },
    ],
    problemDefinition: {
      statement:
        "Chi coordina la cucina ha bisogno di centralizzare la gestione di HACCP, food cost e scadenze in un unico flusso operativo, perché l’attuale frammentazione tra carta, WhatsApp e procedure manuali spezza la sequenza operativa, causando frustrazione e perdita di concentrazione e tempo.",
      howMightWe: [
        "Come potremmo aiutare sala e cucina a mantenere una visione condivisa delle richieste e del loro stato di avanzamento, azzerando la necessità di continui chiarimenti e interruzioni verbali durante il servizio?",
        "Come potremmo rendere fluidi, comprensibili e tracciabili i passaggi di lavoro tra chi rileva un problema, chi decide e chi lo esegue, superando la paura del management di delegare i task burocratici per paura di errori?",
        "Come potremmo progettare un’interfaccia a prova di 'mani unte' e cali di Wi-Fi (superando i fogli appesi ai frighi), garantendo una curva di apprendimento nulla come WhatsApp per far circolare le informazioni operative?",
        "Come potremmo ridurre il lavoro manuale e ripetitivo necessario per aggiornare e distribuire un menù (sostituendo l’estrema flessibilità di Excel) e ottimizzare contemporaneamente i calcoli per le preparazioni massive mattutine?",
      ],
    },
    userJourney: [
      {
        stage: "01. Pre-Servizio (16:00)",
        userAction:
          "Ricalcolo dosi per la linea (es. 150 porzioni di Crema Pasticcera) con calcolatrice, ricettario cartaceo e fogli volanti.",
        painPoint:
          "Lentezza e rischio di errori matematici fatali per il food cost.",
        opportunity:
          "Slider Ricettario: ricalcolo istantaneo muovendo un singolo cursore con aggiornamento immediato della lista.",
      },
      {
        stage: "02. Ispezione (18:00)",
        userAction:
          "Registrazione temperature delle celle frigorifere su modulo HACCP cartaceo, spesso compilato di fretta a fine turno.",
        painPoint:
          "Dati dimenticati o imprecisi e rischio di perdita del foglio.",
        opportunity:
          "Camera HACCP: task obbligatorio con fotocamera che appone data, ora, nome operatore e temperatura OCR in modo immutabile.",
      },
      {
        stage: "03. Servizio (21:00)",
        userAction:
          "Rottura di stock durante il picco (es. guanciale esaurito) gestita con urla verso il pass e ricerca del Maître.",
        painPoint:
          "Piatti bloccati, disallineamento e stress dei camerieri che continuano a prendere ordini non disponibili.",
        opportunity:
          "Panic Button (SOS): tasto rosso rapido che disabilita le varianti in sala e invia un alert alla bacheca avvisi e alla direzione.",
      },
      {
        stage: "04. Chiusura (23:30)",
        userAction:
          "Passaggio di consegne per il turno successivo tramite vocali o messaggi sul gruppo WhatsApp.",
        painPoint:
          "Informazioni operative perse nel flusso della chat tra turni e messaggi personali.",
        opportunity:
          "Voice To Task: dettatura vocale trascritta dall’AI che diventa un task obbligatorio nella Home del turno montante.",
      },
    ],
    ideation: {
      summary:
        "L’architettura nasce intorno a uno User Flow diviso per ruolo (Amministratore vs. Operatore) e a una Modalità Servizio essenziale per i momenti di picco.",
      explorations: [
        {
          label: "Direzione A — Dashboard unica per tutto lo staff",
          decision: "Discarded",
          rationale:
            "Troppo densa durante il servizio mobile: mescolare amministrazione, magazzino e comande rallentava la sala.",
        },
        {
          label: "Direzione B — Flusso per ruoli + Modalità Servizio",
          decision: "Selected",
          rationale:
            "Distingue Onboarding/Dashboard Generale (Amministratore) da Dashboard Operatore (Sala, Cucina, Magazzino) con ingresso rapido in Modalità Servizio.",
        },
        {
          label: "Direzione C — Ricettario e allergeni sempre accessibili",
          decision: "Merged",
          rationale:
            "Inserito direttamente nella barra inferiore del flusso mobile (Tavoli, Comande, Ricettario, Conti) per rispondere al cliente al tavolo.",
        },
      ],
    },
    wireframes: {
      summary:
        "Il passaggio dai vecchi strumenti (carta, calcolatrice, Excel, WhatsApp) al flusso integrato di Chef OS riduce passaggi manuali e interruzioni verbali.",
      comparison: {
        title: "Prima e dopo — Gestione integrata di sala e cucina",
        beforeLabel: "Operatività frammentata (Prima)",
        afterLabel: "Flusso integrato Chef OS (Dopo)",
        beforePoints: [
          "Calcolatrice e ricettari cartacei per dosi e food cost",
          "Moduli HACCP su carta compilati a fine turno o persi",
          "Urla al pass per rotture di stock e consegne su WhatsApp",
        ],
        afterPoints: [
          "Slider Ricettario istantaneo e ordini fornitori collegati su web",
          "Camera HACCP obbligatoria con data, operatore e OCR immutabili",
          "Mappa Tavoli/Comande live, Panic Button SOS e Voice To Task",
        ],
        rationale:
          "Collegare dati e moduli in tempo reale permette a sala, cucina e direzione di lavorare sulla stessa fonte di verità.",
      },
    },
    visualDesign: {
      summary:
        "Un’interfaccia chiara e ad alto contrasto pensata per essere letta in un colpo d’occhio in sala e in cucina: blu primario per le azioni chiave, badge di stato immediati e aree cliccabili ampie.",
      principles: [
        "Stati subito riconoscibili tramite pillole semantiche (Pronta al ritiro, In preparazione, Allergeni)",
        "Pulsanti primari larghi e leggibili ('Segna servita', '+ Aggiungi comanda') utilizzabili con una sola mano",
        "Griglia rapida dei 32 tavoli (19/32 occupati) e menù sempre ricercabile per piatto o allergene",
      ],
      mockupType: "both",
      screenLabels: [
        "Sala · 32 tavoli",
        "Comande live",
        "Ricettario e allergeni",
        "Ordini fornitori web",
      ],
    },
    designSystem: {
      summary:
        "Un sistema di token coerente tra web e mobile che privilegia leggibilità, contrasto e riconoscimento immediato degli stati operativi.",
      tokens: [
        {
          name: "brand.primary",
          value: "#1D5BFF",
          usage: "CTA primarie, tab attiva, bordo tavoli occupati",
          swatch: "#1D5BFF",
        },
        {
          name: "surface.canvas",
          value: "#FFFFFF",
          usage: "Sfondo card comande, tavoli e ricettario ad alta leggibilità",
          swatch: "#FFFFFF",
        },
        {
          name: "status.ready",
          value: "#DCFCE7",
          usage: "Badge stato 'Pronta al ritiro'",
          swatch: "#DCFCE7",
        },
        {
          name: "status.warning",
          value: "#FEF3C7",
          usage: "Badge 'In preparazione' e avvisi Allergeni",
          swatch: "#FEF3C7",
        },
      ],
      components: [
        "Griglia Tavoli numerata (stato occupato/libero)",
        "Card Comanda con badge stato e pulsante 'Segna servita'",
        "Filtri a pillola (Tutte / Pronte / In Corso / Inviate)",
        "Scheda Piatto con badge Allergeni e ingredienti",
        "Barra di navigazione mobile (Tavoli · Comande · Ricettario · Conti)",
        "Modulo web gestione ordini fornitori",
      ],
    },
    testingAndIteration: {
      summary:
        "Il percorso Lean UX ha rifinito i flussi chiave per eliminare attriti tra accesso iniziale, gestione delle comande e consultazione degli allergeni.",
      iterations: [
        {
          round: "Iterazione 01",
          issueFound:
            "Mostrare subito tutti i moduli confondeva il personale operativo rispetto alle funzioni amministrative.",
          changeMade:
            "Introdotta la scelta ruolo iniziale ('Qual è il tuo ruolo?') che separa Amministratore e Operatore (Sala, Cucina, Magazzino).",
        },
        {
          round: "Iterazione 02",
          issueFound:
            "Durante il servizio in sala era necessario controllare allergeni e ingredienti senza uscire dal flusso comande.",
          changeMade:
            "Integrato il Ricettario nella tab bar mobile con ricerca per piatto o allergene e badge gialli ad alta visibilità.",
        },
      ],
    },
    finalSolution: {
      summary:
        "Chef OS centralizza tutti i processi operativi della ristorazione — dal pre-servizio alla chiusura — in un’unica piattaforma web e mobile, riducendo tempi, errori e stress di reparto.",
      highlights: [
        "Interfaccia adattata per ruolo: Amministratore (web) e Operatore (Sala, Cucina, Magazzino)",
        "4 strumenti chiave sul turno: Slider Ricettario, Camera HACCP, Panic Button SOS e Voice To Task",
        "Flusso mobile Sala con griglia 32 tavoli, comande sincronizzate e menù allergeni sempre disponibile",
      ],
      gallery: [
        {
          id: "chef-g1",
          title: "Architettura per ruoli e Modalità Servizio",
          caption:
            "Separazione tra Dashboard Generale amministrativa e flussi operativi di Sala, Cucina e Magazzino.",
          aspect: "wide",
          motif: "flow",
        },
        {
          id: "chef-g2",
          title: "Mobile Flow — Tavoli e Comande",
          caption:
            "Selezione immediata del tavolo, creazione/aggiornamento comande e conferma 'Segna servita' in un tocco.",
          aspect: "square",
          motif: "mobile",
        },
        {
          id: "chef-g3",
          title: "Ricettario e verifica allergeni",
          caption:
            "Ricerca rapida per piatto o allergene con ingredienti e avvisi sempre pronti durante il servizio.",
          aspect: "square",
          motif: "tokens",
        },
      ],
    },
    outcomesAndLearnings: {
      qualitativeOutcomes: [
        "Riunisce in un solo flusso digitale attività oggi disperse tra carta, Excel e chat informali.",
        "Traduce i reali momenti critici del turno (16:00–23:30) in soluzioni operative mirate e tracciabili.",
      ],
      learnings: [
        "In contesti ad alta pressione come la cucina, semplicità e chiarezza visiva contano più del numero di funzioni.",
        "Partire dalla ricerca sul campo fa emergere bisogni invisibili, come il bisogno di controllo sull’HACCP più che di tempo.",
      ],
    },
  },
  {
    slug: "connesso",
    number: "02",
    title: "Connesso",
    subtitle:
      "Passaggi di consegne chiari per studenti e lavoratori durante i periodi di assenza.",
    category: "App mobile · Passaggi di consegne e collaborazione",
    year: "2026",
    role: "UX/UI Designer",
    duration: "8 settimane",
    isDemo: false,
    problemSummary:
      "Quando ci si assenta da studio o lavoro, attività in sospeso, appunti e scadenze si disperdono tra chat ed email, rendendo stressanti sia la delega sia il rientro.",
    cardSpan: "wide",
    accentTone: "#FF4D24",
    coverMotif: "connesso",
    prototypeLink: {
      label: "Prototipo interattivo",
      href: null,
    },
    overview: {
      summary:
        "Connesso è l’applicazione mobile pensata per studenti e lavoratori che facilita i passaggi di consegne prima di un’assenza, rende chiara la presa in carico da parte di colleghi o compagni e prepara un riepilogo ordinato al rientro.",
      deliverables: [
        "Ricerca utente con studenti e lavoratori",
        "Flussi di delega, presa in carico e rientro",
        "Wireframe mobile e prototipo interattivo",
        "UI kit modulare e stati di notifica",
      ],
      teamContext:
        "Progetto UX/UI mobile dedicato alla continuità operativa nei gruppi di studio e nei team di lavoro durante le assenze.",
    },
    contextAndChallenge: {
      narrative:
        "Che si tratti di ferie, malattia o assenze da lezioni e progetti di gruppo, passare le consegne in modo ordinato è quasi sempre improvvisato. Le informazioni essenziali finiscono sparse in chat lunghe, causando interruzioni durante l’assenza e accumulo di lavoro al rientro.",
      constraints: [
        "Compilabile in meno di 5 minuti da smartphone, anche per assenze improvvise",
        "Adatto sia a gruppi universitari (appunti, esami, progetti) sia a team di lavoro",
        "Stati di presa in carico espliciti per evitare attività scoperte",
        "Riepilogo al rientro sintetico per ripartire senza rileggere centinaia di messaggi",
      ],
    },
    myRole: {
      summary:
        "Ho progettato l’esperienza utente e l’interfaccia end-to-end: dall’analisi delle difficoltà nei passaggi di consegne alla scheda assenza guidata, fino alla vista di riepilogo al rientro.",
      responsibilities: [
        "Intervistare studenti e lavoratori su come gestiscono ferie, malattie e progetti condivisi",
        "Strutturare la scheda assenza in 3 passaggi (Periodo, Attività e referenti, Link e allegati)",
        "Progettare la conferma di presa in carico e i promemoria sulle scadenze prioritarie",
        "Disegnare la vista 'Al tuo rientro' con aggiornamenti, attività concluse e azioni in sospeso",
      ],
    },
    research: {
      approach:
        "L’analisi ha osservato episodi reali di assenza nello studio e nel lavoro per individuare i punti di attrito nei tre momenti chiave: prima di staccare, durante l’assenza e al rientro.",
      methods: [
        "Interviste qualitative",
        "Analisi degli attriti nei passaggi di consegne",
        "Benchmark competitivo (chat e task manager)",
        "Test di usabilità sui flussi principali",
      ],
      findings: [
        {
          code: "R-01",
          observation:
            "Le consegne vengono spesso affidate a messaggi dell’ultimo minuto su WhatsApp, Slack o email, lasciando dubbi su priorità e posizione dei file.",
          source: "Interviste qualitative",
        },
        {
          code: "R-02",
          observation:
            "Senza una conferma chiara da parte del collega o compagno che subentra, chi è assente continua a controllare il telefono per timore di dimenticanze.",
          source: "Diario comportamentale",
        },
        {
          code: "R-03",
          observation:
            "Al rientro anche dopo pochi giorni, ricostruire cosa è cambiato richiede ore di scorrimento tra chat disordinate.",
          source: "Verifica sul flusso di rientro",
        },
      ],
    },
    keyInsights: [
      {
        id: "con-ins-01",
        tag: "Responsabilità",
        title: "Un passaggio di consegne funziona solo se è confermato",
        finding:
          "Scrivere un elenco di attività in chat lascia ambiguità su chi se ne sia realmente fatto carico.",
        implication:
          "Introdurre un’azione rapida 'Prendo in carico' per ogni attività, con badge visibile del referente e scadenza.",
      },
      {
        id: "con-ins-02",
        tag: "Rapidità",
        title: "Un’assenza improvvisa non lascia tempo per documenti lunghi",
        finding:
          "In caso di imprevisti o malattia serve poter delegare l’essenziale in pochi minuti dal telefono.",
        implication:
          "Strutturare una scheda guidata in 3 passi con priorità rapide, note sintetiche e link diretti ai materiali.",
      },
      {
        id: "con-ins-03",
        tag: "Rientro sereno",
        title: "Il rientro è metà del problema del passaggio di consegne",
        finding:
          "Chi rientra spreca energie a riannodare i fili tra chat, cartelle condivise e appunti sparsi.",
        implication:
          "Generare automaticamente la schermata 'Mentre eri assente' con attività completate, note lasciate e punti da riprendere.",
      },
    ],
    problemDefinition: {
      statement:
        "Studenti e lavoratori hanno bisogno di un modo rapido e strutturato per affidare attività, appunti e scadenze durante un’assenza — e ritrovare un riepilogo chiaro al rientro — così da poter staccare davvero senza perdere il filo.",
      howMightWe: [
        "Come permettere di preparare un passaggio di consegne completo da smartphone in meno di cinque minuti?",
        "Come rendere certa la presa in carico di ogni attività così che chi si assenta possa staccare senza ansia?",
        "Come trasformare il rientro in una lettura ordinata di due minuti invece che in ore di messaggi arretrati?",
      ],
    },
    userJourney: [
      {
        stage: "01. Prima dell’assenza",
        userAction: "Imposta le date di assenza e raccoglie attività aperte, appunti e scadenze.",
        painPoint: "Scrivere istruzioni sparse tra chat ed email richiede tempo e genera dimenticanze.",
        opportunity: "Scheda guidata con tag di priorità, allegati e selezione rapida del referente.",
      },
      {
        stage: "02. Presa in carico",
        userAction: "Assegna ogni attività in sospeso a un collega o compagno di corso.",
        painPoint: "Incertezza se chi sostituisce abbia davvero visto e accettato il compito.",
        opportunity: "Stato esplicito 'In carico' con conferma in un tocco e notifica immediata.",
      },
      {
        stage: "03. Durante l’assenza",
        userAction: "I sostituti avanzano le attività, aggiungono note e chiudono le scadenze.",
        painPoint: "Chi sostituisce scrive a chi è assente per chiedere dove siano link o file.",
        opportunity: "Schede autonome con contesto, documenti collegati e stato aggiornato in un solo posto.",
      },
      {
        stage: "04. Al rientro",
        userAction: "Torna operativo e riprende in mano corsi o progetti.",
        painPoint: "Sovraccarico di messaggi arretrati e difficoltà a capire cosa resta da fare.",
        opportunity: "Riepilogo 'Al tuo rientro' ordinato tra Completate, Note lasciate e Prossimi passi.",
      },
    ],
    ideation: {
      summary:
        "Confrontate tre soluzioni — chat dedicata, documento condiviso e schede strutturate di passaggio consegne — scegliendo un flusso leggero basato su card e stati di presa in carico.",
      explorations: [
        {
          label: "Direzione A — Chat dedicata alle assenze",
          decision: "Discarded",
          rationale:
            "Riproduceva lo stesso disordine cronologico delle app di messaggistica, nascondendo lo stato dei compiti.",
        },
        {
          label: "Direzione B — Schede di consegna guidate + Riepilogo al rientro",
          decision: "Selected",
          rationale:
            "Mantiene ogni attività leggibile con referente, priorità, allegati e sintesi automatica al ritorno.",
        },
        {
          label: "Direzione C — Modelli rapidi per studio e lavoro",
          decision: "Merged",
          rationale:
            "Aggiunti template pronti per consegne ricorrenti (lezioni/esami o ferie/turni lavorativi).",
        },
      ],
    },
    wireframes: {
      summary:
        "Il flusso trasforma messaggi sparsi in una checklist ordinata in cui ogni attività passa chiaramente da In attesa a In carico fino a Completata.",
      comparison: {
        title: "Prima e dopo — Delega e rientro da un’assenza",
        beforeLabel: "Passaggio su chat ed email (Prima)",
        afterLabel: "Flusso strutturato Connesso (Dopo)",
        beforePoints: [
          "Compiti, file e scadenze dispersi tra più conversazioni",
          "Nessuna conferma esplicita di chi copre ciascuna attività",
          "Ore spese a rileggere messaggi arretrati al rientro",
        ],
        afterPoints: [
          "Unica scheda assenza con compiti, note e allegati",
          "Conferma di presa in carico in un tocco con referente visibile",
          "Riepilogo automatico 'Al tuo rientro' per ripartire subito",
        ],
        rationale:
          "Rendere espliciti referenti e aggiornamenti riduce l’ansia sia di chi si assenta sia di chi sostituisce.",
      },
    },
    visualDesign: {
      summary:
        "Interfaccia mobile pulita e leggibile, costruita su badge di stato immediati, gerarchia chiara e schede essenziali consultabili in pochi secondi.",
      principles: [
        "Stati di responsabilità inequivocabili (In attesa, In carico, Completata)",
        "Gerarchia progressiva: panoramica sintetica in lista, note e allegati dentro la scheda",
        "Navigazione mobile chiara tra Le mie assenze, In carico a me e Riepilogo rientro",
      ],
      mockupType: "mobile",
      screenLabels: [
        "Scheda assenza",
        "Passaggio consegne",
        "Riepilogo al rientro",
      ],
    },
    designSystem: {
      summary:
        "Superfici neutre abbinate a colori semantici essenziali per distinguere subito scadenze urgenti e coperture confermate.",
      tokens: [
        {
          name: "surface.paper",
          value: "#F4F3EE",
          usage: "Sfondo neutro pensato per ridurre il carico visivo",
          swatch: "#F4F3EE",
        },
        {
          name: "ink.primary",
          value: "#151515",
          usage: "Tipografia principale, azioni primarie e cornici card",
          swatch: "#151515",
        },
        {
          name: "accent.priority",
          value: "#FF4D24",
          usage: "Scadenze prioritarie e conferme in attesa",
          swatch: "#FF4D24",
        },
        {
          name: "status.covered",
          value: "#DCFCE7",
          usage: "Badge di presa in carico confermata e attività concluse",
          swatch: "#DCFCE7",
        },
      ],
      components: [
        "Card Riepilogo Periodo di Assenza",
        "Card Attività con pulsante 'Prendo in carico'",
        "Badge Priorità e Referente",
        "Sezione Note e Link condivisi",
        "Feed cronologico 'Al tuo rientro'",
      ],
    },
    testingAndIteration: {
      summary:
        "Le iterazioni sul prototipo hanno affinato il passaggio di conferma tra colleghi e la sintesi delle novità al rientro.",
      iterations: [
        {
          round: "Iterazione 01",
          issueFound:
            "Assegnare un nome a un’attività non chiariva se il collega o compagno avesse già confermato la disponibilità.",
          changeMade:
            "Separati gli stati 'In attesa di conferma' e 'In carico a [Nome]' con pulsante di accettazione in un tocco.",
        },
        {
          round: "Iterazione 02",
          issueFound:
            "Il riepilogo al rientro diventava troppo lungo mostrando ogni singola modifica minore.",
          changeMade:
            "Organizzata la vista 'Al tuo rientro' in tre blocchi netti: Completate, Da riprendere e Note lasciate.",
        },
      ],
    },
    finalSolution: {
      summary:
        "Connesso rende leggeri i periodi di assenza per studenti e lavoratori: cinque minuti per passare le consegne, massima chiarezza per chi sostituisce e un riepilogo ordinato al rientro.",
      highlights: [
        "Scheda assenza guidata in 3 passi, utile anche per imprevisti dell’ultimo minuto",
        "Presa in carico confermata con referenti visibili e promemoria scadenze",
        "Riepilogo automatico 'Al tuo rientro' per ripartire senza rincorrere le chat",
      ],
      gallery: [
        {
          id: "con-g1",
          title: "Flusso completo di consegna e rientro",
          caption:
            "Ciclo continuo dalla creazione della scheda assenza alla copertura fino al riepilogo finale.",
          aspect: "wide",
          motif: "flow",
        },
        {
          id: "con-g2",
          title: "Stati di delega e presa in carico",
          caption:
            "Distinzione visiva immediata tra richieste in attesa, attività prese in carico e completate.",
          aspect: "square",
          motif: "mobile",
        },
        {
          id: "con-g3",
          title: "Vista 'Al tuo rientro'",
          caption:
            "Tutti gli aggiornamenti avvenuti durante l’assenza raccolti in Completate, Da riprendere e Note.",
          aspect: "square",
          motif: "architecture",
        },
      ],
    },
    outcomesAndLearnings: {
      qualitativeOutcomes: [
        "Sostituisce messaggi sparsi in chat con uno spazio condiviso ordinato per attività, file e referenti.",
        "Riduce lo stress sia durante i giorni di assenza sia nel momento del rientro a studio o lavoro.",
      ],
      learnings: [
        "Progettare il rientro è importante quanto la delega: un passaggio di consegne funziona solo se chiudere il cerchio è semplice.",
        "Gli stati di conferma espliciti creano molta più tranquillità rispetto alle notifiche generiche.",
      ],
    },
  },
];
