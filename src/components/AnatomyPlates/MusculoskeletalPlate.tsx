import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { PlateShell, type PlatePart } from './PlateShell';

const PARTS: PlatePart[] = [
  {
    id: 'periost',
    label: 'Knochenhaut & Kompakta',
    latin: 'Periosteum & Substantia compacta',
    color: '#e6dfd0',
    desc: {
      grundschule: 'Die steinharte weiße Schale außen am Knochen, damit er beim Hüpfen nicht bricht.',
      matura: 'Stark innervierte Knochenhaut (Schmerzempfinden/Heilung) plus dichte äußere Röhrenwand.',
      uni: 'Havers-Osteone mit Lamellensystem und Volkmann-Kanälen; Stratum osteogenicum mit Osteoblasten.'
    }
  },
  {
    id: 'spongiosa',
    label: 'Schwammknochen',
    latin: 'Substantia spongiosa',
    color: '#d4cbb8',
    desc: {
      grundschule: 'Sieht innen aus wie ein fester Bienenstock – leicht, aber super stark!',
      matura: 'Knochenbälkchen (Trabekel) richten sich genau nach den Zug- und Druckkräften aus.',
      uni: 'Trajektorielle Ausrichtung nach dem Wolffschen Gesetz; hohe Oberfläche für Remodeling.'
    }
  },
  {
    id: 'marrow',
    label: 'Knochenmark',
    latin: 'Medulla ossium',
    color: '#dc2626',
    desc: {
      grundschule: 'Die weiche rote Blutfabrik tief im Knochen!',
      matura: 'Rotes Mark bildet alle Blutzellen (Hämatopoese); gelbes Mark speichert Fett.',
      uni: 'Hämatopoetische Stammzellnische (CD34⁺), Sinusoide und Megakaryozyten.'
    }
  },
  {
    id: 'tendon',
    label: 'Sehne',
    latin: 'Tendo',
    color: '#f1ece1',
    desc: {
      grundschule: 'Das starke weiße Seil, das den Muskel fest mit dem Knochen verbindet.',
      matura: 'Straffes, parallelfaseriges Kollagengewebe (Typ I) zur Kraftübertragung.',
      uni: 'Bradytroph; Zugfestigkeit bis > 100 MPa; enthält Golgi-Sehnenorgane.'
    }
  },
  {
    id: 'fascicle',
    label: 'Muskelbauch & Faszikel',
    latin: 'Venter musculi & Fasciculus',
    color: '#b91c1c',
    desc: {
      grundschule: 'Ein Muskel ist wie ein dickes Seil aus vielen kleineren Bündeln!',
      matura: 'Hierarchie: Muskel (Epimysium) → Faszikel (Perimysium) → Muskelfaser (Endomysium).',
      uni: 'Hierarchische Bindegewebshüllen leiten die erzeugte Zugkraft über die Sehne ab.'
    }
  },
  {
    id: 'myofibril',
    label: 'Muskelfaser & Myofibrille',
    latin: 'Myocytus & Myofibrilla',
    color: '#fb7185',
    desc: {
      grundschule: 'Winzige Fäden im Muskel, die sich beim Ziehen ineinanderschieben.',
      matura: 'Enthält Sarkomere aus Aktin und Myosin (Gleitfilamenttheorie).',
      uni: 'Vielkerniges Synzytium mit T-Tubuli, sarkoplasmatischem Retikulum (RyR1) und Titin.'
    }
  }
];

export const MusculoskeletalPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <PlateShell
      title="Knochen & Muskel — Schichten- & Teleskop-Explosion"
      subtitle={{
        grundschule: 'Schau dir an, wie ein Knochen innen aussieht und wie ein Muskel aufgebaut ist!',
        matura: 'Vom Röhrenknochen über die Sehne bis hinunter zur Myofibrille',
        uni: 'Osteon-Aufbau, Knochenmark & hierarchische Myologie'
      }}
      level={level}
      parts={PARTS}
    >
      {({ explode, selectedPartId, onSelectPart }) => {
        const hl = (id: string) => ({
          stroke: selectedPartId === id ? '#facc15' : '#4a3d31',
          strokeWidth: selectedPartId === id ? 2.6 : 1.3,
          cursor: 'pointer'
        });

        return (
          <svg viewBox="0 0 420 260" aria-label="Knochen und Muskel Explosionsmodell">
            {/* Bone Cross-section (left side) */}
            <g transform={`translate(${-explode * 26}, 0)`} onClick={() => onSelectPart('periost')}>
              <rect x="34" y="56" width="84" height="148" rx="18" fill="#e6dfd0" {...hl('periost')} />
            </g>
            <g transform={`translate(${-explode * 12}, 0)`} onClick={() => onSelectPart('spongiosa')}>
              <rect x="46" y="68" width="60" height="44" rx="10" fill="#c7baa2" {...hl('spongiosa')} />
              <line x1="54" y1="76" x2="96" y2="104" stroke="#8c7d66" strokeWidth="1.5" pointerEvents="none" />
              <line x1="96" y1="76" x2="54" y2="104" stroke="#8c7d66" strokeWidth="1.5" pointerEvents="none" />
            </g>
            <g transform={`translate(${-explode * 6}, 0)`} onClick={() => onSelectPart('marrow')}>
              <rect x="58" y="114" width="36" height="76" rx="12" fill="#dc2626" {...hl('marrow')} />
            </g>

            {/* Tendon bridge */}
            <g onClick={() => onSelectPart('tendon')}>
              <path d="M118 118 L168 112 L168 148 L118 142 Z" fill="#f1ece1" {...hl('tendon')} />
            </g>

            {/* Muscle Belly & Fascicles telescopic pull-out */}
            <g transform={`translate(${explode * 12}, 0)`} onClick={() => onSelectPart('fascicle')}>
              <ellipse cx="212" cy="130" rx="54" ry="42" fill="#991b1b" {...hl('fascicle')} />
              <circle cx="236" cy="116" r="12" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.2" />
              <circle cx="236" cy="144" r="12" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.2" />
            </g>

            {/* Pulled-out Fascicle */}
            <g transform={`translate(${explode * 36}, 0)`} onClick={() => onSelectPart('fascicle')}>
              <rect x="236" y="114" width="66" height="32" rx="14" fill="#dc2626" {...hl('fascicle')} />
              <circle cx="298" cy="130" r="10" fill="#fb7185" stroke="#fecdd3" strokeWidth="1.2" />
            </g>

            {/* Pulled-out Myofibril */}
            <g transform={`translate(${explode * 54}, 0)`} onClick={() => onSelectPart('myofibril')}>
              <rect x="294" y="121" width="58" height="18" rx="8" fill="#fb7185" {...hl('myofibril')} />
              {[302, 314, 326, 338].map((sx) => (
                <line key={sx} x1={sx} y1="122" x2={sx} y2="138" stroke="#facc15" strokeWidth="2" pointerEvents="none" />
              ))}
            </g>

            <text x="76" y="226" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontWeight="700">Röhrenknochen</text>
            <text x="212" y="226" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontWeight="700">Muskel → Faszikel → Myofibrille</text>
          </svg>
        );
      }}
    </PlateShell>
  );
};
