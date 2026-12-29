import React, { useMemo, useState } from 'react';
import { Zap } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
}

/** Realistic Action Potential curve (mV) from resting -70 mV -> +30 mV -> -85 mV -> -70 mV */
function actionPotentialMv(p: number): number {
  if (p < 0.14) return -70;
  if (p < 0.22) return -70 + ((p - 0.14) / 0.08) * 15;
  if (p < 0.30) return -55 + ((p - 0.22) / 0.08) * 85;
  if (p < 0.46) return 30 - ((p - 0.30) / 0.16) * 115;
  if (p < 0.72) return -85 + ((p - 0.46) / 0.26) * 15;
  return -70;
}

export const NeuronAnimation: React.FC<Props> = ({ level }) => {
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(0.5);
  const [myelinated, setMyelinated] = useState(true);
  const { time, setTime } = useSimClock(playing, speed, myelinated ? 0.45 : 0.22);

  const progress = ((time % 1) + 1) % 1;

  const trigger = () => {
    setTime(0);
    setPlaying(true);
  };

  const apPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 160; i++) {
      const t = i / 160;
      const x = 32 + t * 344;
      const mv = actionPotentialMv(t);
      const y = 76 - ((mv + 90) / 130) * 62;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  // Saltatory jumping between Ranvier nodes vs continuous travel
  const rawAxon = Math.min(1, progress / 0.74);
  const impulseX = myelinated
    ? 78 + Math.round(rawAxon * 3) * 64
    : 78 + rawAxon * 196;
  const neurotransmitterPhase = progress >= 0.74;
  const ntOffset = Math.max(0, Math.min(1, (progress - 0.74) / 0.26));
  const apX = 32 + progress * 344;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{myelinated ? 'Saltatorische Leitung & Aktionspotential' : 'Kontinuierliche Leitung (unmyelinisiert)'}</h4>
          <span>
            {neurotransmitterPhase
              ? 'Synaptische Übertragung (Exozytose)'
              : `Membranpotential: ${Math.round(actionPotentialMv(progress))} mV`}
            {' · '}
            {myelinated ? 'bis 120 m/s' : 'nur ~2 m/s'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`sim-btn ${myelinated ? 'primary' : ''}`}
            onClick={() => setMyelinated((m) => !m)}
          >
            {myelinated ? 'Mit Myelin' : 'Ohne Myelin'}
          </button>
          <button className="sim-btn primary" type="button" onClick={trigger}>
            <Zap size={13} /> Neu feuern
          </button>
        </div>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 400 160" aria-label="Nervenzelle und Erregungsleitung">
          <defs>
            <radialGradient id="apSpark" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="60%" stopColor="#facc15" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g stroke="#facc15" strokeWidth="2.8" strokeLinecap="round" fill="none">
            <path d="M18 52 L44 76" />
            <path d="M14 78 L42 78" />
            <path d="M20 106 L44 86" />
          </g>
          <circle cx="52" cy="78" r="22" fill="#eab308" fillOpacity="0.28" stroke="#facc15" strokeWidth="2.4" />
          <line x1="74" y1="78" x2="280" y2="78" stroke="#facc15" strokeWidth="5.5" />

          {myelinated &&
            [92, 156, 220].map((mx, i) => (
              <rect key={i} x={mx} y="64" width="44" height="28" rx="12" fill="#38bdf8" fillOpacity="0.34" stroke="#7dd3fc" strokeWidth="2" />
            ))}

          {progress < 0.74 && (
            <g>
              <circle cx={impulseX} cy="78" r="18" fill="url(#apSpark)" />
              <circle cx={impulseX} cy="78" r="6" fill="#fef08a" />
            </g>
          )}

          {/* Terminal bulb + synaptic cleft */}
          <path d="M276 78 Q284 50 302 52 Q312 78 302 104 Q284 106 276 78 Z" fill="#eab308" fillOpacity="0.35" stroke="#facc15" strokeWidth="2.2" />
          <rect x="310" y="38" width="24" height="80" fill="var(--accent-primary-soft)" opacity="0.5" rx="4" />
          {[58, 72, 84, 96].map((ny, i) => (
            <circle key={i} cx={neurotransmitterPhase ? 298 + ntOffset * 40 : 296} cy={ny} r="3.8" fill={neurotransmitterPhase ? '#34d399' : '#a78bfa'} />
          ))}
          <path d="M336 42 Q348 78 336 114 L382 114 L382 42 Z" fill={neurotransmitterPhase && ntOffset > 0.7 ? '#34d399' : '#475569'} fillOpacity="0.38" stroke={neurotransmitterPhase && ntOffset > 0.7 ? '#34d399' : '#94a3b8'} strokeWidth="2" />
          <text x="360" y="81" textAnchor="middle" fill="var(--text-primary)" fontSize="8.5" fontWeight="700">
            {neurotransmitterPhase && ntOffset > 0.7 ? 'EPSP!' : 'Ziel'}
          </text>
          <text x="178" y="118" textAnchor="middle" fill="#7dd3fc" fontSize="8.4">
            {myelinated ? 'Myelinscheide & Ranvier-Schnürringe (Sprungleitung)' : 'Unmyelinisiertes Axon (langsamer Ionenfluss)'}
          </text>
        </svg>
      </div>

      {/* Live Action Potential Voltage Graph */}
      <div className="sim-stage" style={{ padding: '4px 8px' }}>
        <svg viewBox="0 0 400 88" aria-label="Aktionspotential Spannungskurve in Millivolt">
          <line x1="32" y1="60" x2="376" y2="60" stroke="var(--border-subtle)" strokeWidth="0.9" strokeDasharray="3 3" />
          <line x1="32" y1="20" x2="376" y2="20" stroke="var(--border-subtle)" strokeWidth="0.9" strokeDasharray="3 3" />
          <path d={apPath} fill="none" stroke="#facc15" strokeWidth="2.3" />
          <line x1={apX} y1="8" x2={apX} y2="78" stroke="#38bdf8" strokeWidth="1.9" />
          <text x="28" y="22" textAnchor="end" fill="var(--text-muted)" fontSize="7.2">+30</text>
          <text x="28" y="54" textAnchor="end" fill="#fb923c" fontSize="7.2">−55</text>
          <text x="28" y="69" textAnchor="end" fill="var(--text-muted)" fontSize="7.2">−70</text>
          <text x="148" y="14" fill="#facc15" fontSize="7.6" fontWeight="700">Na⁺-Einstrom</text>
          <text x="206" y="34" fill="#38bdf8" fontSize="7.6" fontWeight="700">K⁺-Ausstrom</text>
          <text x="260" y="82" fill="var(--text-muted)" fontSize="7.2">Hyperpolarisation (−85 mV)</text>
        </svg>
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((p) => !p)} speed={speed} onSpeedChange={setSpeed} />

      <SimContextBox
        level={level}
        accent="#facc15"
        content={{
          what: {
            grundschule: 'Das elektrische Signal hüpft bei isolierten Nervenkabeln in Riesensprüngen von Lücke zu Lücke — dadurch ist es super schnell!',
            matura: 'Alles-oder-Nichts-Gesetz: Ab −55 mV öffnen spannungsgesteuerte Na⁺-Kanäle → Depolarisation bis +30 mV → Repolarisation durch K⁺-Ausstrom.',
            uni: 'Nach dem Overshoot inaktivieren Naᵥ-Kanäle (absolute Refraktärzeit); verzögerte Kᵥ-Öffnung bewirkt die Nachhyperpolarisation nahe E_K ≈ −85 mV.'
          },
          why: {
            grundschule: 'Schnelle Nerven sorgen dafür, dass du z. B. deine Hand sofort wegziehst, wenn etwas heiß ist.',
            matura: 'Die isolierende Myelinscheide spart ATP (Na⁺/K⁺-ATPase nur an Schnürringen) und beschleunigt die Leitung um das bis zu 60-Fache.',
            uni: 'Demyelinisierung (z. B. Multiple Sklerose) verlangsamt oder blockiert die saltatorische Erregungsleitung.'
          },
          controls: {
            grundschule: 'Tippe auf „Mit Myelin / Ohne Myelin“ und vergleiche, wie stark sich die Geschwindigkeit verändert!',
            matura: 'Beobachte parallel oben den Sprung an den Schnürringen und unten die Spannungskurve (Na⁺- vs. K⁺-Phase).',
            uni: 'Nutze Tempo 0,25× und Pausieren, um Schwellenpotential, Overshoot und Refraktärphase exakt zu analysieren.'
          }
        }}
      />
    </div>
  );
};
