import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'epidermis',
    label: 'Oberhaut',
    latin: 'Epidermis',
    color: '#f59e0b',
    x: 48,
    y: 35,
    desc: {
      grundschule: 'Die äußerste Schutzschicht gegen Regen, Schmutz und Bakterien.',
      matura: 'Gefäßfreies mehrschichtig verhorntes Plattenepithel; erneuert sich alle ~28 Tage.',
      uni: 'Stratum basale, spinosum, granulosum, (lucidum) und corneum; Keratino-, Melano- & Langerhans-Zellen.'
    }
  },
  {
    id: 'dermis',
    label: 'Lederhaut',
    latin: 'Dermis (Corium)',
    color: '#fb7185',
    x: 24,
    y: 47,
    desc: {
      grundschule: 'Hier wohnen feine Blutgefäße und viele Fühler für Wärme, Kälte und Kitzeln.',
      matura: 'Straffes kollagenes Bindegewebe mit Gefäßen, Drüsen, Haarfollikeln und Sinnesrezeptoren.',
      uni: 'Stratum papillare & reticulare; Meissner-, Merkel-, Ruffini-Körperchen und AV-Anastomosen.'
    }
  },
  {
    id: 'hair',
    label: 'Haarfollikel & Talgdrüse',
    latin: 'Folliculus pili & Glandula sebacea',
    color: '#a16207',
    x: 29,
    y: 56,
    desc: {
      grundschule: 'Die Haarwurzel und ihr kleiner Fett-Spender, der Haut und Haar geschmeidig hält.',
      matura: 'Verankert das Haar in der Dermis; Talgdrüsen sezernieren schützendes Sebum.',
      uni: 'Haarpapille versorgt Matrixzellen; holokrine Talgdrüsen münden in den Haarkanal.'
    }
  },
  {
    id: 'arrector',
    label: 'Haarbalgmuskel',
    latin: 'Musculus arrector pili',
    color: '#ef4444',
    x: 37,
    y: 48,
    desc: {
      grundschule: 'Wenn dir kalt ist, zieht dieser winzige Muskel das Haar hoch – Gänsehaut!',
      matura: 'Glatter Muskel, der durch den Sympathikus zur Piloerektion kontrahiert wird.',
      uni: 'Sympathisch über α₁-Adrenozeptoren (Noradrenalin) innerviert.'
    }
  },
  {
    id: 'sweat',
    label: 'Schweißdrüse',
    latin: 'Glandula sudorifera',
    color: '#38bdf8',
    x: 53,
    y: 62,
    desc: {
      grundschule: 'Deine eingebaute Sommer-Klimaanlage – kühlt dich mit winzigen Tropfen!',
      matura: 'Ekkrine Drüsen geben wässrigen Schweiß zur Erzeugung von Verdunstungskälte ab.',
      uni: 'Sympathisch-cholinerg (M₃) innerviert; Knäueldrüse mit primärer Sekretion & NaCl-Rückresorption.'
    }
  },
  {
    id: 'pacini',
    label: 'Vater-Pacini-Lamellenkörperchen',
    latin: 'Corpusculum lamellosum',
    color: '#facc15',
    x: 42,
    y: 64,
    desc: {
      grundschule: 'Ein winziger Vibrations-Fühler, der feines Brummen oder Druck spürt!',
      matura: 'Schnell adaptierender Mechanorezeptor für Druck- und Vibrationsreize.',
      uni: 'RA-II-Rezeptor (hohe Frequenzen 100–400 Hz) an der Grenze Dermis/Subkutis.'
    }
  },
  {
    id: 'subcutis',
    label: 'Unterhaut (Fettgewebe)',
    latin: 'Tela subcutanea (Subcutis)',
    color: '#eab308',
    x: 56,
    y: 84,
    desc: {
      grundschule: 'Die weiche, gelbe Wärme-Decke aus Fettpolstern ganz unten unter der Haut.',
      matura: 'Speichert Energie, dämpft Stöße und isoliert den Körper thermisch.',
      uni: 'Läppchenartig durch Retinacula cutis gegliedertes univakuoläres Fettgewebe.'
    }
  }
];

export const SkinPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Haut — 3D-Blockansicht (Tafel)"
      subtitle={{
        grundschule: 'Entdecke Oberhaut, Lederhaut, Unterhaut, Haarfollikel & Schweißdrüse!',
        matura: 'Schichtenaufbau, Hautanhangsgebilde, Gefäße & Mechanorezeptoren',
        uni: 'Integumentum commune mit Adnexorganen & Nervenendigungen'
      }}
      imageFile="skin.jpg"
      imageAlt="Medizinische Lehrbuchtafel eines dreidimensionalen Haut-Querschnitts"
      level={level}
      pins={PINS}
    />
  );
};
