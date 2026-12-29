import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
}

export const KidneyAnimation: React.FC<Props> = ({ level }) => {
  const [hydration, setHydration] = useState(50);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const { time } = useSimClock(playing, speed, 0.55);
  const p = ((time % 1) + 1) % 1;

  const adhLevel = Math.round(100 - hydration);
  const aqp2Open = adhLevel > 30;
  const urineColor = hydration < 25 ? '#ca8a04' : hydration < 55 ? '#eab308' : hydration < 80 ? '#facc15' : '#fef08a';
  const urineVolume = (0.5 + (hydration / 100) * 2.5).toFixed(1);
  const osmolarity = Math.round(1200 - (hydration / 100) * 1050);

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{level === 'grundschule' ? 'Nieren-Wasserfilter' : 'Nephron, Osmolarität & Aquaporin-2'}</h4>
          <span>
            Endharn: <strong style={{ fontFamily: 'var(--font-mono)' }}>{urineVolume} L/Tag</strong> ·{' '}
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{osmolarity} mosmol/L</strong> · ADH: {adhLevel}%
          </span>
        </div>
        <span className="badge" style={{ borderColor: urineColor }}>
          <span className="color-dot" style={{ background: urineColor }} />
          {hydration < 30 ? 'hochkonzentriert' : hydration > 70 ? 'stark verdünnt' : 'normal'}
        </span>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 400 216" aria-label="Nephron Osmolaritätsgradient und Aquaporin-2">
          <defs>
            <linearGradient id="medullaOsm2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.06" />
              <stop offset="50%" stopColor="#0284c7" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.36" />
            </linearGradient>
          </defs>
          <rect x="12" y="96" width="376" height="106" rx="8" fill="url(#medullaOsm2)" />
          <text x="18" y="109" fill="#7dd3fc" fontSize="7.4">Rinde: 300 mosmol/L</text>
          <text x="18" y="153" fill="#7dd3fc" fontSize="7.4">Äuß. Mark: 600</text>
          <text x="18" y="194" fill="#93c5fd" fontSize="7.4" fontWeight="700">Papille: 1200 mosmol/L</text>

          {/* Glomerulus + Bowman's Capsule */}
          <circle cx="72" cy="56" r="24" fill="#ef4444" fillOpacity="0.28" stroke="#f87171" strokeWidth="2.4" />
          <circle cx="72" cy="56" r={12 + Math.sin(p * Math.PI * 2) * 2.5} fill="none" stroke="#fca5a5" strokeWidth="2.5" strokeDasharray="4 4" />
          <text x="72" y="24" textAnchor="middle" fill="#fca5a5" fontSize="7.8" fontWeight="700">Glomerulus</text>

          {/* Nephron Tubule */}
          <path d="M96 56 L152 56 L152 170 Q170 192 188 170 L188 56 L252 56" fill="none" stroke="#60a5fa" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" opacity="0.34" />
          <path d="M96 56 L152 56 L152 170 Q170 192 188 170 L188 56 L252 56" fill="none" stroke="#93c5fd" strokeWidth="3.8" strokeDasharray="6 8" strokeDashoffset={-p * 42} />
          <line x1="252" y1="56" x2="252" y2="188" stroke={urineColor} strokeWidth="11" strokeLinecap="round" />

          {/* Moving filtrate droplets inside collecting duct */}
          {[0, 0.33, 0.66].map((off) => (
            <circle key={off} cx="252" cy={64 + ((p + off) % 1) * 120} r="3.4" fill="#fff" opacity="0.82" />
          ))}

          {/* Aquaporin-2 Water Channels */}
          {[96, 128, 160].map((cy, i) => (
            <g key={cy}>
              <rect x="256" y={cy - 4} width="10" height="8" rx="2" fill={aqp2Open ? '#34d399' : '#475569'} />
              {aqp2Open && (
                <g>
                  <line x1="268" y1={cy} x2="306" y2={cy} stroke="#34d399" strokeWidth="2.2" strokeDasharray="3 3" />
                  <circle cx={268 + ((p + i * 0.28) % 1) * 38} cy={cy} r="3.2" fill="#34d399" />
                </g>
              )}
            </g>
          ))}
          <text x="314" y="128" fill={aqp2Open ? '#34d399' : 'var(--text-muted)'} fontSize="8" fontWeight="700">
            {aqp2Open ? 'AQP2 offen' : 'AQP2 zu'}
          </text>
          {aqp2Open && <text x="314" y="140" fill="#34d399" fontSize="7.2">H₂O zurück ins Blut↑</text>}

          <circle cx="252" cy="196" r="8" fill={urineColor} />
          <text x="170" y="208" textAnchor="middle" fill="var(--text-muted)" fontSize="7.6">Henle-Schleife (Gegenstrom)</text>
        </svg>
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((pl) => !pl)} speed={speed} onSpeedChange={setSpeed}>
        <div className="sim-control-group" style={{ minWidth: 215 }}>
          <span>Wenig (ADH↑)</span>
          <input type="range" min={0} max={100} value={hydration} onChange={(e) => setHydration(Number(e.target.value))} />
          <span>Viel (ADH↓)</span>
        </div>
      </SimPlaybackBar>

      <SimContextBox
        level={level}
        accent="#38bdf8"
        content={{
          what: {
            grundschule: 'Wenn du wenig trinkst, öffnen sich die grünen Wasser-Türen und holen fast jedes Tröpfchen Wasser zurück ins Blut — der Urin wird dunkler.',
            matura: 'Der osmotische Gradient der Henle-Schleife (300 → 1200 mosmol/L) zieht bei offenen Aquaporin-2-Kanälen passiv Wasser aus dem Sammelrohr.',
            uni: 'ADH → V₂-Rezeptor → cAMP/PKA → apikale Insertion von Aquaporin-2. Maximale Konzentrierungsfähigkeit ~1200 mosmol/L (Oligurie < 500 ml/Tag).'
          },
          why: {
            grundschule: 'So trocknet dein Körper nicht aus — und wenn du viel trinkst, spült die Niere das überschüssige Wasser einfach wieder hinaus.',
            matura: 'Aus ~180 Litern Primärharn pro Tag entstehen durch Rückresorption meist nur ~1–2 Liter konzentrierter Endharn.',
            uni: 'ADH-Mangel (Diabetes insipidus) führt zu massiver Polyurie mit extrem niedriger Osmolarität (< 200 mosmol/L).'
          },
          controls: {
            grundschule: 'Schiebe den Regler von „Wenig getrunken“ nach „Viel getrunken“ und beobachte Farbe und Wasser-Türen!',
            matura: 'Achte darauf, wann AQP2 öffnet bzw. schließt und wie stark sich Endharn-Volumen und Osmolarität verändern.',
            uni: 'Reguliere den Hydratationsstatus kontinuierlich, um die ADH-abhängige Wasserpermeabilität im Sammelrohr nachzuvollziehen.'
          }
        }}
      />
    </div>
  );
};
