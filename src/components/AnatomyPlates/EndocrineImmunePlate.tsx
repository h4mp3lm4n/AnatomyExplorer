import React, { useEffect, useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { PlateShell, type PlatePart } from './PlateShell';

type EndocrinePlateMode = 'lymph' | 'gland' | 'repro-f' | 'repro-m';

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

const REPRO_F_PARTS: PlatePart[] = [
  {
    id: 'uterus',
    label: 'Gebärmutter (Myo-/Endometrium)',
    latin: 'Uterus (Myometrium & Endometrium)',
    color: '#e11d48',
    desc: {
      grundschule: 'Der starke, dehnbare Muskelbeutel mit warmer Innenschleimhaut, in dem ein Baby wachsen kann.',
      matura: 'Dreischichtiges Myometrium außen; innen zyklisch auf- und abbauendes Endometrium.',
      uni: 'Fundus, Corpus, Isthmus, Cervix; Stratum functionale/basale mit Spiralarterien.'
    }
  },
  {
    id: 'tube',
    label: 'Eileiter & Fimbrien',
    latin: 'Tuba uterina (Infundibulum)',
    color: '#f472b6',
    desc: {
      grundschule: 'Die feinen Trichterarme fangen die Eizelle auf und tragen sie sanft zur Gebärmutter.',
      matura: 'Flimmerepithel transportiert die Eizelle; Befruchtung erfolgt meist in der Ampulla.',
      uni: 'Infundibulum, Ampulla, Isthmus, Pars uterina; Östrogen fördert Zilienschlag.'
    }
  },
  {
    id: 'ovary',
    label: 'Eierstock',
    latin: 'Ovarium',
    color: '#fbbf24',
    desc: {
      grundschule: 'Hier reifen Eizellen heran und wichtige Botenstoffe entstehen.',
      matura: 'Ort der Follikulogenese, Ovulation sowie Östrogen- und Progesteronbildung.',
      uni: 'Rinde mit Primordial- bis Graaf-Follikeln; Corpus luteum; Zwei-Zell-Theorie.'
    }
  },
  {
    id: 'cervix',
    label: 'Gebärmutterhals & Scheide',
    latin: 'Cervix uteri & Vagina',
    color: '#c084fc',
    desc: {
      grundschule: 'Der schützende untere Eingang, der die Gebärmutter sicher verschließt.',
      matura: 'Zervikalschleim schützt vor Keimen; elastischer Muskelschlauch als Geburtskanal.',
      uni: 'Transformationszone (Übergang Zylinder-/Plattenepithel) und Laktobazillen-Schutzflora.'
    }
  }
];

const REPRO_M_PARTS: PlatePart[] = [
  {
    id: 'bladder-m',
    label: 'Harnblase',
    latin: 'Vesica urinaria',
    color: '#38bdf8',
    desc: {
      grundschule: 'Sammelt den Urin direkt oberhalb der Prostata.',
      matura: 'Muskuläres Hohlorgan mit Urothel; leitet Urin über die gemeinsame Harnröhre ab.',
      uni: 'M. detrusor vesicae; Trigonum vesicae mit Ureterostien.'
    }
  },
  {
    id: 'prostate',
    label: 'Prostata & Bläschendrüse',
    latin: 'Prostata & Glandula vesiculosa',
    color: '#c084fc',
    desc: {
      grundschule: 'Kleine Helferdrüsen, die Nähr- und Schutzflüssigkeit für Samenzellen liefern.',
      matura: 'Bläschendrüse liefert Fruktose (~65 %), Prostata alkalisches Sekret (~30 %).',
      uni: 'Zonen (periurethral/Transitionszone: BPH; periphere Zone: Karzinom); PSA & DHT.'
    }
  },
  {
    id: 'vas',
    label: 'Samenleiter',
    latin: 'Ductus deferens',
    color: '#fbbf24',
    desc: {
      grundschule: 'Die feste Transportröhre vom Nebenhoden hoch bis hinter die Blase.',
      matura: 'Zieht durch den Leistenkanal (Canalis inguinalis) in den Samenstrang.',
      uni: 'Dreischichtige dicke Muskulatur; vereint sich mit Ductus excretorius zum Ductus ejaculatorius.'
    }
  },
  {
    id: 'testis',
    label: 'Hoden & Nebenhoden',
    latin: 'Testis & Epididymis',
    color: '#34d399',
    desc: {
      grundschule: 'Bilden Samenzellen und Testosteron – gut gekühlt im Hodensack!',
      matura: 'Tubuli seminiferi (Spermatogenese) und Leydig-Zellen (Testosteron); Reifung im Nebenhoden.',
      uni: 'Blut-Hoden-Schranke (Sertoli-Tight-Junctions), Plexus pampiniformis (~34–35 °C).'
    }
  },
  {
    id: 'urethra-m',
    label: 'Harnröhre',
    latin: 'Urethra masculina',
    color: '#fb7185',
    desc: {
      grundschule: 'Der gemeinsame Ausgangsweg nach draußen für Urin und Samenzellen (nie gleichzeitig!).',
      matura: 'Prostatischer, membranöser und spongiöser Abschnitt (~20 cm lang).',
      uni: 'Verläuft durch das Corpus spongiosum; drei physiologische Engstellen.'
    }
  }
];

interface Props {
  level: KnowledgeLevel;
  defaultMode?: EndocrinePlateMode;
}

export const EndocrineImmunePlate: React.FC<Props> = ({ level, defaultMode = 'lymph' }) => {
  const [mode, setMode] = useState<EndocrinePlateMode>(defaultMode);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  return (
    <div>
      <div style={{ display: 'flex', gap: 5, marginBottom: 10, flexWrap: 'wrap' }}>
        <button type="button" className={`sim-btn ${mode === 'lymph' ? 'primary' : ''}`} onClick={() => setMode('lymph')}>
          Lymphknoten
        </button>
        <button type="button" className={`sim-btn ${mode === 'gland' ? 'primary' : ''}`} onClick={() => setMode('gland')}>
          Nebenniere
        </button>
        <button type="button" className={`sim-btn ${mode === 'repro-f' ? 'primary' : ''}`} onClick={() => setMode('repro-f')}>
          Fortpflanzung ♀
        </button>
        <button type="button" className={`sim-btn ${mode === 'repro-m' ? 'primary' : ''}`} onClick={() => setMode('repro-m')}>
          Fortpflanzung ♂
        </button>
      </div>

      {mode === 'lymph' && (
        <PlateShell
          title="Lymphknoten — Lehrbuch-Schnitt & Zonen"
          subtitle={{
            grundschule: 'Ein Blick in eine Abwehrstation deines Körpers!',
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
                <defs>
                  <radialGradient id="lymphOuter" cx="35%" cy="30%" r="75%">
                    <stop offset="0%" stopColor="#34d399" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#065f46" stopOpacity="0.28" />
                  </radialGradient>
                </defs>
                <g transform={`translate(${-explode * 20}, 0)`} onClick={() => onSelectPart('capsule')}>
                  <path d="M210 38 C116 38 102 124 102 126 C102 184 140 218 210 218 C256 218 282 182 282 148 C272 134 272 118 282 104 C282 72 256 38 210 38 Z" fill="url(#lymphOuter)" {...hl('capsule')} />
                  <line x1="56" y1="88" x2="112" y2="106" stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
                  <line x1="56" y1="160" x2="112" y2="146" stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
                  <text x="48" y="80" fill="var(--text-muted)" fontSize="8" fontWeight="700">Vasa afferentia</text>
                </g>
                <g transform={`translate(${-explode * 8}, 0)`} onClick={() => onSelectPart('paracortex')}>
                  <ellipse cx="196" cy="128" rx="68" ry="62" fill="#c084fc" fillOpacity="0.34" {...hl('paracortex')} />
                </g>
                <g transform={`translate(${-explode * 24}, ${-explode * 12})`} onClick={() => onSelectPart('follicles')}>
                  {[[148, 92], [174, 70], [144, 152], [178, 180]].map(([fx, fy], i) => (
                    <g key={i}>
                      <circle cx={fx} cy={fy} r="17" fill="#38bdf8" fillOpacity="0.72" {...hl('follicles')} />
                      <circle cx={fx} cy={fy} r="9" fill="#bae6fd" fillOpacity="0.75" pointerEvents="none" />
                    </g>
                  ))}
                </g>
                <g transform={`translate(${explode * 30}, 0)`} onClick={() => onSelectPart('medulla')}>
                  <rect x="206" y="106" width="52" height="44" rx="14" fill="#fbbf24" fillOpacity="0.82" {...hl('medulla')} />
                  <line x1="258" y1="128" x2="346" y2="128" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
                  <text x="304" y="116" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontWeight="700">Vas efferens</text>
                </g>
              </svg>
            );
          }}
        </PlateShell>
      )}

      {mode === 'gland' && (
        <PlateShell
          title="Nebenniere — Rinden- & Mark-Schichten"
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
                <defs>
                  <radialGradient id="adrenalMedulla" cx="40%" cy="35%" r="68%">
                    <stop offset="0%" stopColor="#f87171" />
                    <stop offset="100%" stopColor="#991b1b" />
                  </radialGradient>
                </defs>
                <g transform={`translate(${-explode * 36}, 0)`} onClick={() => onSelectPart('g-capsule')}>
                  <ellipse cx="210" cy="126" rx="112" ry="74" fill="#cbd5e1" fillOpacity="0.28" {...hl('g-capsule')} />
                  <text x="116" y="66" fill="var(--text-muted)" fontSize="8" fontWeight="700">Kapsel</text>
                </g>
                <g transform={`translate(${-explode * 16}, 0)`} onClick={() => onSelectPart('glomerulosa')}>
                  <ellipse cx="210" cy="126" rx="92" ry="58" fill="#fbbf24" fillOpacity="0.68" {...hl('glomerulosa')} />
                </g>
                <g transform={`translate(${explode * 10}, 0)`} onClick={() => onSelectPart('fasciculata')}>
                  <ellipse cx="210" cy="126" rx="68" ry="42" fill="#f59e0b" fillOpacity="0.86" {...hl('fasciculata')} />
                </g>
                <g transform={`translate(${explode * 32}, 0)`} onClick={() => onSelectPart('medulla-adrenal')}>
                  <ellipse cx="210" cy="126" rx="40" ry="22" fill="url(#adrenalMedulla)" {...hl('medulla-adrenal')} />
                  <text x="210" y="130" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700" pointerEvents="none">Mark</text>
                </g>
              </svg>
            );
          }}
        </PlateShell>
      )}

      {mode === 'repro-f' && (
        <PlateShell
          title="Weibliches Fortpflanzungssystem — Frontalschnitt"
          subtitle={{
            grundschule: 'Eierstöcke, Eileiter und die schützende Gebärmutter im Überblick.',
            matura: 'Uterus (Myo-/Endometrium), Tubae uterinae, Ovarien, Cervix & Vagina',
            uni: 'Organa genitalia feminina interna (Tafel-Querschnitt)'
          }}
          level={level}
          parts={REPRO_F_PARTS}
        >
          {({ explode, selectedPartId, onSelectPart }) => {
            const hl = (id: string, fallback = '#7f1d1d') => ({
              stroke: selectedPartId === id ? '#facc15' : fallback,
              strokeWidth: selectedPartId === id ? 2.8 : 1.5,
              cursor: 'pointer'
            });
            return (
              <svg viewBox="0 0 420 265" aria-label="Weibliches Fortpflanzungssystem Querschnitt">
                <defs>
                  <radialGradient id="uterusGrad" cx="42%" cy="35%" r="72%">
                    <stop offset="0%" stopColor="#fb7185" />
                    <stop offset="100%" stopColor="#9f1239" />
                  </radialGradient>
                  <radialGradient id="ovaryGrad" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#fde68a" />
                    <stop offset="100%" stopColor="#d97706" />
                  </radialGradient>
                </defs>

                {/* Fallopian Tubes */}
                <g transform={`translate(0, ${-explode * 14})`} onClick={() => onSelectPart('tube')}>
                  <path d="M168 92 C128 72 90 76 74 106 L88 112 C100 92 128 92 162 106 Z" fill="#f472b6" {...hl('tube', '#831843')} />
                  <path d="M252 92 C292 72 330 76 346 106 L332 112 C320 92 292 92 258 106 Z" fill="#f472b6" {...hl('tube', '#831843')} />
                  {/* Fimbriae fingers */}
                  <path d="M74 106 L62 118 M78 112 L68 124 M84 114 L78 126" stroke="#db2777" strokeWidth="3.2" strokeLinecap="round" />
                  <path d="M346 106 L358 118 M342 112 L352 124 M336 114 L342 126" stroke="#db2777" strokeWidth="3.2" strokeLinecap="round" />
                  <text x="108" y="68" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontWeight="700">Eileiter (Tuba)</text>
                </g>

                {/* Ovaries */}
                <g transform={`translate(${-explode * 22}, ${explode * 6})`} onClick={() => onSelectPart('ovary')}>
                  <ellipse cx="92" cy="134" rx="22" ry="14" fill="url(#ovaryGrad)" {...hl('ovary', '#92400e')} />
                  <circle cx="86" cy="132" r="4" fill="#fef9c3" pointerEvents="none" />
                  <circle cx="99" cy="136" r="3" fill="#fde047" pointerEvents="none" />
                  <text x="92" y="162" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontWeight="700">Ovar (links)</text>
                </g>
                <g transform={`translate(${explode * 22}, ${explode * 6})`} onClick={() => onSelectPart('ovary')}>
                  <ellipse cx="328" cy="134" rx="22" ry="14" fill="url(#ovaryGrad)" {...hl('ovary', '#92400e')} />
                  <circle cx="322" cy="136" r="3.5" fill="#fef9c3" pointerEvents="none" />
                  <circle cx="334" cy="132" r="4" fill="#fde047" pointerEvents="none" />
                  <text x="328" y="162" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontWeight="700">Ovar (rechts)</text>
                </g>

                {/* Uterus body + cavity */}
                <g onClick={() => onSelectPart('uterus')}>
                  <path d="M164 78 C190 62 230 62 256 78 C264 114 246 154 232 174 L188 174 C174 154 156 114 164 78 Z" fill="url(#uterusGrad)" {...hl('uterus')} />
                  {/* Endometrium lining */}
                  <path d="M180 96 Q210 88 240 96 L218 152 Q210 158 202 152 Z" fill="#fda4af" stroke="#881337" strokeWidth="1.2" pointerEvents="none" />
                  <text x="210" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="8.5" fontWeight="800">Uterus (Fundus / Myometrium)</text>
                  <line x1="210" y1="118" x2="294" y2="196" stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="3 3" pointerEvents="none" />
                  <text x="300" y="202" fill="var(--text-secondary)" fontSize="7.6" fontWeight="700">Endometrium</text>
                </g>

                {/* Cervix & Vagina */}
                <g transform={`translate(0, ${explode * 20})`} onClick={() => onSelectPart('cervix')}>
                  <path d="M188 174 L232 174 L238 246 L182 246 Z" fill="#c084fc" fillOpacity="0.65" {...hl('cervix', '#581c87')} />
                  <line x1="210" y1="174" x2="210" y2="246" stroke="#581c87" strokeWidth="2.4" strokeDasharray="4 3" pointerEvents="none" />
                  <text x="148" y="204" textAnchor="end" fill="var(--text-secondary)" fontSize="7.8" fontWeight="700">Cervix uteri</text>
                  <text x="148" y="232" textAnchor="end" fill="var(--text-secondary)" fontSize="7.8" fontWeight="700">Vagina</text>
                  <line x1="152" y1="202" x2="188" y2="190" stroke="var(--text-muted)" strokeWidth="1" />
                  <line x1="152" y1="229" x2="183" y2="229" stroke="var(--text-muted)" strokeWidth="1" />
                </g>
              </svg>
            );
          }}
        </PlateShell>
      )}

      {mode === 'repro-m' && (
        <PlateShell
          title="Männliches Fortpflanzungssystem — Sagittalschnitt"
          subtitle={{
            grundschule: 'Von der Blase und Prostata bis zu den Hoden und der Harnröhre.',
            matura: 'Harnblase, Prostata, Samenbläschen, Samenleiter, Nebenhoden, Hoden & Harnröhre',
            uni: 'Organa genitalia masculina (schematischer Mediansagittalschnitt)'
          }}
          level={level}
          parts={REPRO_M_PARTS}
        >
          {({ explode, selectedPartId, onSelectPart }) => {
            const hl = (id: string, fallback = '#1e293b', fallbackWidth = 1.6) => ({
              stroke: selectedPartId === id ? '#facc15' : fallback,
              strokeWidth: selectedPartId === id ? Math.max(2.8, fallbackWidth) : fallbackWidth,
              cursor: 'pointer'
            });
            return (
              <svg viewBox="0 0 420 265" aria-label="Männliches Fortpflanzungssystem Sagittalschnitt">
                <defs>
                  <radialGradient id="bladderGrad" cx="42%" cy="35%" r="70%">
                    <stop offset="0%" stopColor="#7dd3fc" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </radialGradient>
                  <radialGradient id="testisGrad" cx="38%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#6ee7b7" />
                    <stop offset="100%" stopColor="#047857" />
                  </radialGradient>
                </defs>

                {/* Bladder */}
                <g transform={`translate(0, ${-explode * 16})`} onClick={() => onSelectPart('bladder-m')}>
                  <ellipse cx="206" cy="78" rx="54" ry="38" fill="url(#bladderGrad)" {...hl('bladder-m', '#0c4a6e')} />
                  <text x="206" y="82" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800">Harnblase</text>
                </g>

                {/* Prostate & Seminal Vesicle */}
                <g transform={`translate(${explode * 14}, ${-explode * 2})`} onClick={() => onSelectPart('prostate')}>
                  <path d="M180 116 Q206 112 234 116 L228 144 Q206 154 186 144 Z" fill="#c084fc" {...hl('prostate', '#581c87')} />
                  {/* Seminal vesicle */}
                  <ellipse cx="258" cy="112" rx="22" ry="11" transform="rotate(-18 258 112)" fill="#a855f7" {...hl('prostate', '#581c87')} />
                  <text x="288" y="106" fill="var(--text-secondary)" fontSize="7.6" fontWeight="700">Samenbläschen</text>
                  <text x="262" y="138" fill="var(--text-secondary)" fontSize="7.8" fontWeight="700">Prostata</text>
                </g>

                {/* Vas deferens loop */}
                <g transform={`translate(${explode * 10}, ${explode * 10})`} onClick={() => onSelectPart('vas')}>
                  <path
                    d="M204 202 C258 196 290 156 266 108 C252 80 226 110 218 124"
                    fill="none"
                    strokeLinecap="round"
                    {...hl('vas', '#fbbf24', 5)}
                  />
                  <text x="308" y="168" fill="#fbbf24" fontSize="7.6" fontWeight="700">Samenleiter</text>
                </g>

                {/* Urethra */}
                <g transform={`translate(${-explode * 16}, ${explode * 8})`} onClick={() => onSelectPart('urethra-m')}>
                  <path
                    d="M202 116 L196 168 C172 182 126 184 88 202"
                    fill="none"
                    strokeLinecap="round"
                    {...hl('urethra-m', '#fb7185', 10)}
                  />
                  <text x="86" y="182" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.8" fontWeight="700">Harnröhre</text>
                </g>

                {/* Testis & Epididymis */}
                <g transform={`translate(${explode * 4}, ${explode * 26})`} onClick={() => onSelectPart('testis')}>
                  <ellipse cx="186" cy="212" rx="28" ry="20" fill="url(#testisGrad)" {...hl('testis', '#065f46')} />
                  {/* Epididymis cap */}
                  <path d="M164 198 C184 184 214 192 214 210" fill="none" stroke="#a7f3d0" strokeWidth="6" strokeLinecap="round" pointerEvents="none" />
                  <text x="186" y="246" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.8" fontWeight="700">Hoden &amp; Nebenhoden</text>
                </g>
              </svg>
            );
          }}
        </PlateShell>
      )}
    </div>
  );
};
