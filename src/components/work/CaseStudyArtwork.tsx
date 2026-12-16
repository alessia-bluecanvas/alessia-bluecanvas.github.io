import type { CaseStudy } from "@/data/case-studies";

interface CaseStudyArtworkProps {
  motif: CaseStudy["coverMotif"];
  title: string;
}

export function CaseStudyArtwork({ motif, title }: CaseStudyArtworkProps) {
  if (motif === "fintech") {
    return (
      <svg
        viewBox="0 0 640 400"
        role="img"
        aria-label={`${title} — Fintech mobile cash-flow visual preview`}
        className="h-full w-full"
      >
        <rect width="640" height="400" fill="#ECEAE3" />
        {/* Architectural grid lines */}
        <line x1="0" y1="200" x2="640" y2="200" stroke="#D8D7D1" strokeWidth="1" />
        <line x1="320" y1="0" x2="320" y2="400" stroke="#D8D7D1" strokeWidth="1" />
        {/* Left annotation block */}
        <text x="36" y="56" fill="#575752" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
          DEMO SPECIMEN · MOBILE FINTECH
        </text>
        <text x="36" y="130" fill="#151515" fontSize="42" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif" letterSpacing="-2">
          €4,280
        </text>
        <text x="36" y="156" fill="#C63310" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
          SAFE TO SPEND · AFTER TAX SPLIT
        </text>
        {/* Allocation bar */}
        <rect x="36" y="180" width="220" height="12" fill="#D8D7D1" />
        <rect x="36" y="180" width="142" height="12" fill="#151515" />
        <rect x="178" y="180" width="54" height="12" fill="#FF4D24" />
        <text x="36" y="218" fill="#575752" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
          64% OPERATING · 25% TAX RESERVE · 11% BUFFER
        </text>

        {/* Mobile device frame on right */}
        <g transform="translate(358 34)">
          <rect x="0" y="0" width="212" height="332" rx="16" fill="#F4F3EE" stroke="#151515" strokeWidth="2.2" />
          <line x1="76" y1="16" x2="136" y2="16" stroke="#151515" strokeWidth="3" strokeLinecap="round" />
          <text x="20" y="54" fill="#575752" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
            INVOICE CLEARED
          </text>
          <text x="20" y="84" fill="#151515" fontSize="24" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            +€2,400.00
          </text>
          <rect x="20" y="102" width="172" height="1" fill="#D8D7D1" />
          {/* Split preview rows */}
          <rect x="20" y="118" width="172" height="44" rx="2" fill="#ECEAE3" stroke="#151515" strokeWidth="1" />
          <text x="30" y="137" fill="#151515" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
            TAX RESERVE (25%)
          </text>
          <text x="30" y="153" fill="#C63310" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
            → €600.00 RESERVED
          </text>

          <rect x="20" y="174" width="172" height="44" rx="2" fill="#F4F3EE" stroke="#D8D7D1" strokeWidth="1" />
          <text x="30" y="193" fill="#151515" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
            SAFE TO SPEND (75%)
          </text>
          <text x="30" y="209" fill="#575752" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
            → €1,800.00 AVAILABLE
          </text>

          <rect x="20" y="258" width="172" height="38" rx="2" fill="#151515" />
          <text x="106" y="281" textAnchor="middle" fill="#F4F3EE" fontSize="10.5" fontFamily="var(--font-ibm-plex-mono), monospace" letterSpacing="1">
            CONFIRM SPLIT →
          </text>
        </g>
      </svg>
    );
  }

  if (motif === "healthcare") {
    return (
      <svg
        viewBox="0 0 640 400"
        role="img"
        aria-label={`${title} — Accessible healthcare booking preview`}
        className="h-full w-full"
      >
        <rect width="640" height="400" fill="#151515" />
        <g stroke="#2E2E2B" strokeWidth="1">
          <line x1="0" y1="100" x2="640" y2="100" />
          <line x1="0" y1="200" x2="640" y2="200" />
          <line x1="0" y1="300" x2="640" y2="300" />
          <line x1="160" y1="0" x2="160" y2="400" />
          <line x1="320" y1="0" x2="320" y2="400" />
          <line x1="480" y1="0" x2="480" y2="400" />
        </g>

        {/* Booking flow sheet */}
        <rect x="44" y="42" width="552" height="316" rx="3" fill="#F4F3EE" />
        <text x="72" y="78" fill="#C63310" fontSize="10.5" fontFamily="var(--font-ibm-plex-mono), monospace">
          STEP 02 / 04 · EARLIEST AVAILABLE OPENINGS
        </text>
        <text x="72" y="110" fill="#151515" fontSize="24" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Select an outpatient appointment
        </text>

        {/* 3 accessible slot cards */}
        <g transform="translate(72 134)">
          <rect x="0" y="0" width="154" height="106" rx="2" fill="#151515" />
          <circle cx="20" cy="24" r="5" fill="#FF4D24" />
          <text x="34" y="28" fill="#FF4D24" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
            EARLIEST
          </text>
          <text x="16" y="60" fill="#F4F3EE" fontSize="16" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            Thu · 14 May
          </text>
          <text x="16" y="82" fill="#D8D7D1" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
            09:30 · Clinic North
          </text>

          <rect x="172" y="0" width="154" height="106" rx="2" fill="#ECEAE3" stroke="#151515" strokeWidth="1.4" />
          <rect x="188" y="18" width="10" height="10" fill="none" stroke="#151515" strokeWidth="1.5" />
          <text x="206" y="27" fill="#575752" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
            OPEN
          </text>
          <text x="188" y="60" fill="#151515" fontSize="16" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            Fri · 15 May
          </text>
          <text x="188" y="82" fill="#575752" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
            11:15 · Central Wing
          </text>

          <rect x="344" y="0" width="154" height="106" rx="2" fill="#ECEAE3" stroke="#D8D7D1" strokeWidth="1.4" />
          <rect x="360" y="18" width="10" height="10" fill="none" stroke="#151515" strokeWidth="1.5" />
          <text x="378" y="27" fill="#575752" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
            OPEN
          </text>
          <text x="360" y="60" fill="#151515" fontSize="16" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            Mon · 18 May
          </text>
          <text x="360" y="82" fill="#575752" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
            14:00 · Clinic North
          </text>
        </g>

        {/* Bottom accessible checklist cue */}
        <line x1="72" y1="270" x2="568" y2="270" stroke="#D8D7D1" strokeWidth="1" />
        <rect x="72" y="292" width="16" height="16" fill="#FF4D24" />
        <text x="100" y="304" fill="#151515" fontSize="11.5" fontFamily="var(--font-ibm-plex-mono), monospace">
          WCAG 2.2 AA · KEYBOARD &amp; CAREGIVER VERIFIED FLOW
        </text>
      </svg>
    );
  }

  if (motif === "ecommerce") {
    return (
      <svg
        viewBox="0 0 640 400"
        role="img"
        aria-label={`${title} — E-commerce design system token matrix preview`}
        className="h-full w-full"
      >
        <rect width="640" height="400" fill="#F4F3EE" />
        <rect x="28" y="28" width="584" height="344" fill="none" stroke="#151515" strokeWidth="1.6" />
        <line x1="230" y1="28" x2="230" y2="372" stroke="#151515" strokeWidth="1.2" />
        <line x1="28" y1="196" x2="612" y2="196" stroke="#151515" strokeWidth="1.2" />

        {/* Quadrant 1: Typographic Scale */}
        <text x="48" y="64" fill="#C63310" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
          TOKENS / TYPE
        </text>
        <text x="48" y="138" fill="#151515" fontSize="64" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif" letterSpacing="-3">
          Aa
        </text>
        <text x="48" y="172" fill="#575752" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
          SPACE GROTESK · 4:5 GRID
        </text>

        {/* Quadrant 2: Swatch Tokens */}
        <text x="252" y="64" fill="#575752" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
          SEMANTIC COLOR MATRIX
        </text>
        <rect x="252" y="84" width="76" height="72" fill="#151515" />
        <rect x="342" y="84" width="76" height="72" fill="#FF4D24" />
        <rect x="432" y="84" width="76" height="72" fill="#ECEAE3" stroke="#151515" strokeWidth="1" />
        <rect x="522" y="84" width="68" height="72" fill="#D8D7D1" />
        <text x="252" y="176" fill="#575752" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
          #151515 · #FF4D24 · #ECEAE3 · #D8D7D1
        </text>

        {/* Quadrant 3: Hairline Product Card Spec */}
        <text x="48" y="228" fill="#575752" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
          COMPONENT / CARD
        </text>
        <rect x="48" y="244" width="160" height="84" fill="#ECEAE3" stroke="#151515" strokeWidth="1.2" />
        <circle cx="128" cy="286" r="24" fill="none" stroke="#151515" strokeWidth="1.5" />
        <line x1="48" y1="342" x2="140" y2="342" stroke="#151515" strokeWidth="2.5" />
        <text x="208" y="346" textAnchor="end" fill="#151515" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
          €180
        </text>

        {/* Quadrant 4: Spacing & Grid Rhythm */}
        <text x="252" y="228" fill="#575752" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
          12-COLUMN RESPONSIVE ARCHITECTURE
        </text>
        {Array.from({ length: 12 }, (_, idx) => (
          <rect
            key={idx}
            x={252 + idx * 28}
            y="246"
            width="18"
            height="98"
            fill={idx === 2 || idx === 3 || idx === 8 ? "#FF4D24" : "#D8D7D1"}
            fillOpacity={idx === 2 || idx === 3 || idx === 8 ? "0.8" : "0.7"}
          />
        ))}
      </svg>
    );
  }

  // dashboard
  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label={`${title} — Signal-first telemetry dashboard preview`}
      className="h-full w-full"
    >
      <rect width="640" height="400" fill="#ECEAE3" />
      <rect x="28" y="28" width="584" height="344" rx="2" fill="#F4F3EE" stroke="#151515" strokeWidth="1.8" />
      <line x1="28" y1="68" x2="612" y2="68" stroke="#151515" strokeWidth="1.2" />
      <text x="48" y="52" fill="#151515" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
        HELIOS OPS · EXCEPTION-FIRST TELEMETRY
      </text>
      <circle cx="574" cy="48" r="5" fill="#FF4D24" />
      <text x="560" y="52" textAnchor="end" fill="#C63310" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
        2 ACTIVE BREACHES
      </text>

      {/* Left exception queue */}
      <line x1="392" y1="68" x2="392" y2="372" stroke="#D8D7D1" strokeWidth="1.2" />
      {[
        { y: 92, id: "NODE-04B", val: "94.2 MW", alert: true },
        { y: 152, id: "NODE-11A", val: "88.7 MW", alert: true },
        { y: 212, id: "NODE-02C", val: "61.0 MW", alert: false },
        { y: 272, id: "NODE-08F", val: "58.4 MW", alert: false },
      ].map((row) => (
        <g key={row.id} transform={`translate(48 ${row.y})`}>
          <rect
            x="0"
            y="0"
            width="324"
            height="46"
            rx="2"
            fill={row.alert ? "#ECEAE3" : "#F4F3EE"}
            stroke={row.alert ? "#151515" : "#D8D7D1"}
            strokeWidth={row.alert ? "1.3" : "1"}
          />
          {row.alert ? (
            <polygon points="18,15 26,30 10,30" fill="#FF4D24" />
          ) : (
            <circle cx="18" cy="23" r="4" fill="#767671" />
          )}
          <text x="38" y="27" fill="#151515" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
            {row.id}
          </text>
          {/* Mini sparkline */}
          <polyline
            points={row.alert ? "128,32 152,29 176,28 196,12 222,16" : "128,26 152,24 176,27 196,25 222,26"}
            fill="none"
            stroke={row.alert ? "#FF4D24" : "#575752"}
            strokeWidth="1.8"
          />
          <text x="310" y="27" textAnchor="end" fill="#151515" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace">
            {row.val}
          </text>
        </g>
      ))}

      {/* Right contextual inspector drawer */}
      <text x="412" y="102" fill="#C63310" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
        INSPECTOR · NODE-04B
      </text>
      <text x="412" y="128" fill="#151515" fontSize="18" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
        Load threshold spike
      </text>
      <rect x="412" y="148" width="180" height="82" fill="#ECEAE3" stroke="#D8D7D1" />
      {/* Normal band */}
      <rect x="412" y="180" width="180" height="28" fill="#D8D7D1" fillOpacity="0.6" />
      <path
        d="M422 204 L454 198 L486 196 L516 164 L548 168 L582 174"
        fill="none"
        stroke="#FF4D24"
        strokeWidth="2.2"
      />
      <circle cx="516" cy="164" r="4.5" fill="#151515" />

      <line x1="412" y1="254" x2="592" y2="254" stroke="#D8D7D1" />
      <text x="412" y="278" fill="#575752" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
        BAND: 55.0 — 72.0 MW
      </text>
      <text x="412" y="298" fill="#151515" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
        PEAK: 94.2 MW (+30.8%)
      </text>
      <rect x="412" y="320" width="180" height="32" rx="2" fill="#151515" />
      <text x="502" y="340" textAnchor="middle" fill="#F4F3EE" fontSize="10" fontFamily="var(--font-ibm-plex-mono), monospace">
        LOG SHIFT MITIGATION
      </text>
    </svg>
  );
}
