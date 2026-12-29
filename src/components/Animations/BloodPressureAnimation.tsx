import React, { useMemo, useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
}

interface BpPreset {
  id: string;
  label: string;
  cardiacOutput: number; // 0..100 slider
  vesselWidth: number; // 0..100 slider (wider = lower resistance)
  note: string;
}

const PRESETS: BpPreset[] = [
  { id: 'normal', label: 'Normal (~120/80)', cardiacOutput: 50, vesselWidth: 55, note: 'Optimaler Ruhedruck — Gefäße geschmeidig & entspannt.' },
  { id: 'sport', label: 'Sport (~155/82)', cardiacOutput: 88, vesselWidth: 72, note: 'Herz pumpt stark (Systole↑), Muskelgefäße weiten sich (Diastole bleibt tief!).' },
  { id: 'hyper', label: 'Bluthochdruck (~165/102)', cardiacOutput: 64, vesselWidth: 22, note: 'Verengte, steife Gefäße (Widerstand↑) erhöhen beide Werte dauerhaft.' },
  { id: 'low', label: 'Niedrig (~95/60)', cardiacOutput: 30, vesselWidth: 68, note: 'Geringeres Pumpen & weite Gefäße — manchmal kurz schwindelig beim Aufstehen.' },
];

export const BloodPressureAnimation: React.FC<Props> = ({ level }) => {
  const [cardiacOutput, setCardiacOutput] = useState(50);
  const [vesselWidth, setVesselWidth] = useState(55);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);

  const bpm = Math.round(55 + (cardiacOutput / 100) * 75);
  const { time } = useSimClock(playing, speed, bpm / 60);
  const p = ((time % 1) + 1) % 1;

  // Derived realistic systolic/diastolic values
  const resistance = 1 - vesselWidth / 100; // 0 (wide) .. 1 (narrow)
  const diastolic = Math.round(52 + resistance * 52 + (cardiacOutput / 100) * 14);
  const pulsePressure = Math.round(28 + (cardiacOutput / 100) * 48 + resistance * 8);
  const systolic = Math.min(210, diastolic + pulsePressure);
  const map = Math.round(diastolic + pulsePressure / 3);

  // Instantaneous pressure waveform 0..1 across one beat
  const waveAt = (f: number) => {
    if (f < 0.08) return f / 0.08; // steep systolic upstroke
    if (f < 0.28) return 1 - ((f - 0.08) / 0.2) * 0.42; // decline to dicrotic notch
    if (f < 0.34) return 0.58 + Math.sin(((f - 0.28) / 0.06) * Math.PI) * 0.08; // dicrotic notch (aortic valve closure)
    return 0.58 * Math.exp(-(f - 0.34) * 3.1); // diastolic windkessel decay
  };

  const livePressure = Math.round(diastolic + waveAt(p) * (systolic - diastolic));
  const lumenRadius = 20 + (vesselWidth / 100) * 20;
  const wallStretch = waveAt(p) * 5.5;
  const isSystolePeak = p < 0.22;

  // Build 2-beat arterial pressure wave SVG path
  const bpPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const x = 36 + (i / 140) * 348;
      const cycle = ((i / 140) * 2) % 1;
      const mmHg = diastolic + waveAt(cycle) * (systolic - diastolic);
      const y = 104 - ((mmHg - 40) / 170) * 86;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [systolic, diastolic]);

  const cursorX = 36 + (p / 2) * 348;
  const sysY = 104 - ((systolic - 40) / 170) * 86;
  const diaY = 104 - ((diastolic - 40) / 170) * 86;

  const statusColor =
    systolic >= 145 || diastolic >= 95
      ? '#f87171'
      : systolic < 100
      ? '#38bdf8'
      : '#34d399';

  const statusText =
    systolic >= 145 || diastolic >= 95
      ? 'Erhöht (Hypertonie-Bereich)'
      : systolic < 100
      ? 'Niedrig (Hypotonie-Bereich)'
      : 'Normaler / gesunder Bereich';

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>Blutdruck verstehen: Systole, Diastole & Gefäßwiderstand</h4>
          <span>
            <strong style={{ color: statusColor }}>{statusText}</strong> ·{' '}
            {isSystolePeak ? 'Systole (Herz presst Blut hinaus)' : 'Diastole (Gefäßwand hält Druck aufrecht)'}
          </span>
        </div>
        <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
          <strong style={{ fontSize: '1.08rem', color: statusColor }}>
            {systolic}/{diastolic} mmHg
          </strong>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
            MAD {map} · Puls {bpm} bpm
          </div>
        </div>
      </div>

      {/* Presets */}
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
        {PRESETS.map((pr) => {
          const isMatch =
            Math.abs(cardiacOutput - pr.cardiacOutput) < 6 && Math.abs(vesselWidth - pr.vesselWidth) < 6;
          return (
            <button
              key={pr.id}
              type="button"
              className={`sim-btn ${isMatch ? 'primary' : ''}`}
              style={{ fontSize: '0.72rem', padding: '4px 9px' }}
              onClick={() => {
                setCardiacOutput(pr.cardiacOutput);
                setVesselWidth(pr.vesselWidth);
              }}
            >
              {pr.label}
            </button>
          );
        })}
      </div>

      {/* Cross-section artery + live pressure readout */}
      <div className="sim-stage" style={{ flexDirection: 'column', gap: 8 }}>
        <svg viewBox="0 0 420 132" aria-label="Arterienquerschnitt und Manschettendruck">
          <defs>
            <linearGradient id="bpWallGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fecaca" />
              <stop offset="50%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>
            <linearGradient id="bpLumenGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#450a0a" />
              <stop offset="50%" stopColor="#991b1b" />
              <stop offset="100%" stopColor="#450a0a" />
            </linearGradient>
          </defs>

          {/* Vessel outer wall & lumen */}
          <rect
            x="24"
            y={66 - lumenRadius * 0.78 - 10 - wallStretch}
            width="258"
            height={(lumenRadius * 0.78 + 10 + wallStretch) * 2}
            rx="12"
            fill="url(#bpWallGrad)"
            stroke="#fecdd3"
            strokeWidth="1.4"
          />
          <rect
            x="24"
            y={66 - lumenRadius * 0.78 - wallStretch * 0.7}
            width="258"
            height={(lumenRadius * 0.78 + wallStretch * 0.7) * 2}
            rx="7"
            fill="url(#bpLumenGrad)"
          />

          {/* Flowing RBCs */}
          {[0, 0.2, 0.4, 0.6, 0.8].map((off, i) => {
            const x = 36 + ((time * (0.65 + (cardiacOutput / 100) * 0.5) + off) % 1) * 234;
            const y = 66 + (i % 3 - 1) * (lumenRadius * 0.34);
            return <ellipse key={i} cx={x} cy={y} rx="9" ry="5" fill="#ef4444" stroke="#fca5a5" strokeWidth="0.7" />;
          })}

          {/* Outward wall pressure arrows */}
          {[92, 154, 216].map((ax) => (
            <g key={ax} stroke="#facc15" strokeWidth="1.8" opacity={0.45 + waveAt(p) * 0.55}>
              <line x1={ax} y1={66 - lumenRadius * 0.62} x2={ax} y2={66 - lumenRadius * 0.78 - wallStretch - 6} />
              <line x1={ax} y1={66 + lumenRadius * 0.62} x2={ax} y2={66 + lumenRadius * 0.78 + wallStretch + 6} />
            </g>
          ))}

          <text x="153" y="16" textAnchor="middle" fill="#fde68a" fontSize="8.4" fontWeight="700">
            Gefäßweite: {vesselWidth < 35 ? 'ENG (hoher Widerstand!)' : vesselWidth > 68 ? 'WEIT (geringer Widerstand)' : 'NORMAL'}
          </text>
          <text x="153" y="124" textAnchor="middle" fill="var(--text-muted)" fontSize="7.6">
            Gelbe Pfeile = Druck des Blutes von innen gegen die Arterienwand
          </text>

          {/* Live Pressure Gauge Card */}
          <g transform="translate(298, 20)">
            <rect x="0" y="0" width="108" height="92" rx="12" fill="var(--bg-panel)" stroke={statusColor} strokeWidth="2" />
            <text x="54" y="20" textAnchor="middle" fill="var(--text-muted)" fontSize="7.6">Aktueller Druck</text>
            <text x="54" y="48" textAnchor="middle" fill={statusColor} fontSize="22" fontWeight="800" fontFamily="monospace">
              {livePressure}
            </text>
            <text x="54" y="61" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.5">mmHg</text>
            <text x="54" y="79" textAnchor="middle" fill={isSystolePeak ? '#fca5a5' : '#93c5fd'} fontSize="7.6" fontWeight="700">
              {isSystolePeak ? '▲ Systole' : '▼ Diastole'}
            </text>
          </g>
        </svg>

        {/* Live Pressure Waveform */}
        <svg viewBox="0 0 420 118" aria-label="Arterielle Blutdruckkurve mit Systole und Diastole">
          {/* Reference bands */}
          <line x1="36" y1={sysY} x2="384" y2={sysY} stroke="#f87171" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.7" />
          <line x1="36" y1={diaY} x2="384" y2={diaY} stroke="#38bdf8" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.7" />
          <line x1="36" y1="104" x2="384" y2="104" stroke="var(--border-subtle)" strokeWidth="1" />

          <path d={bpPath} fill="none" stroke={statusColor} strokeWidth="2.4" strokeLinejoin="round" />
          <line x1={cursorX} y1="12" x2={cursorX} y2="106" stroke="#facc15" strokeWidth="1.8" />

          <text x="32" y={sysY + 3} textAnchor="end" fill="#fca5a5" fontSize="7.5" fontWeight="700">{systolic}</text>
          <text x="32" y={diaY + 3} textAnchor="end" fill="#7dd3fc" fontSize="7.5" fontWeight="700">{diastolic}</text>
          <text x="210" y="14" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontWeight="700">
            Obere Zahl (Systole): Druck beim Pumpen · Untere Zahl (Diastole): Druck in der Herzpause
          </text>
          <text x="384" y="114" textAnchor="end" fill="var(--text-muted)" fontSize="7">
            Einkerbung (dikrote Inzisur) = Aortenklappe schließt
          </text>
        </svg>
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((pl) => !pl)} speed={speed} onSpeedChange={setSpeed} />

      <div className="sim-controls" style={{ gap: 12 }}>
        <div className="sim-control-group">
          <span>Herzleistung:</span>
          <input type="range" min={15} max={100} value={cardiacOutput} onChange={(e) => setCardiacOutput(Number(e.target.value))} />
          <span style={{ fontFamily: 'var(--font-mono)', minWidth: 40 }}>{cardiacOutput}%</span>
        </div>
        <div className="sim-control-group">
          <span>Gefäßweite (Entspannung):</span>
          <input type="range" min={10} max={95} value={vesselWidth} onChange={(e) => setVesselWidth(Number(e.target.value))} />
          <span style={{ fontFamily: 'var(--font-mono)', minWidth: 40 }}>{vesselWidth}%</span>
        </div>
      </div>

      <SimContextBox
        level={level}
        accent={statusColor}
        content={{
          what: {
            grundschule: 'Blutdruck ist die Kraft, mit der dein Blut gegen die Wände der Schlagadern drückt. Die obere Zahl misst den Druck beim Herzschlag, die untere in der kurzen Pause dazwischen.',
            matura: 'Systole (~120 mmHg) entsteht beim Auswurf aus dem linken Ventrikel. Diastole (~80 mmHg) entsteht dadurch, dass sich die gedehnten Arterien wieder zusammenziehen und den Druck halten.',
            uni: 'Nach dem Ohm-Gesetz des Kreislaufs gilt: Mittlerer arterieller Druck MAD ≈ HZV × TPR + ZVD. Die Blutdruckamplitude (Systole − Diastole) hängt vom Schlagvolumen und der arteriellen Compliance ab.'
          },
          why: {
            grundschule: 'Ist der Druck zu niedrig, wird es manchmal schwindelig. Ist er jahrelang zu hoch, müssen Herz und Gefäßwände unnötig schwer arbeiten.',
            matura: 'Nur ein ausreichender Druck treibt Blut bis ins Gehirn und in die Nieren; dauerhafter Bluthochdruck schädigt Gefäßwände, Herz, Nieren und Netzhaut.',
            uni: 'Barorezeptoren in Karotissinus und Aortenbogen regulieren den Druck kurzfristig über den Sympathikus/Parasympathikus; das RAAS-System der Niere reguliert ihn langfristig über das Blutvolumen.'
          },
          controls: {
            grundschule: 'Probiere oben die 4 Beispiele aus (Normal, Sport, Bluthochdruck, Niedrig) und spiele selbst mit Herzleistung und Gefäßweite!',
            matura: 'Vergleiche „Sport“ und „Bluthochdruck“: Beim Sport steigt fast nur die obere Zahl, weil sich die Muskelgefäße weiten — bei Bluthochdruck sind enge Gefäße schuld an beiden hohen Zahlen.',
            uni: 'Beobachte den Unterschied zwischen Schlagvolumen-Steigerung (Amplitude↑) und TPR-Erhöhung (Diastole↑ + Systole↑) sowie die dikrote Inzisur.'
          }
        }}
      />
    </div>
  );
};
