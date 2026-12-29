import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
}

export const SkinAnimation: React.FC<Props> = ({ level }) => {
  const [temp, setTemp] = useState(22); // 0..42 °C
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const { time } = useSimClock(playing, speed, 0.7);
  const p = ((time % 1) + 1) % 1;

  const isCold = temp < 14;
  const isHot = temp > 29;
  const vesselWidth = isCold ? 4.5 : isHot ? 15 : 8.5;
  const hairAngle = isCold ? 0 : 28;
  const accent = isCold ? '#38bdf8' : isHot ? '#f87171' : '#34d399';

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>Hautquerschnitt & Thermoregulation</h4>
          <span>
            {isCold
              ? 'Kälte-Reaktion: Gänsehaut (Piloerektion) & Gefäßverengung'
              : isHot
              ? 'Hitze-Reaktion: Schwitzen (Verdunstungskälte) & Gefäßerweiterung'
              : 'Angenehmes thermisches Gleichgewicht (~22 °C)'}
          </span>
        </div>
        <strong style={{ fontFamily: 'var(--font-mono)', color: accent }}>{temp} °C</strong>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 400 198" aria-label="Hautquerschnitt Thermoregulation">
          <defs>
            <linearGradient id="epiGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#d97706" stopOpacity="0.38" />
            </linearGradient>
            <linearGradient id="dermGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb7185" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#be123c" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="subcutGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#ca8a04" stopOpacity="0.22" />
            </linearGradient>
          </defs>

          {/* Animated sweat drops when hot */}
          {isHot && (
            <g fill="#38bdf8">
              {[0, 0.35, 0.7].map((off, idx) => {
                const y = 38 - ((p + off) % 1) * 28;
                const x = 258 + idx * 24;
                return <circle key={off} cx={x} cy={y} r={4.2 + (idx % 2)} opacity={1 - ((p + off) % 1) * 0.65} />;
              })}
              <text x="282" y="14" textAnchor="middle" fill="#7dd3fc" fontSize="7.4" fontWeight="700">Verdunstungskälte ↑</text>
            </g>
          )}

          {/* Skin layers */}
          <rect x="24" y="44" width="352" height="26" rx="4" fill="url(#epiGrad)" />
          <rect x="24" y="70" width="352" height="72" fill="url(#dermGrad)" />
          <rect x="24" y="142" width="352" height="40" rx="4" fill="url(#subcutGrad)" />

          {/* Layer labels */}
          <text x="34" y="60" fill="var(--text-primary)" fontSize="8.8" fontWeight="700">Epidermis (Oberhaut)</text>
          <text x="34" y="86" fill="var(--text-secondary)" fontSize="8.8" fontWeight="700">Dermis (Lederhaut)</text>
          <text x="34" y="166" fill="var(--text-secondary)" fontSize="8.8" fontWeight="700">Subkutis (Fettgewebe / Isolation)</text>

          {/* Hair follicle & shaft */}
          <g transform={`translate(166, 44) rotate(${hairAngle})`} style={{ transition: 'transform 0.35s ease' }}>
            <line x1="0" y1="0" x2="0" y2="-32" stroke="var(--text-primary)" strokeWidth="4.2" strokeLinecap="round" />
          </g>
          <line x1="166" y1="44" x2="166" y2="118" stroke="var(--text-secondary)" strokeWidth="5.2" />
          <circle cx="166" cy="118" r="7.5" fill="var(--text-muted)" />
          {isCold && <text x="166" y="18" textAnchor="middle" fill="#7dd3fc" fontSize="7.4" fontWeight="700">Gänsehaut!</text>}

          {/* Sweat gland duct */}
          <path d="M276 44 L276 102 Q276 122 292 122 Q302 122 302 108 Q302 100 292 102" fill="none" stroke="#38bdf8" strokeWidth="4.2" strokeLinecap="round" />
          {isHot && (
            <circle cx="276" cy={100 - p * 52} r="3.4" fill="#bae6fd" />
          )}

          {/* Blood vessels reacting to temperature */}
          <path
            d="M40 130 Q120 104 200 122 Q280 138 360 112"
            fill="none"
            stroke="#ef4444"
            strokeWidth={vesselWidth}
            strokeLinecap="round"
            style={{ transition: 'stroke-width 0.3s ease' }}
          />
          {/* Moving blood pulse inside vessel */}
          <circle
            cx={40 + p * 320}
            cy={124 + Math.sin(p * Math.PI * 2) * 8}
            r={isCold ? 2.4 : isHot ? 4.4 : 3.2}
            fill="#fecaca"
            opacity="0.8"
          />
        </svg>
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((pl) => !pl)} speed={speed} onSpeedChange={setSpeed}>
        <div className="sim-control-group" style={{ minWidth: 205 }}>
          <span>0 °C</span>
          <input type="range" min={0} max={42} value={temp} onChange={(e) => setTemp(Number(e.target.value))} />
          <span>42 °C</span>
        </div>
      </SimPlaybackBar>

      <SimContextBox
        level={level}
        accent={accent}
        content={{
          what: {
            grundschule: 'Bei Kälte ziehen sich die roten Haut-Adern ganz eng zusammen und die Härchen stellen sich auf (Gänsehaut). Bei Hitze schwitzt du — das kühlt wie eine Mini-Klimaanlage!',
            matura: 'Vasodilatation und ekkrine Schweißdrüsen geben überschüssige Wärme durch Verdunstungskälte ab; Vasokonstriktion spart Wärme im Körperkern.',
            uni: 'Hypothalamische Steuerung: Sympathisch-noradrenerge Vasokonstriktion (α₁) und Piloerektion (M. arrector pili) vs. cholinerg-sudomotorische (M₃) Aktivierung bei Hitze.'
          },
          why: {
            grundschule: 'Dein Körper möchte innen immer kuschelige 37 °C halten — egal ob im Schnee oder im Sommer!',
            matura: 'Enzyme und Nervenzellen arbeiten nur in einem engen Temperaturbereich optimal; die Haut ist unser wichtigster Wärmetauscher.',
            uni: 'Bei extremer Hitze und Flüssigkeitsmangel droht Wärmestau bzw. Hitzschlag; bei Kälte zentralisiert der Kreislauf das Blut auf lebenswichtige Organe.'
          },
          controls: {
            grundschule: 'Zieh die Temperatur von 0 °C bis 42 °C und beobachte, wie Adern, Haar und Schweißtropfen reagieren!',
            matura: 'Vergleiche den Gefäßdurchmesser in der Dermis zwischen Kälte- und Hitze-Einstellung.',
            uni: 'Erkunde die drei Schichten (Epidermis, Dermis, Subkutis) und beobachte die dynamische Durchblutungs- und Schweißsekretionsanpassung.'
          }
        }}
      />
    </div>
  );
};
