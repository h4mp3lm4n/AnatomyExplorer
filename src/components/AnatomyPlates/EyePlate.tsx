import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { PlateShell, type PlatePart } from './PlateShell';

const PARTS: PlatePart[] = [
  {
    id: 'cornea',
    label: 'Hornhaut',
    latin: 'Cornea',
    color: '#7dd3fc',
    desc: {
      grundschule: 'Das glasklare Fenster ganz vorne am Auge, das das Licht stark bündelt.',
      matura: 'Gefäßfreie, stark gewölbte vordere Schicht; leistet rund zwei Drittel der gesamten Lichtbrechung (~43 dpt).',
      uni: 'Fünfschichtiger Aufbau (Epithel, Bowman, Stroma, Descemet, Endothel) mit Pumpenfunktion gegen Quellung.'
    }
  },
  {
    id: 'iris',
    label: 'Iris & Pupille',
    latin: 'Iris & Pupilla',
    color: '#3b82f6',
    desc: {
      grundschule: 'Die bunte Regenbogenhaut öffnet und schließt die Pupille je nach Helligkeit.',
      matura: 'Reguliert den Lichteinfall über M. sphincter pupillae (Parasympathikus) und M. dilatator pupillae (Sympathikus).',
      uni: 'Vordere Uvea; Pigmentepithel bestimmt Augenfarbe; Miosis (III/Edinger-Westphal) vs. Mydriasis (Th1/Ggl. cervicale superius).'
    }
  },
  {
    id: 'lens',
    label: 'Linse & Ziliarkörper',
    latin: 'Lens & Corpus ciliare',
    color: '#bae6fd',
    desc: {
      grundschule: 'Stellt Bilder scharf wie eine Kamera – dick für Bücher, flach für ferne Berge.',
      matura: 'Elastische bikonvexe Linse an Zonulafasern; Akkommodation durch Kontraktion des Ziliarmuskels.',
      uni: 'Kristalline Fasern, Avaskularität, Nährstoffversorgung durch Kammerwasser; Ziliarepithel sezerniert Kammerwasser.'
    }
  },
  {
    id: 'vitreous',
    label: 'Glaskörper',
    latin: 'Corpus vitreum',
    color: '#a5f3fc',
    desc: {
      grundschule: 'Die klare Götterspeise im Auge, damit der Augapfel schön rund bleibt.',
      matura: 'Gelartige Masse aus Wasser (98 %), Kollagen und Hyaluronsäure; stabilisiert den Bulbus.',
      uni: 'Extrazelluläre Matrix mit Hyalozyten; hält die Retina mechanisch an die Aderhaut angedrückt.'
    }
  },
  {
    id: 'retina',
    label: 'Netzhaut & Fovea',
    latin: 'Retina & Fovea centralis',
    color: '#fb7185',
    desc: {
      grundschule: 'Millionen winziger Licht- und Farbdetektive hinten im Auge, die das Bild malen.',
      matura: 'Enthält Stäbchen (Hell/Dunkel) und Zapfen (Rot/Grün/Blau); Fovea centralis = schärfstes Sehen.',
      uni: '10-schichtige inverse Retina mit RPE, Photorezeptoren, Bipolar-/Ganglienzellen und cGMP-Phototransduktion.'
    }
  },
  {
    id: 'sclera',
    label: 'Aderhaut & Lederhaut',
    latin: 'Choroidea & Sclera',
    color: '#e2e8f0',
    desc: {
      grundschule: 'Die weiße stabile Außenhaut schützt das Auge und versorgt es mit Blut.',
      matura: 'Feste Sklera als Schutzform; stark durchblutete Choroidea ernährt die äußeren Netzhautschichten.',
      uni: 'Straffes Kollagen-I-Geflecht (Sklera) und fenestrierte Choriokapillaris mit Bruch-Membran.'
    }
  },
  {
    id: 'optic-nerve',
    label: 'Sehnerv',
    latin: 'Nervus opticus (II)',
    color: '#facc15',
    desc: {
      grundschule: 'Das Datenkabel, das die fertigen Bilder direkt ins Gehirn sendet.',
      matura: 'Bündelt ~1 Mio. Ganglienzellaxone; Austrittsstelle bildet den rezeptorfreien Blinden Fleck.',
      uni: 'Diencephaler Bahnteil (myelinisiert durch Oligodendrozyten, von Meningen/Liquor umgeben) zum Chiasma opticum.'
    }
  }
];

export const EyePlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <PlateShell
      title="Auge — Querschnitt & Schichten-Explosion"
      subtitle={{
        grundschule: 'Ziehe die Schichten auseinander und sieh tief in deine „Kamera“ hinein!',
        matura: 'Dioptrischer Apparat, Retina, Uvea & Sehnerv',
        uni: 'Bulbus oculi: Tunica fibrosa, vasculosa & interna (inverse Retina)'
      }}
      level={level}
      parts={PARTS}
    >
      {({ explode, selectedPartId, onSelectPart }) => {
        const st = (id: string, fallbackStroke?: string, fallbackWidth?: number) => ({
          stroke: selectedPartId === id ? '#facc15' : fallbackStroke,
          strokeWidth: selectedPartId === id ? Math.max(3, fallbackWidth ?? 3) : fallbackWidth,
          cursor: 'pointer'
        });

        return (
          <svg viewBox="0 0 420 265" aria-label="Auge Explosionsmodell">
            <defs>
              <radialGradient id="eyeVitreousGrad" cx="40%" cy="38%" r="65%">
                <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#0891b2" stopOpacity="0.16" />
              </radialGradient>
              <linearGradient id="eyeLensGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="50%" stopColor="#7dd3fc" />
                <stop offset="100%" stopColor="#bae6fd" />
              </linearGradient>
              <linearGradient id="eyeNerveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#ca8a04" />
              </linearGradient>
            </defs>

            {/* Optic Nerve */}
            <g transform={`translate(${explode * 46}, 0)`} onClick={() => onSelectPart('optic-nerve')}>
              <path d="M294 114 L366 104 L366 144 L294 134 Z" fill="url(#eyeNerveGrad)" fillOpacity="0.88" {...st('optic-nerve', '#854d0e', 1.5)} />
              <line x1="296" y1="124" x2="364" y2="124" stroke="#ef4444" strokeWidth="2.2" opacity="0.8" pointerEvents="none" />
              <text x="330" y="96" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.4" fontWeight="700">N. opticus (II)</text>
            </g>

            {/* Sclera & Choroid Outer Shell */}
            <g transform={`translate(${explode * 20}, 0)`} onClick={() => onSelectPart('sclera')}>
              <circle cx="210" cy="124" r="88" fill="#cbd5e1" fillOpacity="0.22" {...st('sclera', '#e2e8f0', 7)} />
              <circle cx="210" cy="124" r="81" fill="none" stroke="#9f1239" strokeWidth="4.5" pointerEvents="none" />
              <text x="210" y="26" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.6" fontWeight="700">Sclera &amp; Choroidea</text>
            </g>

            {/* Retina inner arc */}
            <g transform={`translate(${explode * 10}, 0)`} onClick={() => onSelectPart('retina')}>
              <path d="M168 58 A76 76 0 1 1 168 190" fill="none" strokeLinecap="round" {...st('retina', '#fb7185', 6)} />
              <circle cx="285" cy="124" r="6" fill="#facc15" pointerEvents="none" />
              <text x="256" y="228" textAnchor="middle" fill="#fb7185" fontSize="7.6" fontWeight="700">Retina &amp; Fovea</text>
            </g>

            {/* Vitreous humor */}
            <g onClick={() => onSelectPart('vitreous')}>
              <circle cx="210" cy="124" r="68" fill="url(#eyeVitreousGrad)" strokeDasharray="4 4" {...st('vitreous', '#67e8f9', 1.5)} />
              <text x="220" y="138" textAnchor="middle" fill="var(--text-muted)" fontSize="7.4" fontWeight="700" pointerEvents="none">Glaskörper</text>
            </g>

            {/* Lens & ciliary body */}
            <g transform={`translate(${-explode * 28}, 0)`} onClick={() => onSelectPart('lens')}>
              <line x1="158" y1="68" x2="158" y2="100" stroke="#94a3b8" strokeWidth="1.6" />
              <line x1="158" y1="148" x2="158" y2="180" stroke="#94a3b8" strokeWidth="1.6" />
              <ellipse cx="158" cy="124" rx="14" ry="32" fill="url(#eyeLensGrad)" fillOpacity="0.94" {...st('lens', '#0284c7', 2)} />
              <text x="158" y="204" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.4" fontWeight="700">Linse</text>
            </g>

            {/* Iris */}
            <g transform={`translate(${-explode * 56}, 0)`} onClick={() => onSelectPart('iris')}>
              <rect x="132" y="76" width="8" height="32" rx="4" fill="#2563eb" {...st('iris', '#93c5fd', 1.2)} />
              <rect x="132" y="140" width="8" height="32" rx="4" fill="#2563eb" {...st('iris', '#93c5fd', 1.2)} />
              <text x="136" y="64" textAnchor="middle" fill="#60a5fa" fontSize="7.4" fontWeight="700">Iris</text>
            </g>

            {/* Cornea */}
            <g transform={`translate(${-explode * 82}, 0)`} onClick={() => onSelectPart('cornea')}>
              <path d="M132 70 Q94 124 132 178" fill="none" strokeLinecap="round" {...st('cornea', '#7dd3fc', 7)} />
              <text x="86" y="128" textAnchor="end" fill="#7dd3fc" fontSize="7.6" fontWeight="700">Cornea</text>
            </g>

            {/* Optical axis */}
            <line x1="30" y1="124" x2="290" y2="124" stroke="#facc15" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.45" pointerEvents="none" />
          </svg>
        );
      }}
    </PlateShell>
  );
};
