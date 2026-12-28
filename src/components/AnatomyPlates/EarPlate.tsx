import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'auricle',
    label: 'Ohrmuschel',
    latin: 'Auricula',
    color: '#fb923c',
    x: 15,
    y: 47,
    desc: {
      grundschule: 'Fängt alle Geräusche wie ein kleiner Trichter auf und leitet sie ins Ohr.',
      matura: 'Elastischer Knorpel bündelt Schallwellen zur Richtungswahrnehmung in den Gehörgang.',
      uni: 'Helix, Antihelix, Concha, Tragus, Lobulus; sensible Innervation über V3, VII, X und Plexus cervicalis.'
    }
  },
  {
    id: 'canal',
    label: 'Äußerer Gehörgang',
    latin: 'Meatus acusticus externus',
    color: '#f59e0b',
    x: 38,
    y: 56,
    desc: {
      grundschule: 'Ein kleiner geschützter Tunnel mit feinen Härchen und Ohrenschmalz.',
      matura: 'Ca. 2,5–3 cm lang; knorpeliger und knöcherner Abschnitt bis zum Trommelfell.',
      uni: 'Ceruminaldrüsen (Schutzbarriere, leicht saures Milieu); leichte S-Krümmung.'
    }
  },
  {
    id: 'eardrum',
    label: 'Trommelfell',
    latin: 'Membrana tympanica',
    color: '#a78bfa',
    x: 53,
    y: 55,
    desc: {
      grundschule: 'Eine hauchdünne Trommelhaut, die bei jedem Ton leicht mitvibriert!',
      matura: 'Trennt Außen- und Mittelohr; wandelt Luftschalldruckschwankungen in mechanische Schwingungen um.',
      uni: 'Pars tensa (3-schichtig) und Pars flaccida (Shrapnell-Membran); Lichtreflex anteroinferior.'
    }
  },
  {
    id: 'ossicles',
    label: 'Gehörknöchelchen (Hammer, Amboss, Steigbügel)',
    latin: 'Malleus, Incus & Stapes',
    color: '#e2e8f0',
    x: 57,
    y: 45,
    desc: {
      grundschule: 'Die drei winzigsten Knochen deines Körpers – klopfen jeden Ton verstärkt weiter!',
      matura: 'Impedanzanpassung: Hebelwirkung + Flächenverhältnis verstärken den Schalldruck um das ~20-Fache.',
      uni: 'Verbindung Trommelfell → ovales Fenster; Schutzreflexe über M. tensor tympani (V3) & M. stapedius (VII).'
    }
  },
  {
    id: 'vestibule',
    label: 'Bogengänge (Gleichgewicht)',
    latin: 'Canales semicirculares',
    color: '#c084fc',
    x: 70,
    y: 31,
    desc: {
      grundschule: 'Drei kleine Ringe mit Flüssigkeit merken sofort, wenn du dich drehst oder schief stehst!',
      matura: 'Erfassen Drehbeschleunigungen in allen 3 Raumachsen; Utriculus/Sacculus erfassen Linearbeschleunigung.',
      uni: 'Crista ampullaris mit Cupula (Drehung) und Macula-Otolithenorgane (CaCO₃-Statokonien) für Schwerkraft.'
    }
  },
  {
    id: 'cochlea',
    label: 'Hörschnecke',
    latin: 'Cochlea',
    color: '#2dd4bf',
    x: 78,
    y: 57,
    desc: {
      grundschule: 'Sieht aus wie ein echtes Schneckenhaus und macht aus Tönen Nachrichten fürs Gehirn.',
      matura: '2,5 Windungen mit Endolymphe; Tonotopie bildet hohe Töne basal, tiefe Töne apikal ab.',
      uni: 'Corti-Organ auf der Basilarmembran: innere Haarzellen (MET-Kanäle, K⁺-Einstrom) & äußere (Prestin-Verstärker).'
    }
  },
  {
    id: 'nerve',
    label: 'Hör- & Gleichgewichtsnerv',
    latin: 'N. vestibulocochlearis (VIII)',
    color: '#facc15',
    x: 88,
    y: 37,
    desc: {
      grundschule: 'Trägt Musik und Balance-Meldungen blitzschnell ins Gehirn.',
      matura: 'Leitet Signale getrennt aus Cochlea und Vestibularorgan zum Hirnstamm.',
      uni: 'Zieht durch den Meatus acusticus internus gemeinsam mit N. facialis (VII) zur Rautengrube.'
    }
  },
  {
    id: 'eustachian',
    label: 'Eustachische Röhre',
    latin: 'Tuba auditiva',
    color: '#f472b6',
    x: 72,
    y: 74,
    desc: {
      grundschule: 'Sorgt beim Gähnen oder Fliegen dafür, dass deine Ohren nicht zugehen!',
      matura: 'Verbindet die Paukenhöhle mit dem Nasenrachen zum Druckausgleich beidseits des Trommelfells.',
      uni: 'Ostium pharyngeum öffnet sich über M. tensor veli palatini beim Schlucken.'
    }
  }
];

export const EarPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Ohr — Koronarschnitt (Tafel)"
      subtitle={{
        grundschule: 'Entdecke Ohrmuschel, Trommelfell, Gehörknöchelchen & die echte Hörschnecke!',
        matura: 'Außen-, Mittel- und Innenohr, Schallleitung & Gleichgewichtsorgan',
        uni: 'Auris externa, media & interna im Felsenbein (Pars petrosa)'
      }}
      imageFile="ear.jpg"
      imageAlt="Medizinische Lehrbuchtafel des menschlichen Ohres im Koronarschnitt"
      level={level}
      pins={PINS}
    />
  );
};
