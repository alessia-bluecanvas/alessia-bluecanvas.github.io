import type { CaseStudy } from "@/data/case-studies";

interface CaseStudyArtworkProps {
  motif: CaseStudy["coverMotif"];
  title: string;
}

export function CaseStudyArtwork({ motif, title }: CaseStudyArtworkProps) {
  if (motif === "chefos") {
    return (
      <svg
        viewBox="0 0 640 400"
        role="img"
        aria-label={`${title} — Piattaforma gestionale web e mobile per cucine professionali`}
        className="h-full w-full"
      >
        <rect width="640" height="400" fill="#151515" />
        <g stroke="#2B2B28" strokeWidth="1">
          <line x1="0" y1="80" x2="640" y2="80" />
          <line x1="0" y1="160" x2="640" y2="160" />
          <line x1="0" y1="240" x2="640" y2="240" />
          <line x1="0" y1="320" x2="640" y2="320" />
          <line x1="160" y1="0" x2="160" y2="400" />
          <line x1="320" y1="0" x2="320" y2="400" />
          <line x1="480" y1="0" x2="480" y2="400" />
        </g>

        {/* Left web dashboard & operations overview */}
        <g transform="translate(32 34)">
          <rect x="0" y="0" width="356" height="332" rx="4" fill="#F4F3EE" stroke="#151515" strokeWidth="1.5" />
          <rect x="0" y="0" width="356" height="42" rx="4" fill="#FFFFFF" />
          <line x1="0" y1="42" x2="356" y2="42" stroke="#D8D7D1" strokeWidth="1" />
          <rect x="16" y="11" width="20" height="20" rx="5" fill="#1D5BFF" />
          <text x="44" y="25" fill="#1D5BFF" fontSize="11" fontWeight="700" fontFamily="var(--font-space-grotesk), sans-serif" letterSpacing="0.8">
            CHEFOS
          </text>
          <rect x="242" y="12" width="98" height="18" rx="9" fill="#E8F0FF" />
          <text x="291" y="24" textAnchor="middle" fill="#1D5BFF" fontSize="9" fontFamily="var(--font-ibm-plex-mono), monospace">
            19/32 OCCUPATI
          </text>

          {/* Table map preview */}
          <text x="16" y="66" fill="#575752" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
            SALA · TAVOLI ATTIVI
          </text>
          {[
            { n: "05", busy: false },
            { n: "06", busy: false },
            { n: "07", busy: false },
            { n: "08", busy: true },
            { n: "09", busy: true },
            { n: "10", busy: false },
            { n: "11", busy: false },
            { n: "12", busy: true },
            { n: "13", busy: true },
            { n: "14", busy: true },
            { n: "15", busy: true },
            { n: "16", busy: true },
          ].map((t, idx) => {
            const col = idx % 6;
            const row = Math.floor(idx / 6);
            const x = 16 + col * 55;
            const y = 78 + row * 40;
            return (
              <g key={t.n}>
                <rect
                  x={x}
                  y={y}
                  width="46"
                  height="32"
                  rx="6"
                  fill="#FFFFFF"
                  stroke={t.busy ? "#1D5BFF" : "#D8D7D1"}
                  strokeWidth={t.busy ? "1.8" : "1"}
                />
                <text
                  x={x + 23}
                  y={y + 20}
                  textAnchor="middle"
                  fill={t.busy ? "#1D5BFF" : "#767671"}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-space-grotesk), sans-serif"
                >
                  {t.n}
                </text>
              </g>
            );
          })}

          {/* Operational modules strip */}
          <line x1="16" y1="176" x2="340" y2="176" stroke="#D8D7D1" strokeWidth="1" />
          <text x="16" y="198" fill="#575752" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
            MODULI INTEGRATI · WEB &amp; MOBILE
          </text>

          <rect x="16" y="210" width="154" height="48" rx="4" fill="#FFFFFF" stroke="#D8D7D1" />
          <text x="26" y="229" fill="#151515" fontSize="10.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            Camera HACCP
          </text>
          <text x="26" y="246" fill="#575752" fontSize="9" fontFamily="var(--font-ibm-plex-mono), monospace">
            OCR +4.0°C · IMMUTABILE
          </text>

          <rect x="184" y="210" width="156" height="48" rx="4" fill="#FFFFFF" stroke="#D8D7D1" />
          <text x="194" y="229" fill="#151515" fontSize="10.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            Slider Ricettario
          </text>
          <text x="194" y="246" fill="#1D5BFF" fontSize="9" fontFamily="var(--font-ibm-plex-mono), monospace">
            150 PORZIONI · FOOD COST
          </text>

          <rect x="16" y="268" width="154" height="46" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeOpacity="0.4" />
          <text x="26" y="287" fill="#92400E" fontSize="10" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            Allergeni live
          </text>
          <text x="26" y="303" fill="#92400E" fontSize="8.8" fontFamily="var(--font-ibm-plex-mono), monospace">
            Latticini · Sedano · Pesce
          </text>

          <rect x="184" y="268" width="156" height="46" rx="4" fill="#151515" />
          <circle cx="198" cy="291" r="5" fill="#FF4D24" />
          <text x="210" y="288" fill="#F4F3EE" fontSize="10" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            Panic Button SOS
          </text>
          <text x="210" y="303" fill="#D8D7D1" fontSize="8.8" fontFamily="var(--font-ibm-plex-mono), monospace">
            Alert stock + Voice-to-Task
          </text>
        </g>

        {/* Right mobile phone: Comande */}
        <g transform="translate(414 28)">
          <rect x="0" y="0" width="194" height="344" rx="20" fill="#FFFFFF" stroke="#2B2B28" strokeWidth="3" />
          <line x1="72" y1="14" x2="122" y2="14" stroke="#151515" strokeWidth="3" strokeLinecap="round" />

          <text x="16" y="42" fill="#151515" fontSize="14" fontWeight="700" fontFamily="var(--font-space-grotesk), sans-serif">
            Comande
          </text>
          <rect x="100" y="28" width="78" height="20" rx="10" fill="#1D5BFF" />
          <text x="139" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="var(--font-space-grotesk), sans-serif">
            + Aggiungi
          </text>

          {/* Filter pills */}
          <rect x="16" y="56" width="44" height="18" rx="9" fill="#151515" />
          <text x="38" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="var(--font-space-grotesk), sans-serif">
            Pronte (2)
          </text>
          <rect x="66" y="56" width="54" height="18" rx="9" fill="#F4F3EE" stroke="#D8D7D1" />
          <text x="93" y="68" textAnchor="middle" fill="#575752" fontSize="8" fontFamily="var(--font-space-grotesk), sans-serif">
            In Corso (2)
          </text>

          {/* Order Card 1 */}
          <rect x="14" y="86" width="166" height="106" rx="8" fill="#FFFFFF" stroke="#D8D7D1" />
          <text x="24" y="106" fill="#151515" fontSize="11" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            Tavolo 1
          </text>
          <rect x="104" y="94" width="66" height="16" rx="8" fill="#DCFCE7" />
          <text x="137" y="105" textAnchor="middle" fill="#166534" fontSize="7.8" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            Pronta al ritiro
          </text>
          <text x="24" y="126" fill="#151515" fontSize="9" fontFamily="var(--font-inter), sans-serif">
            2x Filetto al Pepe Verde
          </text>
          <text x="24" y="142" fill="#151515" fontSize="9" fontFamily="var(--font-inter), sans-serif">
            1x Tartare di Ricciola
          </text>
          <rect x="24" y="156" width="146" height="24" rx="6" fill="#1D5BFF" />
          <text x="97" y="172" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            Segna servita
          </text>

          {/* Order Card 2 */}
          <rect x="14" y="202" width="166" height="84" rx="8" fill="#FFFFFF" stroke="#D8D7D1" />
          <text x="24" y="222" fill="#151515" fontSize="11" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            Tavolo 12
          </text>
          <rect x="104" y="210" width="66" height="16" rx="8" fill="#FEF3C7" />
          <text x="137" y="221" textAnchor="middle" fill="#92400E" fontSize="7.8" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            In preparazione
          </text>
          <text x="24" y="244" fill="#151515" fontSize="9" fontFamily="var(--font-inter), sans-serif">
            2x Risotto allo Zafferano
          </text>
          <text x="24" y="260" fill="#575752" fontSize="8.5" fontFamily="var(--font-inter), sans-serif">
            1x Patate Fondenti
          </text>

          {/* Bottom Tab Bar */}
          <line x1="12" y1="302" x2="182" y2="302" stroke="#D8D7D1" strokeWidth="1" />
          <text x="34" y="324" textAnchor="middle" fill="#767671" fontSize="8" fontFamily="var(--font-space-grotesk), sans-serif">
            Tavoli
          </text>
          <text x="76" y="324" textAnchor="middle" fill="#1D5BFF" fontSize="8" fontWeight="700" fontFamily="var(--font-space-grotesk), sans-serif">
            Comande
          </text>
          <text x="122" y="324" textAnchor="middle" fill="#767671" fontSize="8" fontFamily="var(--font-space-grotesk), sans-serif">
            Ricettario
          </text>
          <text x="164" y="324" textAnchor="middle" fill="#767671" fontSize="8" fontFamily="var(--font-space-grotesk), sans-serif">
            Conti
          </text>
        </g>
      </svg>
    );
  }

  // connesso
  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label={`${title} — App mobile per passaggi di consegne tra studenti e lavoratori`}
      className="h-full w-full"
    >
      <rect width="640" height="400" fill="#ECEAE3" />
      <g stroke="#D8D7D1" strokeWidth="1">
        <line x1="0" y1="200" x2="640" y2="200" />
        <line x1="320" y1="0" x2="320" y2="400" />
      </g>

      {/* Left handover summary block */}
      <g transform="translate(36 44)">
        <text x="0" y="14" fill="#C63310" fontSize="10.5" fontFamily="var(--font-ibm-plex-mono), monospace">
          CONNESSO · PASSAGGIO DI CONSEGNE
        </text>
        <text x="0" y="54" fill="#151515" fontSize="30" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif" letterSpacing="-1">
          Assenza serena,
        </text>
        <text x="0" y="88" fill="#151515" fontSize="30" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif" letterSpacing="-1">
          rientro chiaro.
        </text>

        {/* Handover flow nodes */}
        <g transform="translate(0 120)">
          <rect x="0" y="0" width="278" height="52" rx="3" fill="#F4F3EE" stroke="#151515" strokeWidth="1.2" />
          <circle cx="20" cy="26" r="6" fill="#FF4D24" />
          <text x="38" y="22" fill="#151515" fontSize="11" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            01 · Scheda assenza
          </text>
          <text x="38" y="38" fill="#575752" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
            DATE · ATTIVITÀ · LINK CONDIVISI
          </text>

          <line x1="20" y1="52" x2="20" y2="68" stroke="#151515" strokeWidth="1.4" strokeDasharray="3 3" />

          <rect x="0" y="68" width="278" height="52" rx="3" fill="#F4F3EE" stroke="#151515" strokeWidth="1.2" />
          <circle cx="20" cy="94" r="6" fill="#166534" />
          <text x="38" y="90" fill="#151515" fontSize="11" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            02 · Presa in carico confermata
          </text>
          <text x="38" y="106" fill="#166534" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
            3/3 ATTIVITÀ COPERTE DAL TEAM
          </text>

          <line x1="20" y1="120" x2="20" y2="136" stroke="#151515" strokeWidth="1.4" strokeDasharray="3 3" />

          <rect x="0" y="136" width="278" height="52" rx="3" fill="#151515" />
          <circle cx="20" cy="162" r="6" fill="#F4F3EE" />
          <text x="38" y="158" fill="#F4F3EE" fontSize="11" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            03 · Riepilogo al rientro
          </text>
          <text x="38" y="174" fill="#D8D7D1" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace">
            COMPLETATE · NOTE · PROSSIMI PASSI
          </text>
        </g>
      </g>

      {/* Right mobile preview */}
      <g transform="translate(362 32)">
        <rect x="0" y="0" width="224" height="336" rx="18" fill="#F4F3EE" stroke="#151515" strokeWidth="2.2" />
        <line x1="82" y1="15" x2="142" y2="15" stroke="#151515" strokeWidth="3" strokeLinecap="round" />

        <text x="20" y="46" fill="#C63310" fontSize="9" fontFamily="var(--font-ibm-plex-mono), monospace">
          ASSENZA · 12 – 16 MAG
        </text>
        <text x="20" y="70" fill="#151515" fontSize="18" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Passaggio attivo
        </text>

        {/* Task card 1 */}
        <rect x="18" y="88" width="188" height="68" rx="4" fill="#FFFFFF" stroke="#151515" strokeWidth="1.2" />
        <text x="28" y="108" fill="#151515" fontSize="10.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Slide consegna progetto
        </text>
        <rect x="28" y="118" width="84" height="16" rx="8" fill="#DCFCE7" />
        <text x="70" y="129" textAnchor="middle" fill="#166534" fontSize="8" fontWeight="600" fontFamily="var(--font-ibm-plex-mono), monospace">
          IN CARICO · MARCO
        </text>
        <text x="28" y="147" fill="#575752" fontSize="8.5" fontFamily="var(--font-ibm-plex-mono), monospace">
          Scadenza: Gio 14:00 · 2 allegati
        </text>

        {/* Task card 2 */}
        <rect x="18" y="166" width="188" height="68" rx="4" fill="#FFFFFF" stroke="#D8D7D1" strokeWidth="1.2" />
        <text x="28" y="186" fill="#151515" fontSize="10.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Appunti modulo UX
        </text>
        <rect x="28" y="196" width="82" height="16" rx="8" fill="#DCFCE7" />
        <text x="69" y="207" textAnchor="middle" fill="#166534" fontSize="8" fontWeight="600" fontFamily="var(--font-ibm-plex-mono), monospace">
          IN CARICO · SARA
        </text>
        <text x="28" y="225" fill="#575752" fontSize="8.5" fontFamily="var(--font-ibm-plex-mono), monospace">
          Note condivise · Aggiornato
        </text>

        {/* Return digest button */}
        <rect x="18" y="254" width="188" height="36" rx="3" fill="#151515" />
        <text x="112" y="276" textAnchor="middle" fill="#F4F3EE" fontSize="9.5" fontFamily="var(--font-ibm-plex-mono), monospace" letterSpacing="0.8">
          APRI RIEPILOGO RIENTRO →
        </text>

        {/* Bottom nav */}
        <line x1="18" y1="306" x2="206" y2="306" stroke="#D8D7D1" strokeWidth="1" />
        <text x="50" y="323" textAnchor="middle" fill="#C63310" fontSize="8" fontWeight="600" fontFamily="var(--font-ibm-plex-mono), monospace">
          Assenze
        </text>
        <text x="112" y="323" textAnchor="middle" fill="#767671" fontSize="8" fontFamily="var(--font-ibm-plex-mono), monospace">
          In carico
        </text>
        <text x="174" y="323" textAnchor="middle" fill="#767671" fontSize="8" fontFamily="var(--font-ibm-plex-mono), monospace">
          Rientro
        </text>
      </g>
    </svg>
  );
}
