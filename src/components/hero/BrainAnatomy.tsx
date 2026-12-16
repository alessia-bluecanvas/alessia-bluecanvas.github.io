"use client";

import { getSiteCopy } from "@/data/site-copy";
import { useLocale } from "@/context/LanguageContext";

interface BrainAnatomyProps {
  activeStage: 0 | 1 | 2;
}

export function BrainAnatomy({ activeStage }: BrainAnatomyProps) {
  const { locale } = useLocale();
  const copy = getSiteCopy(locale);
  const analyticalTags = copy.hero.analyticalTags;
  const creativeTags = copy.hero.creativeTags;

  return (
    <svg
      viewBox="0 0 920 620"
      role="img"
      aria-labelledby="brain-svg-title brain-svg-desc"
      className="h-auto w-full select-none overflow-visible"
    >
      <title id="brain-svg-title">{copy.hero.svg.title}</title>
      <desc id="brain-svg-desc">{copy.hero.svg.desc}</desc>

      <defs>
        <pattern
          id="brain-micro-grid"
          width="18"
          height="18"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 18 0 L 0 0 0 18"
            fill="none"
            stroke="#151515"
            strokeOpacity="0.13"
            strokeWidth="0.75"
          />
        </pattern>
        <pattern
          id="brain-creative-dots"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="3" cy="3" r="1.2" fill="#FF4D24" fillOpacity="0.34" />
        </pattern>
        <clipPath id="left-hemisphere-clip">
          <path d="M448 122 C406 112 346 118 296 154 C252 186 226 238 224 294 C222 344 242 392 276 426 C306 456 348 470 388 468 C416 467 438 456 448 440 Z" />
        </clipPath>
        <clipPath id="right-hemisphere-clip">
          <path d="M472 122 C514 112 574 118 624 154 C668 186 694 238 696 294 C698 344 678 392 644 426 C614 456 572 470 532 468 C504 467 482 456 472 440 Z" />
        </clipPath>
      </defs>

      {/* Architectural plate framing hairlines */}
      <g className="brain-plate-frame" aria-hidden="true">
        <line
          x1="460"
          y1="42"
          x2="460"
          y2="578"
          stroke="#D8D7D1"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <line
          x1="44"
          y1="310"
          x2="876"
          y2="310"
          stroke="#D8D7D1"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <path d="M36 52 H56 M36 52 V72" stroke="#767671" strokeWidth="1" fill="none" />
        <path d="M884 52 H864 M884 52 V72" stroke="#767671" strokeWidth="1" fill="none" />
        <path d="M36 568 H56 M36 568 V548" stroke="#767671" strokeWidth="1" fill="none" />
        <path d="M884 568 H864 M884 568 V548" stroke="#767671" strokeWidth="1" fill="none" />

        <text
          x="64"
          y="64"
          fill="#575752"
          fontSize="10"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          letterSpacing="1.2"
        >
          {copy.hero.svg.figLabel}
        </text>
        <text
          x="856"
          y="64"
          textAnchor="end"
          fill="#575752"
          fontSize="10"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          letterSpacing="1.2"
        >
          {copy.hero.svg.phaseLabels[activeStage]}
        </text>
      </g>

      {/* LEFT HEMISPHERE: ANALYTICAL STRUCTURE */}
      <g className="brain-left" style={{ transformOrigin: "360px 300px" }}>
        <rect
          x="215"
          y="110"
          width="240"
          height="370"
          fill="url(#brain-micro-grid)"
          clipPath="url(#left-hemisphere-clip)"
          className="brain-analytical-fill"
        />

        <path
          className="brain-contour brain-contour-left"
          d="M448 122 C406 112 346 118 296 154 C252 186 226 238 224 294 C222 344 242 392 276 426 C306 456 348 470 388 468 C416 467 438 456 448 440 L448 122 Z"
          fill="none"
          stroke="#151515"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        <path
          className="brain-contour-secondary"
          d="M448 104 C396 94 332 104 282 142 C234 178 206 236 205 298"
          fill="none"
          stroke="#767671"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        <g className="brain-internal-left" fill="none" stroke="#151515" strokeWidth="1.35">
          <path className="brain-sulcus" d="M446 168 H366 L334 200 H266" />
          <path className="brain-sulcus" d="M446 232 H390 L360 262 V328 L322 366 H254" />
          <path className="brain-sulcus" d="M446 310 H314 L286 282 V222" />
          <path className="brain-sulcus" d="M446 382 H374 L344 412 V456" />
          <path
            className="brain-sulcus"
            d="M366 168 V124 M334 200 V254 M390 232 V190 M374 382 V338"
            strokeOpacity="0.55"
          />
        </g>

        <g className="analytical-overlay" aria-hidden="true">
          <rect x="252" y="188" width="64" height="42" rx="2" fill="#F4F3EE" stroke="#151515" strokeWidth="1.2" />
          <line x1="260" y1="201" x2="306" y2="201" stroke="#151515" strokeWidth="1.2" />
          <line x1="260" y1="210" x2="294" y2="210" stroke="#767671" strokeWidth="1" />
          <line x1="260" y1="218" x2="286" y2="218" stroke="#767671" strokeWidth="1" />

          <rect x="336" y="272" width="86" height="54" rx="2" fill="#F4F3EE" stroke="#151515" strokeWidth="1.2" />
          <rect x="344" y="280" width="22" height="14" fill="#151515" />
          <rect x="372" y="280" width="42" height="6" fill="#D8D7D1" />
          <rect x="372" y="290" width="30" height="4" fill="#D8D7D1" />
          <line x1="344" y1="306" x2="414" y2="306" stroke="#D8D7D1" strokeWidth="1" />
          <rect x="344" y="313" width="32" height="5" fill="#FF4D24" />

          <rect x="278" y="366" width="68" height="46" rx="2" fill="#F4F3EE" stroke="#151515" strokeWidth="1.2" />
          <circle cx="294" cy="389" r="7" fill="none" stroke="#151515" strokeWidth="1.2" />
          <line x1="308" y1="384" x2="338" y2="384" stroke="#151515" strokeWidth="1.1" />
          <line x1="308" y1="393" x2="330" y2="393" stroke="#767671" strokeWidth="1" />

          <text x="248" y="140" fill="#575752" fontSize="9" fontFamily="var(--font-ibm-plex-mono), monospace">
            GRID.12 / X-01
          </text>
          <text x="280" y="492" fill="#575752" fontSize="9" fontFamily="var(--font-ibm-plex-mono), monospace">
            {copy.hero.svg.analyticalSystem}
          </text>
        </g>

        <g className="brain-nodes-left">
          <circle className="brain-node" cx="366" cy="168" r="4" fill="#151515" />
          <circle className="brain-node" cx="334" cy="200" r="4" fill="#F4F3EE" stroke="#151515" strokeWidth="1.8" />
          <circle className="brain-node" cx="390" cy="232" r="4.5" fill="#FF4D24" />
          <circle className="brain-node" cx="314" cy="310" r="4" fill="#151515" />
          <circle className="brain-node" cx="374" cy="382" r="4" fill="#F4F3EE" stroke="#151515" strokeWidth="1.8" />
          <circle className="brain-node" cx="286" cy="282" r="3.5" fill="#151515" />
          <circle className="brain-node" cx="344" cy="412" r="3.5" fill="#FF4D24" />
        </g>

        <g className="analytical-labels" aria-hidden="true">
          {analyticalTags.map((tag, idx) => {
            const yPos = 152 + idx * 54;
            const anchorX = idx % 2 === 0 ? 196 : 182;
            return (
              <g key={tag} className="annotation-item">
                <line
                  x1={anchorX + 6}
                  y1={yPos - 3}
                  x2={232}
                  y2={yPos - 3}
                  stroke="#767671"
                  strokeWidth="0.85"
                  strokeDasharray="2 2"
                />
                <rect
                  x={anchorX}
                  y={yPos - 6}
                  width="5"
                  height="5"
                  fill={idx === 2 || idx === 4 ? "#FF4D24" : "#151515"}
                />
                <text
                  x={anchorX - 8}
                  y={yPos}
                  textAnchor="end"
                  fill="#151515"
                  fontSize="11.5"
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                  letterSpacing="0.4"
                >
                  {tag}
                </text>
              </g>
            );
          })}
        </g>
      </g>

      {/* RIGHT HEMISPHERE: CREATIVE INTUITION */}
      <g className="brain-right" style={{ transformOrigin: "560px 300px" }}>
        <rect
          x="466"
          y="110"
          width="240"
          height="370"
          fill="url(#brain-creative-dots)"
          clipPath="url(#right-hemisphere-clip)"
          className="brain-creative-fill"
        />

        <path
          className="brain-contour brain-contour-right"
          d="M472 122 C514 112 574 118 624 154 C668 186 694 238 696 294 C698 344 678 392 644 426 C614 456 572 470 532 468 C504 467 482 456 472 440 L472 122 Z"
          fill="none"
          stroke="#151515"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        <path
          className="brain-contour-secondary"
          d="M476 106 C530 96 594 110 644 150 C690 188 716 248 714 314"
          fill="none"
          stroke="#FF4D24"
          strokeWidth="1.6"
        />

        <g className="brain-internal-right" fill="none">
          <path className="brain-sulcus" d="M476 176 C524 152 576 168 614 202 C642 228 656 260 652 294" stroke="#151515" strokeWidth="1.5" />
          <path className="brain-sulcus" d="M476 238 C536 220 564 268 608 264 C644 260 662 234 674 220" stroke="#FF4D24" strokeWidth="1.8" />
          <path className="brain-sulcus" d="M476 314 C526 304 548 358 594 352 C636 346 654 310 668 318" stroke="#151515" strokeWidth="1.5" />
          <path className="brain-sulcus" d="M476 384 C520 374 542 426 592 414 C624 406 640 382 652 366" stroke="#151515" strokeWidth="1.35" />
          <path className="brain-sulcus" d="M522 146 C504 204 566 250 532 324 C504 384 548 432 586 452" stroke="#767671" strokeWidth="1.1" />
        </g>

        <g className="creative-overlay" aria-hidden="true">
          <path
            d="M542 182 C572 162 618 184 610 220 C602 252 554 256 538 232 C526 212 522 195 542 182 Z"
            fill="#FF4D24"
            fillOpacity="0.16"
            stroke="#FF4D24"
            strokeWidth="1.3"
          />
          <circle cx="622" cy="322" r="28" fill="#F4F3EE" stroke="#151515" strokeWidth="1.3" />
          <circle cx="628" cy="316" r="10" fill="#FF4D24" />
          <text
            x="522"
            y="344"
            fill="#151515"
            fontSize="36"
            fontWeight="600"
            fontFamily="var(--font-space-grotesk), sans-serif"
            letterSpacing="-2"
          >
            Aa
          </text>
          <path
            d="M506 410 Q552 378 594 408 T662 396"
            fill="none"
            stroke="#FF4D24"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <text x="546" y="492" fill="#C63310" fontSize="9" fontFamily="var(--font-ibm-plex-mono), monospace">
            {copy.hero.svg.creativeExpression}
          </text>
        </g>

        <g className="brain-nodes-right">
          <circle className="brain-node" cx="552" cy="176" r="4.5" fill="#FF4D24" />
          <circle className="brain-node" cx="614" cy="202" r="4" fill="#151515" />
          <circle className="brain-node" cx="608" cy="264" r="4.5" fill="#F4F3EE" stroke="#FF4D24" strokeWidth="2" />
          <circle className="brain-node" cx="594" cy="352" r="4" fill="#151515" />
          <circle className="brain-node" cx="532" cy="324" r="3.5" fill="#FF4D24" />
          <circle className="brain-node" cx="592" cy="414" r="4" fill="#F4F3EE" stroke="#151515" strokeWidth="1.8" />
        </g>

        <g className="creative-labels" aria-hidden="true">
          {creativeTags.map((tag, idx) => {
            const yPos = 152 + idx * 54;
            const anchorX = idx % 2 === 0 ? 724 : 738;
            return (
              <g key={tag} className="annotation-item">
                <line
                  x1={688}
                  y1={yPos - 3}
                  x2={anchorX - 6}
                  y2={yPos - 3}
                  stroke="#767671"
                  strokeWidth="0.85"
                  strokeDasharray="2 2"
                />
                <circle
                  cx={anchorX - 2}
                  cy={yPos - 3}
                  r="3"
                  fill={idx === 0 || idx === 3 ? "#FF4D24" : "#151515"}
                />
                <text
                  x={anchorX + 8}
                  y={yPos}
                  textAnchor="start"
                  fill="#151515"
                  fontSize="11.5"
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                  letterSpacing="0.4"
                >
                  {tag}
                </text>
              </g>
            );
          })}
        </g>
      </g>

      {/* CENTRAL SYNAPTIC BRIDGE */}
      <g className="brain-bridge" aria-hidden="true">
        <path d="M432 198 H488" stroke="#151515" strokeWidth="1.4" />
        <path d="M424 252 H496" stroke="#FF4D24" strokeWidth="1.8" />
        <path d="M424 310 H496" stroke="#151515" strokeWidth="1.6" />
        <path d="M430 368 H490" stroke="#151515" strokeWidth="1.4" />
        <circle cx="460" cy="252" r="4" fill="#FF4D24" />
        <circle cx="460" cy="310" r="5" fill="#F4F3EE" stroke="#151515" strokeWidth="2" />
        <circle cx="460" cy="368" r="3.5" fill="#151515" />

        <path
          d="M448 442 C448 476 446 502 440 524 M472 442 C472 476 474 502 480 524"
          fill="none"
          stroke="#151515"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line x1="444" y1="486" x2="476" y2="486" stroke="#767671" strokeWidth="1" />
        <line x1="442" y1="504" x2="478" y2="504" stroke="#767671" strokeWidth="1" />
      </g>

      {/* PHASE 3: THE INTERSECTION */}
      <g className="intersection-ui" style={{ opacity: 0 }} aria-hidden="true">
        <path
          className="intersection-diamond"
          d="M196 310 L328 164 L460 310 L592 164 L724 310 L592 456 L460 310 L328 456 Z"
          fill="none"
          stroke="#151515"
          strokeWidth="1.4"
          strokeDasharray="6 4"
        />

        <g className="intersection-card">
          <rect x="294" y="196" width="332" height="228" rx="3" fill="#F4F3EE" stroke="#151515" strokeWidth="2" />
          <line x1="294" y1="226" x2="626" y2="226" stroke="#151515" strokeWidth="1.4" />
          <circle cx="312" cy="211" r="3.5" fill="#151515" />
          <circle cx="325" cy="211" r="3.5" fill="#767671" />
          <circle cx="338" cy="211" r="3.5" fill="#FF4D24" />
          <text x="612" y="214" textAnchor="end" fill="#575752" fontSize="9" fontFamily="var(--font-ibm-plex-mono), monospace">
            {copy.hero.svg.systemCraft}
          </text>

          <rect x="314" y="244" width="122" height="16" rx="1" fill="#151515" />
          <rect x="314" y="268" width="96" height="7" rx="1" fill="#D8D7D1" />
          <rect x="314" y="281" width="112" height="7" rx="1" fill="#D8D7D1" />
          <rect x="314" y="294" width="76" height="7" rx="1" fill="#D8D7D1" />

          <rect x="314" y="320" width="94" height="28" rx="2" fill="#FF4D24" />
          <text
            x="361"
            y="338"
            textAnchor="middle"
            fill="#F4F3EE"
            fontSize="9.5"
            fontFamily="var(--font-ibm-plex-mono), monospace"
            letterSpacing="0.8"
          >
            {copy.hero.svg.clarityCta}
          </text>

          <rect x="456" y="244" width="150" height="104" rx="2" fill="#ECEAE3" stroke="#151515" strokeWidth="1.2" />
          <path
            d="M472 326 C496 270 530 270 546 302 C562 334 584 268 594 262"
            fill="none"
            stroke="#FF4D24"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="496" cy="288" r="5" fill="#151515" />
          <circle cx="546" cy="302" r="5" fill="#F4F3EE" stroke="#151515" strokeWidth="2" />
          <circle cx="594" cy="262" r="5" fill="#FF4D24" />

          <line x1="314" y1="368" x2="606" y2="368" stroke="#D8D7D1" strokeWidth="1" />
          <rect x="314" y="382" width="54" height="20" rx="2" fill="none" stroke="#151515" strokeWidth="1.2" />
          <rect x="378" y="382" width="54" height="20" rx="2" fill="none" stroke="#151515" strokeWidth="1.2" />
          <rect x="442" y="382" width="54" height="20" rx="2" fill="none" stroke="#151515" strokeWidth="1.2" />
          <rect x="506" y="382" width="100" height="20" rx="2" fill="#151515" />
        </g>

        <circle cx="196" cy="310" r="4.5" fill="#151515" />
        <circle cx="460" cy="310" r="5.5" fill="#FF4D24" />
        <circle cx="724" cy="310" r="4.5" fill="#151515" />
      </g>
    </svg>
  );
}
