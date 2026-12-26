import { DEFAULT_LOCALE, type Locale } from "@/lib/locale-store";
import { chefOS } from "./behance";
import { caseStudiesIt } from "./case-studies.it";

export interface CaseStudyInsight {
  id: string;
  tag: string;
  title: string;
  finding: string;
  implication: string;
}

export interface CaseStudyJourneyStep {
  stage: string;
  userAction: string;
  painPoint: string;
  opportunity: string;
}

export interface CaseStudyToken {
  name: string;
  value: string;
  usage: string;
  swatch?: string;
}

export interface CaseStudyComparison {
  title: string;
  beforeLabel: string;
  afterLabel: string;
  beforePoints: string[];
  afterPoints: string[];
  rationale: string;
}

export interface CaseStudyGalleryFrame {
  id: string;
  title: string;
  caption: string;
  aspect: "wide" | "square" | "tall";
  motif: "wireframe" | "architecture" | "tokens" | "flow" | "mobile" | "desktop";
}

export interface CaseStudy {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  duration: string;
  isDemo: boolean;
  behanceUrl?: string;
  problemSummary: string;
  cardSpan: "wide" | "tall" | "standard";
  accentTone: string;
  coverMotif: "chefos" | "connesso";
  prototypeLink: {
    label: string;
    href: string | null;
  };
  overview: {
    summary: string;
    deliverables: string[];
    teamContext: string;
  };
  contextAndChallenge: {
    narrative: string;
    constraints: string[];
  };
  myRole: {
    summary: string;
    responsibilities: string[];
  };
  research: {
    approach: string;
    methods: string[];
    findings: {
      code: string;
      observation: string;
      source: string;
    }[];
  };
  keyInsights: CaseStudyInsight[];
  problemDefinition: {
    statement: string;
    howMightWe: string[];
  };
  userJourney: CaseStudyJourneyStep[];
  ideation: {
    summary: string;
    explorations: {
      label: string;
      decision: "Selected" | "Discarded" | "Merged";
      rationale: string;
    }[];
  };
  wireframes: {
    summary: string;
    comparison: CaseStudyComparison;
  };
  visualDesign: {
    summary: string;
    principles: string[];
    mockupType: "mobile" | "desktop" | "both";
    screenLabels: string[];
  };
  designSystem: {
    summary: string;
    tokens: CaseStudyToken[];
    components: string[];
  };
  testingAndIteration: {
    summary: string;
    iterations: {
      round: string;
      issueFound: string;
      changeMade: string;
    }[];
  };
  finalSolution: {
    summary: string;
    highlights: string[];
    gallery: CaseStudyGalleryFrame[];
  };
  outcomesAndLearnings: {
    qualitativeOutcomes: string[];
    learnings: string[];
  };
}

export const caseStudiesEn: CaseStudy[] = [
  {
    slug: "chef-os",
    number: "01",
    title: "Chef OS",
    subtitle:
      "A responsive web and mobile platform that unifies every operational workflow of a professional kitchen.",
    category: "Kitchen & dining management · Web & Mobile",
    year: "2026",
    role: "UX/UI Designer",
    duration: "6 months (Jul – Dec)",
    isDemo: false,
    behanceUrl: chefOS.href,
    problemSummary:
      "Professional kitchens still split orders, food cost, HACCP checks and handovers across paper sheets, Excel and WhatsApp — breaking focus during service.",
    cardSpan: "wide",
    accentTone: "#1D5BFF",
    coverMotif: "chefos",
    prototypeLink: {
      label: "Behance presentation",
      href: null,
    },
    overview: {
      summary:
        "Chef OS unifies kitchen, dining room and inventory operations into one responsive web and mobile system — adapting to each role while keeping HACCP compliance, food cost and live orders connected.",
      deliverables: [
        "Qualitative interviews & quantitative survey synthesis",
        "Customer journey, How Might We & role-based user flows",
        "MVP definition for dining room, kitchen, inventory & admin",
        "Responsive web & mobile UI design system",
      ],
      teamContext:
        "End-to-end UX/UI design project (July – December) covering UX research, Lean UX ideation and responsive interface design.",
    },
    contextAndChallenge: {
      narrative:
        "Running a professional kitchen requires coordinating dining room, kitchen line, inventory and administration under constant time pressure. Even when management software exists, daily tasks still fall back on paper forms, calculators, spreadsheets and group chats.",
      constraints: [
        "Usable with wet or greasy hands and resilient to unstable kitchen Wi-Fi",
        "Near-zero learning curve comparable to WhatsApp for fast staff onboarding",
        "Role-adapted views for administrators and front/back-of-house operators",
        "Audit-ready HACCP traceability without slowing down service",
      ],
    },
    myRole: {
      summary:
        "I led the project from initial UX research through ideation, role-based user flows and final responsive web and mobile interfaces.",
      responsibilities: [
        "Conducted online qualitative interviews and quantitative surveys with kitchen and hospitality staff",
        "Mapped the end-to-end shift journey from pre-service prep (16:00) to closing handover (23:30)",
        "Defined role-specific information architecture for Administrators and Operators (Dining Room, Kitchen, Inventory)",
        "Designed the mobile dining-room flows (Tables, Orders, Recipe Book & Allergens) and web supplier ordering interface",
      ],
    },
    research: {
      approach:
        "Combined online qualitative interviews and a quantitative survey to understand where operational fragmentation and compliance anxiety actually happen during a restaurant shift.",
      methods: [
        "Online qualitative interviews",
        "Quantitative survey",
        "Operational touchpoint analysis",
        "Shift journey mapping",
      ],
      findings: [
        {
          code: "R-01",
          observation:
            "Internal chats, paper notes and spreadsheets still cover most daily operations: management tools exist, but real process digitization is still far off.",
          source: "Qualitative interviews",
        },
        {
          code: "R-02",
          observation:
            "Most staff still recalculate food cost by hand, and nearly half fear HACCP inspections despite spending under an hour per week on them — the issue is control, not time.",
          source: "Quantitative survey",
        },
        {
          code: "R-03",
          observation:
            "Supplier order management is a top priority, yet fragmented tools force teams to chase missing information between shifts.",
          source: "Survey & interviews",
        },
      ],
    },
    keyInsights: [
      {
        id: "chef-ins-01",
        tag: "Control vs. Time",
        title: "HACCP anxiety comes from lack of reliable traceability",
        finding:
          "Staff spend less than an hour a week on HACCP logs, yet nearly half fear inspections because paper forms get lost or filled out retroactively.",
        implication:
          "Introduce Camera HACCP as a guided task that stamps operator, timestamp and OCR temperature immutably.",
      },
      {
        id: "chef-ins-02",
        tag: "Fragmentation",
        title: "WhatsApp and paper break the operational sequence",
        finding:
          "Handovers mixed with casual messages and shouted stock updates across the pass cause missed orders and unnecessary stress.",
        implication:
          "Replace ad-hoc chats with a Panic Button (SOS) for instant out-of-stock sync and Voice-to-Task shift handovers.",
      },
      {
        id: "chef-ins-03",
        tag: "Role Adaptation",
        title: "Admins and floor operators need completely different views",
        finding:
          "A single dense dashboard slows down waiters and line cooks during peak service while still falling short for admin supplier orders.",
        implication:
          "Split onboarding by role into an Admin General Dashboard (web) and a focused Operator Mode (Dining Room, Kitchen, Inventory).",
      },
    ],
    problemDefinition: {
      statement:
        "People coordinating a kitchen need to centralize HACCP, food cost and deadlines in one operational flow, because today’s fragmentation across paper, WhatsApp and manual routines breaks focus, causes frustration and wastes time.",
      howMightWe: [
        "How might we help dining room and kitchen share a live view of requests and order status, eliminating verbal interruptions during service?",
        "How might we make handoffs between who spots an issue, who decides and who executes traceable enough for managers to delegate bureaucratic tasks safely?",
        "How might we design an interface resilient to greasy hands and Wi-Fi drops, with a learning curve as low as WhatsApp?",
        "How might we cut repetitive manual work for menu updates and massive morning prep calculations without losing spreadsheet flexibility?",
      ],
    },
    userJourney: [
      {
        stage: "01. Pre-Service (16:00)",
        userAction:
          "Recalculating line prep quantities (e.g., 150 portions of pastry cream) using a calculator and paper recipes.",
        painPoint:
          "Slow manual math with high risk of costly food-cost errors.",
        opportunity:
          "Recipe Slider: instant recalculation with a single drag and automatic ingredient list update.",
      },
      {
        stage: "02. Inspection (18:00)",
        userAction:
          "Logging cold-room temperatures on paper HACCP sheets with a pen, often rushed at end of shift.",
        painPoint:
          "Forgotten or approximated entries and risk of losing paper records.",
        opportunity:
          "Camera HACCP: mandatory photo task that records date, time, operator and OCR temperature immutably.",
      },
      {
        stage: "03. Service (21:00)",
        userAction:
          "Handling a sudden stockout during peak dinner (e.g., guanciale finished) by shouting toward the pass.",
        painPoint:
          "Blocked dishes and waiters still taking orders for unavailable plates.",
        opportunity:
          "Panic Button (SOS): one red tap disables affected variants in the dining room and alerts the noticeboard and management.",
      },
      {
        stage: "04. Closing (23:30)",
        userAction:
          "Leaving shift handovers via voice notes or texts in a noisy WhatsApp group.",
        painPoint:
          "Critical operational details buried in chat history.",
        opportunity:
          "Voice-to-Task: AI-transcribed voice dictation turns directly into a mandatory task on the next shift’s Home screen.",
      },
    ],
    ideation: {
      summary:
        "Built around a role-based flow (Administrator vs. Operator) and a dedicated Service Mode that strips away non-essential controls while the dining room is live.",
      explorations: [
        {
          label: "Direction A — Single all-in-one admin dashboard",
          decision: "Discarded",
          rationale:
            "Too dense for mobile service; mixing supplier orders with live table orders slowed down waiters.",
        },
        {
          label: "Direction B — Role-split flow + Service Mode",
          decision: "Selected",
          rationale:
            "Separates Admin onboarding/general dashboard from Operator workflows (Dining Room, Kitchen, Inventory) with a focused Service Mode.",
        },
        {
          label: "Direction C — Always-available allergen & recipe lookup",
          decision: "Merged",
          rationale:
            "Integrated directly into the 4-tab mobile bar (Tables, Orders, Recipe Book, Bills) so waiters answer allergy questions at the table.",
        },
      ],
    },
    wireframes: {
      summary:
        "Shifted from paper sheets, WhatsApp threads and manual Excel updates to a unified four-tab mobile service flow paired with web supplier management.",
      comparison: {
        title: "Before vs. After — Kitchen & Dining Room Coordination",
        beforeLabel: "Fragmented Routine (Before)",
        afterLabel: "Chef OS Integrated Flow (After)",
        beforePoints: [
          "Calculator + paper recipes for prep scaling and food cost",
          "Paper HACCP sheets often filled late or misplaced",
          "Verbal alerts at the pass and handovers lost in WhatsApp",
        ],
        afterPoints: [
          "One-slider recipe scaling and connected web supplier orders",
          "Mandatory Camera HACCP with immutable OCR temperature proof",
          "Live Tables/Orders sync, Panic Button SOS and Voice-to-Task",
        ],
        rationale:
          "Connecting dining room, kitchen and admin on one shared state eliminates double entry and keeps staff focused on guests.",
      },
    },
    visualDesign: {
      summary:
        "A high-contrast, clean UI built for fast glances in busy dining rooms and kitchens: vivid cobalt blue for primary actions, semantic status pills and oversized touch targets.",
      principles: [
        "Immediate status scannability with color-coded badges (Ready to serve, In preparation, Allergens)",
        "Large, single-tap primary CTAs ('Mark served', '+ Add order') designed for rapid mobile use",
        "Instant table occupancy grid (19/32 occupied) and searchable menu with highlighted allergen tags",
      ],
      mockupType: "both",
      screenLabels: [
        "Tables · 19/32",
        "Live Orders",
        "Recipes & Allergens",
        "Web Supplier Orders",
      ],
    },
    designSystem: {
      summary:
        "A modular cross-platform token set built for clarity under kitchen lighting, pairing vivid Chef OS blue with neutral surfaces and unmistakable status colors.",
      tokens: [
        {
          name: "brand.primary",
          value: "#1D5BFF",
          usage: "Primary CTAs, active tabs, occupied table frames",
          swatch: "#1D5BFF",
        },
        {
          name: "surface.canvas",
          value: "#FFFFFF",
          usage: "High-legibility cards and mobile order sheets",
          swatch: "#FFFFFF",
        },
        {
          name: "status.ready",
          value: "#DCFCE7",
          usage: "Ready-to-serve order pills ('Pronta al ritiro')",
          swatch: "#DCFCE7",
        },
        {
          name: "status.warning",
          value: "#FEF3C7",
          usage: "In-preparation states and allergen highlights",
          swatch: "#FEF3C7",
        },
      ],
      components: [
        "Numbered Table Grid (32-table map)",
        "Order Status Card + 'Mark Served' CTA",
        "Filter Pills (All / Ready / In Progress / Sent)",
        "Allergen & Ingredient Recipe Card",
        "Bottom Tab Bar (Tables · Orders · Recipes · Bills)",
        "Web Supplier Order Composer",
      ],
    },
    testingAndIteration: {
      summary:
        "Refined the flows across Lean UX iterations to remove friction between role entry, live service and menu lookup.",
      iterations: [
        {
          round: "Iteration 01",
          issueFound:
            "Administrators and operators saw irrelevant modules on first access, increasing onboarding friction.",
          changeMade:
            "Introduced an explicit role gate ('What is your role?') splitting Admin onboarding from Operator Dashboard.",
        },
        {
          round: "Iteration 02",
          issueFound:
            "Waiters needed to check dish allergens quickly without leaving the dining-room workflow.",
          changeMade:
            "Pinned Recipe Book directly in the bottom tab bar with instant search by dish or allergen and amber allergen badges.",
        },
      ],
    },
    finalSolution: {
      summary:
        "Chef OS brings dining room, kitchen, inventory and administration into a single responsive ecosystem — cutting manual recalculations, securing HACCP compliance and keeping service calm and synchronized.",
      highlights: [
        "Role-adapted UX for Admin (Web) and Operators (Dining Room · Kitchen · Inventory)",
        "4 core operational tools: Recipe Slider, Camera HACCP, Panic Button SOS & Voice-to-Task",
        "Mobile Service Mode with live 32-table grid, real-time orders and searchable allergen menu",
      ],
      gallery: [
        {
          id: "chef-g1",
          title: "Role-Based Architecture & Service Mode",
          caption:
            "Clear separation between Administrator Dashboard and Operator workflows (Dining Room, Kitchen, Inventory).",
          aspect: "wide",
          motif: "flow",
        },
        {
          id: "chef-g2",
          title: "Mobile Dining Room — Tables & Orders",
          caption:
            "32-table live occupancy map paired with filterable order cards and one-tap 'Mark served' confirmation.",
          aspect: "square",
          motif: "mobile",
        },
        {
          id: "chef-g3",
          title: "Always-Available Menu & Allergens",
          caption:
            "Instant search by dish or allergen with highlighted dietary warnings and full ingredient lists.",
          aspect: "square",
          motif: "tokens",
        },
      ],
    },
    outcomesAndLearnings: {
      qualitativeOutcomes: [
        "Unified scattered paper, Excel and WhatsApp routines into a single coherent web and mobile product.",
        "Translated real shift pain points (16:00 prep to 23:30 closing) into concrete, actionable UX features.",
      ],
      learnings: [
        "In high-stress environments like kitchens, reducing cognitive load and tap count matters far more than feature density.",
        "Designing around real shift moments reveals high-impact solutions like Camera HACCP and Voice-to-Task.",
      ],
    },
  },
  {
    slug: "connesso",
    number: "02",
    title: "Connesso",
    subtitle:
      "Smooth handovers for students and workers during planned or unexpected absences.",
    category: "Mobile app · Handovers & collaboration",
    year: "2026",
    role: "UX/UI Designer",
    duration: "8 weeks",
    isDemo: false,
    problemSummary:
      "When someone is away from study or work, open tasks, notes and deadlines scatter across chats and emails — making both delegating and coming back stressful.",
    cardSpan: "wide",
    accentTone: "#FF4D24",
    coverMotif: "connesso",
    prototypeLink: {
      label: "Interactive prototype",
      href: null,
    },
    overview: {
      summary:
        "Connesso is a mobile app designed for university students and team workers to prepare clear handovers before an absence, assign open tasks to peers or colleagues, and catch up in minutes upon return.",
      deliverables: [
        "User research with students & hybrid workers",
        "Handover & return-to-work user flows",
        "Mobile wireframes & interactive prototype",
        "Modular UI kit and notification states",
      ],
      teamContext:
        "UX/UI mobile product design focused on continuity during absences in study groups and workplace teams.",
    },
    contextAndChallenge: {
      narrative:
        "Whether taking leave from work or missing classes and group-project sessions, handing over ongoing responsibilities is rarely structured. Crucial context gets buried in long chat threads, causing interruptions during absence and overwhelm on return.",
      constraints: [
        "Fast enough to fill in under 5 minutes even for last-minute absences",
        "Works cleanly for both university study groups and workplace teams",
        "Clear ownership states so every delegated task has a confirmed backup",
        "Calm return digest that summarizes only what changed during the absence",
      ],
    },
    myRole: {
      summary:
        "I designed the end-to-end UX and UI: from researching absence pain points to defining the guided handover flow, task-acceptance states and return summary.",
      responsibilities: [
        "Interviewed students and office/remote workers on how they delegate tasks before leave or sick days",
        "Structured the 3-step absence card (Dates & Context, Open Tasks & Owners, Shared Files & Links)",
        "Designed the peer acceptance flow and deadline reminders to avoid dropped responsibilities",
        "Built the 'Back from absence' timeline summarizing updates, completed items and pending actions",
      ],
    },
    research: {
      approach:
        "Explored real leave and absence episodes among students and workers to map where handovers break down: before leaving, during the absence and on the first day back.",
      methods: [
        "Qualitative interviews",
        "Diary & friction analysis",
        "Competitive benchmark (chat & task tools)",
        "Usability walkthroughs",
      ],
      findings: [
        {
          code: "R-01",
          observation:
            "People mostly rely on last-minute messages across WhatsApp, Slack or email, leaving substitutes unsure which tasks are urgent and where files live.",
          source: "Qualitative interviews",
        },
        {
          code: "R-02",
          observation:
            "Without explicit confirmation from the colleague or classmate covering a task, the absent person keeps checking messages out of anxiety.",
          source: "Behavioral log",
        },
        {
          code: "R-03",
          observation:
            "Returning after even a few days off means scrolling through hundreds of unfocused messages to reconstruct what happened.",
          source: "Return-flow walkthrough",
        },
      ],
    },
    keyInsights: [
      {
        id: "con-ins-01",
        tag: "Ownership",
        title: "A handover only works when acceptance is explicit",
        finding:
          "Sending a list of tasks in chat leaves ambiguity about who actually took responsibility for each item.",
        implication:
          "Add one-tap 'Take over' confirmation per task with visible owner badges and deadline alerts.",
      },
      {
        id: "con-ins-02",
        tag: "Speed",
        title: "Unexpected absences leave no time for long documents",
        finding:
          "Sick days or sudden personal commitments require delegating essentials in minutes from a phone.",
        implication:
          "Create a guided 3-step mobile handover template with quick priority tags and direct link/file attachment.",
      },
      {
        id: "con-ins-03",
        tag: "Return Clarity",
        title: "Coming back is half of the handover problem",
        finding:
          "Users spend hours reconstructing updates across chats and shared folders after returning.",
        implication:
          "Generate an automatic 'While you were away' summary grouping completed tasks, notes and open follow-ups.",
      },
    ],
    problemDefinition: {
      statement:
        "Students and workers need a fast, structured way to hand over active tasks and notes during absences — and receive a clean summary upon return — without interrupting their time off or losing track of deadlines.",
      howMightWe: [
        "How might we let someone prepare a complete, clear handover from their phone in under five minutes?",
        "How might we confirm who is covering each task so the absent person can genuinely disconnect?",
        "How might we turn the first morning back into a two-minute catch-up instead of hours of chat scrolling?",
      ],
    },
    userJourney: [
      {
        stage: "01. Before absence",
        userAction: "Creates an absence window and lists open tasks, notes and deadlines.",
        painPoint: "Scattering instructions across multiple chats and emails takes too long.",
        opportunity: "Guided handover card with priority chips, attachments and suggested owners.",
      },
      {
        stage: "02. Task assignment",
        userAction: "Assigns each open activity to a colleague or classmate.",
        painPoint: "Uncertainty on whether the substitute actually saw and accepted the task.",
        opportunity: "Explicit 'Accepted' status badge with instant confirmation notification.",
      },
      {
        stage: "03. During absence",
        userAction: "Substitutes progress tasks, attach notes and mark items completed.",
        painPoint: "Substitutes ping the absent person to ask where links or context are.",
        opportunity: "Self-contained task cards holding context, files and deadline right in one place.",
      },
      {
        stage: "04. On return",
        userAction: "Rejoins the team or study group and resumes ownership.",
        painPoint: "Overwhelming backlog of mixed messages and unclear task states.",
        opportunity: "Structured 'Back from absence' digest showing completed work, notes and next steps.",
      },
    ],
    ideation: {
      summary:
        "Compared chat-based handovers, shared documents and structured mobile handover cards, selecting a lightweight card-first flow built around ownership states.",
      explorations: [
        {
          label: "Direction A — Dedicated handover chat thread",
          decision: "Discarded",
          rationale:
            "Reproduced the same chronological clutter as existing messaging apps, hiding task status.",
        },
        {
          label: "Direction B — Guided Handover Cards + Return Digest",
          decision: "Selected",
          rationale:
            "Keeps every delegated item scannable with clear owner, priority, attachments and automatic return summary.",
        },
        {
          label: "Direction C — Shared course/team quick templates",
          decision: "Merged",
          rationale:
            "Added reusable templates for recurring study handovers (notes, exams) and work leave.",
        },
      ],
    },
    wireframes: {
      summary:
        "Rebuilt the delegation flow from unstructured messages into a guided checklist where every task moves cleanly from Pending to Accepted to Done.",
      comparison: {
        title: "Before vs. After — Delegating & Returning from Absence",
        beforeLabel: "Chat & Email Handover (Before)",
        afterLabel: "Connesso Structured Flow (After)",
        beforePoints: [
          "Tasks, files and deadlines split across chats and emails",
          "No clear confirmation of who took charge of each item",
          "Hours spent reading backlog messages upon return",
        ],
        afterPoints: [
          "Single absence sheet bundling tasks, context and links",
          "One-tap task acceptance with clear owner badges",
          "Automatic 'While you were away' digest for an immediate restart",
        ],
        rationale:
          "Making ownership and updates explicit removes anxiety for both the person leaving and the people covering.",
      },
    },
    visualDesign: {
      summary:
        "A calm, high-legibility mobile interface built around clear status pills, structured handover cards and focused hierarchy so tasks can be scanned in seconds.",
      principles: [
        "Unmistakable ownership and status badges (Pending, Covered, Completed)",
        "Progressive disclosure: quick summary on the list, full notes and links inside the card",
        "Consistent mobile navigation separating Active Absences, Assigned to Me and Return Digest",
      ],
      mockupType: "mobile",
      screenLabels: [
        "Absence Overview",
        "Task Handover",
        "Return Digest",
      ],
    },
    designSystem: {
      summary:
        "Clean neutral surfaces paired with sharp status semantics so urgent deadlines and confirmed coverages stand out immediately.",
      tokens: [
        {
          name: "surface.paper",
          value: "#F4F3EE",
          usage: "Calm background reducing visual fatigue",
          swatch: "#F4F3EE",
        },
        {
          name: "ink.primary",
          value: "#151515",
          usage: "Primary typography, key actions and card frames",
          swatch: "#151515",
        },
        {
          name: "accent.priority",
          value: "#FF4D24",
          usage: "Urgent deadlines and pending acceptance alerts",
          swatch: "#FF4D24",
        },
        {
          name: "status.covered",
          value: "#DCFCE7",
          usage: "Confirmed coverage and completed task badges",
          swatch: "#DCFCE7",
        },
      ],
      components: [
        "Absence Window Header Card",
        "Delegated Task Card + 'Take Over' Action",
        "Priority & Ownership Status Pill",
        "Attached Notes & Links Drawer",
        "Return Digest Chronological Feed",
      ],
    },
    testingAndIteration: {
      summary:
        "Iterative prototype walkthroughs refined how substitutes confirm coverage and how updates appear when returning.",
      iterations: [
        {
          round: "Iteration 01",
          issueFound:
            "Users were unsure whether assigning a task meant the colleague had already agreed to cover it.",
          changeMade:
            "Split assignment into two distinct states ('Waiting confirmation' vs. 'Covered by [Name]') with a clear one-tap accept button.",
        },
        {
          round: "Iteration 02",
          issueFound:
            "Return summaries felt too long when every minor edit appeared in the feed.",
          changeMade:
            "Grouped the 'Back from absence' view into three crisp sections: Completed, Needs your attention, and New notes.",
        },
      ],
    },
    finalSolution: {
      summary:
        "Connesso makes absences effortless for both students and workers: five minutes to hand over cleanly, full visibility for peers covering, and a calm two-minute summary upon return.",
      highlights: [
        "Guided 3-step absence setup usable even for sudden sick days",
        "Explicit task ownership with one-tap confirmation and deadline reminders",
        "Automatic 'While you were away' digest to restart without chat overload",
      ],
      gallery: [
        {
          id: "con-g1",
          title: "End-to-End Handover & Return Architecture",
          caption:
            "Continuous cycle from creating an absence card to peer coverage and structured re-entry.",
          aspect: "wide",
          motif: "flow",
        },
        {
          id: "con-g2",
          title: "Delegated Task & Ownership States",
          caption:
            "Clear visual distinction between pending requests, accepted coverage and completed items.",
          aspect: "square",
          motif: "mobile",
        },
        {
          id: "con-g3",
          title: "Return Digest Summary",
          caption:
            "Everything updated during the absence condensed into Completed, Open and Shared Notes.",
          aspect: "square",
          motif: "architecture",
        },
      ],
    },
    outcomesAndLearnings: {
      qualitativeOutcomes: [
        "Eliminates scattered chat messages by keeping tasks, files and ownership in one shared handover space.",
        "Reduces anxiety both during time off and on the first day back to study or work.",
      ],
      learnings: [
        "Designing for both leaving and returning is essential: a great handover fails if re-entry is chaotic.",
        "Explicit confirmation states build trust far better than passive notifications.",
      ],
    },
  },
];

export const caseStudies: CaseStudy[] = caseStudiesIt;

export function getCaseStudies(locale: Locale = DEFAULT_LOCALE): CaseStudy[] {
  return locale === "it" ? caseStudiesIt : caseStudiesEn;
}

export function getCaseStudyBySlug(
  slug: string,
  locale: Locale = DEFAULT_LOCALE
): CaseStudy | undefined {
  return getCaseStudies(locale).find((study) => study.slug === slug);
}

export function getNextCaseStudy(
  currentSlug: string,
  locale: Locale = DEFAULT_LOCALE
): CaseStudy {
  const list = getCaseStudies(locale);
  const index = list.findIndex((study) => study.slug === currentSlug);
  const nextIndex = index === -1 ? 0 : (index + 1) % list.length;
  return list[nextIndex]!;
}
