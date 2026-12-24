import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

export const KidneyAnimation: React.FC<Props> = ({ level }) => {
  const [hydration, setHydration] = useState(50);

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
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{osmolarity} mosmol/L</strong>
          </span>
        </div>
        <span className="badge" style={{ borderColor: urineColor }}>
          <span className="color-dot" style={{ background: urineColor }} />
          {hydration < 30 ? 'hochkonzentriert' : hydration > 70 ? 'stark verdünnt' : 'normal'}
        </span>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 360 212" aria-label="Nephron Osmolaritätsgradient und Aquaporin-2">
          <defs>
            <linearGradient id="medullaOsm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.06" />
              <stop offset="50%" stopColor="#0284c7" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.32" />
            </linearGradient>
          </defs>
          {/* Cortex / Medulla Osmolarity Zones */}
          <rect x="12" y="96" width="336" height="104" rx="8" fill="url(#medullaOsm)" />
          <text x="18" y="108" fill="#7dd3fc" fontSize="7.2">Rinde: 300 mosmol/L</text>
          <text x="18" y="152" fill="#7dd3fc" fontSize="7.2">Äuß. Mark: 600</text>
          <text x="18" y="192" fill="#93c5fd" fontSize="7.2" fontWeight="700">Papille: 1200 mosmol/L</text>

          {/* Glomerulus + Bowman's Capsule */}
          <circle cx="58" cy="56" r="24" fill="#ef4444" fillOpacity="0.26" stroke="#f87171" strokeWidth="2.4" />
          <circle cx="58" cy="56" r="14" fill="none" stroke="#fca5a5" strokeWidth="2.5" strokeDasharray="4 4" className="flow-line" />

          {/* Nephron Tubule */}
          <path d="M82 56 L132 56 L132 170 Q150 192 168 170 L168 56 L228 56" fill="none" stroke="#60a5fa" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" opacity="0.36" />
          <path d="M82 56 L132 56 L132 170 Q150 192 168 170 L168 56 L228 56" fill="none" stroke="#93c5fd" strokeWidth="3.8" strokeDasharray="6 8" className="flow-line" />
          <line x1="228" y1="56" x2="228" y2="188" stroke={urineColor} strokeWidth="10" strokeLinecap="round" />

          {/* Aquaporin-2 Water Channels in Collecting Duct */}
          {[96, 128, 160].map((cy) => (
            <g key={cy}>
              <rect x="232" y={cy - 4} width="9" height="8" rx="2" fill={aqp2Open ? '#34d399' : '#475569'} />
              {aqp2Open && (
                <line x1="243" y1={cy} x2="270" y2={cy} stroke="#34d399" strokeWidth="2.2" strokeDasharray="3 3" className="flow-line" />
              )}
            </g>
          ))}
          <text x="275" y="128" fill={aqp2Open ? '#34d399' : 'var(--text-muted)'} fontSize="7.4" fontWeight="700">
            {aqp2Open ? 'AQP2 offen' : 'AQP2 zu'}
          </text>
          {aqp2Open && (
            <text x="275" y="138" fill="#34d399" fontSize="6.8">H₂O zurück↑</text>
          )}

          <circle cx="228" cy="196" r="7.5" fill={urineColor} />
          <text x="150" y="206" textAnchor="middle" fill="var(--text-muted)" fontSize="7.5">Henle-Schleife (Gegenstrom)</text>
        </svg>
      </div>

      <div className="sim-controls">
        <div className="sim-control-group">
          <span>Wenig getrunken (ADH↑)</span>
          <input type="range" min={0} max={100} value={hydration} onChange={(e) => setHydration(Number(e.target.value))} />
          <span>Viel getrunken (ADH↓)</span>
        </div>
      </div>

      <div className="sim-note">
        {level === 'grundschule' && 'Wenig getrunken = die grünen Wasser-Türen öffnen sich und retten fast jedes Tröpfchen Wasser zurück ins Blut!'}
        {level === 'matura' && 'Der osmotische Gradient der Henle-Schleife (300 → 1200 mosmol/L) zieht bei geöffneten Aquaporin-2-Kanälen passiv Wasser aus dem Sammelrohr.'}
        {level === 'uni' && 'ADH → V₂-Rezeptor → cAMP/PKA → apikale Insertion von Aquaporin-2. Maximale Konzentrierungsfähigkeit ~1200 mosmol/L (Oligurie < 500 ml/Tag).'}
      </div>
    </div>
  );
};
