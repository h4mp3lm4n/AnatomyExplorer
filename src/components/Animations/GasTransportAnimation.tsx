import React, { useMemo, useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
}

/** Realistic Hill-equation oxygen dissociation curve: S = p^n / (p^n + P50^n) */
function o2Saturation(po2: number, p50: number): number {
  const n = 2.75;
  const pn = Math.pow(Math.max(0.1, po2), n);
  return (pn / (pn + Math.pow(p50, n))) * 100;
}

export const GasTransportAnimation: React.FC<Props> = ({ level }) => {
  const [po2, setPo2] = useState(100); // 10..110 mmHg
  const [activeMuscle, setActiveMuscle] = useState(false); // Bohr shift (CO2↑, pH↓, Temp↑)
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(0.5);
  const { time } = useSimClock(playing, speed, 0.25);

  // When playing, gently shuttle pO2 between Lung (100) and Muscle (25)
  const effPo2 = playing ? Math.round(62.5 + Math.cos(time * Math.PI * 2) * 38.5) : po2;
  const p50 = activeMuscle ? 34 : 26.5; // right shift = easier O2 release!
  const sat = o2Saturation(effPo2, p50);
  const boundO2 = Math.round((sat / 100) * 4); // 0..4 O2 molecules on Hemoglobin tetramer

  const curvePath = (curveP50: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const pVal = (i / 100) * 110;
      const sVal = o2Saturation(pVal, curveP50);
      const x = 36 + (pVal / 110) * 348;
      const y = 104 - (sVal / 100) * 86;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const normalPath = useMemo(() => curvePath(26.5), []);
  const bohrPath = useMemo(() => curvePath(34), []);
  const dotX = 36 + (effPo2 / 110) * 348;
  const dotY = 104 - (sat / 100) * 86;
  const inLung = effPo2 >= 75;
  const inTissue = effPo2 <= 42;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>Hämoglobin, O₂-Bindungskurve & Bohr-Effekt</h4>
          <span>
            {inLung ? 'In der Lunge (pO₂ hoch → lädt auf!)' : inTissue ? 'Im Gewebe / Muskel (pO₂ niedrig → gibt O₂ ab!)' : 'Auf dem Weg durch den Kreislauf'}
            {' · '}
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{Math.round(sat)} % Sättigung ({boundO2}/4 O₂)</strong>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button
            type="button"
            className={`sim-btn ${!activeMuscle ? 'primary' : ''}`}
            onClick={() => setActiveMuscle(false)}
          >
            Ruhe (pH 7,4)
          </button>
          <button
            type="button"
            className={`sim-btn ${activeMuscle ? 'primary' : ''}`}
            onClick={() => setActiveMuscle(true)}
          >
            Bohr-Effekt (Sport!)
          </button>
        </div>
      </div>

      <div className="sim-stage" style={{ flexDirection: 'column', gap: 8 }}>
        {/* Hemoglobin Tetramer (4 Heme groups) */}
        <svg viewBox="0 0 420 128" aria-label="Hämoglobin mit 4 Sauerstoff-Bindungsstellen">
          <defs>
            <radialGradient id="rbcCellGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor={sat > 70 ? '#f87171' : '#818cf8'} stopOpacity="0.45" />
              <stop offset="100%" stopColor={sat > 70 ? '#991b1b' : '#312e81'} stopOpacity="0.72" />
            </radialGradient>
          </defs>

          <rect x="20" y="10" width="380" height="108" rx="18" fill="url(#rbcCellGrad)" stroke={sat > 70 ? '#fca5a5' : '#a5b4fc'} strokeWidth="2.2" />
          <text x="210" y="28" textAnchor="middle" fill="#fff" fontSize="8.6" fontWeight="700">
            Rotes Blutkörperchen (Erythrozyt) mit Hämoglobin-Molekül (4 Eisen-Hämgruppen)
          </text>

          {/* 4 Heme pockets */}
          {[
            { x: 108, y: 74, label: 'α₁' },
            { x: 176, y: 74, label: 'α₂' },
            { x: 244, y: 74, label: 'β₁' },
            { x: 312, y: 74, label: 'β₂' },
          ].map((h, idx) => {
            const occupied = idx < boundO2;
            return (
              <g key={h.label} transform={`translate(${h.x}, ${h.y})`}>
                <circle r="24" fill={occupied ? '#ef4444' : '#334155'} stroke={occupied ? '#fecaca' : '#64748b'} strokeWidth="2.2" />
                <text x="0" y="4" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">
                  {occupied ? 'O₂' : 'leer'}
                </text>
                <text x="0" y="34" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="7">{h.label} (Fe²⁺)</text>
              </g>
            );
          })}
        </svg>

        {/* Sigmoidal O2 dissociation curve */}
        <svg viewBox="0 0 420 124" aria-label="Sauerstoff-Bindungskurve mit Bohr-Rechtsverschiebung">
          <line x1="36" y1="104" x2="384" y2="104" stroke="var(--border-subtle)" strokeWidth="1" />
          <line x1="36" y1="18" x2="36" y2="104" stroke="var(--border-subtle)" strokeWidth="1" />

          {/* Muscle & Lung zone shading */}
          <rect x={36 + (15 / 110) * 348} y="18" width={(25 / 110) * 348} height="86" fill="#38bdf8" fillOpacity="0.1" />
          <rect x={36 + (85 / 110) * 348} y="18" width={(22 / 110) * 348} height="86" fill="#34d399" fillOpacity="0.1" />

          <path d={normalPath} fill="none" stroke="#ef4444" strokeWidth={activeMuscle ? 1.5 : 2.6} opacity={activeMuscle ? 0.45 : 1} />
          <path d={bohrPath} fill="none" stroke="#fb923c" strokeWidth={activeMuscle ? 2.6 : 1.4} strokeDasharray={activeMuscle ? undefined : '5 4'} opacity={activeMuscle ? 1 : 0.55} />

          {/* Active operating point */}
          <line x1={dotX} y1="104" x2={dotX} y2={dotY} stroke="#facc15" strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx={dotX} cy={dotY} r="6.5" fill="#facc15" stroke="#fff" strokeWidth="1.6" />

          <text x="32" y="23" textAnchor="end" fill="var(--text-muted)" fontSize="7.2">100%</text>
          <text x="32" y="63" textAnchor="end" fill="var(--text-muted)" fontSize="7.2">50%</text>
          <text x="32" y="106" textAnchor="end" fill="var(--text-muted)" fontSize="7.2">0%</text>

          <text x={36 + (28 / 110) * 348} y="117" textAnchor="middle" fill="#7dd3fc" fontSize="7.4" fontWeight="700">Muskel (~25–40)</text>
          <text x={36 + (96 / 110) * 348} y="117" textAnchor="middle" fill="#6ee7b7" fontSize="7.4" fontWeight="700">Lunge (~100)</text>
          <text x="212" y="12" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.8" fontWeight="700">
            Sauerstoff-Partialdruck pO₂ (mmHg) → · {activeMuscle ? 'Rechtsverschiebung: O₂ löst sich leichter!' : 'Normalkurve (P₅₀ ≈ 26,5 mmHg)'}
          </text>
        </svg>
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((pl) => !pl)} speed={speed} onSpeedChange={setSpeed}>
        <div className="sim-control-group" style={{ minWidth: 195 }}>
          <span>pO₂:</span>
          <input
            type="range"
            min={10}
            max={105}
            value={effPo2}
            onChange={(e) => {
              setPlaying(false);
              setPo2(Number(e.target.value));
            }}
          />
          <span style={{ fontFamily: 'var(--font-mono)', minWidth: 54 }}>{effPo2} mmHg</span>
        </div>
      </SimPlaybackBar>

      <SimContextBox
        level={level}
        accent="#ef4444"
        content={{
          what: {
            grundschule: 'Jedes rote Blutkörperchen hat Millionen kleine Eisen-Taxi-Plätze (Hämoglobin). In der Lunge steigen 4 Sauerstoff-Moleküle ein, im arbeitenden Muskel springen sie wieder ab!',
            matura: 'Wegen der S-förmigen (sigmoidalen) Bindungskurve bleibt die Beladung in der Lunge fast 100 % stabil — doch schon bei kleinem Druckabfall im Gewebe wird sehr viel O₂ abgegeben.',
            uni: 'Positive Kooperativität (T- ↔ R-Zustand, Hill-Koeffizient n ≈ 2,8). Der Bohr-Effekt (CO₂↑, H⁺↑, 2,3-BPG↑, Temp↑) verschiebt die Kurve nach rechts und steigert die O₂-Abgabe gezielt in aktive Gewebe.'
          },
          why: {
            grundschule: 'Beim Rennen brauchen deine Beinmuskeln extra viel Sauerstoff — genau dort hilft mehr Wärme und CO₂, den Sauerstoff schneller freizugeben!',
            matura: 'Ohne Bohr-Effekt könnten arbeitende Muskeln unter Belastung nicht effizient genug mit Sauerstoff versorgt werden.',
            uni: 'Das CO₂ wird parallel überwiegend als Hydrogencarbonat (HCO₃⁻) via Carboanhydrase und Hamburger-Shift (Chlorid-Austausch) zur Lunge zurücktransportiert.'
          },
          controls: {
            grundschule: 'Klicke auf „Bohr-Effekt (Sport!)“ und schiebe den Regler von der Lunge (100) zum Muskel (25)!',
            matura: 'Beobachte bei pO₂ = 30 mmHg, wie die gelbe Sättigung deutlich absinkt (mehr O₂ abgegeben!), sobald du den Bohr-Effekt aktivierst.',
            uni: 'Vergleiche den Halbsättigungsdruck P₅₀ (26,5 vs. 34 mmHg) und die 4 Fe²⁺-Hämgruppen während des Übergangs von R- zu T-Konformation.'
          }
        }}
      />
    </div>
  );
};
