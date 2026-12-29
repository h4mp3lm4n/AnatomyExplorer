import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
  organId?: string;
}

type VesselMode = 'artery' | 'vein' | 'capillary';

export const BloodVesselsAnimation: React.FC<Props> = ({ level, organId }) => {
  const initialMode: VesselMode =
    organId === 'venen' ? 'vein' : organId === 'kapillaren' ? 'capillary' : 'artery';

  const [mode, setMode] = useState<VesselMode>(initialMode);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  // Shared parameter slider meaning depends on mode:
  // artery: elastic compliance / heart rate pressure, vein: muscle pump strength, capillary: oncotic pressure / hydration
  const [param, setParam] = useState(62);

  const { time } = useSimClock(playing, speed, mode === 'artery' ? 1.15 : mode === 'vein' ? 0.55 : 0.7);
  const phase = ((time % 1) + 1) % 1;

  // Artery Windkessel math
  const pulseWave = Math.pow(Math.max(0, Math.sin(phase * Math.PI * 2)), 2) * (phase < 0.5 ? 1 : 0.25);
  const complianceFactor = 0.4 + (param / 100) * 0.9; // higher = softer elastic aorta
  const wallStretch = pulseWave * 11 * complianceFactor;
  const systolicP = Math.round(115 + (1 - param / 100) * 45);
  const diastolicP = Math.round(68 + (param / 100) * 16);
  const meanFlowSpeed = 0.6 + (pulseWave * 0.7 + 0.35);

  // Vein muscle pump math
  const pumpCycle = Math.sin(phase * Math.PI * 2);
  const calfSqueeze = Math.max(0, pumpCycle) * (param / 100);
  const upperValveOpen = pumpCycle > -0.05;
  const lowerValveOpen = pumpCycle < -0.15;

  // Capillary Starling exchange math
  // Arterial end hydrostatic ~35 mmHg, Venous end ~15 mmHg, oncotic plasma pressure adjustable 18..34 mmHg
  const pOnc = Math.round(18 + (param / 100) * 16);
  const pHydroArt = 35;
  const pHydroVen = 15;
  const netArt = pHydroArt - pOnc; // >0 = filtration out
  const netVen = pHydroVen - pOnc; // <0 = resorption in
  const eqPos = Math.max(0.08, Math.min(0.92, (pHydroArt - pOnc) / (pHydroArt - pHydroVen)));

  const accent = mode === 'artery' ? '#ef4444' : mode === 'vein' ? '#3b82f6' : '#14b8a6';

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>
            {mode === 'artery'
              ? 'Arterieller Windkessel & Pulswelle'
              : mode === 'vein'
              ? 'Venöse Muskelpumpe & Taschenklappen'
              : 'Starling-Kapillaraustausch (Filtration & Resorption)'}
          </h4>
          <span>
            {mode === 'artery' && `RR ≈ ${systolicP}/${diastolicP} mmHg · ${pulseWave > 0.35 ? 'Systolische Dehnung' : 'Diastolische Rückstellung'}`}
            {mode === 'vein' && (calfSqueeze > 0.25 ? 'Muskel kontrahiert → obere Klappe offen, Blut steigt ↑' : 'Muskel entspannt → untere Klappe öffnet, Rückfluss gestoppt')}
            {mode === 'capillary' && `Kolloidosmotischer Druck: ${pOnc} mmHg · Filtration: +${Math.max(0, netArt)} / Resorption: ${netVen} mmHg`}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          <button type="button" className={`sim-btn ${mode === 'artery' ? 'primary' : ''}`} onClick={() => setMode('artery')}>
            Arterie
          </button>
          <button type="button" className={`sim-btn ${mode === 'vein' ? 'primary' : ''}`} onClick={() => setMode('vein')}>
            Vene & Klappen
          </button>
          <button type="button" className={`sim-btn ${mode === 'capillary' ? 'primary' : ''}`} onClick={() => setMode('capillary')}>
            Kapillare
          </button>
        </div>
      </div>

      <div className="sim-stage">
        {mode === 'artery' && (
          <svg viewBox="0 0 420 210" aria-label="Arterieller Windkessel Animation">
            <defs>
              <linearGradient id="artWallGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fda4af" />
                <stop offset="50%" stopColor="#be123c" />
                <stop offset="100%" stopColor="#881337" />
              </linearGradient>
              <linearGradient id="artLumenGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#450a0a" />
                <stop offset="50%" stopColor="#7f1d1d" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>
              <radialGradient id="rbcGlow" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#fca5a5" />
                <stop offset="55%" stopColor="#dc2626" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </radialGradient>
            </defs>

            {/* Elastic outer & inner arterial wall (Tunica media with elastic lamellae) */}
            <path
              d={`M20 ${68 - wallStretch * 0.45} Q160 ${68 - wallStretch} 270 ${68 - wallStretch * 0.4} L400 72 L400 138 L270 ${142 + wallStretch * 0.4} Q160 ${142 + wallStretch} 20 ${142 + wallStretch * 0.45} Z`}
              fill="url(#artWallGrad)"
              stroke="#fecdd3"
              strokeWidth="1.2"
            />
            {/* Lumen */}
            <path
              d={`M20 ${80 - wallStretch * 0.45} Q160 ${80 - wallStretch} 270 ${80 - wallStretch * 0.4} L400 84 L400 126 L270 ${130 + wallStretch * 0.4} Q160 ${130 + wallStretch} 20 ${130 + wallStretch * 0.45} Z`}
              fill="url(#artLumenGrad)"
            />

            {/* Elastic fiber dashed rings */}
            <path
              d={`M24 ${74 - wallStretch * 0.45} Q160 ${74 - wallStretch} 270 ${74 - wallStretch * 0.4} L396 78`}
              fill="none"
              stroke="#fde68a"
              strokeWidth="1.3"
              strokeDasharray="6 5"
              opacity="0.7"
            />
            <path
              d={`M24 ${136 + wallStretch * 0.45} Q160 ${136 + wallStretch} 270 ${136 + wallStretch * 0.4} L396 132`}
              fill="none"
              stroke="#fde68a"
              strokeWidth="1.3"
              strokeDasharray="6 5"
              opacity="0.7"
            />

            {/* Windkessel energy storage arrows */}
            {wallStretch > 2.2 ? (
              <g stroke="#facc15" strokeWidth="1.8" opacity="0.9">
                <line x1="160" y1="78" x2="160" y2={58 - wallStretch * 0.4} />
                <polygon points={`156,${60 - wallStretch * 0.4} 164,${60 - wallStretch * 0.4} 160,${52 - wallStretch * 0.4}`} fill="#facc15" />
                <line x1="160" y1="132" x2="160" y2={152 + wallStretch * 0.4} />
                <polygon points={`156,${150 + wallStretch * 0.4} 164,${150 + wallStretch * 0.4} 160,${158 + wallStretch * 0.4}`} fill="#facc15" />
              </g>
            ) : (
              <g stroke="#34d399" strokeWidth="1.8" opacity="0.85">
                <line x1="160" y1="54" x2="160" y2="70" />
                <polygon points="156,67 164,67 160,74" fill="#34d399" />
                <line x1="160" y1="156" x2="160" y2="140" />
                <polygon points="156,143 164,143 160,136" fill="#34d399" />
              </g>
            )}

            {/* Flowing biconcave erythrocytes */}
            {[0, 0.14, 0.28, 0.42, 0.56, 0.70, 0.84].map((off, i) => {
              const p = ((time * meanFlowSpeed * 0.6 + off) % 1 + 1) % 1;
              const rx = 28 + p * 360;
              const lane = (i % 3 - 1) * 11 * (1 + pulseWave * 0.18);
              const ry = 105 + lane + Math.sin(p * 12 + i) * 3;
              return (
                <g key={i} transform={`translate(${rx}, ${ry}) rotate(${Math.sin(time * 3 + i) * 10})`}>
                  <ellipse rx="10" ry="6" fill="url(#rbcGlow)" stroke="#fecaca" strokeWidth="0.6" />
                  <ellipse rx="4.5" ry="2.2" fill="#991b1b" opacity="0.65" />
                </g>
              );
            })}

            {/* Labels & mini arterial pressure wave */}
            <text x="160" y="34" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">
              {pulseWave > 0.35 ? 'Systole: Gefäßwand speichert Energie (Dehnung)' : 'Diastole: Elastische Rückstellung → Dauerfluss'}
            </text>
            <text x="58" y="176" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Vom linken Ventrikel</text>
            <text x="348" y="176" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Gleichmäßiger Fluss →</text>

            {/* Real-time mini Windkessel pressure waveform */}
            <g transform="translate(128, 168)">
              <rect x="0" y="0" width="164" height="32" rx="6" fill="var(--bg-panel)" stroke="var(--border-subtle)" />
              <path
                d="M8 24 L26 24 L36 6 L48 16 L54 14 L82 24 L106 24 L116 6 L128 16 L134 14 L156 24"
                fill="none"
                stroke="#f87171"
                strokeWidth="1.8"
              />
              <line x1={8 + phase * 148} y1="3" x2={8 + phase * 148} y2="29" stroke="#facc15" strokeWidth="1.6" />
              <text x="8" y="10" fill="var(--text-muted)" fontSize="6.5">P(t)</text>
            </g>
          </svg>
        )}

        {mode === 'vein' && (
          <svg viewBox="0 0 420 220" aria-label="Venöse Muskelpumpe und Taschenklappen">
            <defs>
              <linearGradient id="veinWallGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1e3a8a" />
                <stop offset="20%" stopColor="#2563eb" />
                <stop offset="50%" stopColor="#1d4ed8" />
                <stop offset="80%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
              <linearGradient id="muscleCalf" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#991b1b" />
                <stop offset="50%" stopColor="#dc2626" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </linearGradient>
            </defs>

            {/* Left & Right calf muscles squeezing the vein */}
            <path
              d={`M136 66 Q${118 + calfSqueeze * 22} 112 136 158 Q${164 + calfSqueeze * 32} 112 136 66 Z`}
              fill="url(#muscleCalf)"
              fillOpacity="0.72"
              stroke="#fca5a5"
              strokeWidth="1.3"
            />
            <path
              d={`M284 66 Q${302 - calfSqueeze * 22} 112 284 158 Q${256 - calfSqueeze * 32} 112 284 66 Z`}
              fill="url(#muscleCalf)"
              fillOpacity="0.72"
              stroke="#fca5a5"
              strokeWidth="1.3"
            />

            {/* Vein outer & lumen compressed in middle */}
            <path
              d={`M172 16 L248 16 L248 64 Q${248 - calfSqueeze * 22} 112 248 160 L248 206 L172 206 L172 160 Q${172 + calfSqueeze * 22} 112 172 64 Z`}
              fill="url(#veinWallGrad)"
              stroke="#93c5fd"
              strokeWidth="2"
            />

            {/* Dark venous RBCs rising upward */}
            {[0, 0.16, 0.32, 0.48, 0.64, 0.8].map((off, i) => {
              const p = ((time * (0.45 + (param / 100) * 0.65) + off) % 1 + 1) % 1;
              const y = 198 - p * 176;
              const x = 210 + ((i % 2 === 0 ? -1 : 1) * 14 * (1 - calfSqueeze * 0.55));
              return (
                <ellipse
                  key={i}
                  cx={x}
                  cy={y}
                  rx="8.5"
                  ry="5"
                  fill="#4c1d95"
                  stroke="#c4b5fd"
                  strokeWidth="0.9"
                />
              );
            })}

            {/* Upper Venous Valve (pocket cusps pointing UP) */}
            <g transform="translate(210, 62)">
              {upperValveOpen ? (
                <>
                  <path d="M-36 16 Q-28 0 -16 -12" fill="none" stroke="#e0f2fe" strokeWidth="4.2" strokeLinecap="round" />
                  <path d="M36 16 Q28 0 16 -12" fill="none" stroke="#e0f2fe" strokeWidth="4.2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <path d="M-36 16 Q-18 -2 -1 -6" fill="none" stroke="#fef08a" strokeWidth="4.2" strokeLinecap="round" />
                  <path d="M36 16 Q18 -2 1 -6" fill="none" stroke="#fef08a" strokeWidth="4.2" strokeLinecap="round" />
                </>
              )}
            </g>

            {/* Lower Venous Valve */}
            <g transform="translate(210, 162)">
              {lowerValveOpen ? (
                <>
                  <path d="M-36 16 Q-28 0 -16 -12" fill="none" stroke="#e0f2fe" strokeWidth="4.2" strokeLinecap="round" />
                  <path d="M36 16 Q28 0 16 -12" fill="none" stroke="#e0f2fe" strokeWidth="4.2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <path d="M-36 16 Q-18 -2 -1 -6" fill="none" stroke="#fef08a" strokeWidth="4.2" strokeLinecap="round" />
                  <path d="M36 16 Q18 -2 1 -6" fill="none" stroke="#fef08a" strokeWidth="4.2" strokeLinecap="round" />
                </>
              )}
            </g>

            {/* Annotations */}
            <text x="210" y="13" textAnchor="middle" fill="#93c5fd" fontSize="8.5" fontWeight="700">↑ Richtung rechtes Herz (gegen Schwerkraft)</text>
            <text x="72" y="106" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="700">Wadenmuskel</text>
            <text x="72" y="119" textAnchor="middle" fill="var(--text-muted)" fontSize="8">
              {calfSqueeze > 0.2 ? 'drückt zusammen!' : 'entspannt'}
            </text>
            <text x="342" y="64" textAnchor="middle" fill={upperValveOpen ? '#34d399' : '#facc15'} fontSize="8.5" fontWeight="700">
              Obere Klappe: {upperValveOpen ? 'OFFEN' : 'ZU'}
            </text>
            <text x="342" y="164" textAnchor="middle" fill={lowerValveOpen ? '#34d399' : '#facc15'} fontSize="8.5" fontWeight="700">
              Untere Klappe: {lowerValveOpen ? 'OFFEN' : 'ZU'}
            </text>
          </svg>
        )}

        {mode === 'capillary' && (
          <svg viewBox="0 0 420 220" aria-label="Starling-Kapillaraustausch Filtration und Resorption">
            <defs>
              <linearGradient id="capStarGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#dc2626" />
                <stop offset="50%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>

            {/* Interstitial tissue background */}
            <rect x="24" y="16" width="372" height="186" rx="12" fill="rgba(20, 184, 166, 0.08)" stroke="rgba(45, 212, 191, 0.35)" strokeDasharray="4 4" />
            <text x="210" y="34" textAnchor="middle" fill="#5eead4" fontSize="9" fontWeight="700">Interstitium (Zellzwischenraum) · Lymphdrainage nimmt Restflüssigkeit auf</text>

            {/* Capillary endothelial tube */}
            <rect x="24" y="92" width="372" height="44" rx="8" fill="url(#capStarGrad)" fillOpacity="0.82" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="10 4" />

            {/* Moving blood plasma + erythrocytes */}
            {[0, 0.16, 0.32, 0.48, 0.64, 0.8].map((off, i) => {
              const p = ((time * 0.42 + off) % 1 + 1) % 1;
              const rx = 34 + p * 352;
              const r = Math.round(235 - p * 140);
              const b = Math.round(60 + p * 150);
              return (
                <ellipse key={i} cx={rx} cy={114 + (i % 2 === 0 ? -7 : 7)} rx="9" ry="5" fill={`rgb(${r}, 48, ${b})`} stroke="rgba(255,255,255,0.4)" strokeWidth="0.7" />
              );
            })}

            {/* Albumin protein dots (generate oncotic pressure) */}
            {[80, 150, 215, 285, 340].map((ax, i) => (
              <circle key={i} cx={ax} cy={114} r="3.2" fill="#facc15" opacity="0.9" />
            ))}

            {/* Equilibrium vertical dashed marker */}
            <line x1={24 + eqPos * 372} y1="48" x2={24 + eqPos * 372} y2="184" stroke="#facc15" strokeWidth="1.6" strokeDasharray="4 4" />
            <text x={24 + eqPos * 372} y="196" textAnchor="middle" fill="#fde047" fontSize="8" fontWeight="700">Gleichgewicht ({pOnc} mmHg)</text>

            {/* Filtration arrows (OUT) on arterial side */}
            {netArt > 0 &&
              [0.12, 0.24, 0.36].filter((f) => f < eqPos - 0.04).map((f) => {
                const x = 24 + f * 372;
                const len = Math.min(34, 10 + (pHydroArt - f * (pHydroArt - pHydroVen) - pOnc) * 1.9);
                return (
                  <g key={f} stroke="#38bdf8" strokeWidth="2.4">
                    <line x1={x} y1="90" x2={x} y2={90 - len} strokeDasharray="3 3" />
                    <polygon points={`${x - 4},${92 - len} ${x + 4},${92 - len} ${x},${84 - len}`} fill="#38bdf8" />
                    <line x1={x} y1="138" x2={x} y2={138 + len} strokeDasharray="3 3" />
                    <polygon points={`${x - 4},${136 + len} ${x + 4},${136 + len} ${x},${144 + len}`} fill="#38bdf8" />
                  </g>
                );
              })}

            {/* Resorption arrows (IN) on venous side */}
            {netVen < 0 &&
              [0.62, 0.75, 0.88].filter((f) => f > eqPos + 0.04).map((f) => {
                const x = 24 + f * 372;
                const len = Math.min(34, 10 + (pOnc - (pHydroArt - f * (pHydroArt - pHydroVen))) * 1.9);
                return (
                  <g key={f} stroke="#34d399" strokeWidth="2.4">
                    <line x1={x} y1={86 - len} x2={x} y2="86" strokeDasharray="3 3" />
                    <polygon points={`${x - 4},83 ${x + 4},83 ${x},91`} fill="#34d399" />
                    <line x1={x} y1={142 + len} x2={x} y2="142" strokeDasharray="3 3" />
                    <polygon points={`${x - 4},145 ${x + 4},145 ${x},137`} fill="#34d399" />
                  </g>
                );
              })}

            <text x="68" y="117" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700">35 mmHg</text>
            <text x="352" y="117" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700">15 mmHg</text>
            <text x="210" y="170" textAnchor="middle" fill="#fde047" fontSize="7.6">Gelbe Punkte: Plasmaproteine (Albumin) ziehen Wasser an (π_k = {pOnc} mmHg)</text>
          </svg>
        )}
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((p) => !p)} speed={speed} onSpeedChange={setSpeed}>
        <div className="sim-control-group" style={{ minWidth: 210 }}>
          <span>
            {mode === 'artery' ? 'Elastizität:' : mode === 'vein' ? 'Muskelkraft:' : 'Albumin / π_k:'}
          </span>
          <input
            type="range"
            min={10}
            max={100}
            value={param}
            onChange={(e) => setParam(Number(e.target.value))}
          />
          <span style={{ fontFamily: 'var(--font-mono)', minWidth: 42 }}>
            {mode === 'capillary' ? `${pOnc}` : `${param}%`}
          </span>
        </div>
      </SimPlaybackBar>

      <SimContextBox
        level={level}
        accent={accent}
        content={{
          what: {
            grundschule:
              mode === 'artery'
                ? 'Die Schlagader dehnt sich bei jedem Herzschlag wie ein Gummischlauch und schnellt danach wieder zurück.'
                : mode === 'vein'
                ? 'Deine Beinmuskeln drücken die Vene zusammen. Die kleinen Klappen lassen das Blut nur nach oben Richtung Herz durch!'
                : 'Vorne an der winzigen Ader wird Wasser mit Nährstoffen ins Gewebe gedrückt, hinten saugen Eiweiße den Großteil wieder zurück.',
            matura:
              mode === 'artery'
                ? 'Beim Windkessel-Effekt speichert die elastische Aortenwand in der Systole Energie und gibt sie in der Diastole ab — so entsteht ein kontinuierlicher Blutstrom.'
                : mode === 'vein'
                ? 'Die venöse Muskelpumpe drückt bei Kontraktion das Blut nach proximal. Taschenklappen öffnen sich nach herzwärts und sperren sofort gegen Rückfluss.'
                : 'Am arteriellen Kapillarende überwiegt der hydrostatische Druck (Filtration); am venösen Ende überwiegt der kolloidosmotische Druck der Plasmaproteine (Resorption).',
            uni:
              mode === 'artery'
                ? 'Hohe Compliance (C = ΔV/ΔP) der Aorta verwandelt den pulsatilen Ventrikelauswurf in eine gleichmäßigere Perfusion; abnehmende Elastizität erhöht den systolischen Druck und die Blutdruckamplitude.'
                : mode === 'vein'
                ? 'Venenklappen unterbrechen die hydrostatische Blutsäule (~90 mmHg im Stehen) in Segmente; Muskelkontraktionen senken den peripheren Venendruck und erhöhen den venösen Rückstrom (Preload).'
                : 'Starling-Gleichung: Jv = Kf · [(Pc − Pi) − σ · (πc − πi)]. Der verbleibende Filtrationsüberschuss (~2–4 L/Tag) wird über Lymphkapillaren drainiert.'
          },
          why: {
            grundschule: 'Ohne elastische Adern, Venenklappen und feine Austausch-Adern bekämen deine Zellen nicht ständig frischen Nachschub.',
            matura: 'Arterien glätten den Druck, Venen überwinden die Schwerkraft zurück zum Herzen und Kapillaren versorgen jede einzelne Körperzelle.',
            uni: 'Störungen führen zu isolierter systolischer Hypertonie (Arteriensteifigkeit), chronisch-venöser Insuffizienz (Klappeninsuffizienz) oder Ödemen (Albuminmangel/Hypervolämie).'
          },
          controls: {
            grundschule: 'Wechsle oben zwischen Arterie, Vene und Kapillare und schiebe den Regler hin und her, um den Unterschied live zu sehen!',
            matura: 'Nutze Tempo & Regler: Niedrige Elastizität erhöht den systolischen Spitzendruck; niedriges Albumin verschiebt das Starling-Gleichgewicht Richtung Ödem (Filtration↑).',
            uni: 'Vergleiche den Einfluss von Compliance, Muskelpumpen-Druckwelle und onkotischem Druck (π_k) auf Blutdruckamplitude, Klappendynamik und Nettofiltrationsdruck.'
          }
        }}
      />
    </div>
  );
};
