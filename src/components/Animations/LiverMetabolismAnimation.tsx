import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
  organId?: string;
}

type LiverMode = 'fed' | 'fasting' | 'bile';

export const LiverMetabolismAnimation: React.FC<Props> = ({ level, organId }) => {
  const initialMode: LiverMode = organId === 'gallenblase' ? 'bile' : 'fed';
  const [mode, setMode] = useState<LiverMode>(initialMode);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const { time } = useSimClock(playing, speed, 0.4);
  const p = ((time % 1) + 1) % 1;

  // Dynamic visual gauges that make FED vs FASTING unmistakably distinct!
  const glycogenPct = mode === 'fed' ? Math.round(30 + p * 62) : Math.round(92 - p * 67);
  const bloodGlucose = mode === 'fed' ? Math.round(148 - p * 52) : Math.round(82 + Math.sin(p * Math.PI) * 8);
  const accent = mode === 'fed' ? '#38bdf8' : mode === 'fasting' ? '#f97316' : '#84cc16';

  // Number of visible glycogen beads stored inside the hepatocyte box (2..12)
  const storedBeads = Math.max(2, Math.min(12, Math.round((glycogenPct / 100) * 12)));

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>
            {mode === 'fed'
              ? '1. Nach dem Essen: Zucker SPEICHERN (Insulin aktiv)'
              : mode === 'fasting'
              ? '2. Fastenphase: Speicher LEEREN (Glukagon aktiv)'
              : '3. Galle & Fettverdauung im Zwölffingerdarm'}
          </h4>
          <span>
            {mode === 'fed' && 'Darm liefert viel Zucker → Leber füllt den Glykogen-Speicher auf!'}
            {mode === 'fasting' && 'Kein Zucker vom Darm → Leber baut Glykogen ab & schickt Glukose ins Blut!'}
            {mode === 'bile' && 'Grüne Gallensalze zerteilen große Fettkugeln in winzige Mizellen für die Lipase!'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          <button type="button" className={`sim-btn ${mode === 'fed' ? 'primary' : ''}`} onClick={() => setMode('fed')}>
            Nach dem Essen
          </button>
          <button type="button" className={`sim-btn ${mode === 'fasting' ? 'primary' : ''}`} onClick={() => setMode('fasting')}>
            Fastenphase
          </button>
          <button type="button" className={`sim-btn ${mode === 'bile' ? 'primary' : ''}`} onClick={() => setMode('bile')}>
            Galle & Fett
          </button>
        </div>
      </div>

      <div className="sim-stage">
        {mode === 'fed' && (
          <svg viewBox="0 0 420 236" aria-label="Leber nach dem Essen speichert Glukose als Glykogen">
            {/* Banner */}
            <rect x="16" y="8" width="388" height="26" rx="8" fill="rgba(56, 189, 248, 0.16)" stroke="#38bdf8" strokeWidth="1.4" />
            <text x="210" y="25" textAnchor="middle" fill="#7dd3fc" fontSize="8.8" fontWeight="800">
              INSULIN AKTIV: Zucker strömt vom Darm HINEIN → Glykogen-Speicher wächst!
            </text>

            {/* Left: Gut / Portal Vein FULL of sugar */}
            <rect x="18" y="64" width="102" height="106" rx="12" fill="rgba(250, 204, 21, 0.14)" stroke="#facc15" strokeWidth="2" />
            <text x="69" y="84" textAnchor="middle" fill="#fef08a" fontSize="8.4" fontWeight="700">Darm & Pfortader</text>
            <text x="69" y="96" textAnchor="middle" fill="#fde047" fontSize="7.2">viel Glukose!</text>
            {[0, 1, 2, 3].map((i) => (
              <circle key={i} cx={44 + (i % 2) * 48} cy={120 + Math.floor(i / 2) * 26} r="7" fill="#facc15" stroke="#fff" strokeWidth="1" />
            ))}

            {/* Animated golden glucose packets flowing INTO liver */}
            <line x1="122" y1="118" x2="154" y2="118" stroke="#facc15" strokeWidth="5" strokeDasharray="5 4" />
            <polygon points="150,111 162,118 150,125" fill="#facc15" />
            {[0, 0.5].map((off) => (
              <circle key={off} cx={122 + ((p + off) % 1) * 44} cy="118" r="6" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.4" />
            ))}

            {/* Center: Liver Hepatocyte filling up with Glycogen Chains */}
            <rect x="164" y="48" width="136" height="136" rx="16" fill="rgba(14, 165, 233, 0.14)" stroke="#38bdf8" strokeWidth="2.4" />
            <text x="232" y="68" textAnchor="middle" fill="#bae6fd" fontSize="8.8" fontWeight="800">Leberzelle (Hepatozyt)</text>
            <text x="232" y="81" textAnchor="middle" fill="#7dd3fc" fontSize="7.2">baut Glykogen-Ketten auf ↓</text>

            {/* Growing chain of linked glycogen beads */}
            {Array.from({ length: storedBeads }).map((_, i) => {
              const col = i % 4;
              const row = Math.floor(i / 4);
              const bx = 186 + col * 30;
              const by = 104 + row * 28;
              return (
                <g key={i}>
                  {col > 0 && <line x1={bx - 30} y1={by} x2={bx} y2={by} stroke="#38bdf8" strokeWidth="3" />}
                  <circle cx={bx} cy={by} r="8.5" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.4" />
                </g>
              );
            })}

            {/* Right: Liver vein outgoing calm */}
            <rect x="322" y="64" width="80" height="106" rx="12" fill="rgba(52, 211, 153, 0.12)" stroke="#34d399" strokeWidth="1.8" />
            <text x="362" y="86" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="700">Lebervene</text>
            <text x="362" y="100" textAnchor="middle" fill="var(--text-muted)" fontSize="7">normaler</text>
            <text x="362" y="111" textAnchor="middle" fill="var(--text-muted)" fontSize="7">Blutzucker</text>
            <text x="362" y="138" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="800" fontFamily="monospace">{bloodGlucose}</text>
            <text x="362" y="151" textAnchor="middle" fill="var(--text-muted)" fontSize="6.8">mg/dL ↓</text>

            {/* Bottom Live Gauges */}
            <g transform="translate(18, 198)">
              <text x="0" y="10" fill="#7dd3fc" fontSize="7.8" fontWeight="700">Glykogen-Speicher steigt: {glycogenPct}%</text>
              <rect x="0" y="14" width="190" height="12" rx="6" fill="var(--bg-panel)" stroke="var(--border-subtle)" />
              <rect x="0" y="14" width={(glycogenPct / 100) * 190} height="12" rx="6" fill="#38bdf8" />

              <text x="210" y="10" fill="#34d399" fontSize="7.8" fontWeight="700">Blutzucker sinkt normal: {bloodGlucose} mg/dL</text>
              <rect x="210" y="14" width="190" height="12" rx="6" fill="var(--bg-panel)" stroke="var(--border-subtle)" />
              <rect x="210" y="14" width={Math.min(190, ((bloodGlucose - 50) / 120) * 190)} height="12" rx="6" fill="#34d399" />
            </g>
          </svg>
        )}

        {mode === 'fasting' && (
          <svg viewBox="0 0 420 236" aria-label="Leber in der Fastenphase baut Glykogen ab und gibt Glukose ab">
            {/* Banner */}
            <rect x="16" y="8" width="388" height="26" rx="8" fill="rgba(249, 115, 22, 0.16)" stroke="#f97316" strokeWidth="1.4" />
            <text x="210" y="25" textAnchor="middle" fill="#fdba74" fontSize="8.8" fontWeight="800">
              GLUKAGON AKTIV: Darm leer → Leber baut Glykogen ab & versorgt Gehirn & Muskeln!
            </text>

            {/* Left: Gut EMPTY */}
            <rect x="18" y="64" width="96" height="106" rx="12" fill="rgba(100, 116, 139, 0.12)" stroke="#64748b" strokeWidth="1.8" strokeDasharray="5 4" />
            <text x="66" y="92" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.2" fontWeight="700">Darm / Pfortader</text>
            <text x="66" y="114" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontWeight="700">LEER</text>
            <text x="66" y="129" textAnchor="middle" fill="var(--text-muted)" fontSize="7">(längere Esspause)</text>

            {/* Center: Liver Hepatocyte BREAKING DOWN Glycogen */}
            <rect x="134" y="48" width="136" height="136" rx="16" fill="rgba(249, 115, 22, 0.14)" stroke="#f97316" strokeWidth="2.4" />
            <text x="202" y="68" textAnchor="middle" fill="#fed7aa" fontSize="8.8" fontWeight="800">Leberzelle (Hepatozyt)</text>
            <text x="202" y="81" textAnchor="middle" fill="#fb923c" fontSize="7.2">zerlegt Speicher in Glukose →</text>

            {Array.from({ length: storedBeads }).map((_, i) => {
              const col = i % 4;
              const row = Math.floor(i / 4);
              const bx = 156 + col * 30;
              const by = 104 + row * 28;
              return (
                <g key={i}>
                  <circle cx={bx} cy={by} r="8.5" fill="#ea580c" stroke="#ffedd5" strokeWidth="1.4" />
                </g>
              );
            })}

            {/* Animated glucose packets shooting OUT of liver into blood! */}
            <line x1="272" y1="118" x2="310" y2="118" stroke="#facc15" strokeWidth="5" strokeDasharray="5 4" />
            <polygon points="306,111 318,118 306,125" fill="#facc15" />
            {[0, 0.5].map((off) => (
              <circle key={off} cx={272 + ((p + off) % 1) * 44} cy="118" r="6.5" fill="#facc15" stroke="#fff" strokeWidth="1.4" />
            ))}

            {/* Right: Brain & Muscles receiving stable glucose */}
            <rect x="320" y="64" width="82" height="106" rx="12" fill="rgba(250, 204, 21, 0.14)" stroke="#facc15" strokeWidth="2" />
            <text x="361" y="86" textAnchor="middle" fill="#fef08a" fontSize="7.8" fontWeight="700">Gehirn &</text>
            <text x="361" y="97" textAnchor="middle" fill="#fef08a" fontSize="7.8" fontWeight="700">Muskeln</text>
            <text x="361" y="136" textAnchor="middle" fill="#facc15" fontSize="14" fontWeight="800" fontFamily="monospace">{bloodGlucose}</text>
            <text x="361" y="149" textAnchor="middle" fill="#fde047" fontSize="6.8">mg/dL stabil!</text>

            {/* Bottom Live Gauges */}
            <g transform="translate(18, 198)">
              <text x="0" y="10" fill="#fb923c" fontSize="7.8" fontWeight="700">Glykogen-Speicher leert sich: {glycogenPct}%</text>
              <rect x="0" y="14" width="190" height="12" rx="6" fill="var(--bg-panel)" stroke="var(--border-subtle)" />
              <rect x="0" y="14" width={(glycogenPct / 100) * 190} height="12" rx="6" fill="#f97316" />

              <text x="210" y="10" fill="#facc15" fontSize="7.8" fontWeight="700">Blutzucker bleibt stabil: {bloodGlucose} mg/dL</text>
              <rect x="210" y="14" width="190" height="12" rx="6" fill="var(--bg-panel)" stroke="var(--border-subtle)" />
              <rect x="210" y="14" width={Math.min(190, ((bloodGlucose - 50) / 120) * 190)} height="12" rx="6" fill="#facc15" />
            </g>
          </svg>
        )}

        {mode === 'bile' && (
          <svg viewBox="0 0 420 236" aria-label="Galle emulgiert großen Fetttropfen in winzige Mizellen">
            <rect x="16" y="8" width="388" height="26" rx="8" fill="rgba(132, 204, 22, 0.16)" stroke="#84cc16" strokeWidth="1.4" />
            <text x="210" y="25" textAnchor="middle" fill="#bef264" fontSize="8.6" fontWeight="800">
              EMULGIERUNG: Gallensalze wirken wie Spülmittel für Fett im Zwölffingerdarm!
            </text>

            {/* Step 1: Large fat globule */}
            <g transform="translate(76, 122)">
              <circle r={42 - p * 4} fill="#facc15" fillOpacity="0.8" stroke="#ca8a04" strokeWidth="2.5" />
              <text x="0" y="-2" textAnchor="middle" fill="#422006" fontSize="9.2" fontWeight="800">Großer</text>
              <text x="0" y="11" textAnchor="middle" fill="#422006" fontSize="9.2" fontWeight="800">Fetttropfen</text>
              <text x="0" y="60" textAnchor="middle" fill="var(--text-muted)" fontSize="7.4">kaum angreifbar</text>
            </g>

            {/* Step 2: Green bile salts */}
            <line x1="126" y1="122" x2="174" y2="122" stroke="#84cc16" strokeWidth="4" strokeDasharray="5 4" />
            <polygon points="170,115 182,122 170,129" fill="#84cc16" />
            <text x="152" y="102" textAnchor="middle" fill="#bef264" fontSize="7.8" fontWeight="700">Gallensalze</text>
            <text x="152" y="113" textAnchor="middle" fill="var(--text-muted)" fontSize="6.8">(aus Gallenblase)</text>

            {/* Step 3: Tiny Micelles surrounded by green ring */}
            {[
              { x: 222, y: 84 },
              { x: 256, y: 122 },
              { x: 222, y: 160 },
            ].map((m, i) => (
              <g key={i} transform={`translate(${m.x + Math.sin(p * Math.PI * 2 + i) * 4}, ${m.y})`}>
                <circle r="15" fill="#eab308" fillOpacity="0.65" stroke="#84cc16" strokeWidth="3.2" strokeDasharray="4 3" />
                <circle r="5" fill="#fef08a" />
              </g>
            ))}
            <text x="236" y="196" textAnchor="middle" fill="#bef264" fontSize="7.6" fontWeight="700">Winzige Mizellen</text>

            {/* Step 4: Pancreatic Lipase splits micelles into absorbable fatty acids */}
            <line x1="278" y1="122" x2="314" y2="122" stroke="#c084fc" strokeWidth="3.5" strokeDasharray="4 4" />
            <polygon points="310,116 320,122 310,128" fill="#c084fc" />
            <text x="296" y="104" textAnchor="middle" fill="#d8b4fe" fontSize="7.6" fontWeight="700">Lipase</text>

            {/* Absorbed fatty acids entering intestinal villi */}
            {[
              { x: 356, y: 84 },
              { x: 378, y: 108 },
              { x: 354, y: 136 },
              { x: 380, y: 158 },
            ].map((fa, i) => (
              <g key={i} transform={`translate(${fa.x}, ${fa.y + Math.cos(p * Math.PI * 2 + i) * 4})`}>
                <rect x="-8" y="-5" width="16" height="10" rx="5" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1.2" />
              </g>
            ))}
            <text x="366" y="196" textAnchor="middle" fill="#d8b4fe" fontSize="7.6" fontWeight="700">Fettsäuren → Darm</text>

            <text x="210" y="224" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.6">
              Ohne Galle könnten die Lipase-Enzyme das Fett kaum erreichen und es bliebe unverdaut!
            </text>
          </svg>
        )}
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((pl) => !pl)} speed={speed} onSpeedChange={setSpeed} />

      <SimContextBox
        level={level}
        accent={accent}
        content={{
          what: {
            grundschule:
              mode === 'fed'
                ? 'Nach dem Essen kommt viel Zucker aus dem Darm an. Deine Leber packt den Überschuss ordentlich in kleine Vorratspakete (Glykogen), damit der Blutzucker normal bleibt!'
                : mode === 'fasting'
                ? 'Wenn du schläfst oder lange nichts gegessen hast, holt die Leber den Zucker aus ihrem Vorrat wieder heraus und schickt ihn an Gehirn und Muskeln!'
                : 'Galle wirkt genau wie Spülmittel in einer fettigen Pfanne: Sie zerteilt große Fettkugeln in winzige Tröpfchen, damit die Verdauungs-Enzyme (Lipasen) sie spalten können!',
            matura:
              mode === 'fed'
                ? 'Bei hohem Blutzucker schüttet die Bauchspeicheldrüse Insulin aus. Die Leber nimmt Glukose über die Pfortader auf und baut daraus verzweigte Glykogen-Ketten (Glykogensynthese).'
                : mode === 'fasting'
                ? 'In der Fastenphase signalisiert Glukagon den Leberzellen den Abbau von Glykogen (Glykogenolyse) und die Neubildung von Zucker (Gluconeogenese) zur Stabilisierung des Blutzuckers.'
                : 'Amphipathische Gallensäuren emulgieren Nahrungsfette zu winzigen Mizellen und vergrößern so die Angriffsfläche für die Pankreas-Lipase um ein Vielfaches.',
            uni:
              mode === 'fed'
                ? 'Hoher Insulin/Glukagon-Quotient aktiviert die Glykogensynthase und Lipogenese in Hepatozyten; Glukose wird über GLUT2 insulinunabhängig aufgenommen.'
                : mode === 'fasting'
                ? 'Glukagon (G_s/cAMP/PKA) hemmt Glykogensynthase und aktiviert Glykogenphosphorylase sowie PEPCK/FBPase-1 (Gluconeogenese) und Ketogenese.'
                : '>90 % der Gallensäuren werden im terminalen Ileum rückresorbiert und kehren über die Pfortader zur Leber zurück (enterohepatischer Kreislauf).'
          },
          why: {
            grundschule: 'Die Leber ist gleichzeitig Energiespeicher, Chemie-Fabrik und Fett-Helfer — ohne sie wäre dein Körper schon nach wenigen Stunden ohne Kraft!',
            matura: 'Sie puffert Schwankungen zwischen Mahlzeiten und Esspausen zuverlässig ab und entgiftet zudem Medikamente und Ammoniak.',
            uni: 'Leberinsuffizienz führt zu Hypoglykämie, Hyperammoniämie, Ikterus, Gerinnungsstörungen und Fettmalabsorption (Steatorrhoe).'
          },
          controls: {
            grundschule: 'Schalte oben zwischen allen 3 Situationen um und vergleiche die blauen Speicher-Balken unten im Bild!',
            matura: 'Vergleiche den Richtungspfeil und die beiden Live-Messbalken zwischen „Nach dem Essen“ (Aufbau) und „Fastenphase“ (Abbau).',
            uni: 'Stelle Tempo 0,5× ein, um Glykogen-Auf-/Abbau und die Mizellen-Spaltung durch Pankreas-Lipase in Ruhe nachzuvollziehen.'
          }
        }}
      />
    </div>
  );
};
