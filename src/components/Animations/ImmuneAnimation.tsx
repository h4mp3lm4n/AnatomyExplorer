import React, { useState } from 'react';
import { Bug, ShieldAlert, Sparkles } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
  organId?: string;
}

type PathogenMode = 'bacterial' | 'viral';

interface DefenseStep {
  title: string;
  badge: string;
  desc: Record<KnowledgeLevel, string>;
}

const BACTERIAL_STEPS: DefenseStep[] = [
  {
    title: 'Extrazelluläre Invasion',
    badge: 'Außen zwischen Zellen',
    desc: {
      grundschule: 'Bakterien schwimmen draußen zwischen deinen Körperzellen und wollen sich schnell teilen.',
      matura: 'Bakterien dringen über Haut/Schleimhaut ein und vermehren sich überwiegend extrazellulär.',
      uni: 'Bakterielle PAMPs (LPS, Lipoteichonsäure, Flagellin) binden an TLR2/4/5 und aktivieren NF-κB.'
    }
  },
  {
    title: 'Komplement & Neutrophile',
    badge: 'Sofort-Abwehr',
    desc: {
      grundschule: 'Winzige Markier-Proteine kleben sich ans Bakterium, und schnelle Neutrophile eilen heran!',
      matura: 'Das Komplementsystem (C3b) opsonisiert die Erreger; Neutrophile wandern per Chemotaxis ein.',
      uni: 'Komplement (C3b-Opsonisierung, C3a/C5a-Chemotaxis, MAC C5b–C9), CXCL8-Rekrutierung, Phagozytose & NETosis.'
    }
  },
  {
    title: 'Makrophage & MHC-II → CD4⁺',
    badge: 'Aktivierung',
    desc: {
      grundschule: 'Die große Fresszelle verdaut das Bakterium und zeigt sein „Fahndungsfoto“ der Helferzelle.',
      matura: 'Makrophagen phagozytieren das Bakterium und präsentieren Antigene über MHC-II an CD4⁺-T-Helferzellen.',
      uni: 'Phagolysosomale Prozessierung → MHC-II-Präsentation → CD4⁺-Tfh-/TH17-Aktivierung & B-Zell-Kostimulation.'
    }
  },
  {
    title: 'Antikörper & Gedächtnis',
    badge: 'Langzeitschutz',
    desc: {
      grundschule: 'Y-förmige Antikörper kleben die Bakterien fest zusammen – sie sind leicht einzufangen!',
      matura: 'Plasmazellen bilden IgM/IgG/IgA zur Opsonisierung, Neutralisierung und Gedächtnisbildung.',
      uni: 'Keimzentrumsreaktion, Affinitätsreifung, Klassenwechsel (IgG/IgA) und langlebige Gedächtnis-B-Zellen.'
    }
  }
];

const VIRAL_STEPS: DefenseStep[] = [
  {
    title: 'Intrazellulärer Befall',
    badge: 'In der Wirtszelle',
    desc: {
      grundschule: 'Das winzige Virus schlüpft IN eine Körperzelle hinein, um sich dort zu verstecken.',
      matura: 'Viren kapern die Zellmaschinerie als obligat intrazelluläre Parasiten zur Vermehrung.',
      uni: 'Virale RNA/DNA aktiviert endosomale TLRs (3/7/8/9) sowie zytosolische Sensoren (RIG-I, MDA5, cGAS-STING).'
    }
  },
  {
    title: 'Interferon-Alarm & NK-Zellen',
    badge: 'Früher Schutz',
    desc: {
      grundschule: 'Die Zelle schickt Alarm-Boten an ihre Nachbarn, und NK-Zellen spüren getarnte Zellen auf!',
      matura: 'Interferone (α/β) warnen gesunde Nachbarzellen; NK-Zellen erkennen fehlendes MHC-I.',
      uni: 'IRF3/7 → IFN-α/β → JAK-STAT → ISGs (PKR, RNase L); NK-Aktivierung durch „Missing-self“ (MHC-I↓).'
    }
  },
  {
    title: 'MHC-I-Präsentation → CD8⁺',
    badge: 'Ziel-Erkennung',
    desc: {
      grundschule: 'Die befallene Zelle hängt ein Virus-Schild nach außen – die Killer-T-Zelle erkennt es sofort!',
      matura: 'Viruspeptide erscheinen auf MHC-I-Molekülen und aktivieren zytotoxische CD8⁺-T-Zellen.',
      uni: 'Proteasomaler Abbau → TAP → MHC-I-Beladung; Kreuzpräsentation (cDC1) primet naive CD8⁺-T-Zellen.'
    }
  },
  {
    title: 'Zell-Abschaltung & Neutralisation',
    badge: 'Vollständige Abwehr',
    desc: {
      grundschule: 'Killerzellen schalten die befallene Zelle sauber ab; Antikörper blockieren freie Viren!',
      matura: 'CD8⁺-T-Zellen lösen Apoptose (Perforin/Granzyme) aus; neutralisierende Antikörper blockieren freie Viren.',
      uni: 'Perforin/Granzym-B- & FasL-induzierte Apoptose + neutralisierende IgG/sIgA + CD8⁺-Gedächtniszellen.'
    }
  }
];

export const ImmuneAnimation: React.FC<Props> = ({ level }) => {
  const [mode, setMode] = useState<PathogenMode>('bacterial');
  const [step, setStep] = useState(0);

  const steps = mode === 'bacterial' ? BACTERIAL_STEPS : VIRAL_STEPS;
  const active = steps[step];
  const accent = mode === 'bacterial' ? '#34d399' : '#38bdf8';

  const handleMode = (next: PathogenMode) => {
    setMode(next);
    setStep(0);
  };

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>
            {mode === 'bacterial' ? 'Bakterielle Infektion (extrazellulär)' : 'Virale Infektion (intrazellulär)'}
          </h4>
          <span>
            Phase {step + 1} / 4 · <strong>{active.title}</strong> ({active.badge})
          </span>
        </div>
        <button className="sim-btn primary" type="button" onClick={() => setStep((s) => (s + 1) % 4)}>
          <ShieldAlert size={14} /> {step === 3 ? 'Neu starten' : 'Weiter'}
        </button>
      </div>

      {/* Mode toggle */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap' }}>
        <button
          type="button"
          className={`sim-btn ${mode === 'bacterial' ? 'primary' : ''}`}
          style={{ flex: 1, justifyContent: 'center' }}
          onClick={() => handleMode('bacterial')}
        >
          <Bug size={14} /> Bakterielle Infektion
        </button>
        <button
          type="button"
          className={`sim-btn ${mode === 'viral' ? 'primary' : ''}`}
          style={{ flex: 1, justifyContent: 'center' }}
          onClick={() => handleMode('viral')}
        >
          <Sparkles size={14} /> Virale Infektion
        </button>
      </div>

      <div className="sim-stage">
        {mode === 'bacterial' ? (
          <svg viewBox="0 0 380 186" aria-label="Bakterielle Immunabwehr Animation">
            <defs>
              <radialGradient id="bactBody" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#ea580c" />
              </radialGradient>
              <radialGradient id="macBody" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.28" />
              </radialGradient>
            </defs>

            <rect x="6" y="6" width="368" height="174" rx="12" fill="rgba(52,211,153,0.06)" stroke="rgba(52,211,153,0.22)" />
            <text x="16" y="22" fill="var(--text-muted)" fontSize="8.2" fontWeight="700">EXTRAZELLULÄRRAUM (Gewebe / Blut)</text>

            <g stroke="#34d399" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.45">
              <line x1="100" y1="96" x2="146" y2="96" />
              <line x1="210" y1="96" x2="262" y2="66" />
              <line x1="262" y1="66" x2="296" y2="122" />
            </g>

            {/* Bacterium */}
            <g transform={`translate(${step >= 2 ? 156 : 74}, 96)`} style={{ transition: 'transform 0.5s ease' }}>
              <path d="M-26 -4 Q-36 -10 -40 -2 M-26 4 Q-36 10 -38 14" stroke="#fb923c" strokeWidth="2" fill="none" strokeLinecap="round" />
              <rect x="-24" y="-12" width="48" height="24" rx="12" fill="url(#bactBody)" opacity={step === 3 ? 0.5 : 1} stroke="#fed7aa" strokeWidth="1.8" />
              <text x="0" y="3" textAnchor="middle" fill="#431407" fontSize="7.8" fontWeight="800">Bakterium</text>
              {step >= 1 && (
                <g fill="#facc15">
                  <circle cx="-14" cy="-16" r="4" />
                  <circle cx="0" cy="-18" r="4" />
                  <circle cx="14" cy="-16" r="4" />
                  <text x="0" y="-25" textAnchor="middle" fill="#facc15" fontSize="7.5" fontWeight="700">C3b</text>
                </g>
              )}
              {step === 3 && (
                <g stroke="#38bdf8" strokeWidth="2.8" fill="none" strokeLinecap="round">
                  <path d="M-28 22 L-22 14 L-16 22 M-22 22 L-22 30" />
                  <path d="M16 22 L22 14 L28 22 M22 22 L22 30" />
                  <path d="M0 -30 L0 -22 M0 -22 L-6 -15 M0 -22 L6 -15" />
                </g>
              )}
            </g>

            {/* Neutrophil / Macrophage */}
            <g transform={`translate(${step === 1 ? 124 : 176}, 96)`} opacity={step >= 1 ? 1 : 0.35} style={{ transition: 'all 0.5s ease' }}>
              <path
                d="M-32 -8 C-34 -28 -10 -34 6 -28 C26 -24 36 -8 30 12 C24 32 0 36 -18 28 C-32 22 -30 6 -32 -8 Z"
                fill="url(#macBody)"
                stroke="#34d399"
                strokeWidth="2.2"
              />
              <circle cx="6" cy="-6" r="7" fill="#065f46" opacity="0.6" />
              <text x="0" y="46" textAnchor="middle" fill="#34d399" fontSize="8" fontWeight="700">
                {step === 1 ? 'Neutrophil' : 'Makrophage'}
              </text>
            </g>

            {/* CD4+ T-Helper */}
            <g transform="translate(278, 56)" opacity={step >= 2 ? 1 : 0.25} style={{ transition: 'opacity 0.4s ease' }}>
              <circle cx="0" cy="0" r="22" fill="#c084fc" fillOpacity="0.32" stroke="#c084fc" strokeWidth="2.2" />
              <text x="0" y="0" textAnchor="middle" fill="#fff" fontSize="7.8" fontWeight="800">CD4⁺</text>
              <text x="0" y="9" textAnchor="middle" fill="#e9d5ff" fontSize="6.6">T-Helfer</text>
              {step >= 2 && <text x="-38" y="-8" fill="#c084fc" fontSize="6.8" fontWeight="700">MHC-II</text>}
            </g>

            {/* B-Cell / Plasma cell */}
            <g transform="translate(306, 128)" opacity={step >= 2 ? 1 : 0.25} style={{ transition: 'opacity 0.4s ease' }}>
              <circle cx="0" cy="0" r="24" fill="#38bdf8" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="2.2" />
              <text x="0" y="0" textAnchor="middle" fill="#fff" fontSize="7.6" fontWeight="800">
                {step === 3 ? 'Plasmazelle' : 'B-Zelle'}
              </text>
              <text x="0" y="9" textAnchor="middle" fill="#bae6fd" fontSize="6.6">
                {step === 3 ? 'IgG / IgA' : 'aktiviert'}
              </text>
            </g>
          </svg>
        ) : (
          <svg viewBox="0 0 380 186" aria-label="Virale Immunabwehr Animation">
            <defs>
              <radialGradient id="hostCell" cx="40%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#1e3a5f" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
            </defs>

            <rect x="6" y="6" width="368" height="174" rx="12" fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.22)" />
            <text x="16" y="22" fill="var(--text-muted)" fontSize="8.2" fontWeight="700">INTRAZELLULÄR (Wirtszelle &amp; Nachbarzellen)</text>

            <g transform="translate(110, 100)">
              <circle
                cx="0"
                cy="0"
                r="46"
                fill="url(#hostCell)"
                stroke={step === 3 ? '#f43f5e' : '#38bdf8'}
                strokeWidth={step === 3 ? 2.5 : 2}
                strokeDasharray={step === 3 ? '6 4' : 'none'}
                opacity={step === 3 ? 0.55 : 1}
              />
              <circle cx="-12" cy="8" r="14" fill="#334155" stroke="#64748b" strokeWidth="1.2" />
              <text x="0" y="59" textAnchor="middle" fill={step === 3 ? '#fb7185' : '#7dd3fc'} fontSize="8" fontWeight="700">
                {step === 3 ? 'Apoptose (gestoppt)' : 'Befallene Zelle'}
              </text>

              <g fill="#f43f5e" stroke="#fecdd3" strokeWidth="1">
                <circle cx="14" cy="-12" r="7" />
                <circle cx="20" cy="14" r="6" />
                {step >= 1 && <circle cx="-2" cy="-22" r="5" />}
              </g>

              {step >= 2 && (
                <g transform="translate(46, -12)">
                  <rect x="-2" y="-8" width="16" height="10" rx="3" fill="#facc15" />
                  <circle cx="14" cy="-3" r="4" fill="#f43f5e" />
                  <text x="10" y="-12" textAnchor="middle" fill="#facc15" fontSize="7" fontWeight="800">MHC-I</text>
                </g>
              )}
            </g>

            {step >= 1 && (
              <g>
                <path d="M132 56 Q168 38 206 50" fill="none" stroke="#c084fc" strokeWidth="2.2" strokeDasharray="4 3" />
                <text x="168" y="39" textAnchor="middle" fill="#c084fc" fontSize="7.4" fontWeight="700">IFN-α/β Alarm</text>
              </g>
            )}

            <g transform="translate(232, 54)" opacity={step >= 1 ? 1 : 0.3}>
              <circle cx="0" cy="0" r="24" fill="#0f766e" fillOpacity="0.32" stroke="#2dd4bf" strokeWidth="2" />
              <text x="0" y="-1" textAnchor="middle" fill="#99f6e4" fontSize="7.2" fontWeight="700">Nachbar</text>
              <text x="0" y="9" textAnchor="middle" fill="#5eead4" fontSize="6.5">geschützt</text>
            </g>

            <g transform="translate(216, 136)" opacity={step >= 1 ? 1 : 0.25}>
              <circle cx="0" cy="0" r="22" fill="#f59e0b" fillOpacity="0.28" stroke="#fbbf24" strokeWidth="2" />
              <text x="0" y="0" textAnchor="middle" fill="#fef08a" fontSize="7.6" fontWeight="800">NK-Zelle</text>
              <text x="0" y="9" textAnchor="middle" fill="#fde68a" fontSize="6.2">Missing-self</text>
            </g>

            <g transform={`translate(${step === 3 ? 176 : 312}, 102)`} opacity={step >= 2 ? 1 : 0.25} style={{ transition: 'all 0.55s ease' }}>
              <circle cx="0" cy="0" r="27" fill="#ef4444" fillOpacity="0.3" stroke="#fb7185" strokeWidth="2.4" />
              <text x="0" y="-2" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="800">CD8⁺ CTL</text>
              <text x="0" y="8" textAnchor="middle" fill="#fecdd3" fontSize="6.3">Perforin/Granzym</text>
            </g>

            {step === 3 && (
              <g transform="translate(328, 48)">
                <circle cx="0" cy="0" r="7" fill="#f43f5e" stroke="#fecdd3" />
                <g stroke="#38bdf8" strokeWidth="2.4" fill="none" strokeLinecap="round">
                  <path d="M-12 -10 L-7 -5 L-2 -10 M-7 -5 L-7 0" />
                  <path d="M12 10 L7 5 L2 10 M7 5 L7 0" />
                </g>
                <text x="0" y="22" textAnchor="middle" fill="#7dd3fc" fontSize="6.6" fontWeight="700">Ig neutralisiert</text>
              </g>
            )}
          </svg>
        )}
      </div>

      <div className="sim-controls" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
        {steps.map((st, idx) => (
          <button
            key={st.title}
            type="button"
            className={`sim-btn ${idx === step ? 'primary' : ''}`}
            style={{ padding: '4px 8px', fontSize: '0.71rem' }}
            onClick={() => setStep(idx)}
          >
            {idx + 1}. {st.title.split(' ')[0]}
          </button>
        ))}
      </div>

      <div className="sim-note" style={{ borderLeft: `3px solid ${accent}` }}>
        <strong>{active.title}:</strong> {active.desc[level]}
      </div>

      <SimContextBox
        level={level}
        accent={accent}
        content={{
          what: {
            grundschule:
              mode === 'bacterial'
                ? 'Bakterien schwimmen draußen zwischen Zellen — Fresszellen und Antikörper fangen sie direkt ein!'
                : 'Viren verstecken sich IN Zellen — Killerzellen erkennen befallene Zellen und stoppen die Virusfabrik!',
            matura:
              mode === 'bacterial'
                ? 'Extrazelluläre Erreger aktivieren Komplement, Neutrophile, MHC-II-Präsentation (CD4⁺) und Antikörper (B-Zellen).'
                : 'Intrazelluläre Viren lösen Interferon-Alarm, NK-Zell-Kontrolle („Missing-self“) und MHC-I-vermittelte CD8⁺-Apoptose aus.',
            uni:
              mode === 'bacterial'
                ? 'PAMP/TLR-Erkennung → C3b-Opsonisierung → Phagolysosom → MHC-II/CD4⁺-Tfh-Hilfe → Keimzentrumsreaktion und Klassenwechsel (IgG/IgA).'
                : 'RIG-I/MDA5/cGAS-STING → IFN-α/β (ISGs) + Proteasom/TAP → MHC-I → zytotoxische CD8⁺-CTL (Perforin/Granzym B) + neutralisierende Antikörper.'
          },
          why: {
            grundschule: 'Darum wirken Antibiotika nur gegen Bakterien und nicht gegen Viren — und Impfungen trainieren deine Gedächtniszellen!',
            matura: 'Die Trennung von MHC-II (extrazellulär) und MHC-I (intrazellulär) stellt sicher, dass immer die richtige Abwehrzelle aktiviert wird.',
            uni: 'Immunologisches Gedächtnis über langlebige Plasmazellen und Memory-T/B-Zellen verkürzt die Latenzzeit bei Zweitkontakt drastisch.'
          },
          controls: {
            grundschule: 'Wechsle oben zwischen „Bakterien“ und „Viren“ und klicke dich durch alle 4 Verteidigungsschritte!',
            matura: 'Vergleiche Phase 2 und 3 in beiden Modi: Wann helfen Antikörper, wann werden CD8⁺-Killerzellen benötigt?',
            uni: 'Verfolge die Antigenpräsentation (MHC-II vs. MHC-I) und den Übergang von angeborener zu adaptiver Immunität Schritt für Schritt.'
          }
        }}
      />
    </div>
  );
};
