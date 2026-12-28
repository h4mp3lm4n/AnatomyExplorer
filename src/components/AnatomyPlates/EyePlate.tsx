import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'cornea',
    label: 'Hornhaut',
    latin: 'Cornea',
    color: '#38bdf8',
    x: 17,
    y: 50,
    desc: {
      grundschule: 'Das glasklare Fenster ganz vorne am Auge, das das Licht stark bündelt.',
      matura: 'Gefäßfreie, stark gewölbte vordere Schicht; leistet rund zwei Drittel der gesamten Lichtbrechung (~43 dpt).',
      uni: 'Fünfschichtiger Aufbau (Epithel, Bowman, Stroma, Descemet, Endothel) mit Pumpenfunktion gegen Quellung.'
    }
  },
  {
    id: 'iris',
    label: 'Iris & Pupille',
    latin: 'Iris & Pupilla',
    color: '#60a5fa',
    x: 23,
    y: 36,
    desc: {
      grundschule: 'Die bunte Regenbogenhaut öffnet und schließt die Pupille je nach Helligkeit.',
      matura: 'Reguliert den Lichteinfall über M. sphincter pupillae (Parasympathikus) und M. dilatator pupillae (Sympathikus).',
      uni: 'Vordere Uvea; Miosis (N. III / Edinger-Westphal) vs. Mydriasis (Th1 / Ggl. cervicale superius).'
    }
  },
  {
    id: 'lens',
    label: 'Linse',
    latin: 'Lens cristallina',
    color: '#7dd3fc',
    x: 30,
    y: 50,
    desc: {
      grundschule: 'Stellt Bilder scharf wie eine Kamera – dick für Bücher, flach für ferne Berge.',
      matura: 'Elastische bikonvexe Linse an Zonulafasern; Akkommodation durch Kontraktion des Ziliarmuskels.',
      uni: 'Avaskuläre Kristallinfasern, Ernährung über Kammerwasser; Altersweitsichtigkeit (Presbyopie) durch Elastizitätsverlust.'
    }
  },
  {
    id: 'ciliary',
    label: 'Ziliarkörper & Zonulafasern',
    latin: 'Corpus ciliare & Fibrae zonulares',
    color: '#f59e0b',
    x: 28,
    y: 28,
    desc: {
      grundschule: 'Kleine Muskel- und Haltefäden, die deine Linse dick oder flach ziehen!',
      matura: 'Produziert das Kammerwasser und steuert über die Zonulafasern die Linsenkrümmung.',
      uni: 'Nicht-pigmentiertes Ziliarepithel sezerniert Kammerwasser (Abfluss über Schlemm-Kanal im Kammerwinkel).'
    }
  },
  {
    id: 'vitreous',
    label: 'Glaskörper',
    latin: 'Corpus vitreum',
    color: '#2dd4bf',
    x: 47,
    y: 50,
    desc: {
      grundschule: 'Die klare Götterspeise im Auge, damit der Augapfel schön rund bleibt.',
      matura: 'Gelartige Masse aus Wasser (~98 %), Kollagen und Hyaluronsäure; stabilisiert den Bulbus.',
      uni: 'Extrazelluläre Matrix mit Hyalozyten; hält die Retina mechanisch an die Aderhaut angedrückt.'
    }
  },
  {
    id: 'retina',
    label: 'Netzhaut & Fovea centralis',
    latin: 'Retina & Macula lutea',
    color: '#f43f5e',
    x: 59,
    y: 53,
    desc: {
      grundschule: 'Millionen winziger Licht- und Farbdetektive – in der kleinen Grube siehst du am allerschärfsten!',
      matura: 'Enthält Stäbchen (Hell/Dunkel) und Zapfen (Rot/Grün/Blau); Fovea centralis = Ort des schärfsten Sehens.',
      uni: '10-schichtige inverse Retina mit RPE, Photorezeptoren, Bipolar-/Ganglienzellen und cGMP-Phototransduktion.'
    }
  },
  {
    id: 'optic-disc',
    label: 'Sehnervenpapille (Blinder Fleck)',
    latin: 'Discus nervi optici',
    color: '#facc15',
    x: 72,
    y: 59,
    desc: {
      grundschule: 'Hier laufen alle Nervenfäden aus dem Auge zusammen – an dieser kleinen Stelle gibt es keine Lichtfühler.',
      matura: 'Austrittsstelle der Ganglienzellaxone und der Netzhautgefäße (A./V. centralis retinae).',
      uni: 'Rezeptorfreier Bereich (~15° temporal im Gesichtsfeld); Stauungspapille als Hinweis auf erhöhten Hirndruck.'
    }
  },
  {
    id: 'sclera',
    label: 'Leder- & Aderhaut',
    latin: 'Sclera & Choroidea',
    color: '#cbd5e1',
    x: 55,
    y: 19,
    desc: {
      grundschule: 'Die weiße stabile Außenhaut schützt das Auge und versorgt es mit Blut.',
      matura: 'Feste Sklera als Schutzform; stark durchblutete Choroidea ernährt die äußeren Netzhautschichten.',
      uni: 'Straffes Kollagen-I-Geflecht (Sklera) und fenestrierte Choriokapillaris mit Bruch-Membran.'
    }
  },
  {
    id: 'muscle',
    label: 'Äußerer Augenmuskel',
    latin: 'Musculus rectus superior',
    color: '#fb7185',
    x: 46,
    y: 10,
    desc: {
      grundschule: 'Sechs kleine Muskeln drehen dein Auge blitzschnell nach links, rechts, oben und unten.',
      matura: 'Einer von 6 äußeren Augenmuskeln (4 gerade, 2 schräge) zur präzisen Blicksteuerung.',
      uni: 'Innervation: „LR6 SO4 Rest 3“ — N. abducens (VI), N. trochlearis (IV), N. oculomotorius (III).'
    }
  },
  {
    id: 'optic-nerve',
    label: 'Sehnerv',
    latin: 'Nervus opticus (II)',
    color: '#eab308',
    x: 86,
    y: 61,
    desc: {
      grundschule: 'Das Datenkabel, das alle fertigen Bilder direkt ins Gehirn sendet.',
      matura: 'Bündelt ~1 Mio. Ganglienzellaxone und zieht durch den knöchernen Kanal ins Gehirn.',
      uni: 'Diencephaler Bahnteil (Oligodendrozyten-Myelin, Meningen/Liquor) mit zentraler A./V. centralis retinae.'
    }
  }
];

export const EyePlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Auge — Sagittalschnitt (Tafel)"
      subtitle={{
        grundschule: 'Entdecke Hornhaut, Linse, Glaskörper, Netzhaut und Sehnerv!',
        matura: 'Dioptrischer Apparat, Retina, Fovea, Uvea & Sehnerv',
        uni: 'Bulbus oculi: Tunica fibrosa, vasculosa & interna (inverse Retina)'
      }}
      imageFile="eye.jpg"
      imageAlt="Medizinische Lehrbuchtafel des menschlichen Auges im Sagittalschnitt"
      level={level}
      pins={PINS}
    />
  );
};
