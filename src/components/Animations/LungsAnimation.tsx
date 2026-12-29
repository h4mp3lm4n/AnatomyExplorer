import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
}

export const LungsAnimation: React.FC<Props> = ({ level }) => {
  const [rate, setRate] = useState(14);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const [mode, setMode] = useState<'macro' | 'micro'>('macro');

  const { time } = useSimClock(playing, speed, (rate / 60) * Math.PI * 2);

  const inhale = (Math.sin(time) + 1) / 2;
  const inhaling = Math.cos(time) > 0;
  const phaseNorm = ((time / (Math.PI * 2)) % 1 + 1) % 1;
  const lungScaleX = 0.90 + inhale * 0.14;
  const lungScaleY = 0.90 + inhale * 0.13;
  const diaphragmY = 166 + inhale * 26;
  const cursorX = 24 + phaseNorm * 352;
  const tidalMl = Math.round(inhale * 500);

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{mode === 'macro' ? 'Atemmechanik & Spirometrie' : 'Alveole & O₂/CO₂-Blut-Luft-Schranke'}</h4>
          <span>
            {inhaling ? 'Einatmung (Inspiration · p_alv < 0)' : 'Ausatmung (Exspiration · p_alv > 0)'} ·{' '}
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{tidalMl} ml</strong>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button type="button" className={`sim-btn ${mode === 'macro' ? 'primary' : ''}`} onClick={() => setMode('macro')}>Lunge</button>
          <button type="button" className={`sim-btn ${mode === 'micro' ? 'primary' : ''}`} onClick={() => setMode('micro')}>Alveole</button>
        </div>
      </div>

      <div className="sim-stage">
        {mode === 'macro' ? (
          <svg viewBox="0 0 400 212" aria-label="Anatomische Lungen- und Zwerchfell-Animation">
            <defs>
              <linearGradient id="lungRightGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f9a8a8" />
                <stop offset="55%" stopColor="#d97779" />
                <stop offset="100%" stopColor="#8f3d42" />
              </linearGradient>
              <linearGradient id="lungLeftGrad" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9a8a8" />
                <stop offset="55%" stopColor="#cf6f72" />
                <stop offset="100%" stopColor="#85353a" />
              </linearGradient>
            </defs>

            {/* Trachea & hyaline cartilage rings */}
            <rect x="190" y="18" width="20" height="62" rx="6" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
            {[28, 38, 48, 58, 68].map((ry) => (
              <line key={ry} x1="192" y1={ry} x2="208" y2={ry} stroke="#64748b" strokeWidth="2.2" />
            ))}
            <path d="M194 78 L158 110 M206 78 L242 110" stroke="#94a3b8" strokeWidth="7.5" strokeLinecap="round" />

            {/* Moving airflow particles inside trachea */}
            {[0, 0.35, 0.7].map((off) => {
              const p = (phaseNorm + off) % 1;
              const y = inhaling ? 22 + p * 56 : 78 - p * 56;
              return <circle key={off} cx="200" cy={y} r="3" fill={inhaling ? '#38bdf8' : '#fb923c'} opacity="0.88" />;
            })}

            {/* 3-lobed Right Lung */}
            <g transform={`translate(148 122) scale(${lungScaleX} ${lungScaleY}) translate(-148 -122)`}>
              <path d="M184 74 C134 78 100 112 100 156 C100 176 130 180 180 162 Z" fill="url(#lungRightGrad)" fillOpacity={0.72 + inhale * 0.22} stroke="#fecaca" strokeWidth="1.6" />
              <path d="M108 124 Q146 122 180 132 M106 148 Q144 146 178 156" fill="none" stroke="#6b2e31" strokeWidth="1.4" opacity="0.7" />
              <text x="142" y="138" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700" opacity="0.85">3 Lappen</text>
            </g>
            {/* 2-lobed Left Lung with cardiac notch */}
            <g transform={`translate(252 122) scale(${lungScaleX} ${lungScaleY}) translate(-252 -122)`}>
              <path d="M216 74 C266 78 300 112 300 156 C300 176 270 180 228 162 C238 148 234 124 216 116 Z" fill="url(#lungLeftGrad)" fillOpacity={0.72 + inhale * 0.22} stroke="#fecaca" strokeWidth="1.6" />
              <path d="M292 134 Q260 138 228 156" fill="none" stroke="#6b2e31" strokeWidth="1.4" opacity="0.7" />
              <text x="262" y="134" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700" opacity="0.85">2 Lappen</text>
            </g>

            {/* Diaphragm */}
            <path d={`M86 184 Q200 ${diaphragmY - 36 * (1 - inhale)} 314 184`} fill="none" stroke="#e11d48" strokeWidth="9.5" strokeLinecap="round" />
            <text x="200" y="204" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontWeight="700">
              Zwerchfell ({inhaling ? 'kontrahiert & senkt sich ↓' : 'entspannt & wölbt sich ↑'})
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 400 212" aria-label="Alveole und Erythrozyten Oxygenierung">
            <defs>
              <linearGradient id="capOxyGrad2" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#312e81" />
                <stop offset="48%" stopColor="#9f1239" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>
              <radialGradient id="alveoleGlow" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#5eead4" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#0f766e" stopOpacity="0.08" />
              </radialGradient>
            </defs>
            <path d="M16 154 C76 154 108 182 200 182 C292 182 324 154 384 154" fill="none" stroke="url(#capOxyGrad2)" strokeWidth="36" strokeLinecap="round" />
            <circle cx="200" cy="88" r={58 + inhale * 9} fill="url(#alveoleGlow)" stroke="#2dd4bf" strokeWidth="3" />

            {/* O2 descending / CO2 ascending diffusion arrows */}
            <g strokeWidth="2" strokeDasharray="3 3">
              <line x1="176" y1="128" x2="176" y2="156" stroke="#38bdf8" />
              <polygon points="172,153 180,153 176,161" fill="#38bdf8" />
              <line x1="224" y1="158" x2="224" y2="128" stroke="#fb923c" />
              <polygon points="220,132 228,132 224,124" fill="#fb923c" />
            </g>
            <text x="158" y="144" textAnchor="end" fill="#7dd3fc" fontSize="8" fontWeight="700">O₂ → Blut</text>
            <text x="242" y="144" fill="#fdba74" fontSize="8" fontWeight="700">CO₂ → Luft</text>

            {/* Biconcave erythrocytes smoothly oxygenating */}
            {[0, 0.2, 0.4, 0.6, 0.8].map((off, idx) => {
              const p = (phaseNorm + off) % 1;
              const rx = 26 + p * 348;
              const ry = 154 + Math.sin(p * Math.PI) * 28;
              const red = Math.round(72 + p * 175);
              const blue = Math.round(130 - p * 98);
              return (
                <ellipse key={idx} cx={rx} cy={ry} rx="12" ry="7" fill={`rgb(${red}, 38, ${blue})`} stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
              );
            })}

            <text x="200" y="64" textAnchor="middle" fill="#5eead4" fontSize="9.5" fontWeight="700">Alveole · pO₂ ≈ 100 / pCO₂ ≈ 40 mmHg</text>
            <text x="72" y="202" textAnchor="middle" fill="#93c5fd" fontSize="8.4">Venös (pO₂ ≈ 40)</text>
            <text x="328" y="202" textAnchor="middle" fill="#fca5a5" fontSize="8.4">Arteriell (pO₂ ≈ 95)</text>
          </svg>
        )}
      </div>

      {/* Synchronized Spirometry Volume Curve */}
      <div className="sim-stage" style={{ padding: '4px 8px' }}>
        <svg viewBox="0 0 400 72" aria-label="Spirometrie Atemzugvolumen Kurve">
          <line x1="24" y1="60" x2="376" y2="60" stroke="var(--border-subtle)" strokeWidth="0.9" />
          <path d="M24 44 Q112 6 200 44 T376 44" fill="none" stroke="#2dd4bf" strokeWidth="2.4" />
          <line x1={cursorX} y1="16" x2={cursorX} y2="64" stroke="#facc15" strokeWidth="1.9" />
          <text x="26" y="13" fill="#2dd4bf" fontSize="7.8" fontWeight="700">Atemzugvolumen (~500 ml)</text>
          <text x="374" y="13" textAnchor="end" fill="var(--text-muted)" fontSize="7.2" fontFamily="monospace">Spirometrie</text>
        </svg>
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((p) => !p)} speed={speed} onSpeedChange={setSpeed}>
        <div className="sim-control-group" style={{ minWidth: 195 }}>
          <span>Atemfrequenz:</span>
          <input type="range" min={8} max={30} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
          <span style={{ fontFamily: 'var(--font-mono)', minWidth: 50 }}>{rate} /min</span>
        </div>
      </SimPlaybackBar>

      <SimContextBox
        level={level}
        accent="#2dd4bf"
        content={{
          what: {
            grundschule: 'Beim Einatmen zieht sich dein Zwerchfell nach unten — die Lunge wird größer und saugt frische Luft ein. In den Bläschen lädt sich das Blut mit Sauerstoff auf!',
            matura: 'Inspiration erfolgt durch Unterdruck (Zwerchfellkontraktion & Rippenhebung). In der Alveole diffundieren O₂ und CO₂ passiv entlang ihres Partialdruckgefälles.',
            uni: 'Die Sauerstoff-Aufsättigung erfolgt in Ruhe bereits nach ~1/3 der Kapillarkontaktzeit (0,25 s von 0,75 s) — enorme Diffusionsreserve unter körperlicher Belastung.'
          },
          why: {
            grundschule: 'Ohne ständigen Sauerstoff-Nachschub könnten Muskeln, Herz und Gehirn keine Energie bilden.',
            matura: 'Die riesige Gesamtoberfläche von ~300 Mio. Alveolen (~70–100 m²) und die hauchdünne Schranke (~0,5 µm) sichern den effizienten Gasaustausch.',
            uni: 'Surfactant (Typ-II-Pneumozyten) senkt die Oberflächenspannung nach Laplace (P = 2T/r) und verhindert Atelektasen beim Ausatmen.'
          },
          controls: {
            grundschule: 'Wechsle zwischen „Lunge“ und „Alveole“ und probiere aus, wie sich schnelleres Atmen (Sport!) auf die Atemkurve auswirkt.',
            matura: 'Stelle Tempo 0,5× ein, um die Farbänderung der Erythrozyten und den Gegenverkehr von O₂ und CO₂ in der Alveole genau zu verfolgen.',
            uni: 'Erhöhe die Atemfrequenz und beobachte die synchronisierte Spirometrie-Kurve sowie Inspiration/Exspiration relativ zum Alveolardruck.'
          }
        }}
      />
    </div>
  );
};
