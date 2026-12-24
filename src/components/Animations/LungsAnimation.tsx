import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

export const LungsAnimation: React.FC<Props> = ({ level }) => {
  const [rate, setRate] = useState(14);
  const [playing, setPlaying] = useState(true);
  const [mode, setMode] = useState<'macro' | 'micro'>('macro');
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.max(0, (now - last) / 1000);
      last = now;
      setT((prev) => prev + dt * (rate / 60) * Math.PI * 2);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [rate, playing]);

  const inhale = (Math.sin(t) + 1) / 2; // 0..1
  const inhaling = Math.cos(t) > 0;
  const phaseNorm = ((t / (Math.PI * 2)) % 1 + 1) % 1;
  const lungScaleX = 0.90 + inhale * 0.14;
  const lungScaleY = 0.90 + inhale * 0.13;
  const diaphragmY = 166 + inhale * 26;
  const cursorX = 24 + phaseNorm * 312;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{mode === 'macro' ? 'Atemmechanik & Spirometrie' : 'Alveole & O₂/CO₂-Blut-Luft-Schranke'}</h4>
          <span>
            {inhaling ? 'Einatmung (Inspiration · p_alv < 0)' : 'Ausatmung (Exspiration · p_alv > 0)'} ·{' '}
            {Math.round(inhale * 500)} ml
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button type="button" className={`sim-btn ${mode === 'macro' ? 'primary' : ''}`} onClick={() => setMode('macro')}>Lunge</button>
          <button type="button" className={`sim-btn ${mode === 'micro' ? 'primary' : ''}`} onClick={() => setMode('micro')}>Alveole</button>
        </div>
      </div>

      <div className="sim-stage">
        {mode === 'macro' ? (
          <svg viewBox="0 0 360 206" aria-label="Anatomische Lungen- und Zwerchfell-Animation">
            <rect x="170" y="24" width="20" height="58" rx="6" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
            {[34, 44, 54, 64, 74].map((ry) => (
              <line key={ry} x1="172" y1={ry} x2="188" y2={ry} stroke="#64748b" strokeWidth="2" />
            ))}
            <path d="M174 80 L142 108 M186 80 L218 108" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />

            {/* 3-lobed Right Lung */}
            <g transform={`translate(132 120) scale(${lungScaleX} ${lungScaleY}) translate(-132 -120)`}>
              <path d="M164 74 C118 78 88 110 88 154 C88 172 116 176 162 160 Z" fill="#d98889" fillOpacity={0.55 + inhale * 0.25} stroke="#753437" strokeWidth="2" />
              <path d="M94 122 Q130 120 162 130 M92 146 Q128 144 160 154" fill="none" stroke="#6b2e31" strokeWidth="1.4" opacity="0.7" />
            </g>
            {/* 2-lobed Left Lung with cardiac notch */}
            <g transform={`translate(228 120) scale(${lungScaleX} ${lungScaleY}) translate(-228 -120)`}>
              <path d="M196 74 C242 78 272 110 272 154 C272 172 244 176 206 160 C216 146 212 124 196 116 Z" fill="#d48283" fillOpacity={0.55 + inhale * 0.25} stroke="#753437" strokeWidth="2" />
              <path d="M266 132 Q236 136 206 154" fill="none" stroke="#6b2e31" strokeWidth="1.4" opacity="0.7" />
            </g>

            {/* Diaphragm */}
            <path d={`M76 182 Q180 ${diaphragmY - 36 * (1 - inhale)} 284 182`} fill="none" stroke="#b4434b" strokeWidth="9" strokeLinecap="round" />
            <text x="180" y="200" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontWeight="700">
              Zwerchfell ({inhaling ? 'kontrahiert ↓' : 'entspannt ↑'})
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 360 206" aria-label="Alveole und Erythrozyten Oxygenierung">
            <defs>
              <linearGradient id="capOxyGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3b2f63" />
                <stop offset="48%" stopColor="#9f1239" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>
            </defs>
            <path d="M14 152 C70 152 96 178 180 178 C264 178 290 152 346 152" fill="none" stroke="url(#capOxyGrad)" strokeWidth="34" strokeLinecap="round" />
            <circle cx="180" cy="90" r={58 + inhale * 8} fill="#2dd4bf" fillOpacity="0.18" stroke="#2dd4bf" strokeWidth="3" />

            {/* Biconcave erythrocytes smoothly oxygenating from dark venous -> bright arterial red */}
            {[0, 0.25, 0.5, 0.75].map((off, idx) => {
              const p = (phaseNorm + off) % 1;
              const rx = 24 + p * 312;
              const ry = 152 + Math.sin(p * Math.PI) * 26;
              const red = Math.round(70 + p * 175);
              const blue = Math.round(115 - p * 85);
              return (
                <ellipse key={idx} cx={rx} cy={ry} rx="11" ry="6.5" fill={`rgb(${red}, 38, ${blue})`} stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
              );
            })}

            <text x="180" y="64" textAnchor="middle" fill="#5eead4" fontSize="9.5" fontWeight="700">Alveole · pO₂ ≈ 100 / pCO₂ ≈ 40 mmHg</text>
            <text x="64" y="198" textAnchor="middle" fill="#93c5fd" fontSize="8.2">Venös (pO₂ ≈ 40)</text>
            <text x="296" y="198" textAnchor="middle" fill="#fca5a5" fontSize="8.2">Arteriell (pO₂ ≈ 95)</text>
          </svg>
        )}
      </div>

      {/* Synchronized Spirometry Volume Curve */}
      <div className="sim-stage" style={{ padding: '4px 6px' }}>
        <svg viewBox="0 0 360 74" aria-label="Spirometrie Atemzugvolumen Kurve">
          <line x1="24" y1="62" x2="336" y2="62" stroke="var(--border-subtle)" strokeWidth="0.9" />
          <path
            d={`M24 44 Q102 8 180 44 T336 44`}
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="2.2"
          />
          <line x1={cursorX} y1="18" x2={cursorX} y2="66" stroke="#facc15" strokeWidth="1.8" />
          <text x="26" y="12" fill="#2dd4bf" fontSize="7.6" fontWeight="700">Atemzugvolumen (~500 ml)</text>
          <text x="334" y="12" textAnchor="end" fill="var(--text-muted)" fontSize="7" fontFamily="monospace">Spirometrie</text>
        </svg>
      </div>

      <div className="sim-controls">
        <button className="sim-btn primary" type="button" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={14} /> : <Play size={14} />}
          {playing ? 'Pause' : 'Start'}
        </button>
        <div className="sim-control-group">
          <span>Atemfrequenz:</span>
          <input type="range" min={8} max={30} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
          <span style={{ fontFamily: 'var(--font-mono)', minWidth: 56 }}>{rate} /min</span>
        </div>
      </div>

      <div className="sim-note">
        {level === 'grundschule' && 'Sieh in der „Alveole“ zu, wie sich die kleinen roten Blutkörperchen beim Vorbeischwimmen von dunkel auf leuchtend rot aufladen!'}
        {level === 'matura' && 'Die Spirometrie zeigt das Atemzugvolumen (~500 ml). In der Alveole diffundiert O₂ passiv bis zum Ausgleich der Partialdrücke.'}
        {level === 'uni' && 'Die Oxygenierung erfolgt im Ruhebetrieb bereits nach ~1/3 der Kapillarkontaktzeit (~0,25 s von ~0,75 s) – hohe Diffusionsreserve bei Belastung.'}
      </div>
    </div>
  );
};
