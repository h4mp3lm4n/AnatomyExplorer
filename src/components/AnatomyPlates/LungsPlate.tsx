import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'larynx',
    label: 'Kehlkopf',
    latin: 'Larynx',
    color: '#60a5fa',
    x: 50,
    y: 14,
    desc: {
      grundschule: 'Macht deine Stimme und schützt die Luftröhre mit dem kleinen Kehldeckel.',
      matura: 'Knorpelgerüst mit Stimmlippen zur Phonation und Schutz der unteren Atemwege.',
      uni: 'Schild-, Ring-, Stellknorpel & Epiglottis; N. laryngeus recurrens versorgt fast alle inneren Muskeln.'
    }
  },
  {
    id: 'trachea',
    label: 'Luftröhre',
    latin: 'Trachea',
    color: '#38bdf8',
    x: 50,
    y: 33,
    desc: {
      grundschule: 'Die feste Röhre mit Ringen hält deinen Luftweg immer offen!',
      matura: '16–20 hufeisenförmige Knorpelspangen und Flimmerepithel (mukoziliäre Clearance).',
      uni: 'Paries membranaceus mit M. trachealis; Bifurcatio tracheae auf Höhe Th4/Th5 (Carina).'
    }
  },
  {
    id: 'right-lung',
    label: 'Rechter Lungenflügel (3 Lappen)',
    latin: 'Pulmo dexter',
    color: '#fb7185',
    x: 34,
    y: 56,
    desc: {
      grundschule: 'Hat drei gemütliche Abteile und ist etwas größer als der linke Flügel.',
      matura: 'Ober-, Mittel- und Unterlappen, getrennt durch Fissura obliqua und horizontalis.',
      uni: '10 bronchopulmonale Segmente; steilerer rechter Hauptbronchus (höheres Aspirationsrisiko!).'
    }
  },
  {
    id: 'bronchi',
    label: 'Bronchialbaum',
    latin: 'Arbor bronchialis',
    color: '#2dd4bf',
    x: 64,
    y: 51,
    desc: {
      grundschule: 'Verzweigt sich wie ein umgedrehter Baum in tausende feine Luftwege.',
      matura: 'Leitet Luft von den Hauptbronchien über Lappen- und Segmentbronchien bis zu den Bronchiolen.',
      uni: 'Generationen 0–16 (konduktive Zone); glatte Muskulatur β₂-adrenerg dilatierbar.'
    }
  },
  {
    id: 'alveoli',
    label: 'Alveolen-Trauben',
    latin: 'Alveoli pulmonis',
    color: '#14b8a6',
    x: 68,
    y: 69,
    desc: {
      grundschule: 'Winzige dünne Luftbläschen, in denen Sauerstoff ins Blut hüpft!',
      matura: '300–500 Mio. Bläschen (~100 m² Fläche) für passiven Gasaustausch nach Partialdruck.',
      uni: 'Typ-I- & II-Pneumozyten (Surfactant), Blut-Luft-Schranke (~0,5 µm), Euler-Liljestrand-Reflex.'
    }
  },
  {
    id: 'diaphragm',
    label: 'Zwerchfell',
    latin: 'Diaphragma',
    color: '#f43f5e',
    x: 50,
    y: 80,
    desc: {
      grundschule: 'Die Muskelkuppel zieht beim Einatmen nach unten und holt frische Luft hinein!',
      matura: 'Wichtigster Atemmuskel (~75 % der Ruheatmung), gesteuert über N. phrenicus (C3–C5).',
      uni: 'Centrum tendineum mit Foramen v. cavae (Th8), Hiatus oesophageus (Th10) und aorticus (Th12).'
    }
  }
];

export const LungsPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Atemtrakt & Lunge — Schnittansicht (Tafel)"
      subtitle={{
        grundschule: 'Rechts 3 Lappen, links der verzweigte Bronchialbaum mit Luftbläschen!',
        matura: 'Kehlkopf, Luftröhre, Lungenlappen, Bronchialbaum, Alveolen & Zwerchfell',
        uni: 'Systema respiratorium: konduktive vs. respiratorische Zone'
      }}
      imageFile="lungs.jpg"
      imageAlt="Medizinische Lehrbuchtafel der menschlichen Lunge mit Bronchialbaum und Zwerchfell"
      level={level}
      pins={PINS}
    />
  );
};
