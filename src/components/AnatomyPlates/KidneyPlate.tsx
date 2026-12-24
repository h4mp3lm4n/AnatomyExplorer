import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { PlateShell, type PlatePart } from './PlateShell';

const PARTS: PlatePart[] = [
  {
    id: 'capsule',
    label: 'Nierenkapsel',
    latin: 'Capsula fibrosa',
    color: '#d6a48e',
    desc: {
      grundschule: 'Eine dünne, feste Haut, die die Niere wie ein Schutzmantel umschließt.',
      matura: 'Straffe Bindegewebskapsel, zusätzlich eingebettet in Fettkapsel und Nierenfaszie.',
      uni: 'Schützt das Parenchym; kapsuläre Dehnungsrezeptoren vermitteln den dumpfen Nierenschmerz bei Stauung.'
    }
  },
  {
    id: 'cortex',
    label: 'Nierenrinde',
    latin: 'Cortex renalis',
    color: '#c06b52',
    desc: {
      grundschule: 'Die äußere Schicht, in der eine Million winziger Blut-Siebe stecken!',
      matura: 'Enthält alle Glomeruli (Nierenkörperchen) sowie gewundene Tubulusabschnitte.',
      uni: 'Stark perfundiert (~90 % des renalen Blutflusses); Juxtaglomerulärer Apparat & Renin-Synthese.'
    }
  },
  {
    id: 'medulla',
    label: 'Nierenmark & Pyramiden',
    latin: 'Medulla renalis & Pyramides',
    color: '#8d3629',
    desc: {
      grundschule: 'Kegelförmige Straßen, durch die der gefilterte Urin nach innen tropft.',
      matura: 'Enthält die Henle-Schleifen und Sammelrohre zur Konzentration des Endharns.',
      uni: 'Gegenstrommultiplikator baut einen osmotischen Gradienten bis ~1200 mosmol/kg auf.'
    }
  },
  {
    id: 'pelvis',
    label: 'Nierenkelche & Becken',
    latin: 'Calices & Pelvis renalis',
    color: '#facc15',
    desc: {
      grundschule: 'Der kleine Trichter in der Mitte, in dem alle Pipi-Tropfen zusammenlaufen.',
      matura: 'Sammelt den fertigen Endharn aus den Papillen und leitet ihn in den Harnleiter.',
      uni: 'Mit Urothel ausgekleidet; autonome Schrittmacherzellen starten hier die Ureterperistaltik.'
    }
  },
  {
    id: 'vessels',
    label: 'Nierenarterie & -vene',
    latin: 'A. & V. renalis',
    color: '#ef4444',
    desc: {
      grundschule: 'Die großen Blut-Rohre, die ungewaschenes Blut hinein und sauberes wieder hinaus tragen.',
      matura: 'Etwa 20–25 % des gesamten Herzzeitvolumens fließen pro Minute durch beide Nieren.',
      uni: 'Segment-, Interlobar-, Bogen- und Interlobulararterien (funktionelle Endarterien!).'
    }
  },
  {
    id: 'ureter',
    label: 'Harnleiter',
    latin: 'Ureter',
    color: '#fde047',
    desc: {
      grundschule: 'Der schmale Schlauch nach unten zur Harnblase.',
      matura: '25–30 cm langer retroperitonealer Muskelschlauch mit drei physiologischen Engstellen.',
      uni: 'Kreuzt A. iliaca und unterkreuzt A. uterina bzw. Ductus deferens.'
    }
  }
];

export const KidneyPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <PlateShell
      title="Niere — Frontalschnitt & Schichten-Explosion"
      subtitle={{
        grundschule: 'Klappe die Niere auf und schau dir die Pyramiden und den Trichter an!',
        matura: 'Rinde, Markpyramiden, Nierenkelche, Nierenbecken & Gefäßhilum',
        uni: 'Ren: Parenchymzonierung, Nierenhilum & Sinus renalis'
      }}
      level={level}
      parts={PARTS}
    >
      {({ explode, selectedPartId, onSelectPart }) => {
        const hl = (id: string, fallbackStroke = '#3b120d', fallbackWidth = 1.4) => ({
          stroke: selectedPartId === id ? '#facc15' : fallbackStroke,
          strokeWidth: selectedPartId === id ? Math.max(2.8, fallbackWidth) : fallbackWidth,
          cursor: 'pointer'
        });

        return (
          <svg viewBox="0 0 420 270" aria-label="Niere Explosionsmodell">
            {/* Outer capsule */}
            <g transform={`translate(${-explode * 38}, 0)`} onClick={() => onSelectPart('capsule')}>
              <path
                d="M196 34 C112 34 94 114 94 136 C94 196 128 238 196 238 C222 238 228 210 218 184 C210 164 212 108 218 86 C228 60 222 34 196 34 Z"
                fill="none"
                {...hl('capsule', '#d6a48e', 7)}
              />
            </g>

            {/* Cortex */}
            <g transform={`translate(${-explode * 20}, 0)`} onClick={() => onSelectPart('cortex')}>
              <path
                d="M194 42 C122 42 104 114 104 136 C104 190 134 228 194 228 C212 228 218 206 210 182 C202 162 204 108 210 86 C218 62 212 42 194 42 Z"
                fill="#c06b52"
                {...hl('cortex')}
              />
            </g>

            {/* Medullary Pyramids */}
            <g transform={`translate(${-explode * 4}, 0)`} onClick={() => onSelectPart('medulla')}>
              {[
                'M138 78 L168 106 L152 118 L124 94 Z',
                'M120 120 L164 128 L162 146 L118 140 Z',
                'M126 164 L166 156 L170 174 L136 184 Z',
                'M154 202 L182 182 L192 196 L172 214 Z'
              ].map((d, i) => (
                <path key={i} d={d} fill="#7d251b" {...hl('medulla')} />
              ))}
            </g>

            {/* Renal Pelvis & Calyces */}
            <g transform={`translate(${explode * 16}, 0)`} onClick={() => onSelectPart('pelvis')}>
              <path
                d="M168 106 Q198 118 214 134 Q198 152 172 174 L196 182 Q218 164 234 150 L256 150 L256 122 L232 122 Q214 110 186 96 Z"
                fill="#facc15"
                fillOpacity="0.88"
                {...hl('pelvis')}
              />
              <text x="206" y="140" textAnchor="middle" fill="#422006" fontSize="6.6" fontWeight="800" pointerEvents="none">Becken</text>
            </g>

            {/* Ureter */}
            <g transform={`translate(${explode * 30}, ${explode * 22})`} onClick={() => onSelectPart('ureter')}>
              <path d="M250 138 Q266 164 266 244 L250 244 Q250 170 238 146 Z" fill="#fde047" {...hl('ureter')} />
              <text x="282" y="218" fill="#facc15" fontSize="7.2" fontWeight="700">Ureter</text>
            </g>

            {/* Renal Artery & Vein */}
            <g transform={`translate(${explode * 42}, ${-explode * 14})`} onClick={() => onSelectPart('vessels')}>
              <rect x="218" y="98" width="112" height="16" rx="7" fill="#ef4444" {...hl('vessels')} />
              <rect x="218" y="120" width="112" height="18" rx="8" fill="#3b82f6" {...hl('vessels')} />
              <text x="336" y="109" fill="#f87171" fontSize="7" fontWeight="700">A. renalis</text>
              <text x="336" y="132" fill="#60a5fa" fontSize="7" fontWeight="700">V. renalis</text>
            </g>
          </svg>
        );
      }}
    </PlateShell>
  );
};
