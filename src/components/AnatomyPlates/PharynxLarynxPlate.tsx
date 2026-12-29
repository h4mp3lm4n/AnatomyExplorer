import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'nasopharynx',
    label: 'Nasenrachen & Rachenmandel',
    latin: 'Nasopharynx & Tonsilla pharyngea',
    color: '#38bdf8',
    x: 52,
    y: 35,
    desc: {
      grundschule: 'Der obere Abschnitt direkt hinter der Nase. Hier fließt deine Atemluft nach unten, und die Rachenmandel hält wie ein kleiner Wächter schädliche Keime ab.',
      matura: 'Oberste Etage des Rachens (Epipharynx) ausschließlich für den Lufttransport. Hier mündet die Eustachische Röhre (Druckausgleich zum Mittelohr), und an der Decke sitzt die Rachenmandel als Teil des Waldeyerschen Rachenrings.',
      uni: 'Von respiratorischem Flimmerepithel ausgekleidet, das Partikel nach dorsal befördert. Die Tonsilla pharyngea und tubaria bilden die kraniale Abwehrbarriere (MALT) direkt an der Luftkreuzung.'
    }
  },
  {
    id: 'palate',
    label: 'Weicher Gaumen & Gaumensegel',
    latin: 'Palatum molle (Velum palatinum)',
    color: '#fb923c',
    x: 47,
    y: 44,
    desc: {
      grundschule: 'Eine bewegliche kleine Klappe hinten oben im Mund. Wenn du schluckst, klappt sie kurz hoch und verhindert, dass Essen oder Trinken aus Versehen in die Nase rutscht.',
      matura: 'Muskuläre Fortsetzung des harten Gaumens. Beim Schlucken verschließt das Gaumensegel den Nasenrachen dicht nach oben (velopharyngealer Verschluss), beim Atmen hängt es entspannt nach unten.',
      uni: 'Gesteuert vor allem durch Mm. levator und tensor veli palatini (Plexus pharyngeus bzw. N. mandibularis V₃); der M. tensor öffnet gleichzeitig reflektorisch das Ostium pharyngeum der Tuba auditiva.'
    }
  },
  {
    id: 'tongue-tonsil',
    label: 'Zunge & Zungenmandel',
    latin: 'Lingua & Tonsilla lingualis',
    color: '#fb7185',
    x: 37,
    y: 56,
    desc: {
      grundschule: 'Deine starke Zunge formt jeden Bissen zu einer weichen Kugel und schiebt ihn zum Schlucken nach hinten. Am Zungengrund sitzen kleine Abwehrpolster, die Keime abfangen.',
      matura: 'Muskuläres Organ für Geschmack, Bolusformung und Sprachbildung; im Mundrachen (Oropharynx) schließen sich die Zungen- und Gaumenmandeln als lymphatische Abwehrschranke an.',
      uni: 'Intrinsische und extrinsische Skelettmuskeln (N. hypoglossus XII) leiten die willkürliche orale Schluckphase ein; der Waldeyersche Rachenring bildet hier den kaudalen Übergang zum Hypopharynx.'
    }
  },
  {
    id: 'epiglottis',
    label: 'Kehldeckel',
    latin: 'Epiglottis',
    color: '#a855f7',
    x: 48,
    y: 64,
    desc: {
      grundschule: 'Der schlaue Schutzdeckel am Eingang zur Luftröhre! Sobald du schluckst, kippt er blitzschnell über den Luftweg, damit kein einziger Krümel in deine Lunge gerät.',
      matura: 'Elastischer Knorpel, der beim Schluckreflex nach hinten-unten gedrückt wird. Zusammen mit dem Heben des Kehlkopfs und dem Schluss der Stimmlippen dichtet er die Luftröhre sicher ab.',
      uni: 'Aus elastischem Knorpel aufgebaut und lingualseitig von unverhorntem Plattenepithel überzogen; beteiligt an der reflektorischen Schluckapnoe (kurzer Atemstopp während der pharyngealen Phase).'
    }
  },
  {
    id: 'vocal-folds',
    label: 'Kehlkopf & Stimmlippen',
    latin: 'Larynx & Plicae vocales',
    color: '#facc15',
    x: 47,
    y: 78,
    desc: {
      grundschule: 'Hier wohnt deine Stimme! Zwei feine Bänder liegen quer im Kehlkopf und schwingen sanft im Luftstrom, wenn du sprichst, lachst oder dein Lieblingslied singst.',
      matura: 'Knorpelgerüst aus Schild-, Ring- und Stellknorpeln. Die muskulären Stimmlippen öffnen sich weit beim Atmen und schließen sich schwingend bei der Stimmbildung (Phonation).',
      uni: 'Fast alle inneren Kehlkopfmuskeln werden vom N. laryngeus recurrens (Ast des N. vagus X) innerviert (Ausnahme: M. cricothyroideus ← R. externus n. laryngei sup.); Spannung reguliert die Grundfrequenz.'
    }
  },
  {
    id: 'trachea',
    label: 'Luftröhre (vorne)',
    latin: 'Trachea',
    color: '#2dd4bf',
    x: 48,
    y: 90,
    desc: {
      grundschule: 'Die stabile Atemröhre ganz vorne im Hals. Kleine feste Ringe aus Knorpel sorgen dafür, dass sie beim Kopfdrehen oder Bücken niemals zuknickt.',
      matura: 'Vor der Speiseröhre gelegener Luftschlauch mit 16–20 hufeisenförmigen Knorpelspangen und Flimmerepithel, das eingeatmeten Staub kontinuierlich wieder nach oben fegt.',
      uni: 'Die offene Hinterwand (Paries membranaceus mit M. trachealis) liegt direkt der Speiseröhre an und ermöglicht beim Schlucken das nachgiebige Ausweichen größerer Boli.'
    }
  },
  {
    id: 'esophagus',
    label: 'Speiseröhre (hinten)',
    latin: 'Oesophagus',
    color: '#ef4444',
    x: 56,
    y: 86,
    desc: {
      grundschule: 'Liegt direkt hinter der Luftröhre. Wenn du schluckst, rutscht dein Essen hier in sanften Muskelwellen sicher hinab bis in deinen Magen.',
      matura: 'Muskelschlauch hinter der Trachea, der den geschluckten Speisebrei (Bolus) durch wellenartige Kontraktionen (Peristaltik) in 4–8 Sekunden zum Magen befördert.',
      uni: 'Mehrschichtig unverhorntes Plattenepithel schützt vor mechanischer Reibung; im oberen Abschnitt liegt quergestreifte, distal zunehmend glatte Muskulatur unter Steuerung des Plexus myentericus.'
    }
  }
];

export const PharynxLarynxPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Rachen, Kehlkopf & Stimmbänder — Sagittalschnitt (Tafel)"
      subtitle={{
        grundschule: 'Die schlaue Kreuzung im Hals, die Luft und Essen trennt und deine Stimme formt!',
        matura: 'Nasen-/Mund-/Kehlkopfrachen, Mandeln, Gaumensegel, Epiglottis & Stimmlippen',
        uni: 'Pharynx & Larynx: Luft-Speise-Kreuzung, Schluckmechanik & Phonationsapparat'
      }}
      imageFile="pharynx-larynx.jpg"
      imageAlt="Medizinische Lehrbuchtafel von Rachen, Mandeln, Kehldeckel und Kehlkopf im Sagittalschnitt"
      level={level}
      pins={PINS}
    />
  );
};
