import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { PlateShell, type PlatePart } from './PlateShell';

const PARTS: PlatePart[] = [
  {
    id: 'aorta',
    label: 'Aortenbogen',
    latin: 'Arcus aortae',
    color: '#ef4444',
    desc: {
      grundschule: 'Die riesige rote Hauptstraße, durch die frisches Blut in den ganzen Körper saust.',
      matura: 'Entspringt dem linken Ventrikel und versorgt Kopf, Arme und den gesamten Körperkreislauf.',
      uni: 'Elastische Arterie (Windkesseleffekt) mit Truncus brachiocephalicus, A. carotis communis sin. und A. subclavia sin.'
    }
  },
  {
    id: 'pulmonary',
    label: 'Lungenarterie',
    latin: 'Truncus pulmonalis',
    color: '#3b82f6',
    desc: {
      grundschule: 'Bringt das verbrauchte blaue Blut in die Lunge zum Sauerstoff-Auftanken.',
      matura: 'Führt O₂-armes Blut aus dem rechten Ventrikel zu beiden Lungenflügeln.',
      uni: 'Niederdrucksystem; teilt sich in A. pulmonalis dextra und sinistra hinter der Aorta ascendens.'
    }
  },
  {
    id: 'atria',
    label: 'Vorhöfe (rechts/links)',
    latin: 'Atrium dextrum & sinistrum',
    color: '#818cf8',
    desc: {
      grundschule: 'Die beiden kleinen oberen „Warteräume“, in denen das Blut zuerst ankommt.',
      matura: 'Sammeln Blut aus den Hohlvenen (rechts) bzw. Lungenvenen (links); Sinusknoten liegt im rechten Vorhof.',
      uni: 'Mm. pectinati, Fossa ovalis (Rest Foramen ovale), ANP-Synthese bei Dehnung.'
    }
  },
  {
    id: 'ventricles',
    label: 'Kammern (RV & LV)',
    latin: 'Ventriculus dexter & sinister',
    color: '#dc2626',
    desc: {
      grundschule: 'Die starken unteren Pumpen – die linke ist extra dick, weil sie am weitesten pumpt!',
      matura: 'Linker Ventrikel besitzt ~3× dickere Myokardwand wegen des hohen Widerstands im Körperkreislauf.',
      uni: 'Trabeculae carneae, Papillarmuskeln, Chordae tendineae; Ejektionsfraktion normal 55–70 %.'
    }
  },
  {
    id: 'valves',
    label: 'Herzklappen',
    latin: 'Valvae atrioventriculares & semilunares',
    color: '#facc15',
    desc: {
      grundschule: 'Vier clevere Einbahn-Türen, die immer im Takt „Bum-Bum“ zuklappen!',
      matura: 'Trikuspidal-, Mitral-, Pulmonal- und Aortenklappe erzwingen einen gerichteten Blutfluss.',
      uni: 'Kollagenes Herzskelett trägt die Klappenringe; 1. Herzton = AV-Schluss, 2. Herzton = Taschenklappenschluss.'
    }
  },
  {
    id: 'septum',
    label: 'Herzscheidewand',
    latin: 'Septum interventriculare',
    color: '#9f1239',
    desc: {
      grundschule: 'Die feste Trennwand, damit sich rotes und blaues Blut nie vermischen.',
      matura: 'Trennt sauerstoffreiches und sauerstoffarmes Blut strikt; enthält Teile der Erregungsleitung.',
      uni: 'Pars membranacea und Pars muscularis; leitet den rechten und linken Tawara-Schenkel.'
    }
  }
];

export const HeartPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <PlateShell
      title="Herz — Frontalschnitt & Kammer-Explosion"
      subtitle={{
        grundschule: 'Schau hinein in die vier Kammern und die vier Herzklappen!',
        matura: 'Atrien, Ventrikel, Klappenebene, Septum & große Gefäße',
        uni: 'Cor: Myokardstärken, Herzskelett & Ausstrombahnen'
      }}
      level={level}
      parts={PARTS}
    >
      {({ explode, selectedPartId, onSelectPart }) => {
        const hl = (id: string, fallbackStroke = '#3d0b10', fallbackWidth = 1.5) => ({
          stroke: selectedPartId === id ? '#facc15' : fallbackStroke,
          strokeWidth: selectedPartId === id ? Math.max(2.8, fallbackWidth) : fallbackWidth,
          cursor: 'pointer'
        });

        return (
          <svg viewBox="0 0 420 270" aria-label="Herz Explosionsmodell">
            {/* Aortic Arch */}
            <g transform={`translate(${explode * 12}, ${-explode * 36})`} onClick={() => onSelectPart('aorta')}>
              <path d="M212 96 Q212 36 254 38 Q276 42 270 96" fill="none" strokeLinecap="round" {...hl('aorta', '#ef4444', 22)} />
              <line x1="226" y1="42" x2="222" y2="18" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" />
              <line x1="244" y1="36" x2="244" y2="14" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
              <line x1="262" y1="40" x2="268" y2="18" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
            </g>

            {/* Pulmonary Trunk */}
            <g transform={`translate(${-explode * 34}, ${-explode * 26})`} onClick={() => onSelectPart('pulmonary')}>
              <path d="M190 106 Q190 66 138 68" fill="none" strokeLinecap="round" {...hl('pulmonary', '#3b82f6', 18)} />
              <path d="M190 74 Q228 66 266 72" fill="none" stroke="#2563eb" strokeWidth="10" strokeLinecap="round" pointerEvents="none" />
            </g>

            {/* Atria */}
            <g transform={`translate(${-explode * 34}, ${-explode * 6})`} onClick={() => onSelectPart('atria')}>
              <ellipse cx="164" cy="126" rx="34" ry="26" fill="#2563eb" {...hl('atria')} />
              <text x="164" y="130" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700" pointerEvents="none">RA</text>
            </g>
            <g transform={`translate(${explode * 34}, ${-explode * 6})`} onClick={() => onSelectPart('atria')}>
              <ellipse cx="256" cy="126" rx="32" ry="25" fill="#dc2626" {...hl('atria')} />
              <text x="256" y="130" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700" pointerEvents="none">LA</text>
            </g>

            {/* Right Ventricle */}
            <g transform={`translate(${-explode * 30}, ${explode * 28})`} onClick={() => onSelectPart('ventricles')}>
              <path d="M134 152 L202 152 L202 224 Q158 232 138 198 Z" fill="#1d4ed8" {...hl('ventricles')} />
              <text x="172" y="190" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700" pointerEvents="none">RV</text>
            </g>

            {/* Left Ventricle (extra thick myocardium wall) */}
            <g transform={`translate(${explode * 30}, ${explode * 28})`} onClick={() => onSelectPart('ventricles')}>
              <path d="M218 152 L286 152 Q290 218 232 238 L218 224 Z" fill="#b91c1c" {...hl('ventricles')} strokeWidth="6" />
              <text x="252" y="190" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700" pointerEvents="none">LV</text>
            </g>

            {/* Septum */}
            <g transform={`translate(0, ${explode * 34})`} onClick={() => onSelectPart('septum')}>
              <rect x="203" y="146" width="14" height="84" rx="6" fill="#9f1239" {...hl('septum')} />
            </g>

            {/* Valves plane */}
            <g transform={`translate(0, ${explode * 6})`} onClick={() => onSelectPart('valves')}>
              <rect x="148" y="145" width="38" height="9" rx="4" fill="#facc15" {...hl('valves')} />
              <rect x="234" y="145" width="38" height="9" rx="4" fill="#facc15" {...hl('valves')} />
            </g>
          </svg>
        );
      }}
    </PlateShell>
  );
};
