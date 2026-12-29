import React, { useMemo, useState } from 'react';
import { Zap } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
  organId?: string;
}

type SynapseMode = 'synapse' | 'reflex';
type SynPhase = { id: number; label: string; start: number; end: number };

const SYNAPSE_PHASES: SynPhase[] = [
  { id: 0, label: '1. AP-Ankunft', start: 0, end: 0.2 },
  { id: 1, label: '2. Ca²⁺-Einstrom', start: 0.2, end: 0.42 },
  { id: 2, label: '3. Exozytose', start: 0.42, end: 0.65 },
  { id: 3, label: '4. Rezeptor / PSP', start: 0.65, end: 1.0 },
];

export const BrainSynapseAnimation: React.FC<Props> = ({ level, organId }) => {
  const [mode, setMode] = useState<SynapseMode>(organId === 'rueckenmark' ? 'reflex' : 'synapse');
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(0.5);
  const [synType, setSynType] = useState<'epsp' | 'ipsp'>('epsp');
  const { time, setTime } = useSimClock(playing, speed, mode === 'synapse' ? 0.24 : 0.3);

  const p = ((time % 1) + 1) % 1;
  const activePhase = SYNAPSE_PHASES.find((ph) => p >= ph.start && p < ph.end) ?? SYNAPSE_PHASES[0];

  const jumpToPhase = (phaseIdx: number) => {
    const ph = SYNAPSE_PHASES[phaseIdx];
    setPlaying(false); // auto-pause so reader can inspect the chosen step calmly
    setTime((ph.start + ph.end) * 0.5);
  };

  // Compute live postsynaptic potential mV
  const liveMv = useMemo(() => {
    if (p < 0.68) return -70;
    const t = (p - 0.68) / 0.32;
    const env = Math.sin(t * Math.PI);
    return synType === 'epsp' ? -70 + env * 19 : -70 - env * 12;
  }, [p, synType]);

  // SVG trace path for EPSP / IPSP
  const pspPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const f = i / 100;
      const x = 28 + f * 364;
      let mv = -70;
      if (f >= 0.65) {
        const t = (f - 0.65) / 0.35;
        mv = synType === 'epsp' ? -70 + Math.sin(t * Math.PI) * 19 : -70 - Math.sin(t * Math.PI) * 12;
      }
      const y = 52 - ((mv + 70) / 24) * 32;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [synType]);

  const accent = synType === 'epsp' ? '#34d399' : '#818cf8';

  // Reflex arc progress mapping
  const reflexStep =
    p < 0.25 ? 'Schlag auf die Patellasehne dehnt den Muskel' :
    p < 0.5 ? 'Ia-Afferenz leitet das Signal ins Rückenmark' :
    p < 0.72 ? 'Monosynaptische Umschaltung im Vorderhorn' :
    'α-Motoneuron kontrahiert den M. quadriceps (Bein streckt!)';

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>
            {mode === 'synapse'
              ? `Chemische Synapse (${synType === 'epsp' ? 'Erregend · EPSP' : 'Hemmend · IPSP'})`
              : 'Monosynaptischer Eigenreflexbogen (Patellarsehnenreflex)'}
          </h4>
          <span>
            {mode === 'synapse'
              ? `${activePhase.label} · Postsynaptisches Potential: ${liveMv.toFixed(0)} mV`
              : reflexStep}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          <button type="button" className={`sim-btn ${mode === 'synapse' ? 'primary' : ''}`} onClick={() => setMode('synapse')}>
            Synapse
          </button>
          <button type="button" className={`sim-btn ${mode === 'reflex' ? 'primary' : ''}`} onClick={() => setMode('reflex')}>
            Eigenreflex
          </button>
        </div>
      </div>

      <div className="sim-stage">
        {mode === 'synapse' ? (
          <svg viewBox="0 0 420 220" aria-label="Chemische Synapse Animation">
            <defs>
              <linearGradient id="preTermGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fde047" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#d97706" stopOpacity="0.48" />
              </linearGradient>
              <linearGradient id="postMemGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={synType === 'epsp' ? '#10b981' : '#6366f1'} stopOpacity="0.38" />
                <stop offset="100%" stopColor="#1e293b" stopOpacity="0.65" />
              </linearGradient>
            </defs>

            {/* Presynaptic terminal bulb */}
            <path d="M168 0 L252 0 L252 38 Q304 60 302 96 Q298 112 210 112 Q122 112 118 96 Q116 60 168 38 Z" fill="url(#preTermGrad)" stroke="#facc15" strokeWidth="2.2" />

            {/* AP wave descending into presynaptic bulb */}
            {p < 0.35 && (
              <circle cx="210" cy={Math.min(72, p * 260)} r="15" fill="#fef08a" opacity={0.85 - p * 1.6} />
            )}

            {/* Voltage-gated Ca2+ channels on both sides */}
            {[124, 290].map((cx) => {
              const caOpen = p >= 0.18 && p < 0.56;
              return (
                <g key={cx}>
                  <rect x={cx - 6} y={76} width="12" height="16" rx="3" fill={caOpen ? '#38bdf8' : '#475569'} stroke="#bae6fd" strokeWidth="1.2" />
                  {caOpen && (
                    <g>
                      <circle cx={cx + (cx < 200 ? 18 : -18) * ((p - 0.18) / 0.38)} cy={84} r="4.2" fill="#38bdf8" />
                      <text x={cx < 200 ? 86 : 334} y="87" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="700">Ca²⁺ →</text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Synaptic vesicles docking & exocytosis */}
            {[166, 198, 226, 254].map((vx, i) => {
              const dockProg = Math.max(0, Math.min(1, (p - 0.32 - i * 0.03) / 0.25));
              const vy = 56 + dockProg * 44;
              const open = p > 0.52 + i * 0.025;
              return (
                <g key={vx}>
                  <circle cx={vx} cy={vy} r={open ? 7 : 10} fill={synType === 'epsp' ? '#34d399' : '#818cf8'} fillOpacity={open ? 0.18 : 0.45} stroke={synType === 'epsp' ? '#6ee7b7' : '#a5b4fc'} strokeWidth="1.6" strokeDasharray={open ? '3 2' : undefined} />
                  {!open && (
                    <>
                      <circle cx={vx - 3} cy={vy - 2} r="2.2" fill="#fff" />
                      <circle cx={vx + 3} cy={vy + 2} r="2.2" fill="#fff" />
                    </>
                  )}
                </g>
              );
            })}

            {/* Synaptic cleft label */}
            <text x="64" y="133" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Synaptischer Spalt (~20 nm)</text>

            {/* Neurotransmitters diffusing across cleft */}
            {p >= 0.46 &&
              [154, 174, 192, 208, 224, 244, 262].map((nx, i) => {
                const diff = Math.max(0, Math.min(1, (p - 0.46 - (i % 3) * 0.04) / 0.28));
                const ny = 112 + diff * 36;
                return (
                  <circle
                    key={nx}
                    cx={nx + Math.sin(diff * 6 + i) * 4}
                    cy={ny}
                    r="3.2"
                    fill={synType === 'epsp' ? '#34d399' : '#a5b4fc'}
                    opacity={Math.min(1, diff * 3)}
                  />
                );
              })}

            {/* Postsynaptic membrane */}
            <rect x="86" y="148" width="248" height="62" rx="12" fill="url(#postMemGrad)" stroke={accent} strokeWidth="2.2" />

            {/* Ionotropic receptors opening when neurotransmitters bind */}
            {[152, 210, 268].map((rx) => {
              const bound = p >= 0.65;
              return (
                <g key={rx}>
                  <rect x={rx - 10} y="144" width="20" height="22" rx="4" fill={bound ? accent : '#475569'} stroke="#fff" strokeWidth="1" />
                  {bound && (
                    <g>
                      <line x1={rx} y1="168" x2={rx} y2={182 + ((p - 0.65) * 32)} stroke={synType === 'epsp' ? '#facc15' : '#38bdf8'} strokeWidth="2.4" />
                      <circle cx={rx} cy={176 + ((p - 0.65) * 40)} r="3.6" fill={synType === 'epsp' ? '#facc15' : '#38bdf8'} />
                    </g>
                  )}
                </g>
              );
            })}

            <text x="210" y="203" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700">
              {p >= 0.65
                ? synType === 'epsp'
                  ? 'Na⁺ strömt ein → Depolarisation (EPSP ↑)'
                  : 'Cl⁻ strömt ein → Hyperpolarisation (IPSP ↓)'
                : 'Postsynaptische Zielzelle (Ruhe −70 mV)'}
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 420 220" aria-label="Monosynaptischer Eigenreflexbogen">
            {/* Spinal cord butterfly cross-section */}
            <ellipse cx="118" cy="110" rx="68" ry="82" fill="rgba(148, 163, 184, 0.16)" stroke="#94a3b8" strokeWidth="2" />
            <path d="M118 66 Q94 46 84 82 Q78 110 86 138 Q94 174 118 152 Q142 174 150 138 Q158 110 152 82 Q142 46 118 66 Z" fill="#facc15" fillOpacity="0.22" stroke="#fde047" strokeWidth="1.5" />
            <text x="118" y="22" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontWeight="700">Rückenmark (Querschnitt)</text>

            {/* Muscle & tendon (right side) */}
            <ellipse cx="332" cy="110" rx="52" ry="30" fill="#b91c1c" fillOpacity="0.55" stroke="#fca5a5" strokeWidth="2" transform={`scale(${p > 0.72 ? 1.06 : 1}, ${p > 0.72 ? 0.92 : 1})`} style={{ transformOrigin: '332px 110px' }} />
            <text x="332" y="114" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">M. quadriceps</text>
            <text x="332" y="156" textAnchor="middle" fill="#fde047" fontSize="8">
              {p < 0.25 ? 'Reflexhammer dehnt Sehne!' : p > 0.72 ? 'Muskel zieht blitzschnell zusammen!' : 'Signal unterwegs (~30 ms)'}
            </text>

            {/* Sensory Ia afferent neuron (top arc) */}
            <path d="M312 88 C260 28 190 36 134 86" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
            <text x="234" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontWeight="700">Ia-Afferenz (sensorisch)</text>

            {/* Alpha motor efferent neuron (bottom arc) */}
            <path d="M138 134 C194 184 260 184 312 132" fill="none" stroke="#f87171" strokeWidth="4" strokeLinecap="round" />
            <text x="234" y="196" textAnchor="middle" fill="#fca5a5" fontSize="8.5" fontWeight="700">α-Motoneuron (motorisch)</text>

            {/* Synapse inside ventral horn */}
            <circle cx="136" cy="110" r="8" fill={p >= 0.48 && p < 0.74 ? '#34d399' : '#475569'} stroke="#fff" strokeWidth="1.5" />

            {/* Traveling pulse dot */}
            {p < 0.5 ? (
              <circle
                cx={312 - (p / 0.5) * 178}
                cy={88 - Math.sin((p / 0.5) * Math.PI) * 52}
                r="8"
                fill="#7dd3fc"
              />
            ) : (
              <circle
                cx={138 + ((p - 0.5) / 0.5) * 174}
                cy={134 + Math.sin(((p - 0.5) / 0.5) * Math.PI) * 44}
                r="8"
                fill="#facc15"
              />
            )}
          </svg>
        )}
      </div>

      {mode === 'synapse' && (
        <div className="sim-stage" style={{ padding: '6px 10px' }}>
          <svg viewBox="0 0 420 74" aria-label="Postsynaptisches Potential Kurve">
            <line x1="28" y1="52" x2="392" y2="52" stroke="var(--border-subtle)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="28" y1="32" x2="392" y2="32" stroke="#f97316" strokeWidth="0.9" strokeDasharray="2 4" opacity="0.7" />
            <path d={pspPath} fill="none" stroke={accent} strokeWidth="2.4" />
            <line x1={28 + p * 364} y1="6" x2={28 + p * 364} y2="66" stroke="#facc15" strokeWidth="1.8" />
            <text x="24" y="55" textAnchor="end" fill="var(--text-muted)" fontSize="7.2">−70</text>
            <text x="24" y="34" textAnchor="end" fill="#fb923c" fontSize="6.8">−55</text>
            <text x="392" y="14" textAnchor="end" fill={accent} fontSize="8" fontWeight="700">
              {synType === 'epsp' ? 'EPSP (Glutamat → Na⁺↑)' : 'IPSP (GABA → Cl⁻↑)'}
            </text>
          </svg>
        </div>
      )}

      {mode === 'synapse' && (
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', alignItems: 'center' }}>
          {SYNAPSE_PHASES.map((ph, idx) => (
            <button
              key={ph.id}
              type="button"
              className={`sim-btn ${activePhase.id === idx ? 'primary' : ''}`}
              style={{ fontSize: '0.73rem', padding: '4px 9px' }}
              onClick={() => jumpToPhase(idx)}
            >
              {ph.label}
            </button>
          ))}
          <button
            type="button"
            className="sim-btn"
            style={{ marginLeft: 'auto', borderColor: accent, color: accent }}
            onClick={() => setSynType((s) => (s === 'epsp' ? 'ipsp' : 'epsp'))}
          >
            <Zap size={13} /> {synType === 'epsp' ? 'Auf hemmend (IPSP) wechseln' : 'Auf erregend (EPSP) wechseln'}
          </button>
        </div>
      )}

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((pl) => !pl)} speed={speed} onSpeedChange={setSpeed} />

      <SimContextBox
        level={level}
        accent={accent}
        content={{
          what: {
            grundschule:
              mode === 'synapse'
                ? 'Ein elektrisches Signal kommt oben an, winzige Bläschen platzen auf und Botenstoffe schwimmen zur nächsten Nervenzelle.'
                : 'Klopft ein Hammer ans Knie, schickt der Muskel blitzschnell eine Nachricht ins Rückenmark und zieht sich sofort selbst wieder zusammen.',
            matura:
              mode === 'synapse'
                ? 'Ein Aktionspotential öffnet spannungsgesteuerte Ca²⁺-Kanäle. Dadurch verschmelzen Vesikel mit der Membran (Exozytose) und Transmitter binden an postsynaptische Ionenkanäle.'
                : 'Beim Eigenreflex sind Rezeptor (Muskelspindel) und Effektor (derselbe Muskel) direkt über nur eine einzige Synapse im Rückenmark verbunden.',
            uni:
              mode === 'synapse'
                ? 'Ca²⁺ bindet an Synaptotagmin und löst über den SNARE-Komplex die Vesikelfusion aus. Glutamat (AMPA/NMDA → Na⁺/Ca²⁺) erzeugt ein EPSP; GABA (GABA_A → Cl⁻) ein IPSP.'
                : 'Muskelspindel-Dehnung → schnell leitende Ia-Afferenz (70–120 m/s) → glutamaterge monosynaptische Synapse im Vorderhorn → α-Motoneuron (~30 ms Gesamtlatenz).'
          },
          why: {
            grundschule: 'So können Milliarden Gehirnzellen blitzschnell zusammenarbeiten — sowohl zum Starten als auch zum Abbremsen von Gedanken und Bewegungen.',
            matura: 'Die Summe aus erregenden (EPSP) und hemmenden (IPSP) Signalen entscheidet am Axonhügel, ob die nächste Nervenzelle feuert.',
            uni: 'Räumliche und zeitliche Summation bildet die Grundlage neuronaler Rechenleistung; Reflexe schützen Muskeln und sichern den aufrechten Stand ohne Umweg über den Kortex.'
          },
          controls: {
            grundschule: 'Klicke auf die 4 Schritte unter dem Bild, um jeden Moment in Ruhe anzusehen, oder schalte zwischen EPSP und IPSP um.',
            matura: 'Pausiere einzelne Phasen, wechsle zwischen erregender (Na⁺) und hemmender (Cl⁻) Synapse und vergleiche die Spannungskurve darunter.',
            uni: 'Beobachte im Eigenreflex-Tab die direkte Umschaltung im Rückenmark und stelle Tempo 0,25× ein, um Ca²⁺-Einstrom und Rezeptoröffnung synchron zu studieren.'
          }
        }}
      />
    </div>
  );
};
