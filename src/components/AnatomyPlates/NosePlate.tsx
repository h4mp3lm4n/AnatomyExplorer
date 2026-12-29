import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'olfactory-bulb',
    label: 'Riechkolben & Riechnerv',
    latin: 'Bulbus & Tractus olfactorius (N. I)',
    color: '#facc15',
    x: 50,
    y: 26,
    desc: {
      grundschule: 'Die gelbe Sammelstelle direkt unter dem Stirngehirn! Hier kommen alle Duftmeldungen aus der Nase an und werden blitzschnell als Erdbeere, Regen oder Rauch erkannt.',
      matura: 'Erste Umschaltstation der Geruchsbahn oberhalb der Siebbeinplatte. Alle Riechsinneszellen mit dem gleichen Duftrezeptor laufen hier in winzigen Knäueln (Glomeruli) zusammen.',
      uni: 'Die Mitral- und Büschelzellen des Bulbus olfactorius leiten kodierte Duftmuster über den Tractus olfactorius direkt in den piriformen Cortex, die Amygdala und den Hippocampus – als einziger Sinn ohne primären Umweg über den Thalamus.'
    }
  },
  {
    id: 'cribriform',
    label: 'Siebbeinplatte & Riechfäden',
    latin: 'Lamina cribrosa & Fila olfactoria',
    color: '#eab308',
    x: 49,
    y: 35,
    desc: {
      grundschule: 'Eine hauchdünne Knochenplatte mit winzigen Löchern wie ein kleines Sieb. Durch diese Löcher ziehen die feinen gelben Riechfäden hinauf ins Gehirn.',
      matura: 'Durchlöcherter Teil des Siebbeins (Os ethmoidale), der Nasenhöhle und Schädelgrube trennt. Die empfindlichen Riechfäden (Axone der primären Sinneszellen) ziehen gebündelt hindurch.',
      uni: 'Die marklosen Axone der bipolaren Riechsinneszellen (Fila olfactoria) passieren die Lamina cribrosa im Schutz perineuraler Scheiden; bei einem Schädel-Hirn-Trauma droht ihr Abscheren (Anosmie).'
    }
  },
  {
    id: 'frontal-sinus',
    label: 'Stirnhöhle',
    latin: 'Sinus frontalis',
    color: '#fb7185',
    x: 32,
    y: 22,
    desc: {
      grundschule: 'Ein kleiner luftgefüllter Hohlraum im Stirnknochen! Er macht deinen Kopf leichter und lässt deine Stimme beim Sprechen voller klingen.',
      matura: 'Eine der vier paarigen Nasennebenhöhlen (Stirn-, Kiefer-, Keilbein-, Siebbeinhöhle). Sie ist mit Schleimhaut ausgekleidet und über einen schmalen Gang mit der Nasenhöhle verbunden.',
      uni: 'Pneumatisierter Raum im Os frontale mit Drainage über den Recessus frontalis in den mittleren Nasengang (Hiatus semilunaris); bei Schwellung der Schleimhaut entsteht ein typischer Druckkopfschmerz (Sinusitis frontalis).'
    }
  },
  {
    id: 'conchae',
    label: 'Nasenmuscheln (Klimaanlage)',
    latin: 'Conchae nasales (sup., med., inf.)',
    color: '#fb923c',
    x: 48,
    y: 54,
    desc: {
      grundschule: 'Drei geschwungene Haut-Rippen in deiner Nase! Sie wirbeln eiskalte Winterluft herum, damit sie sauber, schön warm und feucht in deiner Lunge ankommt.',
      matura: 'Stark durchblutete Schleimhautwülste an der seitlichen Nasenwand, die die Oberfläche stark vergrößern. So wird die eingeatmete Luft erwärmt, auf fast 100 % angefeuchtet und von Staub gereinigt.',
      uni: 'Schwellkörpergewebe (Plexus cavernosi concharum) reguliert den Atemwegswiderstand im physiologischen Nasenzyklus; zwischen den Muscheln liegen oberer, mittlerer und unterer Nasengang mit den Mündungen der Nebenhöhlen und des Tränengangs.'
    }
  },
  {
    id: 'sphenoid-sinus',
    label: 'Keilbeinhöhle',
    latin: 'Sinus sphenoidalis',
    color: '#c084fc',
    x: 72,
    y: 44,
    desc: {
      grundschule: 'Eine versteckte kleine Luftkammer tief hinten hinter der Nase, direkt unter der Stelle, an der die wichtige Hirnanhangsdrüse (Hypophyse) sitzt.',
      matura: 'Hinterste Nasennebenhöhle im Keilbein (Os sphenoidale), direkt unterhalb des Türkensattels (Sella turcica) gelegen. Auch sie hilft, den Schädel leicht zu halten.',
      uni: 'Liegt in unmittelbarer Nachbarschaft zu Hypophyse, Sinus cavernosus, A. carotis interna und N. opticus; dient der Neurochirurgie als minimalinvasiver transsphenoidaler Zugangsweg zur Hypophyse.'
    }
  },
  {
    id: 'palate',
    label: 'Harter & weicher Gaumen',
    latin: 'Palatum durum & molle',
    color: '#38bdf8',
    x: 48,
    y: 74,
    desc: {
      grundschule: 'Das feste Dach in deinem Mund! Es trennt deine Nase sauber vom Mundraum, damit du gleichzeitig in Ruhe kauen und durch die Nase atmen kannst.',
      matura: 'Vorne bildet der knöcherne harte Gaumen (Oberkiefer und Gaumenbein) den Boden der Nasenhöhle; hinten schließt sich das bewegliche muskuläre Gaumensegel an.',
      uni: 'Processus palatinus maxillae und Lamina horizontalis ossis palatini trennen Cavitas nasi und Cavitas oris; dorsal liegt das Velum palatinum zum velopharyngealen Abschluss beim Schlucken.'
    }
  },
  {
    id: 'eustachian-ostium',
    label: 'Mündung der Ohrtrompete',
    latin: 'Ostium pharyngeum tubae auditivae',
    color: '#2dd4bf',
    x: 70,
    y: 66,
    desc: {
      grundschule: 'Ein winziges geheimes Türchen ganz hinten im Nasenrachen! Es führt hinüber zu deinem Mittelohr und sorgt beim Gähnen dafür, dass der Druck wieder stimmt.',
      matura: 'Verbindung von der Paukenhöhle des Mittelohrs in den Nasenrachen. Bei jedem Schlucken oder Gähnen öffnet sich der Gang kurz und gleicht den Luftdruck vor und hinter dem Trommelfell aus.',
      uni: 'Umrahmt vom Tubenwulst (Torus tubarius) mit angrenzender Tonsilla tubaria; eine aufsteigende Schwellung bei Infekten der oberen Atemwege stört die Mittelohrbelüftung (Paukenerguss, Otitis media).'
    }
  }
];

export const NosePlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Nase, Nebenhöhlen & Riechorgan — Sagittalschnitt (Tafel)"
      subtitle={{
        grundschule: 'Entdecke deine eingebaute Luft-Klimaanlage und die gelben Duft-Fühler unter dem Gehirn!',
        matura: 'Nasenmuscheln, Nasennebenhöhlen, Siebbeinplatte, Riechkolben & Nasenrachen',
        uni: 'Cavitas nasi: Conchae, Sinus paranasales, Regio & Bulbus olfactorius'
      }}
      imageFile="nose.jpg"
      imageAlt="Medizinische Lehrbuchtafel der Nasenhöhle, Nasenmuscheln, Nebenhöhlen und des Riechkolbens"
      level={level}
      pins={PINS}
    />
  );
};
