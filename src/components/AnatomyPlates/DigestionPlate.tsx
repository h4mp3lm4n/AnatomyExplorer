import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { PlateShell, type PlatePart } from './PlateShell';

const PARTS: PlatePart[] = [
  {
    id: 'esophagus',
    label: 'Speiseröhre',
    latin: 'Oesophagus',
    color: '#c4745c',
    desc: {
      grundschule: 'Der Muskelschlauch schiebt dein Essen in Wellen bis in den Magen.',
      matura: 'Ca. 25 cm langer Schlauch mit Peristaltik und unterem Sphinkter gegen Reflux.',
      uni: 'Plattenepithel → Z-Linie; Auerbach-Plexus (NO/VIP) steuert Sphinkter-Relaxation.'
    }
  },
  {
    id: 'stomach',
    label: 'Magen (mit Falten)',
    latin: 'Gaster (Plicae gastricae)',
    color: '#d97757',
    desc: {
      grundschule: 'Knetet alles zu Brei und macht Keime mit starker Magensäure unschädlich.',
      matura: 'Belegzellen (HCl, Intrinsic Factor), Hauptzellen (Pepsinogen), Nebenzellen (Schutzschleim).',
      uni: 'Drei Muskelschichten; H⁺/K⁺-ATPase, Gastrin/Histamin (H₂)/ACh (M₃) und Schleim-HCO₃⁻-Barriere.'
    }
  },
  {
    id: 'liver',
    label: 'Leber',
    latin: 'Hepar',
    color: '#9b3a29',
    desc: {
      grundschule: 'Die große rote Fabrik rechts im Bauch – entgiftet, speichert und macht Galle.',
      matura: 'Größte Stoffwechselzentrale (~1,5 kg) mit doppelter Blutversorgung (A. hepatica + Pfortader).',
      uni: '8 Couinaud-Segmente, Glisson-Trias, Sinusoide, Kupffer- & Ito-Zellen, CYP450-Biotransformation.'
    }
  },
  {
    id: 'gallbladder',
    label: 'Gallenblase & Gang',
    latin: 'Vesica biliaris & Ductus choledochus',
    color: '#22a559',
    desc: {
      grundschule: 'Hebt die Galle auf und spritzt sie wie Spülmittel auf fettiges Essen.',
      matura: 'Dickt Galle bis 10-fach ein; CCK löst die Entleerung über die Papilla Vateri aus.',
      uni: 'Ductus cysticus im Calot-Dreieck; Gallensäuren im enterohepatischen Kreislauf.'
    }
  },
  {
    id: 'pancreas',
    label: 'Bauchspeicheldrüse',
    latin: 'Pancreas',
    color: '#e5b869',
    desc: {
      grundschule: 'Schickt Verdauungs-Helfer in den Darm UND regelt mit Insulin deinen Blutzucker.',
      matura: 'Exokrin (HCO₃⁻, Amylase, Lipase, Proteasen) und endokrin (Insulin & Glukagon).',
      uni: 'Zentroazinäre Zellen (HCO₃⁻), seröse Azini (Zymogene) und Langerhans-Inseln (β/α/δ-Zellen).'
    }
  },
  {
    id: 'small-int',
    label: 'Dünndarm (Zotten)',
    latin: 'Intestinum tenue',
    color: '#e09a73',
    desc: {
      grundschule: 'Ein langer Schlauch voller kleiner Finger, die deine Energie aufsaugen.',
      matura: 'Duodenum, Jejunum, Ileum; Falten + Zotten + Mikrovilli vergrößern die Fläche auf ~30–40 m².',
      uni: 'SGLT1/GLUT2, PEPT1, Chylomikronen; Brunner-Drüsen (Duodenum) und Peyer-Plaques (Ileum).'
    }
  },
  {
    id: 'colon',
    label: 'Dickdarm & Appendix',
    latin: 'Intestinum crassum',
    color: '#b8764b',
    desc: {
      grundschule: 'Spart das Wasser aus dem Essen und beherbergt Milliarden Helfer-Bakterien!',
      matura: 'Haustren, Tänien, Wasser-/Elektrolytresorption und Fermentation durch das Mikrobiom.',
      uni: 'Zottenfreie tiefe Krypten, ENaC (aldosteronabhängig), Butyrat für Kolonozyten.'
    }
  }
];

export const DigestionPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <PlateShell
      title="Verdauungssystem — Organ-Explosion"
      subtitle={{
        grundschule: 'Ziehe alle Bauch-Organe auseinander und schau, wer zusammenarbeitet!',
        matura: 'Ober- und Unterbauchorgane, Gallen- & Pankreasgang im Zusammenhang',
        uni: 'Systema digestorium: topografische Beziehungen & Ausführungsgänge'
      }}
      level={level}
      parts={PARTS}
    >
      {({ explode, selectedPartId, onSelectPart }) => {
        const hl = (id: string, fallbackStroke = '#3e1e12', fallbackWidth = 1.3) => ({
          stroke: selectedPartId === id ? '#facc15' : fallbackStroke,
          strokeWidth: selectedPartId === id ? 2.8 : fallbackWidth,
          cursor: 'pointer'
        });

        return (
          <svg viewBox="0 0 420 280" aria-label="Verdauungssystem Explosionsmodell">
            <defs>
              <radialGradient id="plateLiverGrad" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#b85038" />
                <stop offset="60%" stopColor="#7c2d1f" />
                <stop offset="100%" stopColor="#4a1811" />
              </radialGradient>
              <radialGradient id="plateStomachGrad" cx="35%" cy="35%" r="68%">
                <stop offset="0%" stopColor="#f3b08e" />
                <stop offset="60%" stopColor="#c46b4b" />
                <stop offset="100%" stopColor="#7f3822" />
              </radialGradient>
            </defs>

            {/* Esophagus */}
            <g transform={`translate(0, ${-explode * 26})`} onClick={() => onSelectPart('esophagus')}>
              <rect x="216" y="18" width="14" height="58" rx="6" fill="#c4745c" {...hl('esophagus')} />
            </g>

            {/* Liver */}
            <g transform={`translate(${-explode * 48}, ${-explode * 18})`} onClick={() => onSelectPart('liver')}>
              <path d="M108 66 Q164 52 204 72 Q196 108 134 128 Q102 106 108 66 Z" fill="url(#plateLiverGrad)" {...hl('liver')} />
              <line x1="168" y1="62" x2="160" y2="114" stroke="#f5d0c5" strokeWidth="1.8" opacity="0.6" pointerEvents="none" />
              <text x="144" y="92" textAnchor="middle" fill="#fee2e2" fontSize="8" fontWeight="800" pointerEvents="none">Leber</text>
            </g>

            {/* Gallbladder */}
            <g transform={`translate(${-explode * 30}, ${explode * 6})`} onClick={() => onSelectPart('gallbladder')}>
              <ellipse cx="166" cy="126" rx="9" ry="15" fill="#22a559" {...hl('gallbladder')} />
              <path d="M172 134 L198 156" fill="none" stroke="#16a34a" strokeWidth="3.2" pointerEvents="none" />
              <text x="128" y="138" textAnchor="end" fill="#4ade80" fontSize="7.2" fontWeight="700">Gallenblase</text>
            </g>

            {/* Stomach */}
            <g transform={`translate(${explode * 40}, ${-explode * 16})`} onClick={() => onSelectPart('stomach')}>
              <path d="M222 72 C272 62 300 94 282 132 C264 156 218 152 208 128 C230 120 238 92 222 72 Z" fill="url(#plateStomachGrad)" {...hl('stomach')} />
              <text x="256" y="114" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="800" pointerEvents="none">Magen</text>
            </g>

            {/* Pancreas */}
            <g transform={`translate(${explode * 10}, ${explode * 4})`} onClick={() => onSelectPart('pancreas')}>
              <path d="M188 144 Q228 130 274 140 Q270 156 226 154 Q188 158 188 144 Z" fill="#e5b869" {...hl('pancreas')} />
              <line x1="194" y1="147" x2="266" y2="145" stroke="#fef3c7" strokeWidth="1.6" strokeDasharray="3 2" pointerEvents="none" />
              <text x="298" y="150" fill="#fbbf24" fontSize="7.2" fontWeight="700">Pankreas</text>
            </g>

            {/* Large intestine (haustrated frame) */}
            <g transform={`translate(0, ${explode * 28})`} onClick={() => onSelectPart('colon')}>
              <path
                d="M126 236 L126 178 Q126 160 152 164 Q210 172 268 164 Q294 160 294 178 L294 226 Q294 242 256 244 L210 258"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                {...hl('colon', '#b8764b', 22)}
              />
              {/* Appendix */}
              <path d="M126 236 Q116 250 124 258" fill="none" stroke="#a3623a" strokeWidth="7" strokeLinecap="round" pointerEvents="none" />
            </g>

            {/* Small intestine (coiled inside) */}
            <g transform={`translate(0, ${explode * 16})`} onClick={() => onSelectPart('small-int')}>
              <path
                d="M156 188 Q210 176 264 190 Q210 202 156 208 Q210 220 264 224 Q210 238 156 236"
                fill="none"
                strokeLinecap="round"
                {...hl('small-int', '#e09a73', 13)}
              />
            </g>
          </svg>
        );
      }}
    </PlateShell>
  );
};
