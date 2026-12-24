import React, { useEffect, useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { PlateShell, type PlatePart } from './PlateShell';

const BONE_MUSCLE_PARTS: PlatePart[] = [
  {
    id: 'periost',
    label: 'Knochenhaut & Kompakta',
    latin: 'Periosteum & Substantia compacta',
    color: '#e6dfd0',
    desc: {
      grundschule: 'Die steinharte weiße Schale außen am Knochen, damit er beim Hüpfen nicht bricht.',
      matura: 'Stark innervierte Knochenhaut (Schmerzempfinden/Heilung) plus dichte äußere Röhrenwand.',
      uni: 'Havers-Osteone mit Lamellensystem und Volkmann-Kanälen; Stratum osteogenicum mit Osteoblasten.'
    }
  },
  {
    id: 'spongiosa',
    label: 'Schwammknochen',
    latin: 'Substantia spongiosa',
    color: '#d4cbb8',
    desc: {
      grundschule: 'Sieht innen aus wie ein fester Bienenstock – leicht, aber super stark!',
      matura: 'Knochenbälkchen (Trabekel) richten sich genau nach den Zug- und Druckkräften aus.',
      uni: 'Trajektorielle Ausrichtung nach dem Wolffschen Gesetz; hohe Oberfläche für Remodeling.'
    }
  },
  {
    id: 'marrow',
    label: 'Knochenmark',
    latin: 'Medulla ossium',
    color: '#dc2626',
    desc: {
      grundschule: 'Die weiche rote Blutfabrik tief im Knochen!',
      matura: 'Rotes Mark bildet alle Blutzellen (Hämatopoese); gelbes Mark speichert Fett.',
      uni: 'Hämatopoetische Stammzellnische (CD34⁺), Sinusoide und Megakaryozyten.'
    }
  },
  {
    id: 'tendon',
    label: 'Sehne',
    latin: 'Tendo',
    color: '#f1ece1',
    desc: {
      grundschule: 'Das starke weiße Seil, das den Muskel fest mit dem Knochen verbindet.',
      matura: 'Straffes, parallelfaseriges Kollagengewebe (Typ I) zur Kraftübertragung.',
      uni: 'Bradytroph; Zugfestigkeit bis > 100 MPa; enthält Golgi-Sehnenorgane.'
    }
  },
  {
    id: 'fascicle',
    label: 'Muskelbauch & Faszikel',
    latin: 'Venter musculi & Fasciculus',
    color: '#b91c1c',
    desc: {
      grundschule: 'Ein Muskel ist wie ein dickes Seil aus vielen kleineren Bündeln!',
      matura: 'Hierarchie: Muskel (Epimysium) → Faszikel (Perimysium) → Muskelfaser (Endomysium).',
      uni: 'Hierarchische Bindegewebshüllen leiten die erzeugte Zugkraft über die Sehne ab.'
    }
  },
  {
    id: 'myofibril',
    label: 'Muskelfaser & Myofibrille',
    latin: 'Myocytus & Myofibrilla',
    color: '#fb7185',
    desc: {
      grundschule: 'Winzige Fäden im Muskel, die sich beim Ziehen ineinanderschieben.',
      matura: 'Enthält Sarkomere aus Aktin und Myosin (Gleitfilamenttheorie).',
      uni: 'Vielkerniges Synzytium mit T-Tubuli, sarkoplasmatischem Retikulum (RyR1) und Titin.'
    }
  }
];

const SKELETON_PARTS: PlatePart[] = [
  {
    id: 'cranium',
    label: 'Schädel',
    latin: 'Cranium (Os frontale, parietale, temporale, occipitale, Maxilla, Mandibula)',
    color: '#f5efe1',
    desc: {
      grundschule: 'Schützt dein Gehirn, Augen und Innenohr wie ein fester Helm!',
      matura: '22 Knochen: Hirnschädel (Stirn-, Scheitel-, Schläfen-, Hinterhaupts-, Keil-, Siebbein) + Gesichtsschädel.',
      uni: 'Neuro- und Viscerocranium inkl. Os sphenoidale, Os ethmoidale, Maxilla, Mandibula & Os hyoideum.'
    }
  },
  {
    id: 'thorax',
    label: 'Brustkorb & Schultergürtel',
    latin: 'Sternum, Costae 1–12, Clavicula, Scapula',
    color: '#e6dcc8',
    desc: {
      grundschule: 'Brustbein, 12 Rippenpaare, Schlüsselbein und Schulterblätter schützen Herz & Lunge.',
      matura: 'Echte (1–7), falsche (8–10) und freie Rippen (11–12); Sternoklavikulargelenk.',
      uni: 'Manubrium/Corpus/Xiphoid, Angulus sterni (2. Rippe), Sulcus costae (VAN-Bündel).'
    }
  },
  {
    id: 'spine',
    label: 'Wirbelsäule',
    latin: 'Columna vertebralis (C1–C7, Th1–12, L1–5, Os sacrum, Os coccygis)',
    color: '#d9ceb8',
    desc: {
      grundschule: 'Trägt deinen Kopf und federt mit weichen Bandscheiben jeden Sprung ab.',
      matura: 'Atlas (C1), Axis (C2), 7 HWS-, 12 BWS-, 5 LWS-Wirbel, Kreuz- & Steißbein in Doppel-S-Form.',
      uni: '23 Bandscheiben (Anulus fibrosus/Nucleus pulposus) und Canalis vertebralis.'
    }
  },
  {
    id: 'arm',
    label: 'Arm & Hand',
    latin: 'Humerus, Radius, Ulna, 8 Ossa carpi, Metacarpi, Phalanges',
    color: '#efe7d6',
    desc: {
      grundschule: 'Oberarm, Speiche, Elle und ganze 27 kleine Knochen in jeder Hand!',
      matura: 'Pro-/Supination im Unterarm; Daumensattelgelenk ermöglicht Präzisionsgriff.',
      uni: 'Scaphoideum, Lunatum, Triquetrum, Pisiforme | Trapezium, Trapezoideum, Capitatum, Hamatum.'
    }
  },
  {
    id: 'pelvis',
    label: 'Becken',
    latin: 'Pelvis (Os ilium, Os ischii, Os pubis)',
    color: '#dfd5c1',
    desc: {
      grundschule: 'Die feste Schüssel zwischen Wirbelsäule und Beinen.',
      matura: 'Darmbein, Sitzbein und Schambein verschmelzen beidseits zum Hüftbein (Os coxae).',
      uni: 'Iliosakralgelenk, Symphysis pubica und Acetabulum; Pelvis major/minor.'
    }
  },
  {
    id: 'leg',
    label: 'Bein & Fuß',
    latin: 'Femur, Patella, Tibia, Fibula, Talus, Calcaneus, Ossa tarsi/metatarsi',
    color: '#f0e8d8',
    desc: {
      grundschule: 'Oberschenkel (größter Knochen!), Kniescheibe, Schien-/Wadenbein & federnder Fuß!',
      matura: 'Femur, Patella, Tibia, Fibula plus 7 Fußwurzel-, 5 Mittelfuß- und 14 Zehenknochen.',
      uni: 'Talus, Calcaneus, Naviculare, Cuboideum, Cuneiformia I–III; OSG/USG & Längs-/Quergewölbe.'
    }
  }
];

interface Props {
  level: KnowledgeLevel;
  defaultMode?: 'skeleton' | 'layers';
}

export const MusculoskeletalPlate: React.FC<Props> = ({ level, defaultMode = 'skeleton' }) => {
  const [mode, setMode] = useState<'skeleton' | 'layers'>(defaultMode);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap' }}>
        <button type="button" className={`sim-btn ${mode === 'skeleton' ? 'primary' : ''}`} onClick={() => setMode('skeleton')}>
          Skelett (Knochennamen)
        </button>
        <button type="button" className={`sim-btn ${mode === 'layers' ? 'primary' : ''}`} onClick={() => setMode('layers')}>
          Knochen &amp; Muskel (Schichten)
        </button>
      </div>

      {mode === 'skeleton' ? (
        <PlateShell
          title="Skelett-Tafel — Alle Hauptknochen (Deutsch & Latein)"
          subtitle={{
            grundschule: 'Tippe auf eine Region und entdecke alle großen Knochen in deinem Körper!',
            matura: 'Systematische Übersicht: Cranium, Wirbelsäule, Thorax, Extremitäten & Becken',
            uni: 'Terminologia Anatomica: Osteologie (206 Knochen beim Erwachsenen)'
          }}
          level={level}
          parts={SKELETON_PARTS}
        >
          {({ explode, selectedPartId, onSelectPart }) => {
            const hl = (id: string, baseWidth = 1.1) => ({
              stroke: selectedPartId === id ? '#facc15' : '#6b5c49',
              strokeWidth: selectedPartId === id ? Math.max(2.4, baseWidth) : baseWidth,
              cursor: 'pointer'
            });
            return (
              <svg viewBox="0 0 420 290" aria-label="Skelett Lehrbuchtafel mit Knochennamen">
                {/* Skull */}
                <g transform={`translate(0, ${-explode * 10})`} onClick={() => onSelectPart('cranium')}>
                  <ellipse cx="210" cy="36" rx="20" ry="23" fill="#f5efe1" {...hl('cranium')} />
                  <circle cx="203" cy="34" r="3.2" fill="#475569" pointerEvents="none" />
                  <circle cx="217" cy="34" r="3.2" fill="#475569" pointerEvents="none" />
                  <line x1="230" y1="28" x2="294" y2="24" stroke="var(--text-muted)" strokeWidth="0.9" />
                  <text x="298" y="27" fill="var(--text-primary)" fontSize="8" fontWeight="700">Cranium (Schädel)</text>
                </g>

                {/* Spine */}
                <g onClick={() => onSelectPart('spine')}>
                  <rect x="204" y="59" width="12" height="86" rx="4" fill="#d9ceb8" {...hl('spine')} />
                  {[68, 78, 88, 98, 108, 118, 128, 138].map((y) => (
                    <line key={y} x1="205" y1={y} x2="215" y2={y} stroke="#78716c" strokeWidth="1" pointerEvents="none" />
                  ))}
                  <line x1="204" y1="106" x2="122" y2="106" stroke="var(--text-muted)" strokeWidth="0.9" />
                  <text x="118" y="109" textAnchor="end" fill="var(--text-primary)" fontSize="7.6" fontWeight="700">Columna vertebralis</text>
                </g>

                {/* Thorax & Shoulder girdle */}
                <g transform={`translate(0, ${-explode * 4})`} onClick={() => onSelectPart('thorax')}>
                  <line x1="172" y1="68" x2="248" y2="68" strokeLinecap="round" strokeWidth="4.5" stroke="#efe7d6" />
                  <ellipse cx="210" cy="94" rx="28" ry="26" fill="none" {...hl('thorax', 2.5)} />
                  <rect x="206" y="70" width="8" height="36" rx="2" fill="#f5efe1" {...hl('thorax')} />
                  {[78, 86, 94, 102, 110].map((ry) => (
                    <path key={ry} d={`M184 ${ry} Q210 ${ry + 6} 236 ${ry}`} fill="none" stroke="#e6dcc8" strokeWidth="2.2" pointerEvents="none" />
                  ))}
                  <line x1="244" y1="74" x2="294" y2="56" stroke="var(--text-muted)" strokeWidth="0.9" />
                  <text x="298" y="59" fill="var(--text-secondary)" fontSize="7.4" fontWeight="700">Clavicula / Scapula</text>
                  <line x1="238" y1="92" x2="294" y2="86" stroke="var(--text-muted)" strokeWidth="0.9" />
                  <text x="298" y="89" fill="var(--text-secondary)" fontSize="7.4" fontWeight="700">Sternum &amp; Costae 1–12</text>
                </g>

                {/* Pelvis */}
                <g onClick={() => onSelectPart('pelvis')}>
                  <path d="M180 140 Q210 132 240 140 Q246 164 226 168 Q210 162 194 168 Q174 164 180 140 Z" fill="#dfd5c1" {...hl('pelvis')} />
                  <line x1="240" y1="152" x2="294" y2="152" stroke="var(--text-muted)" strokeWidth="0.9" />
                  <text x="298" y="155" fill="var(--text-primary)" fontSize="7.6" fontWeight="700">Pelvis (Ilium/Ischium/Pubis)</text>
                </g>

                {/* Arms & Hands */}
                <g transform={`translate(${-explode * 12}, 0)`} onClick={() => onSelectPart('arm')}>
                  {/* Left Arm */}
                  <line x1="170" y1="72" x2="152" y2="122" strokeLinecap="round" {...hl('arm', 6)} />
                  <line x1="152" y1="122" x2="142" y2="164" strokeLinecap="round" {...hl('arm', 4)} />
                  <line x1="156" y1="122" x2="148" y2="164" strokeLinecap="round" {...hl('arm', 3.5)} />
                  <circle cx="144" cy="172" r="7" fill="#efe7d6" {...hl('arm')} />
                  <line x1="150" y1="138" x2="112" y2="138" stroke="var(--text-muted)" strokeWidth="0.9" />
                  <text x="108" y="141" textAnchor="end" fill="var(--text-secondary)" fontSize="7.4" fontWeight="700">Humerus / Radius / Ulna</text>
                  <line x1="138" y1="172" x2="112" y2="178" stroke="var(--text-muted)" strokeWidth="0.9" />
                  <text x="108" y="181" textAnchor="end" fill="var(--text-secondary)" fontSize="7.4" fontWeight="700">Ossa carpi &amp; Phalanges</text>
                </g>
                <g transform={`translate(${explode * 12}, 0)`} onClick={() => onSelectPart('arm')}>
                  {/* Right Arm */}
                  <line x1="250" y1="72" x2="268" y2="122" strokeLinecap="round" {...hl('arm', 6)} />
                  <line x1="268" y1="122" x2="278" y2="164" strokeLinecap="round" {...hl('arm', 4)} />
                  <line x1="264" y1="122" x2="272" y2="164" strokeLinecap="round" {...hl('arm', 3.5)} />
                  <circle cx="276" cy="172" r="7" fill="#efe7d6" {...hl('arm')} />
                </g>

                {/* Legs & Feet (BOTH Femurs!) */}
                <g transform={`translate(0, ${explode * 10})`} onClick={() => onSelectPart('leg')}>
                  {/* Left Leg */}
                  <line x1="194" y1="166" x2="190" y2="218" strokeLinecap="round" {...hl('leg', 7.5)} />
                  <circle cx="190" cy="221" r="4.5" fill="#f5efe1" {...hl('leg')} />
                  <line x1="191" y1="224" x2="190" y2="266" strokeLinecap="round" {...hl('leg', 5.5)} />
                  <line x1="185" y1="225" x2="184" y2="266" strokeLinecap="round" {...hl('leg', 2.8)} />
                  <ellipse cx="184" cy="272" rx="11" ry="4.5" fill="#f0e8d8" {...hl('leg')} />
                  {/* Right Leg */}
                  <line x1="226" y1="166" x2="230" y2="218" strokeLinecap="round" {...hl('leg', 7.5)} />
                  <circle cx="230" cy="221" r="4.5" fill="#f5efe1" {...hl('leg')} />
                  <line x1="229" y1="224" x2="230" y2="266" strokeLinecap="round" {...hl('leg', 5.5)} />
                  <line x1="235" y1="225" x2="236" y2="266" strokeLinecap="round" {...hl('leg', 2.8)} />
                  <ellipse cx="236" cy="272" rx="11" ry="4.5" fill="#f0e8d8" {...hl('leg')} />

                  <line x1="230" y1="194" x2="294" y2="194" stroke="var(--text-muted)" strokeWidth="0.9" />
                  <text x="298" y="197" fill="var(--text-primary)" fontSize="7.6" fontWeight="700">Femur (beidseits)</text>
                  <line x1="234" y1="221" x2="294" y2="221" stroke="var(--text-muted)" strokeWidth="0.9" />
                  <text x="298" y="224" fill="var(--text-secondary)" fontSize="7.4" fontWeight="700">Patella (Kniescheibe)</text>
                  <line x1="236" y1="248" x2="294" y2="248" stroke="var(--text-muted)" strokeWidth="0.9" />
                  <text x="298" y="251" fill="var(--text-secondary)" fontSize="7.4" fontWeight="700">Tibia &amp; Fibula</text>
                  <line x1="247" y1="272" x2="294" y2="272" stroke="var(--text-muted)" strokeWidth="0.9" />
                  <text x="298" y="275" fill="var(--text-secondary)" fontSize="7.4" fontWeight="700">Talus, Calcaneus &amp; Fuß</text>
                </g>
              </svg>
            );
          }}
        </PlateShell>
      ) : (
        <PlateShell
          title="Knochen & Muskel — Schichten- & Teleskop-Explosion"
          subtitle={{
            grundschule: 'Schau dir an, wie ein Knochen innen aussieht und wie ein Muskel aufgebaut ist!',
            matura: 'Vom Röhrenknochen über die Sehne bis hinunter zur Myofibrille',
            uni: 'Osteon-Aufbau, Knochenmark & hierarchische Myologie'
          }}
          level={level}
          parts={BONE_MUSCLE_PARTS}
        >
          {({ explode, selectedPartId, onSelectPart }) => {
            const hl = (id: string) => ({
              stroke: selectedPartId === id ? '#facc15' : '#4a3d31',
              strokeWidth: selectedPartId === id ? 2.6 : 1.3,
              cursor: 'pointer'
            });

            return (
              <svg viewBox="0 0 420 260" aria-label="Knochen und Muskel Explosionsmodell">
                <defs>
                  <linearGradient id="boneCylGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#d6cbb4" />
                    <stop offset="45%" stopColor="#f8f3e8" />
                    <stop offset="100%" stopColor="#b8ab92" />
                  </linearGradient>
                  <radialGradient id="muscleBellyGrad" cx="40%" cy="35%" r="70%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#7f1d1d" />
                  </radialGradient>
                </defs>
                <g transform={`translate(${-explode * 26}, 0)`} onClick={() => onSelectPart('periost')}>
                  <rect x="34" y="56" width="84" height="148" rx="18" fill="url(#boneCylGrad)" {...hl('periost')} />
                </g>
                <g transform={`translate(${-explode * 12}, 0)`} onClick={() => onSelectPart('spongiosa')}>
                  <rect x="46" y="68" width="60" height="44" rx="10" fill="#c7baa2" {...hl('spongiosa')} />
                  <line x1="54" y1="76" x2="96" y2="104" stroke="#8c7d66" strokeWidth="1.5" pointerEvents="none" />
                  <line x1="96" y1="76" x2="54" y2="104" stroke="#8c7d66" strokeWidth="1.5" pointerEvents="none" />
                </g>
                <g transform={`translate(${-explode * 6}, 0)`} onClick={() => onSelectPart('marrow')}>
                  <rect x="58" y="114" width="36" height="76" rx="12" fill="#dc2626" {...hl('marrow')} />
                </g>
                <g onClick={() => onSelectPart('tendon')}>
                  <path d="M118 118 L168 112 L168 148 L118 142 Z" fill="#f1ece1" {...hl('tendon')} />
                </g>
                <g transform={`translate(${explode * 12}, 0)`} onClick={() => onSelectPart('fascicle')}>
                  <ellipse cx="212" cy="130" rx="54" ry="42" fill="url(#muscleBellyGrad)" {...hl('fascicle')} />
                  <circle cx="236" cy="116" r="12" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.2" />
                  <circle cx="236" cy="144" r="12" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.2" />
                </g>
                <g transform={`translate(${explode * 36}, 0)`} onClick={() => onSelectPart('fascicle')}>
                  <rect x="236" y="114" width="66" height="32" rx="14" fill="#dc2626" {...hl('fascicle')} />
                  <circle cx="298" cy="130" r="10" fill="#fb7185" stroke="#fecdd3" strokeWidth="1.2" />
                </g>
                <g transform={`translate(${explode * 54}, 0)`} onClick={() => onSelectPart('myofibril')}>
                  <rect x="294" y="121" width="58" height="18" rx="8" fill="#fb7185" {...hl('myofibril')} />
                  {[302, 314, 326, 338].map((sx) => (
                    <line key={sx} x1={sx} y1="122" x2={sx} y2="138" stroke="#facc15" strokeWidth="2" pointerEvents="none" />
                  ))}
                </g>
                <text x="76" y="226" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontWeight="700">Röhrenknochen</text>
                <text x="212" y="226" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontWeight="700">Muskel → Faszikel → Myofibrille</text>
              </svg>
            );
          }}
        </PlateShell>
      )}
    </div>
  );
};
