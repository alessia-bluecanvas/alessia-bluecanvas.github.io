import { DEFAULT_LOCALE, type Locale } from "@/lib/locale-store";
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
  isDemo: true;
  demoNotice: string;
  problemSummary: string;
  cardSpan: "wide" | "tall" | "standard";
  accentTone: string;
  coverMotif: "fintech" | "healthcare" | "ecommerce" | "dashboard";
  prototypeLink: {
    label: string;
    href: string | null;
    note: string;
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
    noteOnMetrics: string;
    qualitativeOutcomes: string[];
    learnings: string[];
  };
}

export const caseStudiesEn: CaseStudy[] = [
  {
    slug: "fintech-mobile-experience",
    number: "01",
    title: "Vela Pay",
    subtitle: "Calm personal finance for unpredictable freelance income.",
    category: "Fintech Mobile Experience",
    year: "2026",
    role: "Lead UX/UI Designer",
    duration: "8-week concept study",
    isDemo: true,
    demoNotice:
      "Demonstration case study template — replace with Alessia Raciti's real fintech or mobile product work in src/data/case-studies.ts.",
    problemSummary:
      "Independent workers juggle irregular invoices, quarterly taxes, and personal expenses inside banking apps designed around fixed monthly salaries.",
    cardSpan: "wide",
    accentTone: "#FF4D24",
    coverMotif: "fintech",
    prototypeLink: {
      label: "Interactive Figma prototype",
      href: null,
      note: "Add your real Figma prototype URL in src/data/case-studies.ts when publishing this case study.",
    },
    overview: {
      summary:
        "Vela Pay explores a mobile banking and cash-flow clarity experience tailored to self-employed creatives and consultants. Rather than burying users in dense ledgers, the interface separates safe-to-spend money from reserved tax obligations at the moment an invoice clears.",
      deliverables: [
        "Qualitative interview synthesis",
        "Cash-flow mental model & IA",
        "End-to-end mobile wireframes",
        "Accessible mobile UI kit & tokens",
      ],
      teamContext: "Demonstration solo UX/UI concept structured for studio handoff.",
    },
    contextAndChallenge: {
      narrative:
        "Conventional consumer banking apps treat every incoming transfer as immediately spendable. For freelancers, that visual flattening triggers chronic anxiety: a single balance number hides tax reserves, pending retainers, and upcoming fixed studio costs.",
      constraints: [
        "Mobile-first glanceability on 375 px viewports without hiding critical numbers",
        "Strict WCAG 2.2 AA legibility for tabular figures and status indicators",
        "Reduce anxiety-inducing financial jargon while preserving accounting accuracy",
      ],
    },
    myRole: {
      summary:
        "Owned the full Double Diamond cycle—from exploratory interviews and mental-model mapping to interaction design, typographic hierarchy, and usability validation.",
      responsibilities: [
        "Structuring research questions around financial habits and emotional triggers",
        "Mapping core user flows: invoice arrival, tax split, and monthly runway check",
        "Designing modular cards, tabular numerals, and gesture-safe confirmation states",
        "Running iterative paper-to-prototype walkthroughs to test comprehension",
      ],
    },
    research: {
      approach:
        "Desk research on self-employment finance workflows paired with structured scenario walkthroughs to observe how freelancers currently split income across spreadsheets and bank sub-accounts.",
      methods: [
        "Contextual interviews",
        "Spreadsheet artifact review",
        "Competitor UX benchmarking",
        "Task-flow heuristic audit",
      ],
      findings: [
        {
          code: "R-01",
          observation:
            "Users mentally calculate two balances every time they open their banking app: headline balance and 'real' spendable money.",
          source: "Behavioral walkthrough pattern",
        },
        {
          code: "R-02",
          observation:
            "Manual percentage transfers are postponed during busy weeks, creating compounding end-of-quarter stress.",
          source: "Routine friction log",
        },
        {
          code: "R-03",
          observation:
            "Dense line charts on small mobile screens are routinely skipped in favor of plain-language runway statements.",
          source: "Comprehension check",
        },
      ],
    },
    keyInsights: [
      {
        id: "ins-01",
        tag: "Mental Model",
        title: "One headline balance creates false confidence",
        finding:
          "Showing total funds before subtracting tax commitments forces constant mental arithmetic.",
        implication:
          "Elevate 'Safe to Spend' as the primary figure, with reserved buckets visible directly beneath.",
      },
      {
        id: "ins-02",
        tag: "Automation Trust",
        title: "Automation needs transparent previews",
        finding:
          "Users want automatic tax splits, but distrust black-box rules that move money silently.",
        implication:
          "Provide a one-tap split preview card with editable percentages before funds lock into reserves.",
      },
      {
        id: "ins-03",
        tag: "Visual Calm",
        title: "Red alert colors amplify money guilt",
        finding:
          "Aggressive warning badges for normal variable cash flow make users avoid opening the app.",
        implication:
          "Reserve vermilion accents for genuinely overdue actions; use neutral monochrome hierarchy for planning states.",
      },
    ],
    problemDefinition: {
      statement:
        "Freelancers need a transparent, low-friction way to distinguish spendable income from future tax and studio obligations the moment money arrives.",
      howMightWe: [
        "How might we make 'safe to spend' unmistakable within two seconds of opening the app?",
        "How might we automate tax partitioning while keeping the user fully in control?",
        "How might we visualize variable runway without overwhelming small screens?",
      ],
    },
    userJourney: [
      {
        stage: "01. Invoice Paid",
        userAction: "Receives bank notification for a client payment.",
        painPoint: "Uncertain how much must be set aside for taxes.",
        opportunity: "Trigger an instant split preview right from the arrival card.",
      },
      {
        stage: "02. Allocation",
        userAction: "Reviews automatic tax, savings, and operating buckets.",
        painPoint: "Traditional bank transfers require 6+ repetitive taps.",
        opportunity: "Confirm or fine-tune allocation ratios with a single reversible gesture.",
      },
      {
        stage: "03. Daily Spend",
        userAction: "Checks available balance before a purchase.",
        painPoint: "Headline balance exaggerates real purchasing power.",
        opportunity: "Display 'Safe to Spend' prominently with monospaced ledger clarity.",
      },
      {
        stage: "04. Tax Quarter",
        userAction: "Prepares quarterly payment for accountant.",
        painPoint: "Scrambling across PDFs and personal transactions.",
        opportunity: "Export clean bucket summary with already-reserved liquidity.",
      },
    ],
    ideation: {
      summary:
        "Explored three home-screen paradigms before selecting a two-tier editorial ledger that prioritizes immediate clarity over decorative charts.",
      explorations: [
        {
          label: "Direction A — Ring Chart Dashboard",
          decision: "Discarded",
          rationale:
            "Donut charts looked visually busy and made comparing exact euro figures slower on mobile.",
        },
        {
          label: "Direction B — Split Ledger Stack",
          decision: "Selected",
          rationale:
            "Horizontal proportional bar paired with tabular numerals communicated Safe-to-Spend vs. Reserved cleanly.",
        },
        {
          label: "Direction C — Conversational Feed",
          decision: "Merged",
          rationale:
            "Adopted plain-language runway phrasing ('3.4 months covered') inside Direction B's structured header.",
        },
      ],
    },
    wireframes: {
      summary:
        "Low-fidelity wireframes focused on reducing the income-splitting flow from six fragmented screens to a single focused confirmation sheet.",
      comparison: {
        title: "Income arrival & tax allocation flow",
        beforeLabel: "Before — Fragmented banking pattern",
        afterLabel: "After — Unified split-preview sheet",
        beforePoints: [
          "Single lump-sum balance hides tax liability",
          "Requires external calculator to compute reserve percentage",
          "Separate manual transfers into secondary vaults",
        ],
        afterPoints: [
          "Safe-to-Spend displayed as primary figure with muted total below",
          "Pre-calculated proportional split editable via tactile steppers",
          "One-step confirmation with full audit trail and undo window",
        ],
        rationale:
          "Moving calculation into the arrival moment prevents debt buildup without removing human oversight.",
      },
    },
    visualDesign: {
      summary:
        "An editorial monochrome palette with tabular monospace numerals turns financial scanning into a calm reading experience rather than a high-arousal trading screen.",
      principles: [
        "Tabular numerals (`font-variant-numeric: tabular-nums`) across every balance and transaction row",
        "Strict typographic contrast between Spendable, Reserved, and Pending states",
        "Generous 48 px touch targets for all allocation controls and confirmations",
      ],
      mockupType: "mobile",
      screenLabels: [
        "Safe-to-Spend Home",
        "Instant Invoice Split",
        "Quarterly Runway Overview",
      ],
    },
    designSystem: {
      summary:
        "Built around semantic surface, ink, and numeric typography tokens so light-surface contrast remains consistent across cards, sheets, and status indicators.",
      tokens: [
        { name: "--surface-paper", value: "#F4F3EE", usage: "Primary mobile canvas", swatch: "#F4F3EE" },
        { name: "--ink-primary", value: "#151515", usage: "Balances, headings, key actions", swatch: "#151515" },
        { name: "--ink-muted", value: "#595954", usage: "Secondary labels & timestamps", swatch: "#595954" },
        { name: "--accent-action", value: "#FF4D24", usage: "Active split indicator & primary marker", swatch: "#FF4D24" },
      ],
      components: [
        "Balance Header with Proportion Bar",
        "Editable Allocation Stepper Row",
        "Transaction Row (Tabular Amount + Category Tag)",
        "Reversible Bottom Confirmation Sheet",
      ],
    },
    testingAndIteration: {
      summary:
        "Two rounds of prototype critique revealed ambiguity around whether 'Reserved' money could still be unlocked in an emergency.",
      iterations: [
        {
          round: "Iteration 01",
          issueFound: "Users feared locked tax funds were frozen by the bank.",
          changeMade:
            "Renamed 'Locked Tax' to 'Tax Reserve (Accessible)' and added a clear transfer-back cue.",
        },
        {
          round: "Iteration 02",
          issueFound: "Small percentage labels next to bars had borderline contrast.",
          changeMade:
            "Increased monospace size to 13 px and darkened muted text token to pass WCAG AA comfortably.",
        },
      ],
    },
    finalSolution: {
      summary:
        "A disciplined mobile financial companion that makes irregular income legible at a glance, honors user control, and treats typography as functional infrastructure.",
      highlights: [
        "Two-second Safe-to-Spend readability on entry",
        "Transparent proportional tax-split preview on every incoming payment",
        "Calm, WCAG-checked ledger hierarchy free of noisy gamification",
      ],
      gallery: [
        {
          id: "vela-1",
          title: "Information Architecture & Bucket Model",
          caption: "Mapping incoming revenue directly into Safe-to-Spend, Tax Reserve, and Studio Runway.",
          aspect: "wide",
          motif: "architecture",
        },
        {
          id: "vela-2",
          title: "Split Confirmation Micro-flow",
          caption: "Inline ratio adjustment without leaving the notification context.",
          aspect: "square",
          motif: "mobile",
        },
        {
          id: "vela-3",
          title: "Tabular Typography & Ledger Tokens",
          caption: "Consistent numeric alignment across balances, dates, and percentages.",
          aspect: "square",
          motif: "tokens",
        },
      ],
    },
    outcomesAndLearnings: {
      noteOnMetrics:
        "Because this is an explicitly marked demonstration case study, no fabricated conversion lifts or invented user percentages are listed. Replace with verified usability outcomes once your real project is inserted.",
      qualitativeOutcomes: [
        "Demonstrates how mental-model alignment simplifies interface layout before styling begins.",
        "Establishes a reusable mobile fintech architecture ready for real engineering specs.",
      ],
      learnings: [
        "Financial clarity is primarily an editorial hierarchy problem, not a charting problem.",
        "Microcopy around money ('Reserve' vs. 'Locked') directly shapes emotional trust.",
      ],
    },
  },
  {
    slug: "healthcare-service-redesign",
    number: "02",
    title: "CuraLink",
    subtitle: "Reducing cognitive friction in outpatient appointment booking.",
    category: "Healthcare Service Redesign",
    year: "2025",
    role: "UX Researcher & Product Designer",
    duration: "10-week service design study",
    isDemo: true,
    demoNotice:
      "Demonstration case study template — replace with Alessia Raciti's real healthcare or public-service project in src/data/case-studies.ts.",
    problemSummary:
      "Patients booking specialist visits navigate fragmented referral codes, unclear clinic availability, and dense forms while already stressed.",
    cardSpan: "standard",
    accentTone: "#151515",
    coverMotif: "healthcare",
    prototypeLink: {
      label: "Service blueprint & clickable flow",
      href: null,
      note: "Link an external Figma or FigJam prototype here once available.",
    },
    overview: {
      summary:
        "CuraLink reimagines outpatient booking and pre-visit preparation across mobile and desktop, focusing on accessibility for older adults, caregivers, and stressed first-time patients.",
      deliverables: [
        "Service blueprint across online & clinic touchpoints",
        "WCAG 2.2 AA accessible form architecture",
        "Progressive booking flow & appointment checklist",
        "Plain-language content guidelines",
      ],
      teamContext: "Demonstration end-to-end UX/UI service redesign study.",
    },
    contextAndChallenge: {
      narrative:
        "Healthcare portals often mirror internal hospital database schemas instead of patient intent. Asking users to decode medical department codes before showing available dates leads to abandoned bookings and overloaded phone lines.",
      constraints: [
        "Must work effortlessly with keyboard navigation, screen readers, and 200% browser zoom",
        "High emotional stakes: errors and ambiguous statuses cause real anxiety",
        "Accommodate both direct patients and family members booking on someone's behalf",
      ],
    },
    myRole: {
      summary:
        "Led service mapping, accessibility auditing, plain-language restructuring, and responsive UI specification.",
      responsibilities: [
        "Auditing existing booking journeys for cognitive load and WCAG barriers",
        "Redesigning multi-step form validation with clear inline recovery guidance",
        "Creating a pre-visit preparation card summarizing documents, fasting rules, and transit",
        "Designing high-contrast, large-target calendar selection patterns",
      ],
    },
    research: {
      approach:
        "Analyzed common outpatient booking bottlenecks across public and private clinics, paired with accessibility heuristic evaluation against WCAG 2.2 AA criteria.",
      methods: [
        "Heuristic accessibility audit",
        "Caregiver scenario mapping",
        "Content readability analysis",
        "Error-state taxonomy review",
      ],
      findings: [
        {
          code: "H-01",
          observation:
            "Users frequently abandon forms when referral code formatting fails without explaining which digits are required.",
          source: "Form friction audit",
        },
        {
          code: "H-02",
          observation:
            "Availability calendars hide next-open dates behind empty month grids, requiring repeated manual clicking.",
          source: "Calendar interaction review",
        },
        {
          code: "H-03",
          observation:
            "Post-booking confirmation pages rarely clarify preparation instructions, triggering follow-up phone calls.",
          source: "Service touchpoint analysis",
        },
      ],
    },
    keyInsights: [
      {
        id: "hc-01",
        tag: "Progressive Disclosure",
        title: "One clear decision per step lowers error rates",
        finding:
          "Splitting specialty selection, date discovery, and patient confirmation prevents visual overwhelm.",
        implication:
          "Replace single-page 18-field forms with a calm 4-step guided flow with visible progress and editable summary.",
      },
      {
        id: "hc-02",
        tag: "Date Discovery",
        title: "Show the earliest available slot immediately",
        finding:
          "Empty calendar weeks force tedious searching when patients simply need the soonest clinic opening.",
        implication:
          "Pair a standard accessible calendar with a 'Next earliest openings' quick-select strip.",
      },
      {
        id: "hc-03",
        tag: "Continuity of Care",
        title: "The journey continues after confirmation",
        finding:
          "Knowing what documents to bring matters as much as securing the time slot.",
        implication:
          "Generate a printable, shareable pre-visit summary card immediately upon confirmation.",
      },
    ],
    problemDefinition: {
      statement:
        "Patients and caregivers need a calm, accessible booking journey that translates clinical requirements into plain steps and confirms preparation details clearly.",
      howMightWe: [
        "How might we help patients match their referral to the right visit without medical jargon?",
        "How might we make date selection fast for keyboard and screen-reader users?",
        "How might we ensure patients arrive prepared without calling the clinic desk?",
      ],
    },
    userJourney: [
      {
        stage: "01. Referral Entry",
        userAction: "Enters visit reason or scans referral code.",
        painPoint: "Cryptic format errors with no visual guide.",
        opportunity: "Show an illustrated referral-code locator and flexible input masking.",
      },
      {
        stage: "02. Clinic & Slot",
        userAction: "Compares distance and earliest appointment dates.",
        painPoint: "Clicking through three empty calendar months.",
        opportunity: "Surface earliest available openings with travel-time cues upfront.",
      },
      {
        stage: "03. Patient Details",
        userAction: "Confirms contact details or books for a relative.",
        painPoint: "Unclear whose phone number receives reminders.",
        opportunity: "Explicit 'Booking for myself / someone else' toggle with clear reminder routing.",
      },
      {
        stage: "04. Pre-Visit Prep",
        userAction: "Reviews confirmation and instructions.",
        painPoint: "Preparation rules buried in PDF attachments.",
        opportunity: "Structured checklist card with one-tap print and calendar export.",
      },
    ],
    ideation: {
      summary:
        "Tested list-first vs. map-first clinic selection and validated that a structured comparison list performs significantly better on mobile and assistive technologies.",
      explorations: [
        {
          label: "Map-first Clinic Finder",
          decision: "Discarded",
          rationale:
            "Pin clusters created keyboard navigation traps and obscured appointment wait times.",
        },
        {
          label: "Earliest-Slot List + Optional Map",
          decision: "Selected",
          rationale:
            "Prioritized date availability and accessibility info while keeping location clear.",
        },
        {
          label: "Persistent Summary Rail",
          decision: "Selected",
          rationale:
            "Reassures users at every step about what they have selected before final confirmation.",
        },
      ],
    },
    wireframes: {
      summary:
        "Wireframes stripped away decorative chrome so error states, required indicators, and focus order could be validated early.",
      comparison: {
        title: "Appointment slot discovery",
        beforeLabel: "Before — Empty month grid",
        afterLabel: "After — Earliest-slot accelerator + semantic grid",
        beforePoints: [
          "Defaults to current month even with zero openings",
          "Color-only dots distinguish available vs. unavailable dates",
          "Clinic address hidden until final confirmation screen",
        ],
        afterPoints: [
          "Auto-jumps to first available week with 3 quick-select cards",
          "Availability encoded via shape, border weight, and explicit ARIA labels",
          "Clinic location, transit access, and prep notes visible upfront",
        ],
        rationale:
          "Eliminating dead-end calendar clicks respects patient time and guarantees non-color-dependent clarity.",
      },
    },
    visualDesign: {
      summary:
        "High-contrast editorial typography paired with structured dividers ensures legibility at 200% zoom and in bright waiting-room lighting.",
      principles: [
        "Minimum 16 px body text and generous line-height (1.6) across all clinical instructions",
        "Explicit visible focus rings (`2px solid #FF4D24` with offset) on every form control",
        "Zero reliance on color alone to convey slot availability or validation errors",
      ],
      mockupType: "both",
      screenLabels: [
        "Guided Stepper & Referral Match",
        "Accessible Slot Selector",
        "Printable Pre-Visit Summary",
      ],
    },
    designSystem: {
      summary:
        "A restrained healthcare UI subset emphasizing accessible forms, semantic alerts, and print-friendly summary cards.",
      tokens: [
        { name: "--hc-canvas", value: "#F4F3EE", usage: "Low-glare warm paper canvas", swatch: "#F4F3EE" },
        { name: "--hc-ink", value: "#151515", usage: "Primary clinical instructions (16.5:1)", swatch: "#151515" },
        { name: "--hc-focus", value: "#FF4D24", usage: "Keyboard focus outline & step marker", swatch: "#FF4D24" },
        { name: "--hc-border", value: "#D8D7D1", usage: "Hairline field and card dividers", swatch: "#D8D7D1" },
      ],
      components: [
        "Accessible Stepper with Completed State Icons",
        "Inline Error Summary + Field Recovery Hint",
        "Slot Selection Radio Card Group",
        "Pre-Visit Checklist Module",
      ],
    },
    testingAndIteration: {
      summary:
        "Focused validation checks examined keyboard-only traversal, zoom resilience, and caregiver booking clarity.",
      iterations: [
        {
          round: "Iteration 01",
          issueFound: "Caregivers hesitated when asked for 'Your phone number'.",
          changeMade:
            "Separated 'Patient details' from 'Who should receive SMS reminders?' with plain microcopy.",
        },
        {
          round: "Iteration 02",
          issueFound: "Date buttons felt cramped on 390 px screens.",
          changeMade:
            "Switched mobile slot selection to stacked 52 px height cards with clear weekday + time hierarchy.",
        },
      ],
    },
    finalSolution: {
      summary:
        "An empathetic, WCAG-aligned outpatient service flow that turns a stressful administrative task into four predictable, reassuring steps.",
      highlights: [
        "Full keyboard and screen-reader operability across calendar and stepper",
        "Plain-language referral guidance and caregiver support",
        "Actionable post-booking preparation checklist",
      ],
      gallery: [
        {
          id: "hc-g1",
          title: "Service Blueprint & Touchpoints",
          caption: "Aligning digital booking screens with reception desk handoffs.",
          aspect: "wide",
          motif: "flow",
        },
        {
          id: "hc-g2",
          title: "Mobile Slot Selection Cards",
          caption: "Large touch targets with unambiguous availability states.",
          aspect: "square",
          motif: "mobile",
        },
        {
          id: "hc-g3",
          title: "Desktop Summary Rail",
          caption: "Persistent booking overview preventing confirmation surprises.",
          aspect: "square",
          motif: "desktop",
        },
      ],
    },
    outcomesAndLearnings: {
      noteOnMetrics:
        "Demonstration template — no invented hospital KPIs or fabricated drop-off percentages are claimed.",
      qualitativeOutcomes: [
        "Illustrates accessibility-first service design integrated into visual direction rather than bolted on afterward.",
      ],
      learnings: [
        "Good UX writing is often the highest-leverage accessibility fix in complex forms.",
        "Designing for the most stressed user improves clarity for everyone.",
      ],
    },
  },
  {
    slug: "ecommerce-design-system",
    number: "03",
    title: "Atelier Forma",
    subtitle: "A modular editorial design system for multi-brand retail.",
    category: "E-commerce Design System",
    year: "2025",
    role: "Design Systems Lead",
    duration: "12-week systems architecture",
    isDemo: true,
    demoNotice:
      "Demonstration case study template — replace with Alessia Raciti's real design system or e-commerce work in src/data/case-studies.ts.",
    problemSummary:
      "Growing retail storefronts accumulated inconsistent product cards, ad-hoc promotional banners, and brittle checkout styles across desktop and mobile.",
    cardSpan: "standard",
    accentTone: "#FF4D24",
    coverMotif: "ecommerce",
    prototypeLink: {
      label: "Token library & component spec",
      href: null,
      note: "Link your Figma Design System or Storybook URL when ready.",
    },
    overview: {
      summary:
        "Atelier Forma is a tokenized e-commerce design system built to balance editorial brand storytelling with fast, unambiguous shopping and checkout patterns.",
      deliverables: [
        "Multi-tier token taxonomy (Primitive → Semantic → Component)",
        "42 documented responsive Figma components",
        "Product grid, filter drawer, and cart architecture",
        "Contribution and governance guidelines",
      ],
      teamContext: "Demonstration design systems project structured for cross-functional engineering alignment.",
    },
    contextAndChallenge: {
      narrative:
        "Editorial fashion and object brands often struggle between two extremes: visually rich lookbooks that hide add-to-cart controls, or generic e-commerce templates that erase brand character.",
      constraints: [
        "Support both high-imagery editorial storytelling and dense catalog filtering",
        "Keep token naming strictly semantic so seasonal campaigns never break accessibility",
        "Eliminate duplicate button, badge, and price-row implementations across squads",
      ],
    },
    myRole: {
      summary:
        "Audited UI drift, defined the token architecture, built core Figma components with auto-layout variants, and authored usage documentation.",
      responsibilities: [
        "Conducting an interface inventory across PLP, PDP, search, and checkout",
        "Establishing spacing scale, typographic ramp, and contrast-verified color pairings",
        "Designing adaptive Product Card variants for editorial vs. quick-shop contexts",
        "Partnering with frontend conventions (CSS custom properties & ARIA patterns)",
      ],
    },
    research: {
      approach:
        "Interface audit paired with designer-developer workflow interviews to pinpoint where handoff ambiguities and visual inconsistencies originated.",
      methods: [
        "Component inventory audit",
        "Design-to-code token mapping",
        "Checkout usability heuristics",
        "Responsive breakpoint stress-testing",
      ],
      findings: [
        {
          code: "DS-01",
          observation:
            "Seven subtly different button heights and four border-radius values existed across a single purchase funnel.",
          source: "Interface inventory",
        },
        {
          code: "DS-02",
          observation:
            "Promotional overlays placed text directly over unpredictable product photography, failing contrast checks.",
          source: "Visual QA review",
        },
        {
          code: "DS-03",
          observation:
            "Developers lacked clear rules for how 4-column desktop catalogs collapse onto 768 px tablets.",
          source: "Handoff critique",
        },
      ],
    },
    keyInsights: [
      {
        id: "ec-01",
        tag: "Token Discipline",
        title: "Semantic tokens protect brand expression from breaking contrast",
        finding:
          "Raw hex values copied across files make theme updates fragile.",
        implication:
          "Bind every component to semantic surface, ink, border, and accent tokens.",
      },
      {
        id: "ec-02",
        tag: "Editorial + Utility",
        title: "Separating imagery from metadata guarantees legibility",
        finding:
          "Placing prices and titles below clean image frames avoids contrast failures on light garments.",
        implication:
          "Use architectural hairline frames with dedicated typographic footers beneath every product photo.",
      },
      {
        id: "ec-03",
        tag: "Predictable Motion",
        title: "Subtle state feedback beats flashy hover animations",
        finding:
          "Aggressive image zoom and shifting badges distract shoppers scanning sizes and prices.",
        implication:
          "Limit card motion to controlled 220 ms image scale (1.03x) and crisp underline/arrow shifts.",
      },
    ],
    problemDefinition: {
      statement:
        "Retail design and engineering teams need a shared, tokenized component system that preserves editorial refinement while keeping catalog browsing and checkout effortless.",
      howMightWe: [
        "How might we unify lookbook storytelling and catalog utility inside one typographic grid?",
        "How might we make token names immediately legible to both designers and frontend engineers?",
        "How might we enforce contrast and touch-target minimums by default inside components?",
      ],
    },
    userJourney: [
      {
        stage: "01. Editorial Entry",
        userAction: "Explores seasonal campaign feature.",
        painPoint: "Cannot jump from editorial photo to product specs.",
        opportunity: "Numbered index callouts linking seamlessly to PDP drawers.",
      },
      {
        stage: "02. Catalog Filtering",
        userAction: "Filters by material, size, and availability.",
        painPoint: "Applied filters disappear on mobile scroll.",
        opportunity: "Sticky active-filter chip bar with one-tap clear.",
      },
      {
        stage: "03. Product Detail",
        userAction: "Inspects dimensions, materials, and size guide.",
        painPoint: "Key sizing info buried in unformatted paragraphs.",
        opportunity: "Structured monospace specification table paired with tactile size selectors.",
      },
      {
        stage: "04. Bag & Checkout",
        userAction: "Reviews cart drawer and proceeds to payment.",
        painPoint: "Unexpected shipping costs appear only on the final screen.",
        opportunity: "Transparent cost breakdown inside the slide-over bag drawer.",
      },
    ],
    ideation: {
      summary:
        "Tested multiple card densities and token naming hierarchies before standardizing on a 3-layer token model and 12-column Swiss editorial grid.",
      explorations: [
        {
          label: "Overlay Text Product Cards",
          decision: "Discarded",
          rationale: "Failed contrast on bright product photography and cluttered the object silhouette.",
        },
        {
          label: "Hairline Architectural Cards",
          decision: "Selected",
          rationale: "Kept photography pure while giving title, material, and tabular price clean breathing room.",
        },
        {
          label: "Single-Token Flat Naming",
          decision: "Discarded",
          rationale: "Hardcoded color names prevented future dark/seasonal theming without code rewrites.",
        },
      ],
    },
    wireframes: {
      summary:
        "System wireframes defined exact column spans, sticky rail behavior, and responsive collapse rules across 390 px, 768 px, and 1440 px.",
      comparison: {
        title: "Product Listing Card & Filter Architecture",
        beforeLabel: "Before — Ad-hoc catalog components",
        afterLabel: "After — Tokenized grid & hairline card system",
        beforePoints: [
          "Inconsistent image aspect ratios causing ragged rows",
          "Low-contrast badges floating on top of photography",
          "No shared keyboard focus pattern across filter controls",
        ],
        afterPoints: [
          "Locked 4:5 editorial aspect ratio with predictable grid rhythm",
          "Dedicated metadata bar with guaranteed AA contrast",
          "Unified focus ring and semantic disclosure controls across all drawers",
        ],
        rationale:
          "Predictable spatial rhythm lets the product photography carry emotional weight while controls stay quiet and dependable.",
      },
    },
    visualDesign: {
      summary:
        "Pairs Space Grotesk editorial headlines with IBM Plex Mono product codes and tabular pricing on warm archival paper tones.",
      principles: [
        "Hairline 1 px borders (`#D8D7D1`) replace heavy drop shadows",
        "Intentional 2 px border-radius conveys architectural precision",
        "Single vermilion accent reserved for active state, stock alerts, and primary checkout CTA",
      ],
      mockupType: "desktop",
      screenLabels: [
        "Token Architecture Matrix",
        "Editorial Catalog Grid",
        "Product Detail Specification View",
      ],
    },
    designSystem: {
      summary:
        "Every visual decision is expressed as a documented CSS custom property matching Figma variable names 1:1.",
      tokens: [
        { name: "--af-bg-canvas", value: "#F4F3EE", usage: "Storefront editorial canvas", swatch: "#F4F3EE" },
        { name: "--af-text-primary", value: "#151515", usage: "Product titles & prices", swatch: "#151515" },
        { name: "--af-border-subtle", value: "#D8D7D1", usage: "Grid hairlines & table dividers", swatch: "#D8D7D1" },
        { name: "--af-accent-cta", value: "#FF4D24", usage: "Active variant & bag highlight", swatch: "#FF4D24" },
      ],
      components: [
        "Editorial Product Card (4:5 + Quick-Add Slot)",
        "Accessible Size Selector Radio Matrix",
        "Slide-Over Cart Drawer with Focus Trap",
        "Filter Disclosure Accordion & Active Chips",
      ],
    },
    testingAndIteration: {
      summary:
        "Stress-tested components against long multilingual German/Italian titles, out-of-stock states, and narrow mobile viewports.",
      iterations: [
        {
          round: "Iteration 01",
          issueFound: "Long product names wrapped awkwardly beside price alignment.",
          changeMade:
            "Pinned price to a dedicated right-aligned tabular column with safe two-line title clamp.",
        },
        {
          round: "Iteration 02",
          issueFound: "Quick-add buttons relied on hover on desktop, hurting touch usability.",
          changeMade:
            "Made quick-add explicitly accessible via keyboard focus and persistent minimal trigger on touch devices.",
        },
      ],
    },
    finalSolution: {
      summary:
        "A cohesive retail design system proving that editorial restraint and commercial clarity reinforce each other when anchored in disciplined tokens.",
      highlights: [
        "1:1 Figma-to-CSS variable naming for effortless handoff",
        "Consistent 12-column responsive layout rules from 320 px to 1920 px",
        "Contrast-safe typography and keyboard-operable shopping flows",
      ],
      gallery: [
        {
          id: "ec-g1",
          title: "Token Hierarchy & Scale",
          caption: "Primitive, semantic, and component layers mapped cleanly to CSS variables.",
          aspect: "wide",
          motif: "tokens",
        },
        {
          id: "ec-g2",
          title: "Responsive Grid Rules",
          caption: "Adaptive 2-, 3-, and 4-column catalog transitions without visual drift.",
          aspect: "square",
          motif: "wireframe",
        },
        {
          id: "ec-g3",
          title: "PDP Specification Table",
          caption: "Monospace editorial specs for dimensions, care, and materials.",
          aspect: "square",
          motif: "desktop",
        },
      ],
    },
    outcomesAndLearnings: {
      noteOnMetrics:
        "Demonstration template — no fabricated revenue lift or checkout conversion numbers are included.",
      qualitativeOutcomes: [
        "Establishes a single source of truth bridging brand art direction and frontend engineering.",
      ],
      learnings: [
        "A design system succeeds through clear usage rules and edge-case documentation, not sheer component count.",
      ],
    },
  },
  {
    slug: "digital-product-dashboard",
    number: "04",
    title: "Helios Ops",
    subtitle: "Signal-first operational monitoring for distributed energy teams.",
    category: "Digital Product Dashboard",
    year: "2024",
    role: "Senior UX/UI Designer",
    duration: "9-week product architecture study",
    isDemo: true,
    demoNotice:
      "Demonstration case study template — replace with Alessia Raciti's real SaaS or data-heavy product work in src/data/case-studies.ts.",
    problemSummary:
      "Operations analysts monitored dozens of noisy KPI widgets with equal visual weight, slowing down incident triage during grid anomalies.",
    cardSpan: "wide",
    accentTone: "#151515",
    coverMotif: "dashboard",
    prototypeLink: {
      label: "Interactive triage workspace",
      href: null,
      note: "Insert a live prototype or demo link in src/data/case-studies.ts when available.",
    },
    overview: {
      summary:
        "Helios Ops restructures a cluttered telemetry dashboard into an exception-driven workspace where normal systems stay visually quiet and anomalies immediately command attention.",
      deliverables: [
        "Analyst task analysis & triage workflow",
        "Information density & hierarchy architecture",
        "Custom data visualization & table grammar",
        "Keyboard-first command and inspection patterns",
      ],
      teamContext: "Demonstration complex-data UX/UI study focused on signal-to-noise ratio.",
    },
    contextAndChallenge: {
      narrative:
        "Most operational dashboards fail not from missing data, but from visual democracy: when 24 charts shout equally loud in rainbow colors, genuine incidents disappear in the noise.",
      constraints: [
        "Must support long 8-hour monitoring shifts without visual fatigue",
        "High data density on 1440 px+ monitors while remaining inspectable on 768 px tablets",
        "Clear color-blind-safe differentiation between healthy, warning, and critical states",
      ],
    },
    myRole: {
      summary:
        "Reframed the dashboard around exception-based hierarchy, designed the data visualization grammar, and defined split-pane inspection interactions.",
      responsibilities: [
        "Mapping incident-response sequences from initial alert to root-cause log",
        "Replacing decorative radial gauges with high-precision sparklines and threshold bands",
        "Designing inline drawer inspection so analysts never lose context across pages",
        "Establishing monochrome-first data styling with intentional vermilion anomaly markers",
      ],
    },
    research: {
      approach:
        "Task analysis of incident triage patterns combined with data-visualization legibility principles (Tufte / Few) to cut non-data ink.",
      methods: [
        "Cognitive task analysis",
        "Data-ink ratio audit",
        "Alert fatigue mapping",
        "Table scanning benchmarks",
      ],
      findings: [
        {
          code: "OP-01",
          observation:
            "Analysts spend most of their first two minutes simply confirming which sites are healthy vs. degraded.",
          source: "Triage workflow analysis",
        },
        {
          code: "OP-02",
          observation:
            "Opening a node detail in a new browser tab breaks spatial memory of neighboring alerts.",
          source: "Navigation friction review",
        },
        {
          code: "OP-03",
          observation:
            "Rainbow chart palettes make multi-series comparisons unreadable for deuteranopia users.",
          source: "Accessibility audit",
        },
      ],
    },
    keyInsights: [
      {
        id: "op-01",
        tag: "Exception Design",
        title: "Silence healthy states so anomalies stand out instantly",
        finding:
          "Green badges on 40 healthy nodes create clutter rather than reassurance.",
        implication:
          "Render healthy metrics in calm muted ink; reserve high-contrast vermilion exclusively for threshold breaches.",
      },
      {
        id: "op-02",
        tag: "Contextual Inspection",
        title: "Keep the overview alive while inspecting details",
        finding:
          "Full-page transitions force analysts to backtrack constantly during multi-node incidents.",
        implication:
          "Introduce a keyboard-navigable split detail drawer alongside the live anomaly table.",
      },
      {
        id: "op-03",
        tag: "Data Grammar",
        title: "Threshold bands beat standalone numbers",
        finding:
          "A raw value like '84.2 MW' means nothing without expected operating range.",
        implication:
          "Pair every tabular metric with a compact sparkline showing normal band vs. current spike.",
      },
    ],
    problemDefinition: {
      statement:
        "Operations teams need an exception-first monitoring interface that suppresses routine noise and guides rapid, contextual root-cause inspection.",
      howMightWe: [
        "How might we communicate overall system health in a single quiet header band?",
        "How might we let analysts inspect node telemetry without losing their place in the queue?",
        "How might we make status readable without relying solely on red/green color distinctions?",
      ],
    },
    userJourney: [
      {
        stage: "01. Shift Handover",
        userAction: "Scans overall fleet status at start of shift.",
        painPoint: "Dozens of equal-priority widgets obscure open incidents.",
        opportunity: "Quiet status header summarizing active exceptions vs. nominal nodes.",
      },
      {
        stage: "02. Anomaly Triage",
        userAction: "Identifies which alert requires immediate action.",
        painPoint: "Severities look visually similar across long tables.",
        opportunity: "Distinct geometric severity glyphs (triangle, diamond, dot) + vermilion marker.",
      },
      {
        stage: "03. Deep Inspection",
        userAction: "Examines time-series spike and recent maintenance logs.",
        painPoint: "Opening separate routes loses queue position.",
        opportunity: "Split-pane inspection drawer with keyboard j/k row stepping.",
      },
      {
        stage: "04. Resolution Log",
        userAction: "Documents mitigation note for the next shift.",
        painPoint: "Notes stored in disconnected chat threads.",
        opportunity: "Inline timestamped shift annotation pinned directly to the event.",
      },
    ],
    ideation: {
      summary:
        "Moved away from symmetrical 4x4 KPI card grids toward an asymmetric signal rail + tabular workbench.",
      explorations: [
        {
          label: "Symmetrical KPI Card Wall",
          decision: "Discarded",
          rationale: "Equal card boxes gave minor metrics the same visual prominence as active outages.",
        },
        {
          label: "Exception Queue + Split Inspector",
          decision: "Selected",
          rationale: "Matched how analysts actually work: scan exceptions, inspect context, log resolution.",
        },
        {
          label: "Dark-Mode Neon Telemetry",
          decision: "Discarded",
          rationale: "Glowing neon lines caused halation fatigue and conflicted with calm editorial legibility.",
        },
      ],
    },
    wireframes: {
      summary:
        "Wireframes tested table column prioritization so essential identifiers, severity glyphs, and sparklines remain legible down to 1024 px.",
      comparison: {
        title: "Monitoring overview & alert triage",
        beforeLabel: "Before — Uniform KPI widget wall",
        afterLabel: "After — Exception-first workbench",
        beforePoints: [
          "16 boxed gauges competing equally for visual attention",
          "Red/green-only status indicators inaccessible to color-blind users",
          "Full-page reload required to inspect each station log",
        ],
        afterPoints: [
          "Nominal systems summarized quietly; active anomalies pinned top-left",
          "Dual-encoded status using shape + text label + accent contrast",
          "Instant split-pane inspection preserving full table scroll context",
        ],
        rationale:
          "Visual hierarchy should mirror operational urgency—when everything screams, nothing is heard.",
      },
    },
    visualDesign: {
      summary:
        "Precision Swiss editorial data design: crisp hairline grids, IBM Plex Mono telemetry values, and deliberate restraint in color usage.",
      principles: [
        "Monochrome baseline with Electric Vermilion strictly reserved for active threshold breaches",
        "Shape-encoded status icons paired with text labels for WCAG compliance",
        "Tabular alignment across every timestamp, load figure, and delta column",
      ],
      mockupType: "desktop",
      screenLabels: [
        "Exception Queue Overview",
        "Split-Pane Telemetry Inspector",
        "Threshold Sparkline Grammar",
      ],
    },
    designSystem: {
      summary:
        "Data-focused component primitives built for high information clarity without visual heaviness.",
      tokens: [
        { name: "--ops-surface", value: "#F4F3EE", usage: "Daylight-calibrated workspace surface", swatch: "#F4F3EE" },
        { name: "--ops-ink", value: "#151515", usage: "Primary series lines & telemetry values", swatch: "#151515" },
        { name: "--ops-muted", value: "#595954", usage: "Nominal baselines & axis ticks", swatch: "#595954" },
        { name: "--ops-alert", value: "#FF4D24", usage: "Active anomaly marker & breach band", swatch: "#FF4D24" },
      ],
      components: [
        "Dual-Encoded Severity Badge (Shape + Label)",
        "Threshold Band Sparkline Cell",
        "Keyboard-Steppable Telemetry Table",
        "Contextual Split-Pane Inspector",
      ],
    },
    testingAndIteration: {
      summary:
        "Walkthrough critiques focused on table scan speed and preventing accidental alert dismissal.",
      iterations: [
        {
          round: "Iteration 01",
          issueFound: "Monospace timestamps competed visually with site names.",
          changeMade:
            "Stepped timestamp ink down to muted secondary contrast while keeping site IDs bold.",
        },
        {
          round: "Iteration 02",
          issueFound: "On 768 px tablets, split pane squeezed the table columns.",
          changeMade:
            "Converted inspector into a clean slide-over sheet below 1024 px with Escape-key dismissal.",
        },
      ],
    },
    finalSolution: {
      summary:
        "A disciplined operational workbench that proves complex technical products can feel as calm, legible, and human-centered as great editorial print.",
      highlights: [
        "Exception-driven hierarchy cutting visual noise dramatically",
        "Accessible shape + color + text data visualization grammar",
        "Context-preserving split-pane triage workflow",
      ],
      gallery: [
        {
          id: "op-g1",
          title: "Workbench Layout & Split Inspector",
          caption: "Keeping queue visibility intact while drilling into node diagnostics.",
          aspect: "wide",
          motif: "desktop",
        },
        {
          id: "op-g2",
          title: "Data-Ink Sparkline Spec",
          caption: "Inline operating range bands with unambiguous breach markers.",
          aspect: "square",
          motif: "architecture",
        },
        {
          id: "op-g3",
          title: "Alert State Grammar",
          caption: "Non-color-dependent status symbols validated for accessibility.",
          aspect: "square",
          motif: "tokens",
        },
      ],
    },
    outcomesAndLearnings: {
      noteOnMetrics:
        "Demonstration template — no fabricated MTTR reductions or invented enterprise figures are stated.",
      qualitativeOutcomes: [
        "Showcases information-architecture rigor applied to dense technical interfaces.",
      ],
      learnings: [
        "Removing decorative boxes and redundant status badges unlocks immediate scannability.",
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
