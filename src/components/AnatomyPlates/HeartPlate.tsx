import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'aorta',
    label: 'Aortenbogen',
    latin: 'Arcus aortae',
    color: '#ef4444',
    x: 50,
    y: 18,
    desc: {
      grundschule: 'Die riesige rote Hauptstraße, durch die frisches Blut in den ganzen Körper saust.',
      matura: 'Entspringt dem linken Ventrikel und versorgt Kopf, Arme und den gesamten Körperkreislauf.',
      uni: 'Elastische Arterie (Windkesseleffekt) mit Truncus brachiocephalicus, A. carotis communis sin. und A. subclavia sin.'
    }
  },
  {
    id: 'svc',
    label: 'Obere Hohlvene',
    latin: 'Vena cava superior',
    color: '#60a5fa',
    x: 34,
    y: 32,
    desc: {
      grundschule: 'Bringt das verbrauchte blaue Blut aus Kopf und Armen zurück zum Herzen.',
      matura: 'Mündet zusammen mit der Vena cava inferior in den rechten Vorhof.',
      uni: 'Entsteht aus den Vv. brachiocephalicae dextra et sinistra; druckarmes Niederdrucksystem.'
    }
  },
  {
    id: 'pulmonary',
    label: 'Lungenarterie',
    latin: 'Truncus pulmonalis',
    color: '#3b82f6',
    x: 57,
    y: 31,
    desc: {
      grundschule: 'Bringt das verbrauchte blaue Blut in die Lunge zum Sauerstoff-Auftanken.',
      matura: 'Führt O₂-armes Blut aus dem rechten Ventrikel zu beiden Lungenflügeln.',
      uni: 'Niederdrucksystem; teilt sich in A. pulmonalis dextra und sinistra unter dem Aortenbogen.'
    }
  },
  {
    id: 'ra',
    label: 'Rechter Vorhof',
    latin: 'Atrium dextrum',
    color: '#38bdf8',
    x: 35,
    y: 47,
    desc: {
      grundschule: 'Der rechte obere Warteraum, in dem das verbrauchte Blut ankommt.',
      matura: 'Empfängt venöses Blut aus V. cava sup./inf. und Sinus coronarius; trägt den Sinusknoten.',
      uni: 'Mm. pectinati, Crista terminalis, Fossa ovalis (Rest des Foramen ovale), ANP-Sekretion.'
    }
  },
  {
    id: 'la',
    label: 'Linker Vorhof',
    latin: 'Atrium sinistrum',
    color: '#fb7185',
    x: 61,
    y: 45,
    desc: {
      grundschule: 'Der linke obere Raum, in dem frisches sauerstoffreiches Blut aus der Lunge landet!',
      matura: 'Nimmt das sauerstoffreiche Blut aus den 4 Lungenvenen auf.',
      uni: 'Glattwandiges Atrium mit kleinem linkem Herzohr (Auricula sinistra — häufiger Thrombenort bei VHF).'
    }
  },
  {
    id: 'tricuspid',
    label: 'Trikuspidalklappe',
    latin: 'Valva atrioventricularis dextra',
    color: '#facc15',
    x: 40,
    y: 62,
    desc: {
      grundschule: 'Eine clevere Einbahn-Tür mit drei Segeln zwischen rechtem Vorhof und rechter Kammer.',
      matura: 'Verhindert den Rückfluss von Blut aus dem rechten Ventrikel in den rechten Vorhof (Systole).',
      uni: '3 Segel (Cuspis ant./post./septalis), verankert über Chordae tendineae an Mm. papillares.'
    }
  },
  {
    id: 'pulm-valve',
    label: 'Pulmonalklappe',
    latin: 'Valva trunci pulmonalis',
    color: '#eab308',
    x: 48,
    y: 43,
    desc: {
      grundschule: 'Die kleine Taschen-Tür am Eingang zur Lungenarterie!',
      matura: 'Drei halbmondförmige Taschen verhindern den Rückfluss aus dem Truncus pulmonalis in den RV.',
      uni: 'Schluss erzeugt gemeinsam mit der Aortenklappe den 2. Herzton (S2 „Dub“).'
    }
  },
  {
    id: 'mitral',
    label: 'Mitralklappe',
    latin: 'Valva atrioventricularis sinistra',
    color: '#fde047',
    x: 62,
    y: 57,
    desc: {
      grundschule: 'Eine extra starke Einbahn-Tür mit zwei Segeln auf der linken Herzseite.',
      matura: 'Trennt linken Vorhof und linken Ventrikel; hält dem hohen Systemdruck stand.',
      uni: 'Zweisegelige Klappe (Cuspis anterior/posterior); ihr Schluss dominiert den 1. Herzton (S1).'
    }
  },
  {
    id: 'rv',
    label: 'Rechte Kammer (RV)',
    latin: 'Ventriculus dexter',
    color: '#2563eb',
    x: 44,
    y: 72,
    desc: {
      grundschule: 'Pumpt das blaue Blut den kurzen Weg zur Lunge!',
      matura: 'Schmalere Muskelwand (~3–4 mm), da im Lungenkreislauf deutlich geringerer Widerstand herrscht.',
      uni: 'Trabeculae carneae, Trabecula septomarginalis (rechter Tawara-Schenkel), Infundibulum.'
    }
  },
  {
    id: 'lv',
    label: 'Linke Kammer (LV)',
    latin: 'Ventriculus sinister',
    color: '#dc2626',
    x: 66,
    y: 70,
    desc: {
      grundschule: 'Die stärkste Pumpe im ganzen Herzen – sie schickt Blut bis in deine Zehenspitzen!',
      matura: 'Rund 3× dickere Myokardwand (~10–12 mm) für den hohen Druck im Körperkreislauf (~120 mmHg).',
      uni: 'Ejektionsfraktion normal 55–70 %; versorgt über A. coronaria dextra & sinistra (Diastolenperfusion!).'
    }
  },
  {
    id: 'septum',
    label: 'Herzscheidewand',
    latin: 'Septum interventriculare',
    color: '#be123c',
    x: 55,
    y: 76,
    desc: {
      grundschule: 'Die feste Trennwand, damit sich rotes und blaues Blut nie vermischen.',
      matura: 'Trennt sauerstoffreiches und sauerstoffarmes Blut strikt; enthält Teile der Erregungsleitung.',
      uni: 'Pars membranacea und Pars muscularis; leitet rechten und linken Tawara-Schenkel.'
    }
  }
];

export const HeartPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Herz — Frontalschnitt (Tafel)"
      subtitle={{
        grundschule: 'Alle 4 Kammern, 4 Klappen und die großen Gefäße im Überblick!',
        matura: 'Vorhöfe, Ventrikel, Segel-/Taschenklappen, Septum & Myokardstärken',
        uni: 'Cor: Endokard, Myokardstärken, Herzskelett & Ausstrombahnen'
      }}
      imageFile="heart.jpg"
      imageAlt="Medizinische Lehrbuchtafel des menschlichen Herzens im Frontalschnitt"
      level={level}
      pins={PINS}
    />
  );
};
