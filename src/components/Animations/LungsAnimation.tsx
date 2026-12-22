import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

export const LungsAnimation: React.FC<Props> = ({ level }) => {
  const [rate, setRate] = useState(14); // breaths/min
  const [playing, setPlaying] = useState(true);
  const [mode, setMode] = useState<'macro' | 'micro'>('macro');
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setT((prev) => prev + dt * (rate / 60) * Math.PI * 2);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [rate, playing]);

  // 0 (exhaled) .. 1 (inhaled)
  const inhale = (Math.sin(t) + 1) / 2;
  const inhaling = Math.cos(t) > 0;
  const lungScaleX = 0.88 + inhale * 0.16;
  const lungScaleY = 0.89 + inhale * 0.15;
  const diaphragmY = 172 + inhale * 26;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{mode === 'macro' ? 'Atemmechanik & Zwerchfell' : 'Alveole & Gasaustausch'}</h4>
          <span>{inhaling ? 'Einatmung (Inspiration)' : 'Ausatmung (Exspiration)'}</span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button
            type="button"
            className={`sim-btn ${mode === 'macro' ? 'primary' : ''}`}
            onClick={() => setMode('macro')}
          >
            Lunge
          </button>
          <button
            type="button"
            className={`sim-btn ${mode === 'micro' ? 'primary' : ''}`}
            onClick={() => setMode('micro')}
          >
            Alveole
          </button>
        </div>
      </div>

      <div className="sim-stage">
        {mode === 'macro' ? (
          <svg viewBox="0 0 360 220" aria-label="Interaktive Lungen- und Zwerchfell-Animation">
            {/* Air arrows */}
            <path d="M180 12 L180 62" stroke={inhaling ? '#2dd4bf' : '#fb923c'} strokeWidth="5" strokeLinecap="round" strokeDasharray="6 8" opacity="0.85" />
            <text x="180" y="20" textAnchor="middle" fill={inhaling ? '#2dd4bf' : '#fb923c'} fontSize="10" fontWeight="700" dx="52">
              {inhaling ? 'O₂ strömt rein ↓' : 'CO₂ strömt raus ↑'}
            </text>

            {/* Trachea */}
            <rect x="170" y="34" width="20" height="58" rx="6" fill="#99f6e4" fillOpacity="0.45" stroke="#14b8a6" strokeWidth="2" />
            {[44, 54, 64, 74, 84].map((ry) => (
              <line key={ry} x1="172" y1={ry} x2="188" y2={ry} stroke="#5eead4" strokeWidth="2" />
            ))}
            <path d="M174 88 L138 118" stroke="#14b8a6" strokeWidth="8" strokeLinecap="round" opacity="0.55" />
            <path d="M186 88 L222 118" stroke="#14b8a6" strokeWidth="8" strokeLinecap="round" opacity="0.55" />

            {/* Left Lung */}
            <g transform={`translate(132 126) scale(${lungScaleX} ${lungScaleY}) translate(-132 -126)`}>
              <path d="M164 78 C120 82 88 114 88 158 C88 176 116 180 162 164 Z" fill="#14b8a6" fillOpacity={0.35 + inhale * 0.3} stroke="#2dd4bf" strokeWidth="2.4" />
            </g>
            {/* Right Lung */}
            <g transform={`translate(228 126) scale(${lungScaleX} ${lungScaleY}) translate(-228 -126)`}>
              <path d="M196 78 C240 82 272 114 272 158 C272 176 244 180 198 164 Z" fill="#14b8a6" fillOpacity={0.35 + inhale * 0.3} stroke="#2dd4bf" strokeWidth="2.4" />
            </g>

            {/* Diaphragm */}
            <path
              d={`M76 186 Q180 ${diaphragmY - 38 * (1 - inhale)} 284 186`}
              fill="none"
              stroke="#fb7185"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <text x="180" y="210" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">
              Zwerchfell ({inhaling ? 'zieht sich zusammen ↓' : 'entspannt sich ↑'})
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 360 220" aria-label="Mikroskopische Alveole und Gasaustausch">
            {/* Capillary loop */}
            <path d="M22 152 C70 152 95 186 180 186 C265 186 290 152 338 152" fill="none" stroke="url(#capGrad)" strokeWidth="32" strokeLinecap="round" />
            <defs>
              <linearGradient id="capGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="50%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#dc2626" />
              </linearGradient>
            </defs>

            {/* Alveolus bubble */}
            <circle cx="180" cy="96" r={62 + inhale * 9} fill="#14b8a6" fillOpacity="0.22" stroke="#2dd4bf" strokeWidth="3.5" />
            <rect x="164" y="8" width="32" height="38" fill="#14b8a6" fillOpacity="0.2" stroke="#2dd4bf" strokeWidth="2" />

            {/* O2 particles diffusing down into blood */}
            {[0, 1, 2].map((i) => {
              const prog = ((t / (Math.PI * 2) + i * 0.33) % 1);
              const cy = 96 + prog * 86;
              return (
                <g key={`o2-${i}`}>
                  <circle cx={142 + i * 16} cy={cy} r="6.5" fill="#ef4444" stroke="#fecaca" strokeWidth="1" />
                  <text x={142 + i * 16} y={cy + 3} textAnchor="middle" fill="#fff" fontSize="6.8" fontWeight="700">O₂</text>
                </g>
              );
            })}

            {/* CO2 particles diffusing up into alveolus */}
            {[0, 1].map((i) => {
              const prog = ((t / (Math.PI * 2) + i * 0.5) % 1);
              const cy = 182 - prog * 96;
              return (
                <g key={`co2-${i}`}>
                  <circle cx={206 + i * 20} cy={cy} r="7" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1" />
                  <text x={206 + i * 20} y={cy + 2.8} textAnchor="middle" fill="#0f172a" fontSize="6.2" fontWeight="800">CO₂</text>
                </g>
              );
            })}

            <text x="180" y="64" textAnchor="middle" fill="#5eead4" fontSize="10" fontWeight="700">
              {level === 'uni' ? 'Alveole (pO₂ ≈ 100 mmHg)' : 'Lungenbläschen (Alveole)'}
            </text>
            <text x="58" y="210" textAnchor="middle" fill="#93c5fd" fontSize="9.5" fontWeight="600">
              {level === 'uni' ? 'pO₂ ≈ 40 mmHg' : 'O₂-armes Blut'}
            </text>
            <text x="302" y="210" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="600">
              {level === 'uni' ? 'pO₂ ≈ 95 mmHg' : 'O₂-reiches Blut'}
            </text>
          </svg>
        )}
      </div>

      <div className="sim-controls">
        <button className="sim-btn primary" type="button" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={14} /> : <Play size={14} />}
          {playing ? 'Pause' : 'Start'}
        </button>
        <div className="sim-control-group">
          <span>Atemfrequenz:</span>
          <input type="range" min={8} max={30} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
          <span style={{ fontFamily: 'var(--font-mono)', minWidth: 58 }}>{rate} /min</span>
        </div>
      </div>

      <div className="sim-note">
        {level === 'grundschule' &&
          'Schalte oben auf „Alveole“, um zu sehen, wie roter Sauerstoff ins Blut hüpft und blaues Kohlendioxid wieder in die Luft flieht!'}
        {level === 'matura' &&
          'Die Zwerchfellkontraktion vergrößert das Thoraxvolumen → Unterdruck (Boyle-Mariotte) → Einatmung. In der Alveole erfolgt der Gasaustausch rein passiv durch Diffusion.'}
        {level === 'uni' &&
          'Über die ~0,5 µm dünne Blut-Luft-Schranke (Pneumozyt Typ I – Basalmembran – Endothel) diffundieren O₂ und CO₂ nach dem Fickschen Gesetz. Surfactant (Typ II) senkt die Oberflächenspannung.'}
      </div>
    </div>
  );
};
