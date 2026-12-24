import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { PlateShell, type PlatePart } from './PlateShell';

const PARTS: PlatePart[] = [
  {
    id: 'epidermis',
    label: 'Oberhaut',
    latin: 'Epidermis',
    color: '#e6b898',
    desc: {
      grundschule: 'Die äußerste Schutzschicht gegen Regen, Schmutz und Bakterien.',
      matura: 'Gefäßfreies mehrschichtig verhorntes Plattenepithel; erneuert sich alle ~28 Tage.',
      uni: 'Stratum basale, spinosum, granulosum, (lucidum) und corneum; Keratino-, Melano- & Langerhans-Zellen.'
    }
  },
  {
    id: 'dermis',
    label: 'Lederhaut',
    latin: 'Dermis (Corium)',
    color: '#d97a7c',
    desc: {
      grundschule: 'Hier wohnen winzige Blutgefäße und viele Fühler für Wärme, Kälte und Kitzeln.',
      matura: 'Straffes kollagenes Bindegewebe mit Gefäßen, Drüsen, Haarfollikeln und Sinnesrezeptoren.',
      uni: 'Stratum papillare & reticulare; Meissner-, Merkel-, Ruffini-Körperchen und AV-Anastomosen.'
    }
  },
  {
    id: 'hair',
    label: 'Haarfollikel & Muskel',
    latin: 'Folliculus pili & M. arrector pili',
    color: '#78716c',
    desc: {
      grundschule: 'Wenn dir kalt ist, zieht ein winziger Muskel das Haar hoch – Gänsehaut!',
      matura: 'Haarwurzel mit Talgdrüse und sympathisch gesteuertem Haarbalgmuskel.',
      uni: 'Piloerektion über α₁-Adrenozeptoren; Haarpapille versorgt die Matrixzellen.'
    }
  },
  {
    id: 'sweat',
    label: 'Schweißdrüse',
    latin: 'Glandula sudorifera',
    color: '#38bdf8',
    desc: {
      grundschule: 'Deine eingebaute Sommer-Klimaanlage – kühlt dich mit kleinen Tropfen!',
      matura: 'Ekkrine Drüsen geben wässrigen Schweiß zur Erzeugung von Verdunstungskälte ab.',
      uni: 'Sympathisch-cholinerg (M₃) innerviert; Knäueldrüse mit primärer Sekretion & NaCl-Rückresorption.'
    }
  },
  {
    id: 'subcutis',
    label: 'Unterhaut (Fettgewebe)',
    latin: 'Tela subcutanea (Subcutis)',
    color: '#f59e0b',
    desc: {
      grundschule: 'Die weiche, gelbe Wärme-Decke aus Fettpolstern ganz unten unter der Haut.',
      matura: 'Speichert Energie, dämpft Stöße und isoliert den Körper thermisch.',
      uni: 'Läppchenartig durch Retinacula cutis gegliedertes univakuoläres Fettgewebe; Vater-Pacini-Körperchen.'
    }
  }
];

export const SkinPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <PlateShell
      title="Haut — 3D-Block & Schichten-Explosion"
      subtitle={{
        grundschule: 'Ziehe die drei Stockwerke deiner Haut auseinander!',
        matura: 'Epidermis, Dermis, Subkutis, Haarfollikel & Schweißdrüse',
        uni: 'Integumentum commune mit Adnexorganen & Fettläppchen'
      }}
      level={level}
      parts={PARTS}
    >
      {({ explode, selectedPartId, onSelectPart }) => {
        const hl = (id: string, fallbackStroke = '#4a2c1d', fallbackWidth = 1.3) => ({
          stroke: selectedPartId === id ? '#facc15' : fallbackStroke,
          strokeWidth: selectedPartId === id ? Math.max(2.8, fallbackWidth) : fallbackWidth,
          cursor: 'pointer'
        });

        return (
          <svg viewBox="0 0 420 270" aria-label="Haut Schichten Explosion">
            {/* Subcutis (Adipose lobules) */}
            <g transform={`translate(0, ${explode * 36})`} onClick={() => onSelectPart('subcutis')}>
              <rect x="76" y="160" width="268" height="52" rx="8" fill="#f59e0b" fillOpacity="0.82" {...hl('subcutis')} />
              {[102, 134, 166, 198, 230, 262, 294, 322].map((cx) => (
                <React.Fragment key={cx}>
                  <circle cx={cx} cy="176" r="10" fill="#fde68a" fillOpacity="0.65" stroke="#b45309" strokeWidth="0.9" pointerEvents="none" />
                  <circle cx={cx - 8} cy="196" r="9" fill="#fcd34d" fillOpacity="0.65" stroke="#b45309" strokeWidth="0.9" pointerEvents="none" />
                </React.Fragment>
              ))}
              <text x="68" y="190" textAnchor="end" fill="#fbbf24" fontSize="7.4" fontWeight="700">Subkutis</text>
            </g>

            {/* Dermis */}
            <g transform="translate(0, 0)" onClick={() => onSelectPart('dermis')}>
              <rect x="76" y="88" width="268" height="72" rx="6" fill="#d97a7c" fillOpacity="0.72" {...hl('dermis')} />
              {/* Capillaries */}
              <path d="M84 140 Q150 118 210 132 Q270 146 336 122" fill="none" stroke="#ef4444" strokeWidth="4.2" pointerEvents="none" />
              <path d="M84 148 Q150 128 210 140 Q270 154 336 130" fill="none" stroke="#3b82f6" strokeWidth="3.5" pointerEvents="none" />
              <text x="68" y="128" textAnchor="end" fill="#fda4af" fontSize="7.4" fontWeight="700">Dermis</text>
            </g>

            {/* Sweat gland */}
            <g transform={`translate(${explode * 18}, 0)`} onClick={() => onSelectPart('sweat')}>
              <path d="M268 62 L268 128 Q268 148 286 146 Q298 144 294 130 Q288 122 278 130" fill="none" strokeLinecap="round" {...hl('sweat', '#38bdf8', 5.5)} />
              <text x="352" y="138" fill="#38bdf8" fontSize="7.2" fontWeight="700">Schweißdrüse</text>
            </g>

            {/* Epidermis */}
            <g transform={`translate(0, ${-explode * 36})`} onClick={() => onSelectPart('epidermis')}>
              <rect x="76" y="54" width="268" height="34" rx="6" fill="#e6b898" {...hl('epidermis')} />
              <line x1="78" y1="68" x2="342" y2="68" stroke="#8a5a44" strokeWidth="1" strokeDasharray="4 4" pointerEvents="none" />
              <text x="68" y="75" textAnchor="end" fill="var(--text-primary)" fontSize="7.4" fontWeight="700">Epidermis</text>
            </g>

            {/* Hair shaft & follicle */}
            <g transform={`translate(${-explode * 12}, ${-explode * 16})`} onClick={() => onSelectPart('hair')}>
              <line x1="164" y1="22" x2="152" y2="146" strokeLinecap="round" {...hl('hair', '#3f3f46', 6)} />
              <circle cx="151" cy="146" r="8" fill="#52525b" />
            </g>
          </svg>
        );
      }}
    </PlateShell>
  );
};
