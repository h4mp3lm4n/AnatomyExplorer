import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { PlateShell, type PlatePart } from './PlateShell';

const PARTS: PlatePart[] = [
  {
    id: 'larynx',
    label: 'Kehlkopf',
    latin: 'Larynx',
    color: '#93c5fd',
    desc: {
      grundschule: 'Macht deine Stimme und schützt die Luftröhre mit dem kleinen Kehldeckel.',
      matura: 'Knorpelgerüst mit Stimmlippen zur Phonation und Schutz der unteren Atemwege.',
      uni: 'Schild-, Ring-, Stellknorpel & Epiglottis; N. laryngeus recurrens versorgt fast alle inneren Muskeln.'
    }
  },
  {
    id: 'trachea',
    label: 'Luftröhre & Bronchien',
    latin: 'Trachea & Bronchi',
    color: '#99f6e4',
    desc: {
      grundschule: 'Die feste Röhre mit Ringen teilt sich wie ein umgedrehter Baum in beide Lungen.',
      matura: '16–20 hufeisenförmige Knorpelspangen und Flimmerepithel (mukoziliäre Clearance).',
      uni: 'Generationen 0–16 (konduktive Zone); Paries membranaceus mit M. trachealis; Bifurcatio auf Th4/5.'
    }
  },
  {
    id: 'right-lung',
    label: 'Rechter Lungenflügel (3 Lappen)',
    latin: 'Pulmo dexter',
    color: '#f3b6b2',
    desc: {
      grundschule: 'Hat drei gemütliche Abteile und ist etwas größer als der linke Flügel.',
      matura: 'Ober-, Mittel- und Unterlappen, getrennt durch Fissura obliqua und horizontalis.',
      uni: '10 bronchopulmonale Segmente; steilerer rechter Hauptbronchus (Aspirationsgefahr!).'
    }
  },
  {
    id: 'left-lung',
    label: 'Linker Lungenflügel (2 Lappen)',
    latin: 'Pulmo sinister',
    color: '#e5989b',
    desc: {
      grundschule: 'Hat zwei Lappen und eine kleine Einbuchtung, damit dein Herz Platz hat!',
      matura: 'Ober- und Unterlappen mit Incisura cardiaca für das Mediastinum.',
      uni: 'Typischerweise 8–9 funktionelle Segmente; Lingula entspricht dem rechten Mittellappen.'
    }
  },
  {
    id: 'alveoli',
    label: 'Alveolen-Traube',
    latin: 'Alveoli pulmonis',
    color: '#2dd4bf',
    desc: {
      grundschule: 'Winzige dünne Luftbläschen, in denen Sauerstoff ins Blut hüpft.',
      matura: '300–500 Mio. Bläschen (~100 m² Fläche) für passiven Gasaustausch nach Partialdruck.',
      uni: 'Typ-I- & II-Pneumozyten (Surfactant), Blut-Luft-Schranke (~0,5 µm), Euler-Liljestrand-Reflex.'
    }
  },
  {
    id: 'diaphragm',
    label: 'Zwerchfell',
    latin: 'Diaphragma',
    color: '#fb7185',
    desc: {
      grundschule: 'Die Muskelkuppel zieht beim Einatmen nach unten und holt Luft in die Lunge!',
      matura: 'Wichtigster Atemmuskel (~75 % der Ruheatmung), gesteuert über N. phrenicus (C3–C5).',
      uni: 'Centrum tendineum mit Foramen v. cavae (Th8), Hiatus oesophageus (Th10) und aorticus (Th12).'
    }
  }
];

export const LungsPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <PlateShell
      title="Atemtrakt & Lunge — Schnitt & Explosion"
      subtitle={{
        grundschule: 'Zieh die Lungenflügel auf und entdecke den Bronchialbaum im Inneren!',
        matura: 'Lappenaufbau, Bronchialbaum, Alveolen & Zwerchfell',
        uni: 'Systema respiratorium: konduktive vs. respiratorische Zone'
      }}
      level={level}
      parts={PARTS}
    >
      {({ explode, selectedPartId, onSelectPart }) => {
        const hl = (id: string, fallbackStroke = '#6b2e31', fallbackWidth = 1.3) => ({
          stroke: selectedPartId === id ? '#facc15' : fallbackStroke,
          strokeWidth: selectedPartId === id ? Math.max(2.8, fallbackWidth) : fallbackWidth,
          cursor: 'pointer'
        });

        return (
          <svg viewBox="0 0 420 270" aria-label="Lunge Explosionsmodell">
            <defs>
              <radialGradient id="plateLungRightGrad" cx="45%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#f3b6b2" />
                <stop offset="55%" stopColor="#d47a79" />
                <stop offset="100%" stopColor="#8d4447" />
              </radialGradient>
              <radialGradient id="plateLungLeftGrad" cx="55%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#f3b6b2" />
                <stop offset="55%" stopColor="#d47a79" />
                <stop offset="100%" stopColor="#8d4447" />
              </radialGradient>
            </defs>
            {/* Larynx */}
            <g transform={`translate(0, ${-explode * 26})`} onClick={() => onSelectPart('larynx')}>
              <rect x="192" y="24" width="36" height="24" rx="7" fill="#93c5fd" {...hl('larynx')} />
            </g>

            {/* Trachea & Bronchial tree (revealed in center when lungs move apart) */}
            <g onClick={() => onSelectPart('trachea')}>
              <rect x="198" y="48" width="24" height="66" rx="6" fill="#99f6e4" {...hl('trachea')} />
              {[58, 68, 78, 88, 98].map((ry) => (
                <line key={ry} x1="200" y1={ry} x2="220" y2={ry} stroke="#0d9488" strokeWidth="2" pointerEvents="none" />
              ))}
              {/* Bronchi branches */}
              <path d="M204 112 L156 146 M216 112 L264 146 M156 146 L132 178 M156 146 L168 184 M264 146 L252 184 M264 146 L288 178" fill="none" stroke="#14b8a6" strokeWidth="6" strokeLinecap="round" />
            </g>

            {/* Right Lung (3 lobes) */}
            <g transform={`translate(${-explode * 52}, 0)`} onClick={() => onSelectPart('right-lung')}>
              <path d="M192 94 C138 96 108 136 110 198 C110 218 144 224 190 210 Z" fill="url(#plateLungRightGrad)" {...hl('right-lung')} />
              <path d="M114 150 Q152 146 190 158" fill="none" stroke="#6b2e31" strokeWidth="1.5" pointerEvents="none" />
              <path d="M112 182 Q152 176 188 192" fill="none" stroke="#6b2e31" strokeWidth="1.5" pointerEvents="none" />
              <text x="148" y="132" textAnchor="middle" fill="#4a1d20" fontSize="7.4" fontWeight="800" pointerEvents="none">3 Lappen</text>
            </g>

            {/* Left Lung (2 lobes + cardiac notch) */}
            <g transform={`translate(${explode * 52}, 0)`} onClick={() => onSelectPart('left-lung')}>
              <path d="M228 94 C282 96 312 136 310 198 C310 218 276 224 238 210 C248 190 246 164 228 152 Z" fill="url(#plateLungLeftGrad)" {...hl('left-lung')} />
              <path d="M306 154 Q270 162 238 186" fill="none" stroke="#6b2e31" strokeWidth="1.5" pointerEvents="none" />
              <text x="276" y="132" textAnchor="middle" fill="#4a1d20" fontSize="7.4" fontWeight="800" pointerEvents="none">2 Lappen</text>
            </g>

            {/* Alveoli zoom cluster */}
            <g transform={`translate(${explode * 30}, ${-explode * 16})`} opacity={0.45 + explode * 0.55} onClick={() => onSelectPart('alveoli')}>
              <circle cx="354" cy="112" r="24" fill="var(--bg-panel)" stroke="#2dd4bf" strokeWidth="2" />
              {[[346, 106], [360, 104], [352, 120], [364, 118]].map(([ax, ay], i) => (
                <circle key={i} cx={ax} cy={ay} r="8" fill="#2dd4bf" fillOpacity="0.6" stroke="#99f6e4" strokeWidth="1.2" />
              ))}
              <text x="354" y="148" textAnchor="middle" fill="#2dd4bf" fontSize="7.2" fontWeight="700">Alveolen</text>
            </g>

            {/* Diaphragm */}
            <g transform={`translate(0, ${explode * 24})`} onClick={() => onSelectPart('diaphragm')}>
              <path d="M98 232 Q160 202 210 220 Q260 202 322 232" fill="none" strokeLinecap="round" {...hl('diaphragm', '#fb7185', 12)} />
            </g>
          </svg>
        );
      }}
    </PlateShell>
  );
};
