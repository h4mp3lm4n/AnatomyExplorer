import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

export const SkinAnimation: React.FC<Props> = ({ level }) => {
  const [temp, setTemp] = useState(22); // 0..42 °C

  const isCold = temp < 14;
  const isHot = temp > 29;
  const vesselWidth = isCold ? 4 : isHot ? 14 : 8;
  const hairAngle = isCold ? 0 : 28; // stands up when cold (goosebumps)

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>Hautquerschnitt & Thermoregulation</h4>
          <span>
            {isCold ? 'Kälte-Reaktion: Gänsehaut & Gefäßverengung' : isHot ? 'Hitze-Reaktion: Schwitzen & Gefäßerweiterung' : 'Angenehmes Gleichgewicht'}
          </span>
        </div>
        <strong style={{ fontFamily: 'var(--font-mono)', color: isCold ? '#38bdf8' : isHot ? '#f87171' : '#34d399' }}>{temp} °C</strong>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 360 190" aria-label="Hautquerschnitt Thermoregulation">
          {/* Sweat drops when hot */}
          {isHot && (
            <g fill="#38bdf8">
              <circle cx="242" cy="24" r="5" />
              <circle cx="268" cy="18" r="4" />
              <circle cx="288" cy="28" r="4.5" />
            </g>
          )}

          {/* Skin layers */}
          <rect x="24" y="42" width="312" height="24" rx="4" fill="#f59e0b" fillOpacity="0.45" />
          <rect x="24" y="66" width="312" height="68" fill="#fb7185" fillOpacity="0.22" />
          <rect x="24" y="134" width="312" height="36" rx="4" fill="#fde047" fillOpacity="0.24" />

          {/* Layer labels */}
          <text x="34" y="57" fill="var(--text-primary)" fontSize="8.5" fontWeight="700">Epidermis (Oberhaut)</text>
          <text x="34" y="82" fill="var(--text-secondary)" fontSize="8.5" fontWeight="700">Dermis (Lederhaut)</text>
          <text x="34" y="156" fill="var(--text-secondary)" fontSize="8.5" fontWeight="700">Subkutis (Fettgewebe)</text>

          {/* Hair follicle & shaft */}
          <g transform={`translate(148, 42) rotate(${hairAngle})`}>
            <line x1="0" y1="0" x2="0" y2="-32" stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" />
          </g>
          <line x1="148" y1="42" x2="148" y2="112" stroke="var(--text-secondary)" strokeWidth="5" />
          <circle cx="148" cy="112" r="7" fill="var(--text-muted)" />

          {/* Sweat gland duct */}
          <path d="M242 42 L242 96 Q242 114 256 114 Q266 114 266 102 Q266 94 256 96" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />

          {/* Blood vessels reacting to temperature */}
          <path
            d="M40 124 Q110 100 180 116 Q250 132 324 108"
            fill="none"
            stroke="#ef4444"
            strokeWidth={vesselWidth}
            strokeLinecap="round"
            style={{ transition: 'stroke-width 0.3s ease' }}
          />
        </svg>
      </div>

      <div className="sim-controls">
        <div className="sim-control-group">
          <span>0 °C (Kalt)</span>
          <input type="range" min={0} max={42} value={temp} onChange={(e) => setTemp(Number(e.target.value))} />
          <span>42 °C (Heiß)</span>
        </div>
      </div>

      <div className="sim-note">
        {level === 'grundschule' &&
          'Probiere kalt und heiß aus! Bei Kälte werden die roten Adern ganz dünn und das Haar stellt sich auf (Gänsehaut). Bei Hitze erscheinen blaue Schweißtropfen zur Abkühlung!'}
        {level === 'matura' &&
          'Bei Hitze weiten sich die Hautgefäße (Vasodilatation) und ekkrine Schweißdrüsen liefern Verdunstungskälte. Bei Kälte sorgt Vasokonstriktion für Wärmeisolierung des Körperkerns.'}
        {level === 'uni' &&
          'Hypothalamische Steuerung: Sympathisch-noradrenerge Vasokonstriktion (α₁) und Piloerektion (M. arrector pili) bei Kälte vs. cholinerg-sudomotorische (M₃) Aktivierung bei Hitze.'}
      </div>
    </div>
  );
};
