import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
  organId?: string;
}

type BoneMode = 'joint' | 'remodel' | 'marrow';

export const BoneJointAnimation: React.FC<Props> = ({ level, organId }) => {
  const initialMode: BoneMode =
    organId === 'knochenmark' ? 'marrow' : organId === 'gelenke' ? 'joint' : 'joint';

  const [mode, setMode] = useState<BoneMode>(initialMode);
  const [angle, setAngle] = useState(42);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const { time } = useSimClock(playing, speed, 0.5);

  const p = ((time % 1) + 1) % 1;
  const effectiveAngle = mode === 'joint' && playing ? Math.round(52 + Math.sin(time * Math.PI * 2 * 0.55) * 38) : angle;
  const rad = ((effectiveAngle - 90) * Math.PI) / 180;
  const loadIntensity = Math.sin(((effectiveAngle - 10) / 100) * Math.PI);

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>
            {mode === 'joint'
              ? 'Synovialgelenk, Knorpel & Gelenkflüssigkeit'
              : mode === 'remodel'
              ? 'Knochenumbau (Osteoklasten & Osteoblasten)'
              : 'Blutbildung im roten Knochenmark (Hämatopoese)'}
          </h4>
          <span>
            {mode === 'joint' && `Gelenkwinkel: ${effectiveAngle}° · Schmierfilm (Synovia) gleicht Druck aus`}
            {mode === 'remodel' && (p < 0.5 ? 'Abbau-Phase: Osteoklasten lösen altes Knochenmaterial' : 'Aufbau-Phase: Osteoblasten legen frische Knochenmatrix an')}
            {mode === 'marrow' && 'Pluri-/multipotente Stammzellen bilden rote, weiße Blutzellen & Thrombozyten'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          <button type="button" className={`sim-btn ${mode === 'joint' ? 'primary' : ''}`} onClick={() => setMode('joint')}>Gelenk</button>
          <button type="button" className={`sim-btn ${mode === 'remodel' ? 'primary' : ''}`} onClick={() => setMode('remodel')}>Umbau</button>
          <button type="button" className={`sim-btn ${mode === 'marrow' ? 'primary' : ''}`} onClick={() => setMode('marrow')}>Knochenmark</button>
        </div>
      </div>

      <div className="sim-stage">
        {mode === 'joint' && (
          <svg viewBox="0 0 420 220" aria-label="Synovialgelenk Bewegung und Gelenkschmiere">
            <defs>
              <linearGradient id="boneShaftGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="50%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
              <radialGradient id="synoviaGlow" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.12" />
              </radialGradient>
            </defs>

            {/* Joint capsule & synovial fluid cavity */}
            <ellipse cx="210" cy="112" rx="74" ry="52" fill="url(#synoviaGlow)" stroke="#7dd3fc" strokeWidth="2.4" strokeDasharray="6 3" />

            {/* Fixed upper bone (e.g. Humerus/Femur) */}
            <path d="M188 12 L232 12 L232 76 Q254 96 242 110 Q210 128 178 110 Q166 96 188 76 Z" fill="url(#boneShaftGrad)" stroke="#64748b" strokeWidth="1.6" />
            {/* Hyaline cartilage cap on upper bone */}
            <path d="M178 106 Q210 128 242 106" fill="none" stroke="#bae6fd" strokeWidth="7" strokeLinecap="round" opacity="0.92" />

            {/* Rotating lower bone */}
            <g transform={`translate(210, 118) rotate(${(rad * 180) / Math.PI + 90})`}>
              <path d="M-36 10 Q0 28 36 10 Q32 28 22 36 L22 92 L-22 92 L-22 36 Q-32 28 -36 10 Z" fill="url(#boneShaftGrad)" stroke="#64748b" strokeWidth="1.6" />
              {/* Hyaline cartilage cap on lower bone */}
              <path d="M-35 9 Q0 27 35 9" fill="none" stroke="#bae6fd" strokeWidth="6.5" strokeLinecap="round" opacity="0.92" />
            </g>

            {/* Pressure distribution shimmer in synovial fluid */}
            <ellipse cx="210" cy="116" rx={28 + loadIntensity * 16} ry="5" fill="#38bdf8" opacity={0.4 + loadIntensity * 0.4} />

            {/* Labels */}
            <text x="64" y="96" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontWeight="700">Hyaliner Knorpel</text>
            <line x1="112" y1="94" x2="176" y2="108" stroke="#bae6fd" strokeWidth="1.2" opacity="0.7" />
            <text x="352" y="102" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontWeight="700">Gelenkkapsel</text>
            <text x="352" y="116" textAnchor="middle" fill="var(--text-muted)" fontSize="7.6">& Synovia (Schmiere)</text>
            <text x="210" y="212" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Reibungskoeffizient ≈ 0,005 (glatter als Eis auf Eis!)</text>
          </svg>
        )}

        {mode === 'remodel' && (
          <svg viewBox="0 0 420 220" aria-label="Knochenumbau durch Osteoklasten und Osteoblasten">
            {/* Existing bone block with resorption lacuna */}
            <path
              d={`M36 120 L120 120 Q168 ${120 + Math.sin(p * Math.PI) * 38} 218 120 Q266 ${120 + Math.max(0, (p - 0.35) * 40)} 312 120 L384 120 L384 196 L36 196 Z`}
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="2"
            />
            {/* Fresh osteoid matrix deposited by osteoblasts */}
            {p > 0.48 && (
              <path
                d={`M185 122 Q248 ${122 + (1 - (p - 0.48) / 0.52) * 32} 312 122 L312 146 Q248 164 185 146 Z`}
                fill="#34d399"
                fillOpacity={0.35 + (p - 0.48) * 0.7}
                stroke="#059669"
                strokeWidth="1.2"
              />
            )}

            {/* Osteoclasts (multinucleated bone-resorbing cells, red/orange) */}
            <g transform={`translate(${126 + p * 75}, 112)`} opacity={p < 0.7 ? 1 : 0.35}>
              <ellipse rx="28" ry="18" fill="#ea580c" stroke="#fed7aa" strokeWidth="1.8" />
              <circle cx="-10" cy="-3" r="4" fill="#7c2d12" />
              <circle cx="2" cy="-5" r="4" fill="#7c2d12" />
              <circle cx="12" cy="1" r="4" fill="#7c2d12" />
              <text x="0" y="-26" textAnchor="middle" fill="#fdba74" fontSize="8.5" fontWeight="700">Osteoklast (baut ab)</text>
            </g>

            {/* Osteoblasts (bone-building cuboidal cells, emerald) */}
            {[0, 1, 2].map((i) => {
              const bx = 248 + i * 28;
              const active = p > 0.42;
              return (
                <g key={i} transform={`translate(${bx}, 106)`} opacity={active ? 1 : 0.32}>
                  <rect x="-11" y="-10" width="22" height="20" rx="5" fill="#10b981" stroke="#a7f3d0" strokeWidth="1.6" />
                  <circle cx="0" cy="0" r="4" fill="#064e3b" />
                </g>
              );
            })}
            <text x="276" y="84" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontWeight="700">Osteoblasten (bauen neu auf)</text>

            {/* Embedded Osteocytes inside bone */}
            {[74, 150, 260, 344].map((ox, i) => (
              <g key={ox} transform={`translate(${ox}, ${160 + (i % 2) * 14})`}>
                <circle r="4.5" fill="#64748b" />
                <line x1="-10" y1="0" x2="10" y2="0" stroke="#64748b" strokeWidth="1" />
                <line x1="0" y1="-8" x2="0" y2="8" stroke="#64748b" strokeWidth="1" />
              </g>
            ))}
            <text x="210" y="186" textAnchor="middle" fill="#475569" fontSize="8" fontWeight="700">Osteozyten (messen Druck & steuern Umbau)</text>
          </svg>
        )}

        {mode === 'marrow' && (
          <svg viewBox="0 0 420 220" aria-label="Hämatopoese im roten Knochenmark">
            {/* Stem cell center top */}
            <g transform="translate(210, 42)">
              <circle r="24" fill="#f59e0b" fillOpacity="0.28" stroke="#fbbf24" strokeWidth="2.4" />
              <circle r="10" fill="#fde047" />
              <text x="0" y="4" textAnchor="middle" fill="#78350f" fontSize="7" fontWeight="800">HSC</text>
              <text x="0" y="-30" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="700">Hämatopoetische Stammzelle</text>
            </g>

            {/* Branching lines */}
            <path d="M196 64 L84 128" fill="none" stroke="#f87171" strokeWidth="2" strokeDasharray="5 4" />
            <path d="M210 66 L210 128" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 4" />
            <path d="M224 64 L336 128" fill="none" stroke="#a78bfa" strokeWidth="2" strokeDasharray="5 4" />

            {/* Moving differentiation pulse along each branch */}
            <circle cx={196 - p * 112} cy={64 + p * 64} r="5.5" fill="#ef4444" />
            <circle cx={210} cy={66 + p * 62} r="5.5" fill="#38bdf8" />
            <circle cx={224 + p * 112} cy={64 + p * 64} r="5.5" fill="#c084fc" />

            {/* Erythrocytes */}
            <g transform="translate(84, 152)">
              <ellipse rx="24" ry="15" fill="#dc2626" stroke="#fecaca" strokeWidth="2" />
              <ellipse rx="10" ry="5" fill="#7f1d1d" />
              <text x="0" y="34" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="700">Erythrozyten</text>
              <text x="0" y="46" textAnchor="middle" fill="var(--text-muted)" fontSize="7.6">O₂-Transport (~2–3 Mio./s)</text>
            </g>

            {/* Leukocytes */}
            <g transform="translate(210, 152)">
              <circle r="21" fill="#0284c7" fillOpacity="0.45" stroke="#7dd3fc" strokeWidth="2" />
              <circle cx="-6" cy="-4" r="6" fill="#0c4a6e" />
              <circle cx="7" cy="4" r="6" fill="#0c4a6e" />
              <text x="0" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="700">Leukozyten</text>
              <text x="0" y="46" textAnchor="middle" fill="var(--text-muted)" fontSize="7.6">Immunabwehr</text>
            </g>

            {/* Thrombocytes */}
            <g transform="translate(336, 152)">
              <circle cx="-12" cy="-4" r="7" fill="#a855f7" stroke="#e9d5ff" strokeWidth="1.2" />
              <circle cx="8" cy="-8" r="6" fill="#9333ea" stroke="#e9d5ff" strokeWidth="1.2" />
              <circle cx="2" cy="8" r="7.5" fill="#c084fc" stroke="#e9d5ff" strokeWidth="1.2" />
              <text x="0" y="34" textAnchor="middle" fill="#d8b4fe" fontSize="9" fontWeight="700">Thrombozyten</text>
              <text x="0" y="46" textAnchor="middle" fill="var(--text-muted)" fontSize="7.6">Blutgerinnung</text>
            </g>
          </svg>
        )}
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((pl) => !pl)} speed={speed} onSpeedChange={setSpeed}>
        {mode === 'joint' && (
          <div className="sim-control-group" style={{ minWidth: 185 }}>
            <span>Winkel:</span>
            <input
              type="range"
              min={15}
              max={115}
              value={effectiveAngle}
              onChange={(e) => {
                setPlaying(false);
                setAngle(Number(e.target.value));
              }}
            />
            <span style={{ fontFamily: 'var(--font-mono)', minWidth: 36 }}>{effectiveAngle}°</span>
          </div>
        )}
      </SimPlaybackBar>

      <SimContextBox
        level={level}
        accent="#f59e0b"
        content={{
          what: {
            grundschule:
              mode === 'joint'
                ? 'Glatter Knorpel und Gelenkschmiere sorgen dafür, dass deine Knochen bei jeder Bewegung sanft aneinander vorbeigleiten.'
                : mode === 'remodel'
                ? 'Kleine Abbau-Zellen räumen alte Knochenteile weg, Bau-Zellen mauern sofort frisches, stabiles Material nach.'
                : 'Im roten Knochenmark entstehen aus Mutterzellen jeden Tag Millionen neue rote und weiße Blutzellen!',
            matura:
              mode === 'joint'
                ? 'Echte Gelenke (Diarthrosen) besitzen hyalinen Gelenkknorpel, Gelenkspalt mit Synovia und eine stabilisierende Gelenkkapsel.'
                : mode === 'remodel'
                ? 'Knochen wird lebenslang umgebaut: Osteoklasten resorbieren alte Matrix, Osteoblasten bilden neues Osteoid, das mineralisiert.'
                : 'Hämatopoese im roten Mark (Becken, Brustbein, Rippen, Wirbel): Blutstammzellen (HSC) teilen und differenzieren sich in alle drei Zellreihen.',
            uni:
              mode === 'joint'
                ? 'Knorpel ist avaskulär und wird per Diffusion über die Synovia ernährt — zyklische Be- und Entlastung wirkt wie eine Schwammpumpe.'
                : mode === 'remodel'
                ? 'Osteozyten detektieren Scherkräfte (Mechanotransduktion) und regulieren über RANKL/OPG und Sclerostin das Gleichgewicht von Resorption und Formation.'
                : 'Myeloische und lymphatische Linien werden durch EPO (Erythropoese), G-CSF (Granulopoese) und TPO (Thrombopoese) präzise gesteuert.'
          },
          why: {
            grundschule: 'Starke Gelenke und gesunde Knochen tragen deinen ganzen Körper — und das Knochenmark versorgt dich ständig mit neuem Blut.',
            matura: 'Belastung stärkt den Knochen (Wolff-Gesetz), während Bewegungsmangel Knorpelunterversorgung und Knochenabbau fördert.',
            uni: 'Störungen führen zu Arthrose (Knorpeldegeneration), Osteoporose (Übergewicht der Osteoklasten) oder Anämie/Leukopenie bei Markinsuffizienz.'
          },
          controls: {
            grundschule: 'Tippe oben auf Gelenk, Umbau oder Knochenmark und bewege das Gelenk selbst mit dem Schieberegler!',
            matura: 'Pausiere das Gelenk und fahre den Winkel ab, um den Kontaktfilm aus Synovialflüssigkeit zu beobachten.',
            uni: 'Wechsle zwischen den drei Grundmechanismen des Skelettsystems und nutze 0,5× Tempo für die Phasen des Remodellings.'
          }
        }}
      />
    </div>
  );
};
