import React, { useEffect, useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const SKELETON_PINS: AtlasPin[] = [
  {
    id: 'cranium',
    label: 'Schädel',
    latin: 'Cranium (Neuro- & Viscerocranium)',
    color: '#f59e0b',
    x: 50,
    y: 12,
    desc: {
      grundschule: 'Schützt dein Gehirn, Augen und Innenohr wie ein fester Ritterhelm!',
      matura: '22 Knochen: Os frontale, parietale, temporale, occipitale, sphenoidale, ethmoidale, Maxilla, Mandibula.',
      uni: 'Desmale (Kalotte) und chondrale (Basis) Ossifikation; Suturen & pneumatisierte Sinus.'
    }
  },
  {
    id: 'thorax',
    label: 'Brustkorb & Schlüsselbein',
    latin: 'Sternum, Costae 1–12 & Clavicula',
    color: '#38bdf8',
    x: 46,
    y: 26,
    desc: {
      grundschule: 'Brustbein, 12 Rippenpaare und Schlüsselbein schützen Herz & Lunge.',
      matura: 'Echte (1–7), falsche (8–10) und freie Rippen (11–12); Sternoklavikulargelenk.',
      uni: 'Manubrium/Corpus/Xiphoid, Angulus sterni (2. Rippe), Sulcus costae (VAN-Bündel).'
    }
  },
  {
    id: 'spine',
    label: 'Wirbelsäule',
    latin: 'Columna vertebralis (C1–Co)',
    color: '#a855f7',
    x: 50,
    y: 36,
    desc: {
      grundschule: 'Trägt deinen Kopf und federt mit weichen Bandscheiben jeden Sprung ab.',
      matura: 'Atlas (C1), Axis (C2), 7 HWS-, 12 BWS-, 5 LWS-Wirbel, Os sacrum & Os coccygis.',
      uni: 'Doppel-S-Form, 23 Disci intervertebrales und Canalis vertebralis.'
    }
  },
  {
    id: 'arm',
    label: 'Arm & Hand',
    latin: 'Humerus, Radius, Ulna & Ossa manus',
    color: '#22c55e',
    x: 32,
    y: 34,
    desc: {
      grundschule: 'Oberarm, Speiche, Elle und ganze 27 kleine Knochen in jeder Hand!',
      matura: 'Pro-/Supination im Unterarm; 8 Ossa carpi, 5 Metacarpi, 14 Phalanges.',
      uni: 'Scaphoideum/Lunatum/Triquetrum/Pisiforme | Trapezium/Trapezoideum/Capitatum/Hamatum.'
    }
  },
  {
    id: 'pelvis',
    label: 'Becken',
    latin: 'Pelvis (Os ilium, ischii & pubis)',
    color: '#fb923c',
    x: 50,
    y: 48,
    desc: {
      grundschule: 'Die feste Schüssel zwischen Wirbelsäule und Beinen.',
      matura: 'Darmbein, Sitzbein und Schambein verschmelzen beidseits zum Hüftbein (Os coxae).',
      uni: 'Iliosakralgelenk, Symphysis pubica & Acetabulum; Geschlechtsdimorphismus.'
    }
  },
  {
    id: 'femur',
    label: 'Oberschenkelknochen',
    latin: 'Femur (beidseits)',
    color: '#ef4444',
    x: 44,
    y: 63,
    desc: {
      grundschule: 'Der längste und stärkste Knochen in deinem ganzen Körper!',
      matura: 'Leitet enorme Lauf- und Sprungkräfte über den Schenkelhals ins Hüftgelenk.',
      uni: 'Caput, Collum femoris (CCD ~126°), Trochanter major/minor, Condyli.'
    }
  },
  {
    id: 'patella',
    label: 'Kniescheibe',
    latin: 'Patella',
    color: '#facc15',
    x: 45,
    y: 73,
    desc: {
      grundschule: 'Ein flaches Knochenschild vorne am Knie, das beim Strecken hilft.',
      matura: 'Größtes Sesambein des Körpers; verlängert den Hebelarm des M. quadriceps femoris.',
      uni: 'Eingelagert in die Quadrizepssehne; retropatellar dicker hyaliner Knorpel.'
    }
  },
  {
    id: 'tibia',
    label: 'Schien- & Wadenbein',
    latin: 'Tibia & Fibula',
    color: '#2dd4bf',
    x: 45,
    y: 83,
    desc: {
      grundschule: 'Die beiden stabilen Knochen zwischen Knie und Knöchel.',
      matura: 'Tibia trägt ~90 % des Gewichts; Fibula bildet den Außenknöchel.',
      uni: 'Malleolengabel (Syndesmosis tibiofibularis); Collum fibulae (N. fibularis communis!).'
    }
  },
  {
    id: 'foot',
    label: 'Fußskelett',
    latin: 'Talus, Calcaneus & Ossa pedis',
    color: '#60a5fa',
    x: 44,
    y: 93,
    desc: {
      grundschule: '26 perfekt verzahnte Knochen, die wie eine Brückenfeder jeden Schritt abfedern!',
      matura: '7 Fußwurzel- (Talus, Calcaneus, Naviculare, Cuboideum, Cuneiformia), 5 Mittelfuß-, 14 Zehenknochen.',
      uni: 'OSG/USG & aktiv/passiv verspanntes Längs- und Quergewölbe.'
    }
  }
];

const MUSCLE_PINS: AtlasPin[] = [
  {
    id: 'frontalis',
    label: 'Stirnmuskel',
    latin: 'Musculus frontalis',
    color: '#ef4444',
    x: 50,
    y: 11,
    desc: {
      grundschule: 'Zieht deine Augenbrauen nach oben, wenn du staunst!',
      matura: 'Teil des M. occipitofrontalis; runzelt die Stirn quer (Mimik).',
      uni: 'Innervation durch Rr. temporales des N. facialis (VII); Galea aponeurotica.'
    }
  },
  {
    id: 'facial',
    label: 'Mimische Gesichtsmuskulatur',
    latin: 'Mm. orbicularis oculi, oris & zygomaticus',
    color: '#fb7185',
    x: 50,
    y: 22,
    desc: {
      grundschule: 'Lässt dich lachen, blinzeln, pfeifen und ganz viele Gesichter machen!',
      matura: 'Feine Hautmuskeln rund um Augen, Nase und Mund für den emotionalen Ausdruck.',
      uni: 'Gesamte mimische Muskulatur stammt aus dem 2. Schlundbogen (N. facialis VII).'
    }
  },
  {
    id: 'masseter',
    label: 'Kaumuskel',
    latin: 'Musculus masseter',
    color: '#f59e0b',
    x: 57,
    y: 29,
    desc: {
      grundschule: 'Ein superstarker Backenmuskel zum kräftigen Kauen!',
      matura: 'Schließt den Unterkiefer; einer der stärksten Muskeln bezogen auf seine Größe.',
      uni: 'Kaumuskulatur (1. Schlundbogen) — Innervation durch N. mandibularis (V3).'
    }
  },
  {
    id: 'scm',
    label: 'Kopfwender',
    latin: 'M. sternocleidomastoideus',
    color: '#a855f7',
    x: 54,
    y: 42,
    desc: {
      grundschule: 'Dreht und neigt deinen Kopf geschmeidig nach links und rechts!',
      matura: 'Zieht vom Brust-/Schlüsselbein bis hinter das Ohr (Processus mastoideus).',
      uni: 'Innervation N. accessorius (XI) + Plexus cervicalis; Leitstruktur der Gefäß-Nerven-Scheide.'
    }
  },
  {
    id: 'pectoralis',
    label: 'Großer Brustmuskel',
    latin: 'M. pectoralis major',
    color: '#dc2626',
    x: 39,
    y: 61,
    desc: {
      grundschule: 'Zieht deinen Arm kraftvoll vor die Brust – zum Beispiel beim Klettern oder Werfen!',
      matura: 'Adduktion, Innenrotation und Anteversion im Schultergelenk; Atemhilfsmuskel.',
      uni: 'Nn. pectorales medialis & lateralis; Pars clavicularis, sternocostalis & abdominalis.'
    }
  },
  {
    id: 'intercostals',
    label: 'Tiefe Brust- & Zwischenrippenmuskeln',
    latin: 'Mm. intercostales & pectoralis minor',
    color: '#38bdf8',
    x: 59,
    y: 62,
    desc: {
      grundschule: 'Heben deine Rippen bei jedem Atemzug leicht an!',
      matura: 'Rechte Bildseite zeigt die tiefere Schicht mit Rippen, Plexus brachialis & Gefäßen.',
      uni: 'Mm. intercostales externi (Inspiration), interni/intimi (forcierte Exspiration).'
    }
  },
  {
    id: 'arm-muscles',
    label: 'Deltamuskel & Oberarm',
    latin: 'M. deltoideus & M. biceps brachii',
    color: '#fb923c',
    x: 29,
    y: 62,
    desc: {
      grundschule: 'Heben den Arm zur Seite und beugen den Ellbogen mit ordentlich Schwung!',
      matura: 'Deltamuskel abduziert den Arm; Bizeps beugt Ellbogen und supiniert den Unterarm.',
      uni: 'M. deltoideus (N. axillaris); M. biceps brachii (N. musculocutaneus).'
    }
  },
  {
    id: 'rectus',
    label: 'Gerader Bauchmuskel',
    latin: 'M. rectus abdominis',
    color: '#eab308',
    x: 51,
    y: 86,
    desc: {
      grundschule: 'Hält deinen Bauch stark und hilft dir beim Aufsetzen und Lachen!',
      matura: 'Beugt den Rumpf nach vorne und unterstützt die Bauchpresse.',
      uni: 'Intersectiones tendineae formen das „Sixpack“; Rektusscheide & Nn. intercostales Th5–Th12.'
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
          Muskulatur (Kopf bis Rumpf)
        </button>
      </div>

      {mode === 'skeleton' ? (
        <InteractiveAtlasPlate
          title="Skelett — Gesamtansicht (Tafel)"
          subtitle={{
            grundschule: 'Tippe auf jede Region und lerne alle großen Knochen kennen!',
            matura: 'Systematische Übersicht: Cranium, Wirbelsäule, Thorax, Becken & Extremitäten',
            uni: 'Terminologia Anatomica: Osteologie (206 Knochen beim Erwachsenen)'
          }}
          imageFile="skeleton.jpg"
          imageAlt="Medizinische Lehrbuchtafel des vollständigen menschlichen Skeletts"
          level={level}
          pins={SKELETON_PINS}
        />
      ) : (
        <InteractiveAtlasPlate
          title="Muskulatur — Kopf, Hals & Oberkörper (Tafel)"
          subtitle={{
            grundschule: 'Entdecke deine Lachmuskeln, Kaumuskeln und starken Brust- & Armmuskeln!',
            matura: 'Oberflächliche (links) & tiefe Schicht (rechts) mit Nerven & Gefäßen',
            uni: 'Myologie: mimische/Kaudrüsengruppe, Schultergürtel & Plexus brachialis'
          }}
          imageFile="muscles.jpg"
          imageAlt="Medizinische Lehrbuchtafel der Kopf-, Hals- und Oberkörpermuskulatur"
          level={level}
          pins={MUSCLE_PINS}
        />
      )}
    </div>
  );
};
