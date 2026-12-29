import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'brain-ns',
    label: 'Gehirn & Hirnnerven',
    latin: 'Encephalon & Nn. craniales',
    color: '#facc15',
    x: 50,
    y: 10,
    desc: {
      grundschule: 'Das Gehirn bildet die oberste Schaltzentrale deines Körpers und steht über zwölf paarige Hirnnerven sowie das Rückenmark mit jeder Region in direkter Verbindung. In Sekundenbruchteilen wertet es Eindrücke aus Augen, Ohren, Nase und Haut aus und schickt passende Bewegungsbefehle bis in Finger und Zehen zurück.',
      matura: 'Das Zentralnervensystem (Gehirn und Rückenmark) steuert bewusste Wahrnehmung, Denken, Bewegung und unwillkürliche Grundfunktionen wie Atmung oder Herzschlag. Von der Hirnbasis ziehen 12 Hirnnervenpaare direkt zu Sinnesorganen, Gesicht, Hals und inneren Organen. Die starke Durchblutung des Gehirns wird über zwei paarige Halsschlagadern und zwei Wirbelarterien gesichert.',
      uni: 'Die arterielle Versorgung erfolgt über die Aa. carotides internae und Aa. vertebrales, die sich an der Schädelbasis über den Circulus arteriosus Willisii kollateral verbinden. Motorische, sensible und vegetative Fasern der Nn. craniales I–XII koordinieren Somatomotorik, Sinnesbahnen und den kranialen Parasympathikus (v. a. N. vagus X).'
    }
  },
  {
    id: 'heart-nv',
    label: 'Herz & große Gefäßstämme',
    latin: 'Cor, Aorta & V. cava',
    color: '#ef4444',
    x: 51,
    y: 26,
    desc: {
      grundschule: 'Direkt vom Herzen zweigen die stärksten Blutstraßen des Körpers in alle Richtungen ab: Rote Schlagadern (Arterien) bringen sauerstoffreiches Blut nach oben in den Kopf und nach unten in Bauch und Beine, während blaue Venen das verbrauchte Blut zurück zum Herzen führen. So entsteht ein geschlossener Kreislauf, der ununterbrochen fließt.',
      matura: 'Das Herz treibt gleichzeitig den sauerstoffarmen Lungenkreislauf und den sauerstoffreichen Körperkreislauf an. Über den großen Aortenbogen steigen die Gefäße zu Kopf und Armen auf, während die absteigende Aorta den Rumpf und die untere Körperhälfte versorgt. Die obere und untere Hohlvene sammeln das gesamte venöse Blut und leiten es in den rechten Vorhof zurück.',
      uni: 'Funktionell stehen das arterielle Hochdrucksystem (Windkesselfunktion der elastischen Aorta zur Glättung des pulsatilen Flusses) und das venöse Niederdrucksystem (Kapazitätsspeicher mit ~65 % des Gesamtblutvolumens) in strenger Bilanz. Am Aortenbogen entspringen typischerweise Truncus brachiocephalicus, A. carotis communis sinistra und A. subclavia sinistra.'
    }
  },
  {
    id: 'arm-nv',
    label: 'Armgefäße & Plexus brachialis',
    latin: 'A./V. brachialis & Plexus brachialis',
    color: '#38bdf8',
    x: 41,
    y: 37,
    desc: {
      grundschule: 'In jedem Arm laufen rote Arterien, blaue Venen und gelbe Nervenkabel eng geschützt Seite an Seite vom Hals über die Achselhöhle bis in alle zehn Finger. So sind die empfindlichen Nerven und Adern vor Stößen sicher und versorgen Muskeln und Fingerspitzen gleichzeitig mit Energie und schnellen Befehlen.',
      matura: 'Aus den unteren Halsnerven bildet sich ein dichtes Nervengeflecht (Plexus brachialis), das sich in die drei großen Armnerven — Mittelarm-, Ellen- und Speichennerv — aufteilt. Begleitet werden diese Nerven von der Armschlagader (A. brachialis) und den begleitenden Venen, die sich am Unterarm verzweigen und in der Hand feine Gefäßbögen bilden.',
      uni: 'Der Plexus brachialis (C5–Th1) gliedert sich in Trunci, Fasciculi (lateralis, medialis, posterior) und periphere Hauptnerven (N. medianus, ulnaris, radialis, musculocutaneus, axillaris). Begleitet von der A. axillaris/brachialis zieht das Gefäß-Nerven-Bündel medial entlang des M. biceps brachii in die Ellenbeuge, wo sich die Arterie in A. radialis und A. ulnaris teilt (Arcus palmaris superficialis et profundus).'
    }
  },
  {
    id: 'abdomen-nv',
    label: 'Bauchaorta & untere Hohlvene',
    latin: 'Aorta abdominalis & V. cava inferior',
    color: '#dc2626',
    x: 50,
    y: 42,
    desc: {
      grundschule: 'Tief hinten an der Wirbelsäule verlaufen die beiden dicksten Blutrohre deines Bauches: die große rote Bauchschlagader und die breite blaue Hohlvene. Unterwegs geben sie kurze Äste an Leber, Magen, Darm und Nieren ab. Im unteren Becken teilen sich beide spiegelbildlich in einen linken und einen rechten Zweig für die Beine.',
      matura: 'Die Bauchaorta (Aorta abdominalis) und die rechts daneben liegende untere Hohlvene (V. cava inferior) verlaufen gut geschützt hinter den Bauchorganen vor der Wirbelsäule. Drei wichtige unpaare Äste der Aorta versorgen den gesamten Magen-Darm-Trakt, während paarige Äste zu den Nieren ziehen. Auf Höhe des vierten Lendenwirbels gabelt sich die Aorta in die linke und rechte Beckenarterie.',
      uni: 'Im retroperitonealen Verlauf entspringen der Aorta abdominalis die unpaaren viszeralen Äste Truncus coeliacus (Th12), A. mesenterica superior (L1) und A. mesenterica inferior (L3) sowie paarige Äste (Aa. renales auf Höhe L1/L2, Aa. gonadales). Die Bifurcatio aortae auf Höhe L4 führt zu den Aa. iliacae communes, während die V. cava inferior das Blut aus den unteren Extremitäten, dem Becken und den Nieren (sowie über die Lebervenen) sammelt.'
    }
  },
  {
    id: 'leg-nv',
    label: 'Beinarterien, -venen & Ischiasnerv',
    latin: 'A./V. femoralis & N. ischiadicus',
    color: '#eab308',
    x: 47,
    y: 66,
    desc: {
      grundschule: 'Bis hinab in die Zehen verlaufen in beiden Beinen kräftige Schlagadern, Venen und der dicke Ischiasnerv – der längste und dickste Nerv deines Körpers. Damit das Blut aus den Füßen mühelos gegen die Schwerkraft wieder nach oben zum Herzen kommt, besitzen die Beinvenen feine Rückschlagklappen, und deine Wadenmuskeln drücken es beim Gehen schubweise hoch.',
      matura: 'Beidseitig versorgen Oberschenkel-, Kniekehlen- und Unterschenkelarterien die kräftige Beinmuskulatur; parallel führen tiefe und oberflächliche Venen mithilfe von Venenklappen und der Muskelpumpe das Blut zurück Richtung Bauch. Motorik und Gefühl steuern vorne der Oberschenkelnerv (N. femoralis) und hinten der große Ischiasnerv (N. ischiadicus), der sich oberhalb der Kniekehle in Schienbein- und Wadenbeinnerv teilt.',
      uni: 'Die arterielle Strombahn verläuft über A. iliaca externa, A. femoralis (Canalis adductorius), A. poplitea und Truncus tibiofibularis (Aa. tibialis anterior/posterior, fibularis). Die tiefe Venenbahn (Vv. femorales/popliteae) ist über Perforansvenen mit dem oberflächlichen System (V. saphena magna et parva) gekoppelt. Der N. ischiadicus (L4–S3) teilt sich in N. tibialis und N. fibularis communis zur vollständigen Innervation von Unterschenkel und Fuß.'
    }
  }
];

export const NervousVesselsPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Nerven- & Gefäßsystem — Gesamtübersicht (Tafel)"
      subtitle={{
        grundschule: 'Rote Arterien, blaue Venen und gelbe Nervenbahnen symmetrisch im ganzen Körper.',
        matura: 'Symmetrische Gefäß- und Nervenbahnen (medizinische Real-Scan-Tafel)',
        uni: 'Systema cardiovasculare & nervosum periphericum (bilaterale Darstellung)'
      }}
      imageFile="nervous-vessels.jpg"
      imageAlt="Medizinische Atlas-Tafel des menschlichen Nerven- und Gefäßsystems"
      level={level}
      pins={PINS}
    />
  );
};
