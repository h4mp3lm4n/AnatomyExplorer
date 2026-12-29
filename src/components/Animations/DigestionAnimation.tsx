import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
  organId?: string;
}

interface OrganFlowStep {
  title: string;
  desc: Record<KnowledgeLevel, string>;
}

interface OrganFlowDef {
  id: string;
  label: string;
  subtitle: string;
  accent: string;
  steps: OrganFlowStep[];
}

const ORGAN_FLOWS: Record<string, OrganFlowDef> = {
  zunge: {
    id: 'zunge',
    label: 'Zunge & Geschmack',
    subtitle: 'Schmecken, Bolusformung & Artikulation',
    accent: '#fb7185',
    steps: [
      {
        title: 'Geschmacksknospen prüfen',
        desc: {
          grundschule: 'Sobald Saft oder Essen die Zungen-Hubbel berührt, melden Geschmacksknospen süß, sauer, salzig, bitter oder umami!',
          matura: 'Wasserlösliche Moleküle gelangen in die Geschmacksporen der Papillen (Pilz-, Blätter-, Wallpapillen) und reizen Sinneszellen.',
          uni: 'ENaC (salzig), OTOP1 (sauer), GPCRs T1R/T2R + Gustducin → PLCβ2 → TRPM5 → ATP (süß/umami/bitter).'
        }
      },
      {
        title: 'Bolusformung mit Speichel',
        desc: {
          grundschule: 'Deine Zunge schiebt das Essen geschickt zwischen die Zähne und rollt es zu einem weichen Bissen.',
          matura: 'Intrinsische und extrinsische Zungenmuskeln mischen zerkleinerte Nahrung mit Speichel-Muzinen zum schluckfertigen Bolus.',
          uni: 'Feinkoordination über N. hypoglossus (XII); gleichzeitig taktile/thermische Prüfung über N. lingualis (V3).'
        }
      },
      {
        title: 'Orale Schluckphase',
        desc: {
          grundschule: 'Die Zunge drückt den Bissen gegen den Gaumen und schiebt ihn sicher in den Rachen.',
          matura: 'Willkürliche Aufwärts-/Rückwärtsbewegung der Zunge gegen den harten Gaumen löst den Schluckreflex aus.',
          uni: 'Sobald der Bolus die Gaumenbögen (IX) berührt, übernimmt das Schluckzentrum in der Medulla oblongata.'
        }
      },
      {
        title: 'Artikulation (Sprechen)',
        desc: {
          grundschule: 'Für Laute wie L, T, R und S tippt die Zunge blitzschnell an Zähne und Gaumen!',
          matura: 'Millimetergenaue Formänderungen der Zunge modellieren den aus dem Kehlkopf kommenden Luftstrom zu Sprachlauten.',
          uni: 'Vokale über Resonanzraum-Modulation; Konsonanten (dentale, alveolare, velare) über gezielte Engen/Verschlüsse.'
        }
      }
    ]
  },
  mundhoehle: {
    id: 'mundhoehle',
    label: 'Mundhöhle & Speichel',
    subtitle: 'Zähne, Speicheldrüsen & α-Amylase',
    accent: '#fb923c',
    steps: [
      {
        title: 'Zerkleinern (Mastikation)',
        desc: {
          grundschule: 'Schneidezähne beißen ab, Backenzähne mahlen alles ganz fein.',
          matura: 'Mechanische Oberflächenvergrößerung durch Schneide-, Eck- und Mahlzähne.',
          uni: 'Kiefermuskeln (Mm. masseter, temporalis, pterygoidei; V3) erzeugen hohe Kaukräfte.'
        }
      },
      {
        title: 'Speichel & Enzymstart',
        desc: {
          grundschule: 'Speichel macht Brot rutschig und schmeckt es nach einer Weile leicht süß!',
          matura: 'α-Amylase (Ptyalin) beginnt bei pH ~7 die Stärkespaltung zu Maltose.',
          uni: 'Parotis (serös), Submandibularis (gemischt), Sublingualis (mukös); Lysozym & sIgA als Erstabwehr.'
        }
      },
      {
        title: 'Bolus & Weitergabe',
        desc: {
          grundschule: 'Die Zunge formt eine weiche Kugel und schickt sie auf die Reise in die Speiseröhre.',
          matura: 'Muzine binden den Speisebrei; der Bolus gelangt in die pharyngeale Schluckphase.',
          uni: 'Übergang willkürliche (orale) → reflektorische (pharyngeale) Phase.'
        }
      }
    ]
  },
  speiseroehre: {
    id: 'speiseroehre',
    label: 'Speiseröhre & Schluckakt',
    subtitle: '3 Schluckphasen, Peristaltik & UÖS',
    accent: '#f59e0b',
    steps: [
      {
        title: '1. Orale Phase (willkürlich)',
        desc: {
          grundschule: 'Du entscheidest bewusst zu schlucken – die Zunge schiebt den Bissen nach hinten.',
          matura: 'Der Bolus wird durch Zungendruck gegen den harten Gaumen in den Oropharynx befördert.',
          uni: 'Willkürliche Innervation (V, VII, XII); Auslösung der Reflextrigger an den Gaumenbögen.'
        }
      },
      {
        title: '2. Pharyngeale Phase (Reflex)',
        desc: {
          grundschule: 'Der Kehldeckel klappt blitzschnell zu, damit kein Krümel in die Lunge rutscht!',
          matura: 'Gaumensegel verschließt den Nasenrachen, Kehlkopf hebt sich, Epiglottis dichtet die Trachea ab (~0,5 s Schluckapnoe).',
          uni: 'Zentraler Schluckgenerator (Medulla, IX/X); Relaxation des oberen Ösophagussphinkters (OÖS).'
        }
      },
      {
        title: '3. Ösophageale Peristaltik',
        desc: {
          grundschule: 'Kräftige Muskelwellen drücken das Essen in 4–8 Sekunden weiter – sogar im Kopfstand!',
          matura: 'Ringmuskel kontrahiert hinter dem Bolus, Längsmuskel öffnet davor (propulsive Peristaltik).',
          uni: 'Oberes Drittel quergestreift, unteres glatt; Plexus myentericus (Auerbach) steuert die Welle.'
        }
      },
      {
        title: 'UÖS-Öffnung & Refluxschutz',
        desc: {
          grundschule: 'Die Tür zum Magen öffnet sich kurz und schließt danach sofort wieder dicht ab.',
          matura: 'Der untere Ösophagussphinkter entspannt sich kurz, dann schützt er vor saurem Reflux.',
          uni: 'NO/VIP-vermittelte Relaxation des UÖS; spitzer His-Winkel + Zwerchfellschlinge als Antirefluxbarriere.'
        }
      }
    ]
  },
  magen: {
    id: 'magen',
    label: 'Magen',
    subtitle: 'Säure-Barriere, Kneten & Eiweißspaltung',
    accent: '#ef4444',
    steps: [
      {
        title: 'Speichern & Durchkneten',
        desc: {
          grundschule: 'Starke Magenmuskeln kneten alles stundenlang zu einem gleichmäßigen Brei.',
          matura: 'Drei Muskelschichten (längs, ring, schräg) formen den Chymus; Fundus dient als Speicher.',
          uni: 'Rezeptive Relaxation (NO/VIP) im Fundus; Schrittmacher im Corpus steuert antrale Mischwellen.'
        }
      },
      {
        title: 'Säurebad & Keimschutz',
        desc: {
          grundschule: 'Starke Magensäure macht gefährliche Keime unschädlich – eine Schleimdecke schützt den Magen!',
          matura: 'Belegzellen bilden HCl (pH 1,5–2) und Intrinsic Factor; Schleim-HCO₃⁻-Barriere schützt die Wand.',
          uni: 'H⁺/K⁺-ATPase stimuliert durch Gastrin (CCK-B), Histamin (H₂/cAMP) und ACh (M₃).'
        }
      },
      {
        title: 'Protein-Vorverdauung & Pylorus',
        desc: {
          grundschule: 'Das Enzym Pepsin schneidet Eiweiß klein; der Magenpförtner lässt immer kleine Löffelchen weiter.',
          matura: 'Pepsinogen wird durch HCl zu Pepsin aktiviert; der Pylorus entleert den Chymus portioniert ins Duodenum.',
          uni: 'Endopeptidase Pepsin (pH-Optimum ~2); enterogastrischer Reflex (CCK/Sekretin) bremst die Entleerung.'
        }
      }
    ]
  },
  leber: {
    id: 'leber',
    label: 'Leber & Galle',
    subtitle: 'Läppchen, Stoffwechsel, Entgiftung & Galle',
    accent: '#a855f7',
    steps: [
      {
        title: 'Doppelte Blutzufuhr (Läppchen)',
        desc: {
          grundschule: 'Alles Blut mit Nährstoffen aus dem Darm fließt zuerst zur Kontrolle durch die Leber!',
          matura: 'Nährstoffreiches Pfortaderblut (~75 %) und sauerstoffreiches Arterienblut (~25 %) mischen sich in den Sinusoiden.',
          uni: 'Glisson-Trias (V. portae, A. hepatica, Gallengang) speist sechseckige Leberläppchen Richtung Zentralvene.'
        }
      },
      {
        title: 'Stoffwechsel & Speicher',
        desc: {
          grundschule: 'Die Leber speichert Zucker für später und baut wichtige Bausteine fürs Blut.',
          matura: 'Reguliert Blutzucker (Glykogen/Glukoneogenese), bildet Albumin, Gerinnungsfaktoren und Harnstoff.',
          uni: 'Metabolische Zonierung: Zone 1 (Gluconeogenese, Harnstoffzyklus), Zone 3 (Glykolyse, CYP450).'
        }
      },
      {
        title: 'Entgiftung & Galle',
        desc: {
          grundschule: 'Sie macht Giftstoffe harmlos und stellt grüne Galle her, die Fett wie Spülmittel löst.',
          matura: 'Biotransformation von Medikamenten/Alkohol; tägliche Bildung von 0,6–1 L Galle für die Fettverdauung.',
          uni: 'Phase-I (CYP450) & Phase-II (Glukuronidierung); enterohepatischer Kreislauf der Gallensäuren.'
        }
      }
    ]
  },
  duenndarm: {
    id: 'duenndarm',
    label: 'Dünndarm (Zotten)',
    subtitle: 'Enzymspaltung & Hauptort der Nährstoffaufnahme',
    accent: '#fb923c',
    steps: [
      {
        title: 'Neutralisation & Enzyme',
        desc: {
          grundschule: 'Saft aus Leber und Bauchspeicheldrüse bremst die Magensäure und zerlegt Fette, Zucker & Eiweiß!',
          matura: 'HCO₃⁻ neutralisiert den sauren Chymus; Galle emulgiert Fette, Lipase/Amylase/Proteasen spalten komplett.',
          uni: 'Sekretin (HCO₃⁻), CCK (Galle & Azini); Enteropeptidase aktiviert Trypsinogen → Trypsin.'
        }
      },
      {
        title: 'Riesige Zotten-Oberfläche',
        desc: {
          grundschule: 'Millionen winziger „Finger“ (Darmzotten) saugen alle guten Nährstoffe ins Blut auf!',
          matura: 'Kerckring-Falten + Zotten + Mikrovilli vergrößern die Resorptionsfläche auf ~30–40 m².',
          uni: 'Bürstensaum-Enzyme (Disaccharidasen, Peptidasen) sorgen für die finale Kontaktverdauung.'
        }
      },
      {
        title: 'Transport in Blut & Lymphe',
        desc: {
          grundschule: 'Zucker & Eiweiß wandern ins Blut zur Leber; Fett reist zuerst durch die Lymphbahnen.',
          matura: 'Glukose/Aminosäuren gelangen über Pfortader zur Leber; langkettige Fette als Chylomikronen in die Lymphe.',
          uni: 'SGLT1/GLUT2 (Glukose), PEPT1 (Di-/Tripeptide), Mizellen → Chylomikronen → Ductus thoracicus.'
        }
      }
    ]
  },
  dickdarm: {
    id: 'dickdarm',
    label: 'Dickdarm & Mikrobiom',
    subtitle: 'Wasser-Rückgewinnung & Darmbakterien',
    accent: '#ca8a04',
    steps: [
      {
        title: 'Wasser & Salze sparen',
        desc: {
          grundschule: 'Der Dickdarm saugt das restliche Wasser wieder zurück, damit dein Körper nicht austrocknet.',
          matura: 'Resorbiert täglich ~1–1,5 L Wasser und Elektrolyte (Na⁺, Cl⁻) und dickt den Darminhalt ein.',
          uni: 'Zottenfreie Krypten; aldosteronregulierte Na⁺-Resorption über ENaC-Kanäle im Colon.'
        }
      },
      {
        title: 'Mikrobiom fermentiert',
        desc: {
          grundschule: 'Milliarden nützlicher Darmbakterien knabbern Ballaststoffe und bauen gesunde Vitamine!',
          matura: 'Das Mikrobiom spaltet unverdauliche Ballaststoffe und bildet kurzkettige Fettsäuren & Vitamin K.',
          uni: 'Butyrat dient als Hauptenergiequelle der Kolonozyten; fördert Barriere & Schleimhautimmunität.'
        }
      },
      {
        title: 'Speicherung & Ausscheidung',
        desc: {
          grundschule: 'Die letzten Reste werden gesammelt, bis du ganz in Ruhe auf die Toilette gehst.',
          matura: 'Massenbewegungen schieben den geformten Stuhl ins Rektum; innerer/äußerer Sphinkter sichern die Kontinenz.',
          uni: 'M. sphincter ani internus (unwillkürlich, vegetativ) & externus (willkürlich, N. pudendus).'
        }
      }
    ]
  }
};

const STATIONS = [
  { id: 'mund', organKey: 'mundhoehle', label: 'Mund / Zunge', x: 42, y: 44 },
  { id: 'speiseroehre', organKey: 'speiseroehre', label: 'Speiseröhre', x: 100, y: 78 },
  { id: 'magen', organKey: 'magen', label: 'Magen', x: 158, y: 120 },
  { id: 'leber-pankreas', organKey: 'leber', label: 'Leber / Galle', x: 214, y: 88 },
  { id: 'duenndarm', organKey: 'duenndarm', label: 'Dünndarm', x: 268, y: 138 },
  { id: 'dickdarm', organKey: 'dickdarm', label: 'Dickdarm', x: 320, y: 100 }
];

const STATION_TEXT: Record<string, Record<KnowledgeLevel, string>> = {
  mund: {
    grundschule: 'Zähne mahlen das Essen klein, die Zunge schmeckt und formt den Bissen.',
    matura: 'Mechanische Zerkleinerung + α-Amylase (pH ~7); Zunge prüft Geschmack & startet den Schluckakt.',
    uni: 'Kauen, Muzin-Bolusbildung, α-Amylase, Lysozym & sIgA; Gustducin/ENaC-Transduktion.'
  },
  speiseroehre: {
    grundschule: 'Muskelwellen schieben den Bissen in wenigen Sekunden sicher nach unten.',
    matura: '3 Schluckphasen & propulsive Peristaltik (4–8 s) bis zum unteren Ösophagussphinkter.',
    uni: 'Plattenepithel → Z-Linie; NO/VIP-vermittelte Relaxation des UÖS.'
  },
  magen: {
    grundschule: 'Saurer Magensaft knetet alles zu Brei und schützt vor Bazillen.',
    matura: 'HCl (pH 1,5–2) denaturiert Proteine; Pepsin startet Eiweißspaltung; Intrinsic Factor.',
    uni: 'Parietalzellen (H⁺/K⁺-ATPase), Hauptzellen (Pepsinogen), Gastrin/Histamin (H₂)/ACh (M₃).'
  },
  'leber-pankreas': {
    grundschule: 'Leber liefert Galle gegen Fett, Bauchspeicheldrüse schickt Verdauungs-Helfer!',
    matura: 'Galle emulgiert Fette; Pankreas neutralisiert Säure (HCO₃⁻) und liefert Enzyme.',
    uni: 'Sekretin (HCO₃⁻), CCK (Gallenblase + Azini); Mizellenbildung & Enteropeptidase.'
  },
  duenndarm: {
    grundschule: 'Millionen winziger Darmzotten saugen alle guten Nährstoffe ins Blut auf!',
    matura: 'Hauptort der Resorption (~90 %) über Falten, Zotten & Mikrovilli (~30–40 m²).',
    uni: 'SGLT1/GLUT2 (Zucker), PEPT1 (Peptide), Chylomikronen (Lymphe); Brunner-Drüsen.'
  },
  dickdarm: {
    grundschule: 'Spart das letzte Wasser und füttert deine Milliarden lieben Darmbakterien.',
    matura: 'Wasser-/Elektrolytresorption; Mikrobiom fermentiert Ballaststoffe & bildet Vitamin K.',
    uni: 'ENaC-gesteuerte Na⁺-Resorption (Aldosteron), Butyrat für Kolonozyten.'
  }
};

function resolveOrganFlowKey(organId?: string): string | null {
  if (!organId) return null;
  if (organId === 'gallenblase' || organId === 'bauchspeicheldruese') return 'leber';
  if (ORGAN_FLOWS[organId]) return organId;
  return null;
}

export const DigestionAnimation: React.FC<Props> = ({ level, organId }) => {
  const mappedKey = resolveOrganFlowKey(organId);
  const [viewMode, setViewMode] = useState<'overview' | 'organ'>(mappedKey ? 'organ' : 'overview');
  const [selectedOrganKey, setSelectedOrganKey] = useState<string>(mappedKey ?? 'magen');
  const [organStep, setOrganStep] = useState(0);

  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const { time: autoTime, setTime: setAutoTime } = useSimClock(auto && viewMode === 'overview', 1, 1 / 2.4);

  useEffect(() => {
    const next = resolveOrganFlowKey(organId);
    if (next) {
      setSelectedOrganKey(next);
      setViewMode('organ');
      setOrganStep(0);
      setAuto(false);
    }
  }, [organId]);

  useEffect(() => {
    if (!auto || viewMode !== 'overview') return;
    const nextIdx = Math.floor(autoTime) % STATIONS.length;
    setIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  }, [autoTime, auto, viewMode]);

  void setAutoTime;

  const activeStation = STATIONS[index];
  const organFlow = ORGAN_FLOWS[selectedOrganKey] ?? ORGAN_FLOWS.magen;
  const activeOrganStep = organFlow.steps[organStep] ?? organFlow.steps[0];

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>
            {viewMode === 'organ' ? organFlow.label : 'Reise der Nahrung (Gesamtüberblick)'}
          </h4>
          <span>
            {viewMode === 'organ'
              ? `${organFlow.subtitle} · Schritt ${organStep + 1} / ${organFlow.steps.length}`
              : `Station ${index + 1} / ${STATIONS.length}: ${activeStation.label}`}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 5 }}>
          <button
            className={`sim-btn ${viewMode === 'overview' ? 'primary' : ''}`}
            type="button"
            onClick={() => setViewMode('overview')}
          >
            Übersicht
          </button>
          <button
            className={`sim-btn ${viewMode === 'organ' ? 'primary' : ''}`}
            type="button"
            onClick={() => {
              setAuto(false);
              setViewMode('organ');
            }}
          >
            Einzelorgan
          </button>
        </div>
      </div>

      {viewMode === 'overview' ? (
        <>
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
                    <text x={s.x} y={s.y - 18} textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontWeight="700">
                      {s.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="sim-controls" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
            <button className="sim-btn primary" type="button" onClick={() => setAuto((a) => !a)}>
              {auto ? <Pause size={13} /> : <Play size={13} />} {auto ? 'Pause' : 'Abspielen'}
            </button>
            <button
              className="sim-btn"
              type="button"
              onClick={() => {
                setSelectedOrganKey(activeStation.organKey);
                setOrganStep(0);
                setViewMode('organ');
              }}
            >
              Details: {activeStation.label} →
            </button>
          </div>
          <div className="sim-note">
            <strong>{activeStation.label}:</strong> {STATION_TEXT[activeStation.id][level]}
          </div>
        </>
      ) : (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
            {Object.values(ORGAN_FLOWS).map((f) => (
              <button
                key={f.id}
                type="button"
                className={`sim-btn ${f.id === selectedOrganKey ? 'primary' : ''}`}
                style={{ padding: '3px 7px', fontSize: '0.7rem' }}
                onClick={() => {
                  setSelectedOrganKey(f.id);
                  setOrganStep(0);
                }}
              >
                {f.label.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="sim-stage">
            <svg viewBox="0 0 400 156" aria-label={`${organFlow.label} Funktionsablauf`}>
              <line x1="64" y1="68" x2="336" y2="68" stroke="var(--border-strong)" strokeWidth="6" strokeLinecap="round" />
              <line
                x1="64"
                y1="68"
                x2={64 + (272 * organStep) / Math.max(1, organFlow.steps.length - 1)}
                y2="68"
                stroke={organFlow.accent}
                strokeWidth="6"
                strokeLinecap="round"
                style={{ transition: 'x2 0.4s ease' }}
              />
              {organFlow.steps.map((st, idx) => {
                const cx = 64 + (272 * idx) / Math.max(1, organFlow.steps.length - 1);
                const isAct = idx === organStep;
                const cleanLabel = st.title.replace(/^\d+\.\s*/, '');
                const shortSvgLabel = cleanLabel.length > 18 ? cleanLabel.slice(0, 17).trimEnd() + '…' : cleanLabel;
                return (
                  <g key={st.title} style={{ cursor: 'pointer' }} onClick={() => setOrganStep(idx)}>
                    {isAct && <circle cx={cx} cy="68" r="26" fill={organFlow.accent} opacity="0.22" className="hotspot-pulse" />}
                    <circle
                      cx={cx}
                      cy="68"
                      r={isAct ? 18 : 13}
                      fill={isAct ? organFlow.accent : idx < organStep ? organFlow.accent : 'var(--bg-panel)'}
                      fillOpacity={isAct ? 1 : idx < organStep ? 0.45 : 1}
                      stroke={organFlow.accent}
                      strokeWidth="2.5"
                    />
                    <text
                      x={cx}
                      y="73"
                      textAnchor="middle"
                      fill={isAct ? '#0f172a' : 'var(--text-primary)'}
                      fontSize="11"
                      fontWeight="800"
                    >
                      {idx + 1}
                    </text>
                    <text
                      x={cx}
                      y={idx % 2 === 0 ? 112 : 34}
                      textAnchor="middle"
                      fill={isAct ? 'var(--text-primary)' : 'var(--text-secondary)'}
                      fontSize="8.2"
                      fontWeight={isAct ? '800' : '600'}
                    >
                      {shortSvgLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="sim-controls" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 5 }}>
            {organFlow.steps.map((st, idx) => {
              const cleanLabel = st.title.replace(/^\d+\.\s*/, '').split(/[\s(]/)[0];
              return (
                <button
                  key={st.title}
                  type="button"
                  className={`sim-btn ${idx === organStep ? 'primary' : ''}`}
                  style={{ padding: '4px 8px', fontSize: '0.7rem' }}
                  onClick={() => setOrganStep(idx)}
                >
                  {idx + 1}. {cleanLabel}
                </button>
              );
            })}
          </div>

          <div className="sim-note" style={{ borderLeft: `3px solid ${organFlow.accent}` }}>
            <strong>{activeOrganStep.title}:</strong> {activeOrganStep.desc[level]}
          </div>
        </>
      )}

      <SimContextBox
        level={level}
        accent="#f59e0b"
        content={{
          what: {
            grundschule: 'Vom Mund bis zum Dickdarm wird dein Essen Stück für Stück kleiner gemacht, bis die winzigen Nährstoffe ins Blut passen!',
            matura: 'Mechanische Zerkleinerung, Peristaltik, Enzyme (Amylase, Pepsin, Lipase) und pH-Wechsel erschließen Kohlenhydrate, Proteine und Fette.',
            uni: 'Enterisches Nervensystem (Meissner/Auerbach), gastrointestinale Hormone (Gastrin, CCK, Sekretin) und bürstensaumgebundene Transporter sichern die Resorption.'
          },
          why: {
            grundschule: 'Nur winzige Bausteine können durch die Darmwand schlüpfen und dir Energie zum Wachsen und Spielen geben.',
            matura: 'Jeder Abschnitt übernimmt eine spezialisierte Rolle — von der Keimabwehr durch Magensäure bis zur Wasser-Rückgewinnung im Dickdarm.',
            uni: 'Störungen der Schleimhautbarriere, Enzymsekretion oder Motilität führen zu Malabsorption, Reflux oder Elektrolytverlusten.'
          },
          controls: {
            grundschule: 'Klicke oben zwischen den Stationen und den einzelnen Schritten hin und her, um die ganze Reise zu verfolgen!',
            matura: 'Wähle eine Verdauungsstation direkt aus, um ihren exakten Ablauf in Ruhe Schritt für Schritt durchzugehen.',
            uni: 'Springe über die Nummerntasten gezielt zwischen den Phasen (z. B. orale/pharyngeale/ösophageale Schluckphase oder enzymatischer Abbau).'
          }
        }}
      />
    </div>
  );
};
