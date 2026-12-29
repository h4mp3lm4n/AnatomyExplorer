import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'capsule',
    label: 'Nierenkapsel',
    latin: 'Capsula fibrosa',
    color: '#fb923c',
    x: 71,
    y: 44,
    desc: {
      grundschule: 'Eine zähe, dünne Haut schmiegt sich direkt um die gesamte Niere und schützt ihr weiches Inneres wie ein stabiler Mantel. Außen herum liegt zusätzlich ein weiches Fettpolster, das die Niere bei Bewegungen und Sprüngen sanft abfedert. So sitzt sie gut geschützt hinten im Bauchraum zu beiden Seiten der Wirbelsäule.',
      matura: 'Die straffe, kollagene Nierenkapsel (Capsula fibrosa) liegt dem Nierenparenchym unmittelbar an und verleiht dem Organ seine typische Bohnenform. Sie wird nach außen von einer schützenden Fettkapsel (Capsula adiposa) und der bindegewebigen Nierenfaszie (Fascia renalis) umgeben. Da sich die derbe Kapsel kaum dehnen lässt, macht sich eine Schwellung oder Stauung der Niere durch deutlichen Druckschmerz bemerkbar.',
      uni: 'Die Capsula fibrosa ist im gesunden Zustand leicht vom Parenchym abziehbar und trägt sensible Dehnungsrezeptoren, die über sympathische Afferenzen den dumpfen Kapselschmerz bei Hydronephrose oder Pyelonephritis vermitteln. Die umgebende Capsula adiposa stabilisiert die Niere zusammen mit dem Gefäßstiel retroperitoneal; starker Gewichtsverlust kann selten zu einer Senkniere (Ren mobilis) führen.'
    }
  },
  {
    id: 'cortex',
    label: 'Nierenrinde',
    latin: 'Cortex renalis',
    color: '#f59e0b',
    x: 64,
    y: 23,
    desc: {
      grundschule: 'In der äußeren Nierenrinde arbeiten rund eine Million winziger Blut-Siebe rund um die Uhr. Sie filtern Abfallstoffe und überschüssiges Wasser aus dem Blut, während wertvolle Blutzellen und große Eiweiße sicher im Kreislauf bleiben. Täglich entsteht hier eine riesige Menge Vorharn, aus dem der Körper anschließend alles Wichtige zurückholt.',
      matura: 'Die körnig wirkende Nierenrinde (Cortex renalis) enthält sämtliche Nierenkörperchen (Glomeruli) sowie die gewundenen Anfangs- und Endabschnitte der Nierenkanälchen (Tubuli). Sie erhält rund 90 % des gesamten Nierenblutflusses, um einen konstant hohen Filtrationsdruck aufrechtzuerhalten. Zudem ziehen Ausläufer der Rinde als Nierensäulen (Columnae renales) tief zwischen die Markpyramiden hinein.',
      uni: 'Pro Tag entstehen in den rund 1 Mio. Nephronen je Niere etwa 180 Liter Primärharn durch druckgetriebene Ultrafiltration über die dreischichtige Blut-Harn-Schranke (fenestriertes Endothel, glomeruläre Basalmembran, Podozyten-Schlitzdiaphragmen). Im Cortex liegt außerdem der juxtaglomeruläre Apparat (Macula densa, Polkissen, Goormaghtigh-Zellen), der über das Renin-Angiotensin-Aldosteron-System (RAAS) den systemischen Blutdruck und die GFR feinreguliert.'
    }
  },
  {
    id: 'medulla',
    label: 'Markpyramiden',
    latin: 'Medulla renalis & Pyramides',
    color: '#e11d48',
    x: 62,
    y: 52,
    desc: {
      grundschule: 'Die streifigen, kegelförmigen Markpyramiden zeigen mit ihrer Spitze genau nach innen zum Nierenbecken. In diesen tausenden feinen Röhrchen entscheidet der Körper klug, wie viel Wasser er behalten muss und wie konzentriert der Urin sein darf. Deshalb ist der Urin nach wenig Trinken dunkelgelb, nach viel Trinken aber fast ganz klar.',
      matura: 'Das Nierenmark gliedert sich in 8–12 kegelförmige Markpyramiden, deren feine Streifung durch parallel verlaufende Henle-Schleifen und Sammelrohre entsteht. Hier baut die Niere ein starkes Salzgefälle auf, das es dem Körper erlaubt, wertvolles Wasser aus dem Vorharn zurückzugewinnen und den Endharn stark zu konzentrieren. Die abgerundeten Pyramidenspitzen (Papillen) geben den fertigen Urin tropfenweise in die Kelche ab.',
      uni: 'Die Haarnadelschleifen der juxtamedullären Nephrone erzeugen als Gegenstrommultiplikator (unter Beteiligung des NKCC2-Transporters im dicken aufsteigenden Ast und Harnstoff-Rezirkulation) einen osmotischen Gradienten von ~300 mosmol/kg in der Rinde bis ~1200 mosmol/kg an der Papillenspitze. ADH (Vasopressin) baut Aquaporin-2-Wasserkanäle in den Sammelrohren ein und steuert so präzise die finale Harnkonzentration. Die Vasa recta erhalten diesen Gradienten als Gegenstromaustauscher.'
    }
  },
  {
    id: 'pelvis',
    label: 'Nierenkelche & Nierenbecken',
    latin: 'Calices & Pelvis renalis',
    color: '#facc15',
    x: 47,
    y: 50,
    desc: {
      grundschule: 'Die kleinen Nierenkelche sitzen wie winzige Auffangschalen über den Spitzen der Markpyramiden. Sie sammeln jeden Tropfen fertigen Urin und leiten ihn in das trichterförmige Nierenbecken in der Mitte weiter. Von dort aus fließt der Urin durch den Harnleiter stetig hinab in die Blase.',
      matura: 'Die kleinen und großen Nierenkelche (Calices renales) fangen den an den Markpapillen austretenden Endharn auf und vereinigen sich zum Nierenbecken (Pelvis renalis). Hier startet auch die sanfte Muskelbewegung, die den Urin aktiv gegen die Schwerkraft weiter in den Harnleiter schiebt. Die innere Auskleidung ist besonders dehnbar und vollständig wasserdicht gegenüber dem salzhaltigen Urin.',
      uni: 'Das gesamte harnableitende System ab den Kelchen trägt mehrschichtiges Übergangsepithel (Urothel) mit Deckzellen (Umbrella Cells) und schützenden Uroplakin-Platten gegen osmotische und toxische Schäden. Atypische glatte Schrittmacherzellen in den Nierenkelchen generieren spontane Aktionspotenziale, welche die koordinierte Peristaltik des Ureters auslösen. Anatomische Engstellen oder Konkremente (Nierensteine) führen im Becken rasch zum Harnstau (Hydronephrose).'
    }
  },
  {
    id: 'artery',
    label: 'Nierenarterie',
    latin: 'Arteria renalis',
    color: '#ef4444',
    x: 33,
    y: 44,
    desc: {
      grundschule: 'Durch diese kräftige rote Ader strömt unaufhörlich Blut direkt aus der großen Körperschlagader in die Niere hinein. Obwohl die beiden Nieren sehr klein sind, bekommen sie rund ein Viertel der gesamten Blutmenge, die dein Herz pro Minute auspumpt. So kann dein gesamtes Blut viele Male am Tag gründlich gereinigt werden.',
      matura: 'Die Nierenarterie (A. renalis) zweigt kurz unterhalb des Zwerchfells direkt aus der Bauchaorta ab und führt 20–25 % des gesamten Herzzeitvolumens zu beiden Nieren. Diese außergewöhnlich hohe Durchblutung dient nicht allein der eigenen Sauerstoffversorgung, sondern vor allem der kontinuierlichen Blutfiltration. Im Inneren verzweigt sie sich baumartig bis in die feinen Kapillarknäuel der Glomeruli.',
      uni: 'Am Hilum teilt sich die A. renalis in Äste, die als Aa. segmentales, interlobares, arcuatae und interlobulares (corticales radiatae) verlaufen. Weil zwischen den Segmenten keine nennenswerten Kollateralen bestehen, handelt es sich um funktionelle Endarterien — ein Verschluss führt unweigerlich zum keilförmigen Niereninfarkt. Die Arteriola afferens und efferens spannen das glomeruläre Hochdruck-Kapillarnetz als Wundernetz auf.'
    }
  },
  {
    id: 'vein',
    label: 'Nierenvene',
    latin: 'Vena renalis',
    color: '#3b82f6',
    x: 33,
    y: 55,
    desc: {
      grundschule: 'Durch die blaue Nierenvene fließt das frisch gereinigte Blut aus der Niere zurück in den großen Körperkreislauf. Es hat seine Abfallstoffe im Nierenbecken zurückgelassen und enthält weiterhin genau die richtige Menge an Wasser und Mineralien. Gemeinsam mit dem Blut aus der unteren Körperhälfte zieht es von dort wieder hinauf zum Herzen.',
      matura: 'Die Nierenvene (V. renalis) sammelt das filtrierte und in den peritubulären Kapillaren wieder mit Wasser und Nährstoffen angereicherte Blut aus dem Parenchym. Beide Nierenvenen münden direkt in die untere Hohlvene (V. cava inferior). Auf der linken Seite verläuft die Vene quer vor der Bauchaorta und ist deutlich länger als rechts.',
      uni: 'Die V. renalis sinistra kreuzt auf ihrem Weg zur V. cava inferior die Gefäßgabel zwischen Aorta abdominalis und A. mesenterica superior; eine zu enge Kompression in diesem Winkel verursacht das sogenannte Nussknacker-Syndrom (Flankenschmerz, Hämaturie). Da links zudem die V. testicularis bzw. ovarica direkt in die Nierenvene mündet, kann eine venöse Stauung linksseitig zu einer Varikozele führen.'
    }
  },
  {
    id: 'ureter',
    label: 'Harnleiter',
    latin: 'Ureter',
    color: '#fde047',
    x: 35,
    y: 78,
    desc: {
      grundschule: 'Der Harnleiter ist der schmale, muskulöse Verbindungsschlauch, der den Urin vom Nierenbecken sicher nach unten in die Harnblase trägt. Feine Muskelwellen drücken ihn dabei schubweise vorwärts, sodass der Urin selbst im Liegen zuverlässig am Ziel ankommt. An der Blase mündet er schräg ein, damit nichts nach oben zurückschwappen kann.',
      matura: 'Der rund 25–30 cm lange Harnleiter (Ureter) verläuft hinter dem Bauchfell (retroperitoneal) abwärts bis in die Rückwand der Harnblase. Seine glatte Muskulatur erzeugt regelmäßige peristaltische Wellen für den kontinuierlichen Harntransport. Drei natürliche Engstellen — am Nierenbeckenabgang, an der Kreuzung mit den Beckengefäßen und beim Eintritt in die Blasenwand — sind typische Stellen, an denen Harnsteine stecken bleiben können.',
      uni: 'Die drei physiologischen Engstellen (Nierenbeckenabgang, Linea terminalis über A./V. iliaca communis/externa sowie intramuraler Durchtritt in der Blasenwand) bestimmen das klinische Bild von Harnleiterkoliken. Topografisch unterkreuzt der Ureter im kleinen Becken bei der Frau die A. uterina („Wasser unter der Brücke“) und beim Mann den Ductus deferens. Der schräge intramurale Verlauf wirkt als passiver Antirefluxmechanismus bei Blasenfüllung.'
    }
  }
];

export const KidneyPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Niere — Koronarschnitt (Tafel)"
      subtitle={{
        grundschule: 'Nierenrinde, Markpyramiden, Nierenbecken und Blutgefäße im Querschnitt.',
        matura: 'Rinde, Markpyramiden, Nierenkelche, Becken, Gefäße & Harnleiter',
        uni: 'Ren: Parenchymzonierung, Nierenhilum & Sinus renalis'
      }}
      imageFile="kidney.jpg"
      imageAlt="Medizinische Lehrbuchtafel der menschlichen Niere im Koronarschnitt"
      level={level}
      pins={PINS}
    />
  );
};
