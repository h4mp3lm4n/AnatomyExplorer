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
      grundschule: 'Der Kehlkopf sitzt vorne am Hals und erfüllt zwei lebenswichtige Aufgaben: Mit seinen feinen Stimmbändern erzeugt er deine Stimme, und mit dem beweglichen Kehldeckel schützt er beim Schlucken die Luftröhre. So gelangen Essen und Trinken sicher in die Speiseröhre, während die Luft ungehindert in die Lunge strömt.',
      matura: 'Der Kehlkopf (Larynx) verbindet den Rachen mit der Luftröhre und bildet ein stabiles Knorpelgerüst rund um die Stimmlippen. Durch ihre Spannung und den ausgeatmeten Luftstrom entsteht die Stimme (Phonation), die erst in Mund- und Nasenraum zu klaren Lauten geformt wird. Beim Schlucken kippt der Kehldeckel (Epiglottis) schützend über den Kehlkopfeingang, um ein Verschlucken zu verhindern.',
      uni: 'Das Knorpelskelett umfasst Schild-, Ring- und zwei Stellknorpel (hyaliner Knorpel) sowie den elastischen Kehldeckel (Epiglottis). Fast alle inneren Kehlkopfmuskeln werden motorisch vom N. laryngeus recurrens (Ast des N. vagus X) innerviert; einzige Ausnahme ist der M. cricothyroideus (Spanner der Stimmlippen, Ramus externus des N. laryngeus superior). Der einzige Stimmlippenöffner (Glottisöffner) ist der M. cricoarytenoideus posterior.'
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
      grundschule: 'Die Luftröhre ist der stabile Atemweg vom Kehlkopf hinab in deinen Brustkorb. Festen Halt geben ihr viele C-förmige Knorpelringe, damit sie beim Einatmen niemals zusammenklappen kann. Innen kleidet eine feuchte Schleimhaut mit winzigen Flimmerhärchen die Röhre aus und kehrt Staubteilchen wie ein Förderband wieder nach oben hinaus.',
      matura: 'Die rund 10–12 cm lange Luftröhre (Trachea) wird durch 16–20 hufeisenförmige Knorpelspangen offengehalten; hinten schließt eine weiche Muskel-Bindegewebs-Wand an, damit die direkt dahinter liegende Speiseröhre beim Schlucken nachgeben kann. Ihr Flimmerepithel bildet zusammen mit der Schleimschicht die mukoziliäre Clearance, die eingeatmete Partikel kontinuierlich Richtung Rachen befördert.',
      uni: 'Die hufeisenförmigen hyalinen Knorpelspangen werden dorsal durch den Paries membranaceus mit glattem M. trachealis überbrückt. Auf Höhe der Brustwirbel Th4/Th5 teilt sich die Trachea an der Bifurcatio tracheae (innen sichtbar als scharfe Leiste, Carina) in den rechten und linken Hauptbronchus. Das mehrreihige hochprismatische Flimmerepithel mit Becherzellen reinigt die Atemluft rund um die Uhr.'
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
      grundschule: 'Deine beiden Lungenflügel sind nicht genau gleich groß: Der rechte Flügel hat drei Lappen und ist etwas voluminöser als der linke. Auf der linken Seite braucht nämlich das Herz etwas Platz in der Mitte des Brustkorbs, weshalb der linke Flügel nur aus zwei Lappen besteht. Beide Lungen sind weich, schwammig und von einer dünnen Gleithaut überzogen.',
      matura: 'Der rechte Lungenflügel (Pulmo dexter) gliedert sich durch zwei Spalten (Fissura obliqua und Fissura horizontalis) in Ober-, Mittel- und Unterlappen. Der linke Flügel besitzt lediglich einen Schrägspalt und somit zwei Lappen, da er das leicht nach links gelagerte Herz aufnimmt (Incisura cardiaca). Beide Lungen sind vom Lungenfell (Pleura) umschlossen, dessen dünner Flüssigkeitsfilm die Atembewegung reibungsarm an den Brustkorb koppelt.',
      uni: 'Topografisch gliedert sich der Pulmo dexter in 10 bronchopulmonale Segmente (3 im Ober-, 2 im Mittel-, 5 im Unterlappen), jeweils mit eigener Segmentarterie und eigenem Segmentbronchus. Weil der rechte Hauptbronchus weiter, kürzer und steiler als der linke verläuft, gelangen aspirierte Fremdkörper bevorzugt in den rechten Unter- oder Oberlappen. Die Pleura visceralis und parietalis halten über den physiologisch negativen Pleuraspaltdruck die Lunge entfaltet.'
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
      grundschule: 'Im Inneren der Lunge teilt sich die Luftröhre immer weiter auf – genau wie der Stamm eines umgedrehten Baumes in immer feinere Äste und Zweige. So wird die eingeatmete Luft gleichmäßig bis in die allerletzten Winkel beider Lungenflügel verteilt. Dabei wird sie unterwegs noch weiter angewärmt, angefeuchtet und gereinigt.',
      matura: 'Der Bronchialbaum verzweigt sich ausgehend von den beiden Hauptbronchien rund 23-mal über Lappen- und Segmentbronchien bis zu den feinen Bronchiolen. Während die größeren Bronchien noch Knorpelstücke in ihrer Wand tragen, bestehen die kleinen Bronchiolen vor allem aus glatter Muskulatur. Damit kann das Nervensystem ihren Durchmesser schnell an Ruhe oder Sport anpassen.',
      uni: 'Funktionell gehören die Generationen 0–16 (Trachea bis Bronchioli terminales) zur rein luftleitenden (konduktiven) Zone und bilden den anatomischen Totraum (~150 ml). Der Tonus der glatten Bronchialmuskulatur wird durch den Parasympathikus (M₃, Bronchokonstriktion) und den Sympathikus bzw. zirkulierendes Adrenalin (β₂-Adrenozeptoren, Bronchodilatation) reguliert. Mit abnehmendem Durchmesser schwindet der Knorpel zugunsten elastischer Fasern.'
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
      grundschule: 'An den allerfeinsten Zweigenden hängen winzige Luftbläschen in kleinen Trauben – die Lungenbläschen. Sie sind von hauchdünnen Blutgefäßen umspannt, durch deren Wand Sauerstoff mühelos ins Blut wandert. Gleichzeitig gibt das Blut dort verbrauchtes Kohlendioxid ab, das du beim nächsten Ausatmen wieder loswirst.',
      matura: 'Die 300–500 Millionen Lungenbläschen (Alveolen) vergrößern die innere Oberfläche der Lunge auf rund 80–100 Quadratmeter – fast so groß wie eine halbe Tennishalle. Durch ihre extrem dünne Wand und das dichte Kapillarnetz tauschen sich Sauerstoff (O₂) und Kohlendioxid (CO₂) rein passiv entlang ihrer Druckunterschiede (Partialdrücke) aus. Ein spezieller Schutzfilm verhindert dabei, dass die feuchten Bläschen beim Ausatmen zusammenkleben.',
      uni: 'Die respiratorische Zone (Generationen 17–23) besitzt eine nur rund 0,5 µm dünne Blut-Luft-Schranke aus Typ-I-Pneumozyten, verschmolzener Basalmembran und fenestrierter/kontinuierlicher Kapillarendothelschicht. Typ-II-Pneumozyten bilden den Surfactant (Phospholipide wie DPPC), der die Oberflächenspannung senkt und Atelektasen verhindert. Bei lokaler Hypoxie drosselt der Euler-Liljestrand-Reflex die Durchblutung schlecht belüfteter Alveolen, um das Ventilations-Perfusions-Verhältnis zu optimieren.'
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
      grundschule: 'Das Zwerchfell ist eine kräftige Muskelkuppel genau zwischen Brustkorb und Bauchraum. Wenn du einatmest, spannt es sich an und zieht sich flach nach unten – dadurch entsteht mehr Platz in der Brust und frische Luft strömt von allein in die Lunge. Beim Ausatmen entspannt es sich wieder wie ein losgelassener Bogen und schiebt die Luft sanft hinaus.',
      matura: 'Das Zwerchfell (Diaphragma) ist der wichtigste Atemmuskel des Menschen und leistet in Ruhe rund 75 % der gesamten Atemarbeit. Seine Anspannung vergrößert das Volumen des Brustraums nach unten, senkt den Druck im Inneren und saugt Luft in die Lunge (Unterdruckprinzip). Gleichzeitig massiert seine regelmäßige Bewegung die darunter liegenden Bauchorgane und unterstützt den Rückfluss des Blutes zum Herzen.',
      uni: 'Die muskuläre Kuppel inseriert an einer zentralen Sehnenplatte (Centrum tendineum) und wird beidseits vom N. phrenicus (C3–C5) motorisch innerviert. Drei große Durchtrittsöffnungen verbinden Thorax und Abdomen: Foramen venae cavae (Th8), Hiatus oesophageus (Th10, mit beiden Nn. vagi) und Hiatus aorticus (Th12, mit Ductus thoracicus). Die rechte Kuppel steht aufgrund der Leber physiologisch etwa einen Zwischenrippenraum höher als die linke.'
    }
  }
];

export const LungsPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Atemtrakt & Lunge — Schnittansicht (Tafel)"
      subtitle={{
        grundschule: 'Rechts 3 Lappen, links der verzweigte Bronchialbaum mit den Luftbläschen.',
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
