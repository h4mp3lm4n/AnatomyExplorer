import React, { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

const STEPS = [
  {
    title: 'Eindringling entdeckt',
    desc: {
      grundschule: 'Freche Bakterien oder Viren schlüpfen durch einen Kratzer hinein!',
      matura: 'Pathogene dringen ein und tragen fremde Oberflächenmerkmale (Antigene).',
      uni: 'PAMPs auf Pathogenen binden an PRRs (z. B. Toll-like-Rezeptoren) lokaler Immunzellen.'
    }
  },
  {
    title: 'Fresszelle (Makrophage)',
    desc: {
      grundschule: 'Eine hungrige Fresszelle schnappt sich den Erreger und zeigt sein Foto weiter!',
      matura: 'Makrophagen phagozytieren den Erreger und präsentieren Antigenbruchstücke auf MHC.',
      uni: 'Phagozytose, lysosomaler Abbau und Antigenpräsentation über MHC-II an naive CD4⁺-T-Zellen.'
    }
  },
  {
    title: 'T- & B-Zellen wachen auf',
    desc: {
      grundschule: 'Die klugen Abwehr-Helfer holen Verstärkung und bauen passende Antikörper.',
      matura: 'T-Helferzellen aktivieren B-Lymphozyten, die sich zu Plasmazellen vermehren.',
      uni: 'Kostimulation (CD28/B7) & Zytokine induzieren klonale Selektion und Keimzentrumsreaktion.'
    }
  },
  {
    title: 'Antikörper neutralisieren!',
    desc: {
      grundschule: 'Die Y-förmigen Fänger kleben alle Erreger fest – der Körper hat gewonnen!',
      matura: 'Antikörper (Immunglobuline) neutralisieren und markieren Erreger für den Abbau.',
      uni: 'Opsonisierung, Komplementaktivierung (C1q/MAC) und Gedächtniszellbildung (Langzeitschutz).'
    }
  }
];

export const ImmuneAnimation: React.FC<Props> = ({ level }) => {
  const [step, setStep] = useState(0);

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>Immunabwehr in Aktion</h4>
          <span>Phase {step + 1} / 4: <strong>{STEPS[step].title}</strong></span>
        </div>
        <button className="sim-btn primary" type="button" onClick={() => setStep((s) => (s + 1) % 4)}>
          <ShieldAlert size={14} /> {step === 3 ? 'Neu starten' : 'Nächster Schritt'}
        </button>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 360 176" aria-label="Immunabwehr Animation">
          {/* Pathogen */}
          <g transform={`translate(${step === 1 ? 156 : 74}, 88)`} style={{ transition: 'transform 0.45s ease' }}>
            <circle cx="0" cy="0" r="22" fill="#ef4444" fillOpacity={step === 3 ? 0.35 : 0.78} stroke="#fca5a5" strokeWidth="2.5" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <line key={deg} x1={Math.cos((deg * Math.PI) / 180) * 20} y1={Math.sin((deg * Math.PI) / 180) * 20} x2={Math.cos((deg * Math.PI) / 180) * 29} y2={Math.sin((deg * Math.PI) / 180) * 29} stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" />
            ))}
            <text x="0" y="4" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700">Erreger</text>
          </g>

          {/* Macrophage */}
          <g transform={`translate(${step >= 1 ? 168 : 196}, 88)`} opacity={step >= 1 ? 1 : 0.35} style={{ transition: 'all 0.45s ease' }}>
            <circle cx="0" cy="0" r="34" fill="#34d399" fillOpacity="0.24" stroke="#34d399" strokeWidth="2.5" />
            <text x="0" y="48" textAnchor="middle" fill="#34d399" fontSize="8.5" fontWeight="700">Makrophage</text>
          </g>

          {/* T & B cell */}
          <g transform="translate(278, 56)" opacity={step >= 2 ? 1 : 0.25} style={{ transition: 'opacity 0.4s ease' }}>
            <circle cx="0" cy="0" r="22" fill="#c084fc" fillOpacity="0.3" stroke="#c084fc" strokeWidth="2.2" />
            <text x="0" y="3" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700">T-Zelle</text>
          </g>
          <g transform="translate(278, 122)" opacity={step >= 2 ? 1 : 0.25} style={{ transition: 'opacity 0.4s ease' }}>
            <circle cx="0" cy="0" r="22" fill="#38bdf8" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="2.2" />
            <text x="0" y="3" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700">B-Zelle</text>
          </g>

          {/* Y-shaped Antibodies when step === 3 */}
          {step === 3 && (
            <g stroke="#facc15" strokeWidth="3.2" fill="none" strokeLinecap="round">
              <path d="M44 62 L52 70 L60 62 M52 70 L52 79" />
              <path d="M100 62 L92 70 L84 62 M92 70 L92 79" />
              <path d="M74 128 L74 118 M74 118 L66 110 M74 118 L82 110" />
            </g>
          )}
        </svg>
      </div>

      <div className="sim-controls" style={{ justifyContent: 'space-between' }}>
        {STEPS.map((st, idx) => (
          <button key={st.title} type="button" className={`sim-btn ${idx === step ? 'primary' : ''}`} style={{ padding: '4px 8px', fontSize: '0.72rem' }} onClick={() => setStep(idx)}>
            {idx + 1}. {st.title.split(' ')[0]}
          </button>
        ))}
      </div>

      <div className="sim-note">
        <strong>{STEPS[step].title}:</strong> {STEPS[step].desc[level]}
      </div>
    </div>
  );
};
