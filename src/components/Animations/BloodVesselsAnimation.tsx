import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, SimStepBar, type SimSpeed, useSimClock, useSteppedAutoPlay } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
  organId?: string;
}

type VesselMode = 'artery' | 'vein' | 'capillary';

const VEIN_PHASES = [
  {
    shortLabel: '1. Muskel spannt an (Pumpphase)',
    title: 'Pumpphase: Wadenmuskel drückt die Vene zusammen',
    explanation: {
      grundschule: 'Beim Gehen drücken deine Wadenmuskeln (rot) die Beinvene fest zusammen. Das Blut will nach oben UND unten ausweichen — doch die untere Klappe schnappt sofort ZU! Deshalb kann das Blut nur nach oben Richtung Herz steigen.',
      matura: 'Die Muskelkontraktion erhöht den lokalen Venendruck schlagartig. Die obere Taschenklappe öffnet sich herzwärts (Blut wird nach oben gedrückt), während die untere Klappe sofort schließt und Rückfluss verhindert.',
      uni: 'Systole der Muskelpumpe hebt den intraluminalen Druck in den tiefen Beinvenen (z. B. Vv. tibiales/fibulares) über den proximalen Druck: proximale Klappe öffnet, distale Klappe schließt dicht.'
    }
  },
  {
    shortLabel: '2. Muskel entspannt (Saugphase)',
    title: 'Füllungsphase: Muskel lockert sich, Klappen verhindern Rückfall',
    explanation: {
      grundschule: 'Jetzt entspannt sich dein Muskel wieder. Die obere Klappe klappt fest ZU, damit das hochgepumpte Blut nicht wegen der Schwerkraft wieder hinunterfällt! Gleichzeitig öffnet sich die untere Klappe und lässt neues Blut aus dem Fuß nachfließen.',
      matura: 'Bei Muskelrelaxation fällt der Venendruck ab: Schwerkraft drückt kurz nach unten und schließt die obere Klappe sofort dicht; aus dem Fuß-/Kapillargebiet strömt frisches venöses Blut über die geöffnete untere Klappe nach.',
      uni: 'Diastole der Muskelpumpe senkt den peripheren Venendruck (~90 → ~25 mmHg beim Gehen). Taschenklappen unterbrechen die hydrostatische Blutsäule in kurze Segmente und sichern den gerichteten Rückstrom.'
    }
  }
];

export const BloodVesselsAnimation: React.FC<Props> = ({ level, organId }) => {
  const initialMode: VesselMode =
    organId === 'venen' ? 'vein' : organId === 'kapillaren' ? 'capillary' : 'artery';

  const [mode, setMode] = useState<VesselMode>(initialMode);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const [param, setParam] = useState(65);

  // Calm stepped auto-play specifically for the venous muscle pump (8s dwell per phase!)
  const veinPlayer = useSteppedAutoPlay(VEIN_PHASES.length, 0, true, 8, speed);

  const { time } = useSimClock(playing, speed, mode === 'artery' ? 1.15 : 0.65);
  const phase = ((time % 1) + 1) % 1;

  // Artery Windkessel math
  const pulseWave = Math.pow(Math.max(0, Math.sin(phase * Math.PI * 2)), 2) * (phase < 0.5 ? 1 : 0.25);
  const complianceFactor = 0.4 + (param / 100) * 0.9;
  const wallStretch = pulseWave * 11 * complianceFactor;
  const systolicP = Math.round(115 + (1 - param / 100) * 45);
  const diastolicP = Math.round(68 + (param / 100) * 16);
  const meanFlowSpeed = 0.6 + (pulseWave * 0.7 + 0.35);

  // Vein muscle pump math driven by active phase (0 = squeeze/pump, 1 = relax/refill)
  const veinSqueezing = veinPlayer.step === 0;
  const calfSqueeze = veinSqueezing ? 0.55 + (param / 100) * 0.45 : 0.05;
  const upperValveOpen = veinSqueezing;
  const lowerValveOpen = !veinSqueezing;

  // Capillary Starling exchange math
  const pOnc = Math.round(18 + (param / 100) * 16);
  const pHydroArt = 35;
  const pHydroVen = 15;
  const netArt = pHydroArt - pOnc;
  const netVen = pHydroVen - pOnc;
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
              ? 'Venöse Muskelpumpe & Taschenklappen (Beinvene)'
              : 'Starling-Kapillaraustausch (Filtration & Resorption)'}
          </h4>
          <span>
            {mode === 'artery' && `RR ≈ ${systolicP}/${diastolicP} mmHg · ${pulseWave > 0.35 ? 'Systolische Dehnung' : 'Diastolische Rückstellung'}`}
            {mode === 'vein' && VEIN_PHASES[veinPlayer.step].title}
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
          <svg viewBox="0 0 420 212" aria-label="Arterieller Windkessel Animation">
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

            <path
              d={`M20 ${68 - wallStretch * 0.45} Q160 ${68 - wallStretch} 270 ${68 - wallStretch * 0.4} L400 72 L400 138 L270 ${142 + wallStretch * 0.4} Q160 ${142 + wallStretch} 20 ${142 + wallStretch * 0.45} Z`}
              fill="url(#artWallGrad)"
              stroke="#fecdd3"
              strokeWidth="1.2"
            />
            <path
              d={`M20 ${80 - wallStretch * 0.45} Q160 ${80 - wallStretch} 270 ${80 - wallStretch * 0.4} L400 84 L400 126 L270 ${130 + wallStretch * 0.4} Q160 ${130 + wallStretch} 20 ${130 + wallStretch * 0.45} Z`}
              fill="url(#artLumenGrad)"
            />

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

            <text x="160" y="34" textAnchor="middle" fill="#fde68a" fontSize="9.2" fontWeight="700">
              {pulseWave > 0.35 ? 'Systole: Elastische Gefäßwand dehnt sich & speichert Energie' : 'Diastole: Wand zieht sich zurück → gleichmäßiger Weiterfluss'}
            </text>
            <text x="58" y="176" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Vom linken Ventrikel</text>
            <text x="348" y="176" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Dauerfluss zu den Organen →</text>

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
          <svg viewBox="0 0 420 242" aria-label="Venöse Muskelpumpe und Taschenklappen">
            <defs>
              <linearGradient id="veinWallGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1e3a8a" />
                <stop offset="25%" stopColor="#2563eb" />
                <stop offset="50%" stopColor="#1d4ed8" />
                <stop offset="75%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
              <linearGradient id="muscleCalf" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#991b1b" />
                <stop offset="50%" stopColor="#dc2626" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </linearGradient>
            </defs>

            {/* Header arrow pointing to heart */}
            <text x="210" y="16" textAnchor="middle" fill="#93c5fd" fontSize="8.8" fontWeight="700">
              ↑ Richtung rechtes Herz (gegen die Schwerkraft!)
            </text>

            {/* Left & Right calf muscles */}
            <path
              d={`M124 74 Q${106 + calfSqueeze * 22} 122 124 170 Q${158 + calfSqueeze * 34} 122 124 74 Z`}
              fill="url(#muscleCalf)"
              fillOpacity={veinSqueezing ? 0.92 : 0.48}
              stroke="#fca5a5"
              strokeWidth="1.6"
              style={{ transition: 'all 0.55s ease' }}
            />
            <path
              d={`M296 74 Q${314 - calfSqueeze * 22} 122 296 170 Q${262 - calfSqueeze * 34} 122 296 74 Z`}
              fill="url(#muscleCalf)"
              fillOpacity={veinSqueezing ? 0.92 : 0.48}
              stroke="#fca5a5"
              strokeWidth="1.6"
              style={{ transition: 'all 0.55s ease' }}
            />

            {/* Force arrows pushing inward when squeezing */}
            {veinSqueezing && (
              <g stroke="#fde047" strokeWidth="2.4">
                <line x1="94" y1="122" x2="132" y2="122" />
                <polygon points="129,117 139,122 129,127" fill="#fde047" />
                <line x1="326" y1="122" x2="288" y2="122" />
                <polygon points="291,117 281,122 291,127" fill="#fde047" />
              </g>
            )}

            {/* Beinvene (squeezed in middle during Phase 1) */}
            <path
              d={`M172 28 L248 28 L248 74 Q${248 - calfSqueeze * 26} 122 248 172 L248 214 L172 214 L172 172 Q${172 + calfSqueeze * 26} 122 172 74 Z`}
              fill="url(#veinWallGrad)"
              stroke="#93c5fd"
              strokeWidth="2.2"
              style={{ transition: 'all 0.55s ease' }}
            />

            {/* Flowing venous erythrocytes clearly moving UP only in the open segment */}
            {[0, 0.25, 0.5, 0.75].map((off, i) => {
              const p = ((time * 0.65 + off) % 1 + 1) % 1;
              const y = veinSqueezing
                ? 162 - p * 124 // pushed up through upper open valve!
                : 208 - p * 54; // refilling from foot into lower chamber!
              const x = 210 + (i % 2 === 0 ? -12 : 12) * (veinSqueezing ? 0.55 : 0.9);
              return <ellipse key={i} cx={x} cy={y} rx="8.5" ry="5" fill="#4c1d95" stroke="#ddd6fe" strokeWidth="0.9" />;
            })}

            {/* Upper Venous Valve */}
            <g transform="translate(210, 72)">
              {upperValveOpen ? (
                <>
                  <path d="M-36 16 Q-26 -2 -16 -14" fill="none" stroke="#34d399" strokeWidth="4.6" strokeLinecap="round" />
                  <path d="M36 16 Q26 -2 16 -14" fill="none" stroke="#34d399" strokeWidth="4.6" strokeLinecap="round" />
                  <path d="M0 10 L0 -18" stroke="#34d399" strokeWidth="3" />
                  <polygon points="-5,-14 5,-14 0,-23" fill="#34d399" />
                </>
              ) : (
                <>
                  <path d="M-36 16 Q-18 -2 -2 -6" fill="none" stroke="#facc15" strokeWidth="4.6" strokeLinecap="round" />
                  <path d="M36 16 Q18 -2 2 -6" fill="none" stroke="#facc15" strokeWidth="4.6" strokeLinecap="round" />
                </>
              )}
            </g>

            {/* Lower Venous Valve */}
            <g transform="translate(210, 174)">
              {lowerValveOpen ? (
                <>
                  <path d="M-36 16 Q-26 -2 -16 -14" fill="none" stroke="#34d399" strokeWidth="4.6" strokeLinecap="round" />
                  <path d="M36 16 Q26 -2 16 -14" fill="none" stroke="#34d399" strokeWidth="4.6" strokeLinecap="round" />
                  <path d="M0 12 L0 -16" stroke="#34d399" strokeWidth="3" />
                  <polygon points="-5,-12 5,-12 0,-21" fill="#34d399" />
                </>
              ) : (
                <>
                  <path d="M-36 16 Q-18 -2 -2 -6" fill="none" stroke="#facc15" strokeWidth="4.6" strokeLinecap="round" />
                  <path d="M36 16 Q18 -2 2 -6" fill="none" stroke="#facc15" strokeWidth="4.6" strokeLinecap="round" />
                </>
              )}
            </g>

            {/* Plain-German side callouts explaining every single element */}
            <text x="58" y="106" textAnchor="middle" fill="#fca5a5" fontSize="8.6" fontWeight="700">Wadenmuskel</text>
            <text x="58" y="118" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.4">
              {veinSqueezing ? 'drückt fest zu!' : 'entspannt sich'}
            </text>

            <text x="342" y="66" textAnchor="middle" fill={upperValveOpen ? '#34d399' : '#facc15'} fontSize="8.2" fontWeight="800">
              Obere Klappe: {upperValveOpen ? 'OFFEN ↑' : 'ZU (Sperre!)'}
            </text>
            <text x="342" y="79" textAnchor="middle" fill="var(--text-muted)" fontSize="7">
              {upperValveOpen ? 'Blut steigt zum Herz' : 'hält Blut oben fest!'}
            </text>

            <text x="342" y="168" textAnchor="middle" fill={lowerValveOpen ? '#34d399' : '#facc15'} fontSize="8.2" fontWeight="800">
              Untere Klappe: {lowerValveOpen ? 'OFFEN ↑' : 'ZU (Sperre!)'}
            </text>
            <text x="342" y="181" textAnchor="middle" fill="var(--text-muted)" fontSize="7">
              {lowerValveOpen ? 'frisches Blut fließt nach' : 'stoppt Rückfluss ↓'}
            </text>

            <text x="210" y="232" textAnchor="middle" fill="var(--text-muted)" fontSize="7.8">
              ↓ Vom Fuß & den Zehen (blau = sauerstoffarmes venöses Blut)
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

            <rect x="24" y="16" width="372" height="186" rx="12" fill="rgba(20, 184, 166, 0.08)" stroke="rgba(45, 212, 191, 0.35)" strokeDasharray="4 4" />
            <text x="210" y="34" textAnchor="middle" fill="#5eead4" fontSize="9" fontWeight="700">Interstitium (Zellzwischenraum) · Lymphdrainage nimmt Restflüssigkeit auf</text>

            <rect x="24" y="92" width="372" height="44" rx="8" fill="url(#capStarGrad)" fillOpacity="0.82" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="10 4" />

            {[0, 0.16, 0.32, 0.48, 0.64, 0.8].map((off, i) => {
              const p = ((time * 0.42 + off) % 1 + 1) % 1;
              const rx = 34 + p * 352;
              const r = Math.round(235 - p * 140);
              const b = Math.round(60 + p * 150);
              return (
                <ellipse key={i} cx={rx} cy={114 + (i % 2 === 0 ? -7 : 7)} rx="9" ry="5" fill={`rgb(${r}, 48, ${b})`} stroke="rgba(255,255,255,0.4)" strokeWidth="0.7" />
              );
            })}

            {[80, 150, 215, 285, 340].map((ax, i) => (
              <circle key={i} cx={ax} cy={114} r="3.2" fill="#facc15" opacity="0.9" />
            ))}

            <line x1={24 + eqPos * 372} y1="48" x2={24 + eqPos * 372} y2="184" stroke="#facc15" strokeWidth="1.6" strokeDasharray="4 4" />
            <text x={24 + eqPos * 372} y="196" textAnchor="middle" fill="#fde047" fontSize="8" fontWeight="700">Gleichgewicht ({pOnc} mmHg)</text>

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

      {mode === 'vein' ? (
        <>
          <SimStepBar
            labels={VEIN_PHASES.map((p) => p.shortLabel)}
            activeIndex={veinPlayer.step}
            progress={veinPlayer.progress}
            auto={veinPlayer.auto}
            onSelect={veinPlayer.selectStep}
            onPrev={veinPlayer.prevStep}
            onNext={veinPlayer.nextStep}
            onToggleAuto={veinPlayer.toggleAuto}
          />
          <div className="sim-note" style={{ borderLeft: '3px solid #3b82f6' }}>
            <strong>{VEIN_PHASES[veinPlayer.step].title}:</strong> {VEIN_PHASES[veinPlayer.step].explanation[level]}
          </div>
        </>
      ) : (
        <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((p) => !p)} speed={speed} onSpeedChange={setSpeed}>
          <div className="sim-control-group" style={{ minWidth: 210 }}>
            <span>{mode === 'artery' ? 'Elastizität:' : 'Albumin / π_k:'}</span>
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
      )}

      <SimContextBox
        level={level}
        accent={accent}
        content={{
          what: {
            grundschule:
              mode === 'artery'
                ? 'Die Schlagader dehnt sich bei jedem Herzschlag wie ein Gummischlauch und schnellt danach wieder zurück.'
                : mode === 'vein'
                ? 'Beinvenen haben Taschenklappen wie kleine Einbahnstraßen-Türen. Deine Wadenmuskeln wirken beim Gehen wie eine zweite Pumpe für das Blut zurück zum Herzen!'
                : 'Vorne an der winzigen Ader wird Wasser mit Nährstoffen ins Gewebe gedrückt, hinten saugen Eiweiße den Großteil wieder zurück.',
            matura:
              mode === 'artery'
                ? 'Beim Windkessel-Effekt speichert die elastische Aortenwand in der Systole Energie und gibt sie in der Diastole ab — so entsteht ein kontinuierlicher Blutstrom.'
                : mode === 'vein'
                ? 'Die venöse Muskelpumpe drückt bei Kontraktion das Blut nach proximal. Taschenklappen öffnen sich herzwärts und sperren sofort gegen Rückfluss durch Schwerkraft.'
                : 'Am arteriellen Kapillarende überwiegt der hydrostatische Druck (Filtration); am venösen Ende überwiegt der kolloidosmotische Druck der Plasmaproteine (Resorption).',
            uni:
              mode === 'artery'
                ? 'Hohe Compliance (C = ΔV/ΔP) der Aorta glättet den pulsatilen Auswurf; sinkende Elastizität erhöht den systolischen Druck.'
                : mode === 'vein'
                ? 'Venenklappen teilen die hydrostatische Säule (~90 mmHg im Stehen) in Segmente; Versagen führt zu chronisch-venöser Insuffizienz und Krampfadern (Varizen).'
                : 'Starling-Gleichung: Jv = Kf · [(Pc − Pi) − σ · (πc − πi)]. Der verbleibende Filtrationsüberschuss (~2–4 L/Tag) wird über Lymphkapillaren abgeleitet.'
          },
          why: {
            grundschule: 'Deshalb schwellen deine Füße bei langem Sitzen schneller an — kurzes Aufstehen und Wippen aktiviert sofort deine Waden-Pumpe!',
            matura: 'Arterien glätten den Druck, Venen überwinden die Schwerkraft zurück zum Herzen und Kapillaren versorgen jede einzelne Körperzelle.',
            uni: 'Störungen führen zu isolierter systolischer Hypertonie, Varizen/Thromboserisiko oder Ödemen.'
          },
          controls: {
            grundschule: 'Klicke bei „Vene & Klappen“ ruhig zwischen Pumpphase und Saugphase hin und her — die Beschriftungen an jeder Klappe zeigen sofort, was offen oder zu ist!',
            matura: 'Nutze Tempo & Regler in Arterie/Kapillare sowie die pausierbaren Schritt-Buttons in der Venen-Muskelpumpe.',
            uni: 'Vergleiche den Effekt von Elastizität, Muskelpumpen-Klappenspiel und onkotischem Druck (π_k) auf Hämodynamik und Flüssigkeitshaushalt.'
          }
        }}
      />
    </div>
  );
};
