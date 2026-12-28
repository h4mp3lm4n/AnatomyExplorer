import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'nose',
    label: 'Nasenhöhle & Nasenmuscheln',
    latin: 'Cavitas nasi & Conchae nasales',
    color: '#38bdf8',
    x: 44,
    y: 14,
    desc: {
      grundschule: 'Wärmt, befeuchtet und reinigt die Luft, während sie deine Riechfühler mit Düften füttert.',
      matura: 'Respiratorisches Epithel klimatisiert die Luft; in der oberen Regio olfactoria sitzen die Riechsinneszellen.',
      uni: 'Drei Nasenmuscheln, Nasennebenhöhlen (Sinus) und Lamina cribrosa für die Fila olfactoria (N. I).'
    }
  },
  {
    id: 'tongue',
    label: 'Mundhöhle & Zunge',
    latin: 'Cavitas oris & Lingua',
    color: '#fb7185',
    x: 45,
    y: 21,
    desc: {
      grundschule: 'Zähne mahlen, Speichel macht alles rutschig, die Zunge schmeckt und formt den Bissen.',
      matura: 'Geschmacksknospen (5 Qualitäten), Bolusformung und Start der Stärkespaltung durch α-Amylase.',
      uni: 'Intrinsische/extrinsische Zungenmuskeln (N. XII), Parotis/Submandibularis/Sublingualis, Lysozym & sIgA.'
    }
  },
  {
    id: 'esophagus',
    label: 'Speiseröhre',
    latin: 'Oesophagus',
    color: '#f59e0b',
    x: 51,
    y: 35,
    desc: {
      grundschule: 'Der Muskelschlauch schiebt dein Essen in kräftigen Wellen bis in den Magen.',
      matura: 'Ca. 25 cm lang; 3 Schluckphasen & Peristaltik (4–8 s) mit unterem Ösophagussphinkter.',
      uni: 'Plattenepithel → Z-Linie; Auerbach-Plexus (NO/VIP) steuert Sphinkter-Relaxation; 3 Engstellen.'
    }
  },
  {
    id: 'liver',
    label: 'Leber',
    latin: 'Hepar',
    color: '#b91c1c',
    x: 44,
    y: 49,
    desc: {
      grundschule: 'Die große rote Fabrik rechts im Bauch – entgiftet, speichert und macht Galle.',
      matura: 'Größte Stoffwechselzentrale (~1,5 kg) mit doppelter Blutversorgung (A. hepatica + Pfortader).',
      uni: '8 Couinaud-Segmente, sechseckige Leberläppchen (Glisson-Trias), Kupffer-/Ito-Zellen & CYP450.'
    }
  },
  {
    id: 'gallbladder',
    label: 'Gallenblase & Gang',
    latin: 'Vesica biliaris & Ductus choledochus',
    color: '#22c55e',
    x: 43,
    y: 56,
    desc: {
      grundschule: 'Hebt die Galle auf und spritzt sie wie Spülmittel auf fettiges Essen.',
      matura: 'Dickt Galle bis 10-fach ein; CCK löst die Entleerung über die Papilla Vateri aus.',
      uni: 'Ductus cysticus im Calot-Dreieck; Gallensäuren im enterohepatischen Kreislauf.'
    }
  },
  {
    id: 'stomach',
    label: 'Magen (mit Falten)',
    latin: 'Gaster (Plicae gastricae)',
    color: '#ef4444',
    x: 56,
    y: 56,
    desc: {
      grundschule: 'Knetet alles zu Brei und macht Keime mit starker Magensäure unschädlich.',
      matura: 'Belegzellen (HCl, Intrinsic Factor), Hauptzellen (Pepsinogen), Nebenzellen (Schutzschleim).',
      uni: 'Drei Muskelschichten; H⁺/K⁺-ATPase, Gastrin/Histamin (H₂)/ACh (M₃) und Schleim-HCO₃⁻-Barriere.'
    }
  },
  {
    id: 'pancreas',
    label: 'Bauchspeicheldrüse',
    latin: 'Pancreas',
    color: '#eab308',
    x: 50,
    y: 63,
    desc: {
      grundschule: 'Schickt Verdauungs-Helfer in den Darm UND regelt mit Insulin deinen Blutzucker.',
      matura: 'Exokrin (HCO₃⁻, Amylase, Lipase, Proteasen) und endokrin (Insulin & Glukagon).',
      uni: 'Zentroazinäre Zellen (HCO₃⁻), seröse Azini (Zymogene) und Langerhans-Inseln (β/α/δ-Zellen).'
    }
  },
  {
    id: 'small-int',
    label: 'Dünndarm',
    latin: 'Intestinum tenue',
    color: '#fb923c',
    x: 50,
    y: 74,
    desc: {
      grundschule: 'Ein langer Schlauch voller kleiner Finger (Zotten), die deine Energie aufsaugen.',
      matura: 'Duodenum, Jejunum, Ileum; Falten + Zotten + Mikrovilli vergrößern die Fläche auf ~30–40 m².',
      uni: 'SGLT1/GLUT2, PEPT1, Chylomikronen; Brunner-Drüsen (Duodenum) und Peyer-Plaques (Ileum).'
    }
  },
  {
    id: 'colon',
    label: 'Dickdarm & Blinddarm',
    latin: 'Intestinum crassum & Appendix',
    color: '#a16207',
    x: 42,
    y: 68,
    desc: {
      grundschule: 'Spart das Wasser aus dem Essen und beherbergt Milliarden Helfer-Bakterien!',
      matura: 'Haustren, Tänien, Wasser-/Elektrolytresorption und Fermentation durch das Mikrobiom.',
      uni: 'Zottenfreie tiefe Krypten, ENaC (aldosteronabhängig), Butyrat für Kolonozyten.'
    }
  }
];

export const DigestionPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Verdauungssystem — Gesamtübersicht (Tafel)"
      subtitle={{
        grundschule: 'Vom ersten Bissen bis zum Dickdarm – alle Bauch-Organe auf einen Blick!',
        matura: 'Kopf-, Brust- und Bauchabschnitt mit Leber, Galle, Magen, Pankreas & Darm',
        uni: 'Systema digestorium: topografische Beziehungen & Ausführungsgänge'
      }}
      imageFile="digestion.jpg"
      imageAlt="Medizinische Lehrbuchtafel des gesamten menschlichen Verdauungssystems"
      level={level}
      pins={PINS}
    />
  );
};
