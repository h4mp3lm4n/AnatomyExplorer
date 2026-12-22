import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

const STATIONS = [
  {
    id: 'mund',
    label: 'Mund',
    x: 42,
    y: 44,
    text: {
      grundschule: 'Die Zähne mahlen das Essen klein, Speichel macht es rutschig.',
      matura: 'Mechanische Zerkleinerung + α-Amylase spaltet Stärke in Maltose (pH ~7).',
      uni: 'Kauen, Muzin-Bolusbildung, α-Amylase (1,4-α-glukosidisch), Lysozym & sIgA.'
    }
  },
  {
    id: 'speiseroehre',
    label: 'Speiseröhre',
    x: 100,
    y: 78,
    text: {
      grundschule: 'Muskelwellen schieben den Bissen in wenigen Sekunden nach unten.',
      matura: 'Propulsive Peristaltik (4–8 s) befördert den Bolus zum unteren Sphinkter.',
      uni: 'Plattenepithel, oberes Drittel quergestreift, unteres glatt; NO/VIP-vermittelte UÖS-Relaxation.'
    }
  },
  {
    id: 'magen',
    label: 'Magen',
    x: 158,
    y: 120,
    text: {
      grundschule: 'Saurer Magensaft knetet alles zu Brei und schützt vor Bazillen.',
      matura: 'HCl (pH 1,5–2) denaturiert Proteine; Pepsin startet Eiweißspaltung; Intrinsic Factor.',
      uni: 'Parietalzellen (H⁺/K⁺-ATPase), Hauptzellen (Pepsinogen), Gastrin/Histamin (H₂)/ACh (M₃).'
    }
  },
  {
    id: 'leber-pankreas',
    label: 'Leber / Pankreas',
    x: 214,
    y: 88,
    text: {
      grundschule: 'Leber liefert Galle gegen Fett, Bauchspeicheldrüse schickt Verdauungs-Helfer!',
      matura: 'Galle emulgiert Fette; Pankreas neutralisiert Säure (HCO₃⁻) und liefert Lipase, Amylase & Proteasen.',
      uni: 'Sekretin (HCO₃⁻), CCK (Gallenblase + Azini); Mizellenbildung & Enteropeptidase-Aktivierung.'
    }
  },
  {
    id: 'duenndarm',
    label: 'Dünndarm',
    x: 268,
    y: 138,
    text: {
      grundschule: 'Millionen winziger Darmzotten saugen alle guten Nährstoffe ins Blut auf!',
      matura: 'Hauptort der Resorption (~90 %) über Falten, Zotten & Mikrovilli (~30–40 m²).',
      uni: 'SGLT1/GLUT2 (Zucker), PEPT1 (Peptide), Chylomikronen (Lymphe); Brunner-Drüsen & Peyer-Plaques.'
    }
  },
  {
    id: 'dickdarm',
    label: 'Dickdarm',
    x: 320,
    y: 100,
    text: {
      grundschule: 'Spart das letzte Wasser und füttert deine Milliarden lieben Darmbakterien.',
      matura: 'Wasser-/Elektrolytresorption; Mikrobiom fermentiert Ballaststoffe & bildet Vitamin K.',
      uni: 'ENaC-gesteuerte Na⁺-Resorption (Aldosteron), Butyrat für Kolonozyten, zottenfreie tiefe Krypten.'
    }
  }
];

export const DigestionAnimation: React.FC<Props> = ({ level }) => {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % STATIONS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [auto]);

  const active = STATIONS[index];

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>Reise der Nahrung durch den Körper</h4>
          <span>Station {index + 1} / {STATIONS.length}: <strong>{active.label}</strong></span>
        </div>
        <button className="sim-btn primary" type="button" onClick={() => setAuto((a) => !a)}>
          {auto ? <Pause size={14} /> : <Play size={14} />}
          {auto ? 'Pause' : 'Weiter'}
        </button>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 360 176" aria-label="Verdauungsreise Animation">
          <path
            d="M42 44 L100 78 L158 120 L214 88 L268 138 L320 100"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M42 44 L100 78 L158 120 L214 88 L268 138 L320 100"
            fill="none"
            stroke="#fb923c"
            strokeWidth="4"
            strokeDasharray="6 10"
            className={auto ? 'flow-line' : ''}
          />

          {STATIONS.map((s, idx) => {
            const isActive = idx === index;
            return (
              <g
                key={s.id}
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  setAuto(false);
                  setIndex(idx);
                }}
              >
                {isActive && <circle cx={s.x} cy={s.y} r="19" fill="#fb923c" opacity="0.28" className="hotspot-pulse" />}
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={isActive ? 13 : 9}
                  fill={isActive ? '#fb923c' : idx < index ? '#f59e0b' : 'var(--bg-panel)'}
                  stroke={isActive ? '#ffedd5' : '#fb923c'}
                  strokeWidth="2.5"
                />
                <text x={s.x} y={s.y + 4} textAnchor="middle" fill={isActive ? '#0f172a' : 'var(--text-primary)'} fontSize="8.5" fontWeight="800">
                  {idx + 1}
                </text>
                <text x={s.x} y={s.y - 18} textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontWeight="700">
                  {s.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="sim-controls" style={{ justifyContent: 'space-between' }}>
        {STATIONS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            className={`sim-btn ${idx === index ? 'primary' : ''}`}
            style={{ padding: '4px 8px', fontSize: '0.71rem' }}
            onClick={() => {
              setAuto(false);
              setIndex(idx);
            }}
          >
            {idx + 1}. {s.label}
          </button>
        ))}
      </div>

      <div className="sim-note">
        <strong>{active.label}:</strong> {active.text[level]}
      </div>
    </div>
  );
};
