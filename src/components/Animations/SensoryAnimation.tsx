import React, { useEffect, useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
  organId?: string;
}

export const SensoryAnimation: React.FC<Props> = ({ level, organId }) => {
  const [organ, setOrgan] = useState<'eye' | 'ear'>(organId === 'ohr' ? 'ear' : 'eye');
  const [distance, setDistance] = useState(50); // 0 = nah, 100 = fern
  const [freq, setFreq] = useState(1200); // Hz

  useEffect(() => {
    if (organId === 'ohr') setOrgan('ear');
    else if (organId === 'auge') setOrgan('eye');
  }, [organId]);

  const lensRx = 14 - (distance / 100) * 7; // thicker when near
  const isNear = distance < 45;

  const wavePeriod = Math.max(10, 44 - (freq / 6000) * 34);
  const cochleaSpot = 12 + (1 - Math.min(1, freq / 6000)) * 78;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{organ === 'eye' ? 'Auge: Akkommodation der Linse' : 'Ohr: Schall & Tonotopie'}</h4>
          <span>
            {organ === 'eye'
              ? isNear
                ? 'Nahsicht → Linse stark gekrümmt'
                : 'Fernsicht → Linse flach'
              : `Frequenz: ${freq} Hz`}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button type="button" className={`sim-btn ${organ === 'eye' ? 'primary' : ''}`} onClick={() => setOrgan('eye')}>Auge</button>
          <button type="button" className={`sim-btn ${organ === 'ear' ? 'primary' : ''}`} onClick={() => setOrgan('ear')}>Ohr</button>
        </div>
      </div>

      <div className="sim-stage">
        {organ === 'eye' ? (
          <svg viewBox="0 0 360 180" aria-label="Auge Akkommodation Animation">
            {/* Object arrow */}
            <g transform={`translate(${24 + (1 - distance / 100) * 48}, 0)`}>
              <line x1="0" y1="62" x2="0" y2="118" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
              <polygon points="-7,66 7,66 0,52" fill="#facc15" />
            </g>

            {/* Eyeball */}
            <circle cx="242" cy="90" r="68" fill="#38bdf8" fillOpacity="0.1" stroke="#38bdf8" strokeWidth="3" />
            {/* Retina highlight */}
            <path d="M294 42 A68 68 0 0 1 294 138" fill="none" stroke="#f43f5e" strokeWidth="5" strokeLinecap="round" />

            {/* Lens */}
            <ellipse cx="196" cy="90" rx={lensRx} ry="28" fill="#bae6fd" fillOpacity="0.72" stroke="#0ea5e9" strokeWidth="2.5" />

            {/* Light rays crossing through lens forming inverted image on retina */}
            <line x1={24 + (1 - distance / 100) * 48} y1="54" x2="196" y2="68" stroke="#fef08a" strokeWidth="1.8" opacity="0.82" />
            <line x1={24 + (1 - distance / 100) * 48} y1="122" x2="196" y2="112" stroke="#fef08a" strokeWidth="1.8" opacity="0.82" />
            <line x1="196" y1="68" x2="306" y2="108" stroke="#fef08a" strokeWidth="1.8" opacity="0.82" />
            <line x1="196" y1="112" x2="306" y2="72" stroke="#fef08a" strokeWidth="1.8" opacity="0.82" />
            {/* Real inverted retinal image arrow on Fovea */}
            <line x1="306" y1="72" x2="306" y2="108" stroke="#fb7185" strokeWidth="3.2" strokeLinecap="round" />
            <polygon points="301,103 311,103 306,113" fill="#fb7185" />
            <text x="328" y="84" fill="#fb7185" fontSize="7.5" fontWeight="700">Retina</text>
            <text x="328" y="95" fill="var(--text-muted)" fontSize="6.5">(kopfüber!)</text>

            <text x="196" y="138" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontWeight="700">Linse</text>
          </svg>
        ) : (
          <svg viewBox="0 0 360 180" aria-label="Ohr Schallweiterleitung Animation">
            {/* Sound wave */}
            <path
              d={`M18 90 Q${18 + wavePeriod * 0.5} 52 ${18 + wavePeriod} 90 T${18 + wavePeriod * 2} 90 T${18 + wavePeriod * 3} 90`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Eardrum */}
            <ellipse cx="144" cy="90" rx="5" ry="26" fill="#f59e0b" fillOpacity="0.6" stroke="#fbbf24" strokeWidth="2" />
            {/* Ossicles */}
            <polyline points="148,84 168,72 184,82 204,88" fill="none" stroke="var(--bone-stroke)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

            {/* Unrolled Cochlea bar (Tonotopy) */}
            <rect x="210" y="64" width="128" height="52" rx="14" fill="#0d9488" fillOpacity="0.22" stroke="#2dd4bf" strokeWidth="2.5" />
            <circle cx={216 + (cochleaSpot / 100) * 112} cy="90" r="10" fill="#facc15" />
            <text x="234" y="132" textAnchor="middle" fill="var(--text-muted)" fontSize="8">hoch (Basis)</text>
            <text x="316" y="132" textAnchor="middle" fill="var(--text-muted)" fontSize="8">tief (Spitze)</text>
            <text x="144" y="132" textAnchor="middle" fill="#fbbf24" fontSize="8">Trommelfell</text>
            <text x="176" y="56" textAnchor="middle" fill="var(--text-muted)" fontSize="8">Gehörknöchelchen</text>
          </svg>
        )}
      </div>

      <div className="sim-controls">
        {organ === 'eye' ? (
          <div className="sim-control-group">
            <span>Nah</span>
            <input type="range" min={0} max={100} value={distance} onChange={(e) => setDistance(Number(e.target.value))} />
            <span>Fern</span>
          </div>
        ) : (
          <div className="sim-control-group">
            <span>Tiefer Ton</span>
            <input type="range" min={150} max={6000} step={50} value={freq} onChange={(e) => setFreq(Number(e.target.value))} />
            <span>Hoher Ton</span>
          </div>
        )}
      </div>

      <div className="sim-note">
        {organ === 'eye'
          ? level === 'grundschule'
            ? 'Ist der Gegenstand nah, macht sich deine Linse richtig schön dick. Schaust du weit weg, wird sie ganz flach!'
            : 'Ziliarmuskel kontrahiert → Zonulafasern erschlaffen → Linse kugelt sich ab (Nahakkommodation) und bündelt die Strahlen exakt auf die Retina.'
          : level === 'grundschule'
          ? 'Hohe Töne wackeln ganz schnell und kitzeln vorne in der Hörschnecke – tiefe Töne schwingen gemütlich bis ganz hinten!'
          : 'Tonotopie der Basilarmembran: hohe Frequenzen regen die schmale, steife Basis am ovalen Fenster an; tiefe Frequenzen die breite Spitze.'}
      </div>
    </div>
  );
};
