import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'ureters',
    label: 'Harnleiter (Zufluss)',
    latin: 'Ureteres (dexter & sinister)',
    color: '#eab308',
    x: 27,
    y: 26,
    desc: {
      grundschule: 'Die beiden schmalen Schläuche von links und rechts oben. Sie bringen den fertigen Urin Tropfen für Tropfen von deinen Nieren herunter in die Blase.',
      matura: 'Etwa 25–30 cm lange muskuläre Leitungen, die Urin durch aktive Wellenbewegungen (Peristaltik) in die Blase befördern. Sie treten schräg durch die Blasenwand ein, damit kein Urin zurücklaufen kann.',
      uni: 'Retroperitonealer Verlauf mit drei physiologischen Engstellen; der schräge intramurale Durchtritt wirkt bei steigendem Blaseninnendruck als passives Rückflussventil gegen vesikoureteralen Reflux.'
    }
  },
  {
    id: 'detrusor',
    label: 'Blasenmuskel (Wand)',
    latin: 'Musculus detrusor vesicae',
    color: '#ef4444',
    x: 72,
    y: 34,
    desc: {
      grundschule: 'Die kräftige, dehnbare Muskelwand rings um deine Blase! Während sich die Blase füllt, bleibt sie ganz entspannt – und erst auf der Toilette drückt sie sanft den Urin hinaus.',
      matura: 'Dreischichtig verflochtene glatte Muskulatur. Beim Sammeln ist sie entspannt (Speicherphase), beim Wasserlassen zieht sie sich koordiniert zusammen (Entleerungsphase / Miktion).',
      uni: 'Parasympathische Stimulation (Nn. splanchnici pelvici, S₂–S₄, M₃-Rezeptoren) kontrahiert den Detrusor; sympathische β₃-Aktivierung unterstützt während der Füllung die schlaffe Akkommodation ohne Druckanstieg.'
    }
  },
  {
    id: 'mucosa',
    label: 'Faltige Blasenschleimhaut',
    latin: 'Urothel & Plicae mucosae',
    color: '#fb923c',
    x: 49,
    y: 38,
    desc: {
      grundschule: 'Innen drin hat die Blase ganz viele weiche Falten! Wenn mehr Urin ankommt, glätten sich die Falten einfach auseinander – so passt viel mehr hinein, ohne dass es drückt.',
      matura: 'Ausgekleidet mit dehnbarem Übergangsepithel (Urothel), das wasser- und schadstoffdicht ist. So können gelöste Abfallstoffe im Urin niemals zurück ins Blut sickern.',
      uni: 'Mehrschichtiges Urothel mit spezialisierten Deckzellen (Umbrella cells, Uroplakin-Platten & Tight Junctions) schützt das tiefer liegende Gewebe zuverlässig vor hypertonem, saurem Harn.'
    }
  },
  {
    id: 'orifice',
    label: 'Harnleitermündung (Ostium)',
    latin: 'Ostium ureteris',
    color: '#facc15',
    x: 43,
    y: 52,
    desc: {
      grundschule: 'Die zwei winzigen schrägen Schlitze hinten in der Blasenwand! Hier tropft der Urin hinein – und sobald die Blase voll ist, drücken sich die Schlitze von selbst dicht zu.',
      matura: 'Schlitzförmige Öffnungen der beiden Harnleiter am oberen Rand des glatten Blasendreiecks. Der zunehmende Innendruck presst die Mündungen ventilartig zusammen und schützt so die Nieren.',
      uni: 'Symmetrische schlitzförmige Ostia an den lateralen Ecken der Plica interureterica; ein zu kurzer intramuraler Tunnel kann bei Kindern einen angeborenen Reflux mit Harnwegsinfekten begünstigen.'
    }
  },
  {
    id: 'trigonum',
    label: 'Blasendreieck',
    latin: 'Trigonum vesicae',
    color: '#f472b6',
    x: 50,
    y: 58,
    desc: {
      grundschule: 'Das ganz glatte kleine Dreieck am Boden der Blase zwischen den beiden Zuläufen und dem Ausgang – es bleibt selbst bei voller Blase immer schön straff und glatt.',
      matura: 'Glattwandiges, faltenfreies Areal zwischen den beiden Harnleitermündungen und dem inneren Ausgang der Harnröhre. Hier sitzen viele empfindliche Dehnungsfühler, die Harndrang melden.',
      uni: 'Embryologisch mesodermaler Herkunft (im Gegensatz zur übrigen entodermalen Blase); reich an afferenten Nozi- und Dehnungsrezeptoren für das frühe Miktionssignal.'
    }
  },
  {
    id: 'sphincter',
    label: 'Schließmuskel & Beckenboden',
    latin: 'M. sphincter urethrae externus',
    color: '#a855f7',
    x: 58,
    y: 78,
    desc: {
      grundschule: 'Dein willentlicher „Stopp-Muskel“! Du kannst ihn bewusst festhalten, bis du ruhig auf der Toilette bist, und dann gezielt lockerlassen.',
      matura: 'Quergestreifter Ringmuskel innerhalb des Beckenbodens, der die Harnröhre sicher abdichtet und willkürlich vom Gehirn gesteuert wird (Kontinenz).',
      uni: 'Somatisch innerviert über den N. pudendus (Onuf-Kern im Sakralmark S₂–S₄); arbeitet streng reziprok mit dem glatten M. detrusor über das pontine Miktionszentrum zusammen.'
    }
  },
  {
    id: 'urethra',
    label: 'Harnröhre (Abfluss)',
    latin: 'Urethra',
    color: '#38bdf8',
    x: 50,
    y: 86,
    desc: {
      grundschule: 'Der kurze Ausgangsweg nach draußen! Beim Wasserlassen öffnet sich der Schließmuskel, und der Urin fließt sicher durch die Harnröhre ab.',
      matura: 'Verbindet den Blasenhals nach außen. Bei Frauen ist sie rund 3–4 cm kurz (deshalb häufigere Blasenentzündungen), bei Männern etwa 20 cm lang und zieht durch Prostata und Penis.',
      uni: 'Proximal mit Urothel, distal mit mehrschichtig unverhorntem Plattenepithel ausgekleidet; bei der Frau unmittelbar vor der Vaginalvorderwand gelegen.'
    }
  }
];

export const BladderPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Harnblase, Harnleiter & Schließmuskel — Frontalschnitt (Tafel)"
      subtitle={{
        grundschule: 'Wie ein dehnbarer Muskelballon Urin sammelt, sicher festhält und wieder abgibt!',
        matura: 'Ureter-Eintritt, Detrusor-Muskelwand, Blasendreieck, Schließmuskel & Harnröhre',
        uni: 'Vesica urinaria: Urothelbarriere, Trigonum vesicae & Miktionsverschluss'
      }}
      imageFile="bladder.jpg"
      imageAlt="Medizinische Lehrbuchtafel der menschlichen Harnblase im Frontalschnitt"
      level={level}
      pins={PINS}
    />
  );
};
