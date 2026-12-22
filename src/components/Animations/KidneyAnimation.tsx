import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

export const KidneyAnimation: React.FC<Props> = ({ level }) => {
  const [hydration, setHydration] = useState(55); // 0 = wenig getrunken, 100 = viel getrunken

  const adhLevel = Math.round(100 - hydration); // high when dehydrated
  const urineColor =
    hydration < 25 ? '#ca8a04' : hydration < 55 ? '#eab308' : hydration < 80 ? '#facc15' : '#fef08a';
  const urineVolume = (0.5 + (hydration / 100) * 2.5).toFixed(1);

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{level === 'grundschule' ? 'Nieren-Wasserfilter' : 'Nephron & ADH-Regulation'}</h4>
          <span>
            Endharn: <strong style={{ fontFamily: 'var(--font-mono)' }}>{urineVolume} L/Tag</strong>
          </span>
        </div>
        <span className="badge" style={{ borderColor: urineColor, color: 'var(--text-primary)' }}>
          <span className="color-dot" style={{ background: urineColor }} />
          {hydration < 30 ? 'konzentriert' : hydration > 70 ? 'verdünnt' : 'normal'}
        </span>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 360 200" aria-label="Nephron Filtration Animation">
          {/* Glomerulus */}
          <circle cx="54" cy="64" r="24" fill="#ef4444" fillOpacity="0.28" stroke="#f87171" strokeWidth="2.5" />
          <circle cx="54" cy="64" r="13" fill="none" stroke="#fca5a5" strokeWidth="2.5" strokeDasharray="4 4" className="flow-line" />
          <text x="54" y="102" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontWeight="700">
            {level === 'grundschule' ? 'Sieb' : 'Glomerulus'}
          </text>

          {/* Tubule pathway */}
          <path
            d="M78 64 L134 64 L134 156 Q152 178 170 156 L170 64 L250 64 L250 176"
            fill="none"
            stroke="#60a5fa"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.32"
          />
          <path
            d="M78 64 L134 64 L134 156 Q152 178 170 156 L170 64 L250 64"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="4"
            strokeDasharray="6 9"
            className="flow-line"
          />
          {/* Collecting duct colored by concentration */}
          <line x1="250" y1="64" x2="250" y2="178" stroke={urineColor} strokeWidth="9" strokeLinecap="round" />

          {/* Reabsorption arrows driven by ADH */}
          {adhLevel > 25 && (
            <g stroke="#34d399" strokeWidth="2.4" strokeLinecap="round" opacity={Math.min(1, adhLevel / 80)}>
              <line x1="258" y1="90" x2="296" y2="90" />
              <line x1="258" y1="120" x2="296" y2="120" />
              <line x1="258" y1="150" x2="296" y2="150" />
              <text x="302" y="123" fill="#34d399" fontSize="8.5" fontWeight="700">H₂O zurück</text>
            </g>
          )}

          {/* Labels */}
          <text x="108" y="48" textAnchor="middle" fill="var(--text-muted)" fontSize="8">
            {level === 'grundschule' ? 'Rückgabe' : 'Prox. Tubulus'}
          </text>
          <text x="152" y="186" textAnchor="middle" fill="var(--text-muted)" fontSize="8">
            {level === 'grundschule' ? 'Schleife' : 'Henle-Schleife'}
          </text>
          <text x="250" y="48" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontWeight="700">
            Sammelrohr
          </text>

          {/* Urine drop */}
          <circle cx="250" cy="186" r="7" fill={urineColor} />

          {/* ADH gauge */}
          <rect x="28" y="138" width="76" height="42" rx="8" fill="var(--bg-panel)" stroke="var(--border-subtle)" />
          <text x="66" y="154" textAnchor="middle" fill="var(--text-muted)" fontSize="8">
            {level === 'grundschule' ? 'Wasserspar-Signal' : 'ADH-Spiegel'}
          </text>
          <text x="66" y="170" textAnchor="middle" fill="#c084fc" fontSize="11" fontWeight="800">
            {adhLevel}%
          </text>
        </svg>
      </div>

      <div className="sim-controls">
        <div className="sim-control-group">
          <span>Wenig getrunken</span>
          <input type="range" min={0} max={100} value={hydration} onChange={(e) => setHydration(Number(e.target.value))} />
          <span>Viel getrunken</span>
        </div>
      </div>

      <div className="sim-note">
        {level === 'grundschule' &&
          'Schiebe den Regler nach links: Wenn du wenig trinkst, holt die Niere ganz viel Wasser zurück und der Urin wird dunkler!'}
        {level === 'matura' &&
          'Bei Flüssigkeitsmangel schüttet die Neurohypophyse mehr ADH aus. Dadurch baut das Sammelrohr zusätzliche Wasserkanäle ein – mehr Wasser kehrt ins Blut zurück.'}
        {level === 'uni' &&
          'ADH bindet an V₂-Rezeptoren der Sammelrohr-Hauptzellen (G_s → cAMP → PKA) und induziert die Translokation von Aquaporin-2 in die apikale Membran entlang des medullären Gegenstromgradienten.'}
      </div>
    </div>
  );
};
