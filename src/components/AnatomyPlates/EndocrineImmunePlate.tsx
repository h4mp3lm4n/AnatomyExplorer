import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { PlateShell, type PlatePart } from './PlateShell';

const LYMPH_PARTS: PlatePart[] = [
  {
    id: 'capsule',
    label: 'Kapsel & Randsinus',
    latin: 'Capsula & Sinus subcapsularis',
    color: '#34d399',
    desc: {
      grundschule: 'Die feste Hülle um den Lymphknoten, in der die Lymphe langsam vorbeifließt.',
      matura: 'Straffe Bindegewebskapsel mit mehreren zuführenden Lymphgefäßen (Vasa afferentia).',
      uni: 'Subkapsulärsinus mit Makrophagen zur raschen Antigenfiltration aus der Afferenz.'
    }
  },
  {
    id: 'follicles',
    label: 'B-Zell-Follikel (Rinde)',
    latin: 'Folliculi lymphoidei',
    color: '#38bdf8',
    desc: {
      grundschule: 'Kleine Zimmer voller Abwehrzellen, die passende Antikörper bauen!',
      matura: 'Ort der B-Zell-Aktivierung und Keimzentrumsreaktion bei Infektionen.',
      uni: 'Somatische Hypermutation, Affinitätsreifung und Klassenwechsel (IgM → IgG/A/E).'
    }
  },
  {
    id: 'paracortex',
    label: 'T-Zell-Zone (Parakortex)',
    latin: 'Paracortex',
    color: '#c084fc',
    desc: {
      grundschule: 'Hier treffen sich T-Zellen und bekommen Fahndungsfotos von Erregern.',
      matura: 'Dicht besiedelt mit T-Lymphozyten und dendritischen Zellen.',
      uni: 'Enthält hochendotheliale Venolen (HEV) für die Lymphozyten-Rezirkulation.'
    }
  },
  {
    id: 'medulla',
    label: 'Mark & Abfluss (Hilum)',
    latin: 'Medulla & Vas efferens',
    color: '#fbbf24',
    desc: {
      grundschule: 'Die gereinigte Lymphe verlässt die Station hier wieder Richtung Blut!',
      matura: 'Markstränge voller Plasmazellen; meist ein einziges abführendes Lymphgefäß.',
      uni: 'Plasmazell-Antikörpersekretion in die Marksinus; Blutversorgung tritt am Hilum ein.'
    }
  }
];

const GLAND_PARTS: PlatePart[] = [
  {
    id: 'g-capsule',
    label: 'Drüsenkapsel',
    latin: 'Capsula',
    color: '#cbd5e1',
    desc: {
      grundschule: 'Schützt die kleine Hormonfabrik rundherum.',
      matura: 'Umgibt die Drüse und sendet gefäßführende Septen nach innen.',
      uni: 'Sichert die ausgeprägte kapilläre Sinusoidversorgung.'
    }
  },
  {
    id: 'glomerulosa',
    label: 'Äußere Rinde (Salz)',
    latin: 'Zona glomerulosa',
    color: '#fbbf24',
    desc: {
      grundschule: 'Hilft den Nieren, genau die richtige Menge Salz und Wasser zu behalten.',
      matura: 'Bildet das Mineralokortikoid Aldosteron (RAAS-gesteuert).',
      uni: 'Aldosteron induziert ENaC & Na⁺/K⁺-ATPase in Sammelrohr-Hauptzellen.'
    }
  },
  {
    id: 'fasciculata',
    label: 'Mittlere Rinde (Stress)',
    latin: 'Zona fasciculata',
    color: '#f59e0b',
    desc: {
      grundschule: 'Macht Botenstoffe für extra Energie an anstrengenden Tagen.',
      matura: 'Bildet Cortisol (Glukokortikoid) unter Steuerung von ACTH.',
      uni: 'Glukoneogenese↑, Lipolyse↑, antiinflammatorisch (NF-κB-Hemmung); Spongiozyten.'
    }
  },
  {
    id: 'medulla-adrenal',
    label: 'Nebennierenmark',
    latin: 'Medulla glandulae suprarenalis',
    color: '#ef4444',
    desc: {
      grundschule: 'Schickt blitzschnell Adrenalin los, wenn du aufgeregt bist!',
      matura: 'Chromaffine Zellen bilden Adrenalin (~80 %) und Noradrenalin (~20 %).',
      uni: 'Modifiziertes Sympathikusganglion; PNMT (Cortisol-induziert) methyliert NA → A.'
    }
  }
];

interface Props {
  level: KnowledgeLevel;
  defaultMode?: 'lymph' | 'gland';
}

export const EndocrineImmunePlate: React.FC<Props> = ({ level, defaultMode = 'lymph' }) => {
  const [mode, setMode] = useState<'lymph' | 'gland'>(defaultMode);

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
        <button type="button" className={`sim-btn ${mode === 'lymph' ? 'primary' : ''}`} onClick={() => setMode('lymph')}>
          Lymphknoten (Schnitt)
        </button>
        <button type="button" className={`sim-btn ${mode === 'gland' ? 'primary' : ''}`} onClick={() => setMode('gland')}>
          Nebenniere (Schichten)
        </button>
      </div>

      {mode === 'lymph' ? (
        <PlateShell
          title="Lymphknoten — Aufbau & Zonen-Explosion"
          subtitle={{
            grundschule: 'Ein Blick in eine Polizei-Station deines Körpers!',
            matura: 'Rindenfollikel, T-Zell-Parakortex, Mark & Zu-/Abfluss',
            uni: 'Nodus lymphoideus: B-/T-Kompartimentierung & Sinus'
          }}
          level={level}
          parts={LYMPH_PARTS}
        >
          {({ explode, selectedPartId, onSelectPart }) => {
            const hl = (id: string) => ({
              stroke: selectedPartId === id ? '#facc15' : '#064e3b',
              strokeWidth: selectedPartId === id ? 2.8 : 1.5,
              cursor: 'pointer'
            });
            return (
              <svg viewBox="0 0 420 250" aria-label="Lymphknoten Querschnitt">
                <g transform={`translate(${-explode * 20}, 0)`} onClick={() => onSelectPart('capsule')}>
                  <path d="M210 38 C116 38 102 124 102 126 C102 184 140 218 210 218 C256 218 282 182 282 148 C272 134 272 118 282 104 C282 72 256 38 210 38 Z" fill="#10b981" fillOpacity="0.32" {...hl('capsule')} />
                  {/* Vasa afferentia */}
                  <line x1="60" y1="90" x2="112" y2="106" stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
                  <line x1="60" y1="158" x2="112" y2="146" stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
                </g>
                <g transform={`translate(${-explode * 8}, 0)`} onClick={() => onSelectPart('paracortex')}>
                  <ellipse cx="196" cy="128" rx="68" ry="62" fill="#c084fc" fillOpacity="0.36" {...hl('paracortex')} />
                </g>
                <g transform={`translate(${-explode * 24}, ${-explode * 12})`} onClick={() => onSelectPart('follicles')}>
                  {[[148, 92], [174, 70], [144, 152], [178, 180]].map(([fx, fy], i) => (
                    <circle key={i} cx={fx} cy={fy} r="17" fill="#38bdf8" fillOpacity="0.82" {...hl('follicles')} />
                  ))}
                </g>
                <g transform={`translate(${explode * 30}, 0)`} onClick={() => onSelectPart('medulla')}>
                  <rect x="206" y="106" width="52" height="44" rx="14" fill="#fbbf24" fillOpacity="0.8" {...hl('medulla')} />
                  <line x1="258" y1="128" x2="346" y2="128" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
                </g>
              </svg>
            );
          }}
        </PlateShell>
      ) : (
        <PlateShell
          title="Nebenniere — Rinden- & Mark-Explosion"
          subtitle={{
            grundschule: 'Schäle die Schichten ab bis zum Adrenalin-Kern!',
            matura: 'Zona glomerulosa, fasciculata & Nebennierenmark',
            uni: 'Steroidogenese-Zonen (GFR) & chromaffine Zellen'
          }}
          level={level}
          parts={GLAND_PARTS}
        >
          {({ explode, selectedPartId, onSelectPart }) => {
            const hl = (id: string) => ({
              stroke: selectedPartId === id ? '#facc15' : '#451a03',
              strokeWidth: selectedPartId === id ? 2.8 : 1.4,
              cursor: 'pointer'
            });
            return (
              <svg viewBox="0 0 420 250" aria-label="Nebenniere Schichten Explosion">
                <g transform={`translate(${-explode * 36}, 0)`} onClick={() => onSelectPart('g-capsule')}>
                  <ellipse cx="210" cy="126" rx="112" ry="74" fill="#cbd5e1" fillOpacity="0.3" {...hl('g-capsule')} />
                </g>
                <g transform={`translate(${-explode * 16}, 0)`} onClick={() => onSelectPart('glomerulosa')}>
                  <ellipse cx="210" cy="126" rx="92" ry="58" fill="#fbbf24" fillOpacity="0.68" {...hl('glomerulosa')} />
                </g>
                <g transform={`translate(${explode * 10}, 0)`} onClick={() => onSelectPart('fasciculata')}>
                  <ellipse cx="210" cy="126" rx="68" ry="42" fill="#f59e0b" fillOpacity="0.88" {...hl('fasciculata')} />
                </g>
                <g transform={`translate(${explode * 32}, 0)`} onClick={() => onSelectPart('medulla-adrenal')}>
                  <ellipse cx="210" cy="126" rx="40" ry="22" fill="#dc2626" {...hl('medulla-adrenal')} />
                  <text x="210" y="130" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700" pointerEvents="none">Mark</text>
                </g>
              </svg>
            );
          }}
        </PlateShell>
      )}
    </div>
  );
};
