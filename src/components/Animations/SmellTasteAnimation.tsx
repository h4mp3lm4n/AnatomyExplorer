import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
  organId?: string;
}

interface MoleculeDef {
  id: string;
  label: string;
  color: string;
  shape: 'circle' | 'diamond' | 'triangle' | 'hex' | 'star';
  note: Record<KnowledgeLevel, string>;
}

const ODOR_MOLECULES: MoleculeDef[] = [
  {
    id: 'floral',
    label: 'Blumig',
    color: '#f472b6',
    shape: 'circle',
    note: {
      grundschule: 'Duft-Teilchen aus einer Blume fliegen in die Nase, docken genau in das passende Schloss an und melden sofort ans Gehirn: „Das riecht nach Rose!“',
      matura: 'Flüchtige Duftmoleküle lösen sich im Schleim der Riechschleimhaut (Regio olfactoria) und passen wie ein Schlüssel in spezifische Riechrezeptoren.',
      uni: 'Kombinatorischer Code: ~400 funktionelle olfaktorische GPCRs (G_olf → Adenylatzyklase → cAMP → CNG-Kanal → Ca²⁺/Cl⁻) unterscheiden >10.000 Düfte.'
    }
  },
  {
    id: 'citrus',
    label: 'Zitrus',
    color: '#facc15',
    shape: 'diamond',
    note: {
      grundschule: 'Frische Zitronen-Teilchen wecken ganz andere Riech-Antennen als Blumen — dein Gehirn erkennt die Mischung blitzschnell!',
      matura: 'Ein einziger Duftstoff aktiviert meist mehrere Rezeptortypen zugleich; erst das Erregungsmuster im Riechkolben ergibt den Geruchseindruck.',
      uni: 'Alle Riechsinneszellen mit demselben Rezeptortyp konvergieren auf dieselben Glomeruli im Bulbus olfactorius — räumliche Duftkarte!'
    }
  },
  {
    id: 'mint',
    label: 'Minze',
    color: '#34d399',
    shape: 'triangle',
    note: {
      grundschule: 'Minze kitzelt nicht nur die Riechzellen, sondern auch kleine Kälte-Fühler — darum fühlt sich Minze so schön kühl an!',
      matura: 'Menthol erregt neben olfaktorischen Rezeptoren auch TRPM8-Kälterezeptoren des N. trigeminus (V) — deshalb schmeckt und riecht es „frisch“.',
      uni: 'Duale Wahrnehmung: Bulbus olfactorius (Geruch, I) direkt ins limbische System/Amygdala (ohne Thalamus!) plus trigeminale Chemesthese (V).'
    }
  }
];

const TASTE_MOLECULES: MoleculeDef[] = [
  {
    id: 'sweet',
    label: 'Süß',
    color: '#f472b6',
    shape: 'circle',
    note: {
      grundschule: 'Süß bedeutet für deinen Körper: „Hurra, schnelle Energie!“ Deshalb mögen fast alle Kinder Obst und Kuchen.',
      matura: 'Zuckermoleküle binden an T1R2/T1R3-Rezeptoren der Geschmacksknospen und melden dem Gehirn energiereiche Kohlenhydrate.',
      uni: 'GPCR-Dimer T1R2+T1R3 → Gustducin → PLCβ2 → IP₃ → Ca²⁺↑ → TRPM5-Öffnung → Depolarisation → ATP-Freisetzung (Pannexin).'
    }
  },
  {
    id: 'salty',
    label: 'Salzig',
    color: '#38bdf8',
    shape: 'diamond',
    note: {
      grundschule: 'Salz (Natrium) ist wichtig für Nerven und Muskeln. Es fließt direkt durch kleine Salz-Türen in die Sinneszelle!',
      matura: 'Na⁺-Ionen strömen direkt über ENaC-Ionenkanäle in die Geschmackszelle ein und depolarisieren sie ohne Umweg über Botenstoffe.',
      uni: 'Direkter apikaler Na⁺-Einstrom über Epitheliale Natriumkanäle (ENaC) löst unmittelbar Spannungsänderungen und Transmitterfreisetzung aus.'
    }
  },
  {
    id: 'sour',
    label: 'Sauer',
    color: '#facc15',
    shape: 'triangle',
    note: {
      grundschule: 'Sauer warnt dich vor unreifem Obst oder verdorbener Milch — Zitronen schmecken deshalb schön spritzig!',
      matura: 'Säuren liefern H⁺-Ionen (Protonen), die über spezielle Protonenkanäle (OTOP1) in die Sinneszellen einströmen.',
      uni: 'OTOP1-Protonenkanal leitet H⁺ direkt in Typ-III-Geschmackszellen → intrazelluläre Ansäuerung blockiert K⁺-Kanäle → Depolarisation → Serotonin.'
    }
  },
  {
    id: 'bitter',
    label: 'Bitter',
    color: '#a78bfa',
    shape: 'hex',
    note: {
      grundschule: 'Bitter ist wie eine kleine Sicherheits-Alarmanlage gegen giftige Pflanzen — oft lernst du erst als Erwachsener, Kaffee zu mögen!',
      matura: 'Zahlreiche Bitterrezeptoren (T2R-Familie) schützen evolutionär vor Alkaloiden und Pflanzengiften schon bei winzigsten Mengen.',
      uni: '~25 verschiedene T2R-GPCRs auf Typ-II-Zellen erkennen strukturell sehr vielfältige Bitterstoffe mit extrem niedriger Reizschwelle.'
    }
  },
  {
    id: 'umami',
    label: 'Umami',
    color: '#fb923c',
    shape: 'star',
    note: {
      grundschule: 'Umami heißt „herzhaft lecker“ — du schmeckst es in Suppe, Käse, Pilzen und reifen Tomaten!',
      matura: 'Aminosäuren wie Glutamat binden an T1R1/T1R3-Rezeptoren und signalisieren wertvolle Proteine (Eiweiß).',
      uni: 'T1R1+T1R3-Heterodimer erkennt L-Aminosäuren (v. a. L-Glutamat); Synergieeffekt mit 5′-Ribonukleotiden (IMP/GMP).'
    }
  }
];

function renderMoleculeShape(shape: MoleculeDef['shape'], color: string) {
  if (shape === 'diamond') return <polygon points="0,-9 9,0 0,9 -9,0" fill={color} stroke="#fff" strokeWidth="1.2" />;
  if (shape === 'triangle') return <polygon points="0,-9 9,7 -9,7" fill={color} stroke="#fff" strokeWidth="1.2" />;
  if (shape === 'hex') return <polygon points="-8,-4 0,-9 8,-4 8,4 0,9 -8,4" fill={color} stroke="#fff" strokeWidth="1.2" />;
  if (shape === 'star') return <polygon points="0,-10 3,-3 10,-3 4,2 6,9 0,5 -6,9 -4,2 -10,-3 -3,-3" fill={color} stroke="#fff" strokeWidth="1" />;
  return <circle r="8.5" fill={color} stroke="#fff" strokeWidth="1.2" />;
}

export const SmellTasteAnimation: React.FC<Props> = ({ level, organId }) => {
  const [mode, setMode] = useState<'smell' | 'taste'>(organId === 'zunge' ? 'taste' : 'smell');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const { time } = useSimClock(playing, speed, 0.36);

  const list = mode === 'smell' ? ODOR_MOLECULES : TASTE_MOLECULES;
  const active = list[selectedIdx % list.length];
  const p = ((time % 1) + 1) % 1;

  // Molecule travels from air/saliva (0..0.42), binds receptor (0.42..0.68), fires nerve impulse (0.68..1.0)
  const dockProg = Math.min(1, p / 0.44);
  const isBound = p >= 0.42 && p < 0.85;
  const isFiring = p >= 0.52;
  const fireProg = Math.max(0, Math.min(1, (p - 0.52) / 0.48));

  const switchMode = (next: 'smell' | 'taste') => {
    setMode(next);
    setSelectedIdx(0);
  };

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>
            {mode === 'smell'
              ? 'Riechen: Riechschleimhaut → Riechkolben (Schlüssel-Schloss)'
              : 'Schmecken: Geschmacksknospe & die 5 Grundgeschmäcker'}
          </h4>
          <span>
            Ausgewählt: <strong style={{ color: active.color }}>{active.label}</strong> ·{' '}
            {p < 0.42 ? 'Molekül wandert durch die Schleimschicht' : isBound ? 'Passt genau in den Rezeptor! Signal startet!' : 'Neuer Reiz bereit'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button type="button" className={`sim-btn ${mode === 'smell' ? 'primary' : ''}`} onClick={() => switchMode('smell')}>
            Riechen (Nase)
          </button>
          <button type="button" className={`sim-btn ${mode === 'taste' ? 'primary' : ''}`} onClick={() => switchMode('taste')}>
            Schmecken (Zunge)
          </button>
        </div>
      </div>

      {/* Molecule selector pills */}
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
        {list.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            className={`sim-btn ${idx === selectedIdx % list.length ? 'primary' : ''}`}
            style={{
              fontSize: '0.73rem',
              padding: '4px 10px',
              borderColor: idx === selectedIdx % list.length ? m.color : undefined,
            }}
            onClick={() => setSelectedIdx(idx)}
          >
            <span className="color-dot" style={{ background: m.color }} />
            {m.label}
          </button>
        ))}
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 420 220" aria-label={mode === 'smell' ? 'Riechrezeptor Schlüssel-Schloss-Prinzip' : 'Geschmacksknospe Signaltransduktion'}>
          {/* Left: Incoming medium (air/mucus or saliva) */}
          <rect x="16" y="20" width="118" height="178" rx="12" fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" strokeDasharray="4 4" strokeWidth="1.2" />
          <text x="75" y="38" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="700">
            {mode === 'smell' ? 'Atemluft & Riechschleim' : 'Speichel im Geschmackspor'}
          </text>

          {/* Moving ligand molecule */}
          <g transform={`translate(${54 + dockProg * 116}, ${108 + Math.sin(dockProg * Math.PI * 2) * (1 - dockProg) * 14})`}>
            {renderMoleculeShape(active.shape, active.color)}
          </g>

          {/* Epithelial membrane + receptors */}
          <rect x="172" y="22" width="128" height="174" rx="16" fill="rgba(15, 23, 42, 0.35)" stroke={isBound ? active.color : '#64748b'} strokeWidth="2.4" />
          <text x="236" y="40" textAnchor="middle" fill="var(--text-primary)" fontSize="8.2" fontWeight="700">
            {mode === 'smell' ? 'Riechsinneszelle' : 'Geschmackszelle'}
          </text>

          {/* Receptor pocket (lock) */}
          <path
            d="M162 94 L182 94 L188 108 L182 122 L162 122"
            fill={isBound ? active.color : '#334155'}
            fillOpacity={isBound ? 0.45 : 1}
            stroke={active.color}
            strokeWidth="2.5"
          />
          <text x="236" y="106" textAnchor="middle" fill={isBound ? active.color : 'var(--text-secondary)'} fontSize="8.4" fontWeight="700">
            {isBound ? 'Schlüssel-Schloss!' : 'Rezeptor wartet'}
          </text>
          <text x="236" y="121" textAnchor="middle" fill="var(--text-muted)" fontSize="7.4">
            {mode === 'smell' ? 'cAMP → Ionenkanal auf' : active.id === 'salty' || active.id === 'sour' ? 'direkter Ioneneinstrom!' : 'GPCR → TRPM5 → ATP'}
          </text>

          {/* Nerve fiber heading to brain */}
          <line x1="300" y1="108" x2="366" y2="108" stroke={isFiring ? '#facc15' : '#475569'} strokeWidth="5" strokeLinecap="round" />
          {isFiring && (
            <circle cx={300 + fireProg * 66} cy="108" r="8" fill="#fef08a" stroke="#facc15" strokeWidth="1.5" />
          )}

          {/* Brain target icon */}
          <rect x="358" y="64" width="52" height="88" rx="14" fill="rgba(250, 204, 21, 0.14)" stroke={isFiring && fireProg > 0.7 ? '#facc15' : '#94a3b8'} strokeWidth="2" />
          <text x="384" y="100" textAnchor="middle" fill="#fef08a" fontSize="7.5" fontWeight="700">
            {mode === 'smell' ? 'Riech-' : 'Gehirn'}
          </text>
          <text x="384" y="112" textAnchor="middle" fill="#fef08a" fontSize="7.5" fontWeight="700">
            {mode === 'smell' ? 'kolben' : '(Kortex)'}
          </text>
          <text x="384" y="126" textAnchor="middle" fill={isFiring && fireProg > 0.7 ? active.color : 'var(--text-muted)'} fontSize="7" fontWeight="700">
            {isFiring && fireProg > 0.7 ? active.label + '!' : '...'}
          </text>

          <text x="210" y="212" textAnchor="middle" fill="var(--text-muted)" fontSize="7.6">
            {mode === 'smell'
              ? 'Gerüche gehen direkt ins Gefühls- & Erinnerungszentrum (darum weckt Duft sofort Erinnerungen!)'
              : 'Riechen + Schmecken ergeben zusammen den vollen „Geschmack“ beim Essen (Aroma!)'}
          </text>
        </svg>
      </div>

      <div className="sim-note" style={{ borderLeft: `3px solid ${active.color}` }}>
        <strong>{active.label}:</strong> {active.note[level]}
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((pl) => !pl)} speed={speed} onSpeedChange={setSpeed} />

      <SimContextBox
        level={level}
        accent={active.color}
        content={{
          what: {
            grundschule: 'Winzige Duft- oder Geschmacks-Teilchen passen wie Schlüssel in spezielle Schlösser auf deiner Nase oder Zunge. Sobald sie andocken, funkt die Zelle ans Gehirn!',
            matura: 'Sowohl Riechen (Riechschleimhaut im Nasendach) als auch Schmecken (Geschmacksknospen in den Papillen) sind chemische Sinne mit spezifischen Rezeptoren.',
            uni: 'Salzig (ENaC) und sauer (OTOP1) depolarisieren über direkte Ionenkanäle; süß, umami, bitter und Düfte nutzen G-Protein-gekoppelte Rezeptoren (GPCR).'
          },
          why: {
            grundschule: 'Bei Schnupfen schmeckt das Essen fad, weil fast alles, was wir als „leckeres Aroma“ spüren, eigentlich über die Nase gerochen wird!',
            matura: 'Beide Sinne warnen vor verdorbenen oder giftigen Stoffen und steuern Speichel- sowie Magensaftproduktion schon vor dem Schlucken.',
            uni: 'Olfaktorische Axone ziehen über die Lamina cribrosa des Siebbeins direkt in den Bulbus olfactorius — ohne primäre Thalamus-Umschaltung.'
          },
          controls: {
            grundschule: 'Wechsle oben zwischen „Riechen (Nase)“ und „Schmecken (Zunge)“ und probiere jeden Duft und Geschmack einzeln aus!',
            matura: 'Vergleiche den Ablauf bei „Salzig/Sauer“ (direkte Kanäle) mit „Süß/Bitter/Umami“ (Botenstoff-Kaskade) in den Erklärungen.',
            uni: 'Nutze Tempo 0,5×, um Bindung am Rezeptor, Signalverstärkung und Impulsweiterleitung an den Bulbus olfactorius / Kortex nachzuvollziehen.'
          }
        }}
      />
    </div>
  );
};
