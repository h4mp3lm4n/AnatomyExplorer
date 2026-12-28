import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'capsule',
    label: 'Nierenkapsel',
    latin: 'Capsula fibrosa',
    color: '#fb923c',
    x: 71,
    y: 44,
    desc: {
      grundschule: 'Eine dünne, feste Haut, die die Niere wie ein Schutzmantel umschließt.',
      matura: 'Straffe Bindegewebskapsel, zusätzlich eingebettet in Fettkapsel und Nierenfaszie.',
      uni: 'Schützt das Parenchym; kapsuläre Dehnungsrezeptoren vermitteln den dumpfen Nierenschmerz bei Stauung.'
    }
  },
  {
    id: 'cortex',
    label: 'Nierenrinde',
    latin: 'Cortex renalis',
    color: '#f59e0b',
    x: 64,
    y: 23,
    desc: {
      grundschule: 'Die äußere Schicht, in der eine Million winziger Blut-Siebe stecken!',
      matura: 'Enthält alle Glomeruli (Nierenkörperchen) sowie gewundene Tubulusabschnitte.',
      uni: 'Stark perfundiert (~90 % des renalen Blutflusses); Juxtaglomerulärer Apparat & Renin-Synthese.'
    }
  },
  {
    id: 'medulla',
    label: 'Markpyramiden',
    latin: 'Medulla renalis & Pyramides',
    color: '#e11d48',
    x: 62,
    y: 52,
    desc: {
      grundschule: 'Kegelförmige Straßen, durch die der gefilterte Urin nach innen tropft.',
      matura: 'Enthält die Henle-Schleifen und Sammelrohre zur Konzentration des Endharns.',
      uni: 'Gegenstrommultiplikator baut einen osmotischen Gradienten bis ~1200 mosmol/kg auf.'
    }
  },
  {
    id: 'pelvis',
    label: 'Nierenkelche & Nierenbecken',
    latin: 'Calices & Pelvis renalis',
    color: '#facc15',
    x: 47,
    y: 50,
    desc: {
      grundschule: 'Der kleine Trichter in der Mitte, in dem alle Urin-Tropfen zusammenlaufen.',
      matura: 'Sammelt den fertigen Endharn aus den Papillen und leitet ihn in den Harnleiter.',
      uni: 'Mit Urothel ausgekleidet; autonome Schrittmacherzellen starten hier die Ureterperistaltik.'
    }
  },
  {
    id: 'artery',
    label: 'Nierenarterie',
    latin: 'Arteria renalis',
    color: '#ef4444',
    x: 33,
    y: 44,
    desc: {
      grundschule: 'Bringt das noch ungewaschene Blut mit viel Schwung in die Niere hinein.',
      matura: 'Etwa 20–25 % des gesamten Herzzeitvolumens fließen pro Minute durch beide Nieren.',
      uni: 'Segment-, Interlobar-, Bogen- und Interlobulararterien (funktionelle Endarterien!).'
    }
  },
  {
    id: 'vein',
    label: 'Nierenvene',
    latin: 'Vena renalis',
    color: '#3b82f6',
    x: 33,
    y: 55,
    desc: {
      grundschule: 'Führt das blitzsaubere, frisch gefilterte Blut zurück in deinen Kreislauf!',
      matura: 'Sammelt das venöse Blut und mündet in die untere Hohlvene (V. cava inferior).',
      uni: 'V. renalis sinistra verläuft zwischen Aorta und A. mesenterica superior (Nussknacker-Engstelle).'
    }
  },
  {
    id: 'ureter',
    label: 'Harnleiter',
    latin: 'Ureter',
    color: '#fde047',
    x: 35,
    y: 78,
    desc: {
      grundschule: 'Der schmale Schlauch nach unten zur Harnblase.',
      matura: '25–30 cm langer retroperitonealer Muskelschlauch mit drei physiologischen Engstellen.',
      uni: 'Kreuzt A. iliaca und unterkreuzt A. uterina bzw. Ductus deferens.'
    }
  }
];

export const KidneyPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Niere — Koronarschnitt (Tafel)"
      subtitle={{
        grundschule: 'Schau dir Nierenrinde, Pyramiden, Nierenbecken und Blutgefäße an!',
        matura: 'Rinde, Markpyramiden, Nierenkelche, Becken, Gefäße & Harnleiter',
        uni: 'Ren: Parenchymzonierung, Nierenhilum & Sinus renalis'
      }}
      imageFile="kidney.jpg"
      imageAlt="Medizinische Lehrbuchtafel der menschlichen Niere im Koronarschnitt"
      level={level}
      pins={PINS}
    />
  );
};
