import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { PlateShell, type PlatePart } from './PlateShell';

const PARTS: PlatePart[] = [
  {
    id: 'auricle',
    label: 'Ohrmuschel & Gehörgang',
    latin: 'Auricula & Meatus acusticus ext.',
    color: '#e6b898',
    desc: {
      grundschule: 'Fängt alle Geräusche wie ein kleiner Trichter auf und schickt sie in den Gang.',
      matura: 'Elastischer Knorpel bündelt Schallwellen in den ca. 2,5–3 cm langen äußeren Gehörgang.',
      uni: 'Knorpeliger und knöcherner Abschnitt; Ceruminaldrüsen bilden schützenden Ohrenschmalz; Innervation V3, VII, X.'
    }
  },
  {
    id: 'eardrum',
    label: 'Trommelfell',
    latin: 'Membrana tympanica',
    color: '#fbbf24',
    desc: {
      grundschule: 'Eine hauchdünne Trommelhaut, die bei jedem Ton leicht mitvibriert.',
      matura: 'Trennt Außen- und Mittelohr; wandelt Luftschalldruckschwankungen in mechanische Schwingungen um.',
      uni: 'Pars tensa (3-schichtig) und Pars flaccida (Shrapnell-Membran); Lichtreflex anteroinferior.'
    }
  },
  {
    id: 'ossicles',
    label: 'Gehörknöchelchen',
    latin: 'Malleus, Incus & Stapes',
    color: '#f1ede2',
    desc: {
      grundschule: 'Hammer, Amboss und der winzige Steigbügel klopfen den Ton verstärkt weiter.',
      matura: 'Impedanzanpassung: Hebelwirkung + Flächenverhältnis verstärken den Schalldruck um das ~20-Fache.',
      uni: 'Verbindung Trommelfell → ovales Fenster; Schutzreflexe über M. tensor tympani (V3) & M. stapedius (VII).'
    }
  },
  {
    id: 'vestibule',
    label: 'Bogengänge (Gleichgewicht)',
    latin: 'Canales semicirculares',
    color: '#c084fc',
    desc: {
      grundschule: 'Drei kleine Ringe mit Flüssigkeit merken sofort, wenn du dich drehst oder schief stehst!',
      matura: 'Erfassen Drehbeschleunigungen in allen 3 Raumachsen; Utriculus/Sacculus erfassen Linearbeschleunigung.',
      uni: 'Crista ampullaris mit Cupula (Drehung) und Macula-Otolithenorgane (CaCO₃-Statokonien) für Schwerkraft.'
    }
  },
  {
    id: 'cochlea',
    label: 'Hörschnecke',
    latin: 'Cochlea',
    color: '#2dd4bf',
    desc: {
      grundschule: 'Sieht aus wie ein echtes Schneckenhaus und macht aus Tönen Nachrichten fürs Gehirn.',
      matura: '2,5 Windungen mit Endolymphe; Tonotopie bildet hohe Töne basal, tiefe Töne apikal ab.',
      uni: 'Corti-Organ auf der Basilarmembran: innere Haarzellen (MET-Kanäle, K⁺-Einstrom) & äußere (Prestin-Verstärker).'
    }
  },
  {
    id: 'eustachian',
    label: 'Eustachische Röhre',
    latin: 'Tuba auditiva',
    color: '#f472b6',
    desc: {
      grundschule: 'Sorgt beim Gähnen oder Fliegen dafür, dass deine Ohren nicht zugehen!',
      matura: 'Verbindet die Paukenhöhle mit dem Nasenrachen zum Druckausgleich beidseits des Trommelfells.',
      uni: 'Ostium pharyngeum öffnet sich über M. tensor veli palatini beim Schlucken.'
    }
  },
  {
    id: 'nerve',
    label: 'Hör- & Gleichgewichtsnerv',
    latin: 'N. vestibulocochlearis (VIII)',
    color: '#facc15',
    desc: {
      grundschule: 'Trägt Musik und Balance-Meldungen blitzschnell ins Gehirn.',
      matura: 'Leitet Signale getrennt aus Cochlea und Vestibularorgan zum Hirnstamm.',
      uni: 'Verläuft durch den Meatus acusticus internus mit N. facialis (VII) zur Rautengrube.'
    }
  }
];

export const EarPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <PlateShell
      title="Ohr — Außen-, Mittel- & Innenohr (Explosion)"
      subtitle={{
        grundschule: 'Entdecke Hammer, Amboss, Steigbügel und die echte Hörschnecke!',
        matura: 'Schallleitung, Impedanzwandlung, Cochlea & Gleichgewichtsorgan',
        uni: 'Auris externa, media & interna im Felsenbein (Pars petrosa)'
      }}
      level={level}
      parts={PARTS}
    >
      {({ explode, selectedPartId, onSelectPart }) => {
        const hl = (id: string, fallbackStroke?: string, fallbackWidth?: number) => ({
          stroke: selectedPartId === id ? '#facc15' : fallbackStroke,
          strokeWidth: selectedPartId === id ? 2.8 : fallbackWidth,
          cursor: 'pointer'
        });

        return (
          <svg viewBox="0 0 420 265" aria-label="Ohr Explosionsmodell">
            <defs>
              <linearGradient id="earPinnaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f3cfb2" />
                <stop offset="100%" stopColor="#c48e6c" />
              </linearGradient>
              <radialGradient id="earCochleaGrad" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#5eead4" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#0f766e" stopOpacity="0.32" />
              </radialGradient>
            </defs>

            {/* Auricle & canal */}
            <g transform={`translate(${-explode * 46}, 0)`} onClick={() => onSelectPart('auricle')}>
              <path d="M58 64 C22 72 22 162 56 178 C72 184 82 166 74 150 L138 142 L138 106 L74 96 C80 78 72 60 58 64 Z" fill="url(#earPinnaGrad)" fillOpacity="0.92" {...hl('auricle', '#8a5a44', 1.8)} />
              <text x="64" y="48" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.4" fontWeight="700">Auricula &amp; Gehörgang</text>
            </g>

            {/* Eardrum */}
            <g transform={`translate(${-explode * 20}, 0)`} onClick={() => onSelectPart('eardrum')}>
              <ellipse cx="148" cy="124" rx="7" ry="26" fill="#fbbf24" fillOpacity="0.86" {...hl('eardrum', '#92400e', 1.8)} />
              <text x="148" y="168" textAnchor="middle" fill="#fbbf24" fontSize="7.2" fontWeight="700">Trommelfell</text>
            </g>

            {/* Ossicles (Malleus, Incus, Stapes) */}
            <g transform={`translate(${-explode * 4}, ${-explode * 12})`} onClick={() => onSelectPart('ossicles')}>
              <path d="M156 124 L178 96 L204 108 L226 116" fill="none" strokeLinecap="round" strokeLinejoin="round" {...hl('ossicles', '#f5f0e6', 7)} />
              <circle cx="178" cy="96" r="7" fill="#e6dfd0" stroke="#78716c" />
              <ellipse cx="228" cy="116" rx="5" ry="9" fill="#d9d0be" stroke="#78716c" />
              <text x="190" y="76" textAnchor="middle" fill="var(--text-secondary)" fontSize="7" fontWeight="700">Malleus · Incus · Stapes</text>
            </g>

            {/* Eustachian tube */}
            <g transform={`translate(${-explode * 6}, ${explode * 32})`} onClick={() => onSelectPart('eustachian')}>
              <path d="M180 156 L216 218 L236 210 L198 146 Z" fill="#f472b6" fillOpacity="0.72" {...hl('eustachian', '#831843', 1.5)} />
              <text x="234" y="238" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.2" fontWeight="700">Tuba auditiva</text>
            </g>

            {/* Semicircular canals */}
            <g transform={`translate(${explode * 22}, ${-explode * 24})`} onClick={() => onSelectPart('vestibule')}>
              <circle cx="256" cy="84" r="22" fill="none" {...hl('vestibule', '#c084fc', 7)} />
              <ellipse cx="278" cy="96" rx="14" ry="22" fill="none" stroke="#a855f7" strokeWidth="6" />
              <circle cx="256" cy="114" r="10" fill="#a855f7" fillOpacity="0.7" />
              <text x="268" y="48" textAnchor="middle" fill="#c084fc" fontSize="7.2" fontWeight="700">Bogengänge</text>
            </g>

            {/* Cochlea spiral */}
            <g transform={`translate(${explode * 30}, ${explode * 14})`} onClick={() => onSelectPart('cochlea')}>
              <circle cx="294" cy="144" r="30" fill="url(#earCochleaGrad)" {...hl('cochlea', '#2dd4bf', 6)} />
              <path d="M294 144 m-18 0 a18 18 0 1 1 36 0 a12 12 0 1 1 -24 0 a6 6 0 1 1 12 0" fill="none" stroke="#5eead4" strokeWidth="5" strokeLinecap="round" pointerEvents="none" />
              <text x="294" y="192" textAnchor="middle" fill="#2dd4bf" fontSize="7.4" fontWeight="700">Cochlea</text>
            </g>

            {/* Vestibulocochlear nerve */}
            <g transform={`translate(${explode * 54}, 0)`} onClick={() => onSelectPart('nerve')}>
              <path d="M312 114 L388 106 L388 134 L318 136 Z" fill="#facc15" fillOpacity="0.88" {...hl('nerve', '#854d0e', 1.5)} />
              <text x="356" y="96" textAnchor="middle" fill="#facc15" fontSize="7.2" fontWeight="700">N. VIII</text>
            </g>
          </svg>
        );
      }}
    </PlateShell>
  );
};
