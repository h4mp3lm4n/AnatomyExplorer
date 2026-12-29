import React, { useEffect, useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const SKELETON_PINS: AtlasPin[] = [
  {
    id: 'cranium',
    label: 'Schädel',
    latin: 'Cranium (Neuro- & Viscerocranium)',
    color: '#f59e0b',
    x: 50,
    y: 12,
    desc: {
      grundschule: 'Der Schädel schützt das Gehirn, die Augen und das Innenohr wie ein fester, leicht gewölbter Schutzhelm. Er besteht nicht nur aus einem einzigen Knochen, sondern aus vielen fest verzahnten Knochenplatten sowie dem beweglichen Unterkiefer zum Kauen und Sprechen. Luftgefüllte kleine Hohlräume in Stirn und Wangen machen ihn dabei angenehm leicht.',
      matura: 'Der knöcherne Schädel gliedert sich in Hirnschädel (Neurocranium) und Gesichtsschädel (Viscerocranium). Wichtige Einzelknochen sind Stirnbein (Os frontale), Scheitelbein (Os parietale), Schläfenbein (Os temporale), Hinterhauptsbein (Os occipitale), Keilbein (Os sphenoidale), Siebbein (Os ethmoidale), Oberkiefer (Maxilla) und Unterkiefer (Mandibula). Unbewegliche Knochennähte (Suturen) verbinden die meisten Teile stabil miteinander.',
      uni: 'Das Cranium vereint desmal verknöchernde Deckknochen der Kalotte mit chondral ossifizierender Schädelbasis (Fossa cranii anterior, media et posterior). Wichtige Durchtrittsstellen wie Foramen magnum, Canalis opticus und Foramen ovale schützen Hirnnerven und Gefäße beim Übergang nach extrakraniell. Pneumatisierte Sinus paranasales (frontalis, maxillaris, sphenoidalis, ethmoidalis) reduzieren das Eigengewicht und dienen der Stimmresonanz.'
    }
  },
  {
    id: 'thorax',
    label: 'Brustkorb & Schlüsselbein',
    latin: 'Sternum, Costae 1–12 & Clavicula',
    color: '#38bdf8',
    x: 46,
    y: 26,
    desc: {
      grundschule: 'Brustbein, zwölf Rippenpaare und die beiden Schlüsselbeine bilden zusammen einen stabilen, aber federnden Käfig rund um Herz und Lunge. Durch elastische Knorpelstücke vorne am Brustbein kann sich der Brustkorb bei jedem tiefen Atemzug weit heben und wieder senken. Die Schlüsselbeine halten dabei die Schultern wie zwei Stützstreben vom Körper weg.',
      matura: 'Der knöcherne Thorax umfasst das Brustbein (Sternum), 12 Brustwirbel und 12 Rippenpaare (Costae): 7 echte Rippen (direkt am Sternum), 3 falsche Rippen (über Rippenbogen) und 2 freie Rippen (ohne vordere Verbindung). Die S-förmige Clavicula bildet zusammen mit dem Schulterblatt (Scapula) den Schultergürtel und überträgt Armkräfte über das Sternoklavikulargelenk direkt auf den Rumpf.',
      uni: 'Das Sternum gliedert sich in Manubrium, Corpus und Processus xiphoideus; am tastbaren Angulus sterni (Ludovici) setzt die 2. Rippe als wichtige klinische Leitstruktur an. Am unteren Innenrand jeder Rippe schützt der Sulcus costae das interkostale Gefäß-Nerven-Bündel (von kranial nach kaudal: V., A., N. intercostalis). Bei Punktionen wird daher stets am Oberrand der unteren Rippe eingestochen.'
    }
  },
  {
    id: 'spine',
    label: 'Wirbelsäule',
    latin: 'Columna vertebralis (C1–Co)',
    color: '#a855f7',
    x: 50,
    y: 36,
    desc: {
      grundschule: 'Die Wirbelsäule bildet die tragende Mittelachse deines gesamten Körpers und umhüllt sicher das empfindliche Rückenmark. Durch ihre geschwungene Doppel-S-Form und die elastischen Bandscheiben zwischen den Wirbeln federt sie jeden Schritt und jeden Sprung weich ab. So bleibst du zugleich stabil aufrecht und beweglich beim Bücken und Drehen.',
      matura: 'Die Wirbelsäule besteht aus 7 Halswirbeln (darunter Atlas C1 und Axis C2 für die Kopfbewegung), 12 Brustwirbeln, 5 Lendenwirbeln sowie dem verschmolzenen Kreuzbein (Os sacrum) und Steißbein (Os coccygis). Dazwischen sitzen 23 Bandscheiben aus einem faserigen Außenring und einem wasserreichen Gallertkern als Stoßdämpfer. Ihre Größe nimmt von oben nach unten zu, weil immer mehr Körpergewicht getragen werden muss.',
      uni: 'Die physiologischen Krümmungen — zervikale und lumbale Lordose sowie thorakale und sakrale Kyphose — verteilen axiale Lasten optimal. Jedes Bewegungssegment (Junghanns) umfasst zwei Wirbel, den Discus intervertebralis (Anulus fibrosus, Nucleus pulposus), zwei Facettengelenke und stabilisierende Bänder (Lig. longitudinale anterius/posterius, Lig. flavum). Im Canalis vertebralis schützt sie das Rückenmark (Conus medullaris etwa auf Höhe L1/L2).'
    }
  },
  {
    id: 'arm',
    label: 'Arm & Hand',
    latin: 'Humerus, Radius, Ulna & Ossa manus',
    color: '#22c55e',
    x: 32,
    y: 34,
    desc: {
      grundschule: 'Das Arm- und Handskelett vereint große Reichweite mit feinster Fingerfertigkeit: Vom Oberarmknochen (Humerus) geht es über Speiche (Radius) und Elle (Ulna) bis in die 27 einzelnen Knochen jeder Hand. Beim Drehen der Handfläche überkreuzt die Speiche geschmeidig die Elle. Durch das feine Zusammenspiel der Fingerknochen kannst du schreiben, greifen und ein Instrument spielen.',
      matura: 'Der Oberarmknochen (Humerus) bildet mit dem Schulterblatt das beweglichste Kugelgelenk des Körpers. Im Unterarm ermöglichen Speiche (Radius, daumenseitig) und Elle (Ulna, kleinfingerseitig) die Umwendbewegung (Pronation/Supination). Das Handskelett besteht aus 8 Handwurzelknochen (Ossa carpi), 5 Mittelhandknochen (Ossa metacarpi) und 14 Fingerknochen (Phalanges; der Daumen hat nur zwei).',
      uni: 'Die Ossa carpi ordnen sich in zwei Reihen: proximal Scaphoideum, Lunatum, Triquetrum und Pisiforme; distal Trapezium, Trapezoideum, Capitatum und Hamatum. Das distale Daumensattelgelenk (Art. carpometacarpalis I zwischen Trapezium und Metacarpale I) ermöglicht die menschliche Opposition. Klinisch relevant sind u. a. die distale Radiusfraktur, die schwer heilende Kahnbeinfraktur und der Sulcus n. ulnaris am medialen Humerusepikondylus.'
    }
  },
  {
    id: 'pelvis',
    label: 'Becken',
    latin: 'Pelvis (Os ilium, ischii & pubis)',
    color: '#fb923c',
    x: 50,
    y: 48,
    desc: {
      grundschule: 'Das Becken bildet eine stabile knöcherne Schüssel genau in der Körpermitte zwischen Wirbelsäule und Beinen. Es trägt das gesamte Gewicht deines Oberkörpers, leitet es sicher in beide Beine weiter und schützt die Organe im Unterbauch wie Blase und Darm. Die tiefen Hüftgelenkspfannen geben den Oberschenkelknochen einen sicheren Halt.',
      matura: 'Der knöcherne Beckenring entsteht aus dem Kreuzbein (Os sacrum) hinten sowie den beiden Hüftbeinen (Ossa coxae) seitlich und vorne. Jedes Hüftbein verwächst bis zum Erwachsenenalter aus drei Knochen: Darmbein (Os ilium), Sitzbein (Os ischii) und Schambein (Os pubis), die in der tiefen Hüftpfanne (Acetabulum) zusammenstoßen. Beim weiblichen Becken ist der Beckenbogen weiter und ovaler geformt als beim männlichen.',
      uni: 'Der kraftschlüssige Ring wird dorsal durch die straffen Iliosakralgelenke (Amphiarthrosen) und ventral durch die faserknorpelige Symphysis pubica geschlossen. Alle drei Anteile des Os coxae treffen in der Y-Fuge des Acetabulums aufeinander. Die Linea terminalis trennt das große Becken (Pelvis major) vom kleinen Becken (Pelvis minor); klinische Beckenmaße (z. B. Conjugata vera) spielen in der Geburtshilfe eine zentrale Rolle.'
    }
  },
  {
    id: 'femur',
    label: 'Oberschenkelknochen',
    latin: 'Femur (beidseits)',
    color: '#ef4444',
    x: 44,
    y: 63,
    desc: {
      grundschule: 'Der Oberschenkelknochen (Femur) ist der längste, schwerste und stabilste Knochen im gesamten menschlichen Körper. Sein runder Kopf passt genau in die tiefe Pfanne des Beckens, sodass du das Bein in alle Richtungen schwingen kannst. Seine innere Knochenstruktur ist wie ein leichtes Fachwerk aufgebaut und hält selbst hohen Sprungkräften stand.',
      matura: 'Das Femur überträgt über den schräg gestellten Schenkelhals (Collum femoris) das Körpergewicht vom Hüftgelenk nach unten ins Kniegelenk. Durch diesen Winkel (beim Erwachsenen etwa 126°) können die Gesäßmuskeln mit günstigem Hebelarm das Becken beim Gehen waagerecht halten. Die beiden großen Rollhügel (Trochanter major und minor) dienen kräftigen Hüftmuskeln als Ansatzstellen.',
      uni: 'Das proximale Femur umfasst Caput, Collum, Trochanter major (Ansatz Mm. glutei medius/minimus) und Trochanter minor (M. iliopsoas); distal bilden Condylus medialis et lateralis die Gelenkrolle für Tibia und Patella. Die Blutversorgung des Hüftkopfes erfolgt überwiegend über retinakuläre Äste der A. circumflexa femoris medialis, weshalb mediale Schenkelhalsfrakturen ein Risiko für eine Hüftkopfnekrose bergen.'
    }
  },
  {
    id: 'patella',
    label: 'Kniescheibe',
    latin: 'Patella',
    color: '#facc15',
    x: 45,
    y: 73,
    desc: {
      grundschule: 'Die Kniescheibe ist ein kleines, abgerundetes Knochenschild vorne am Kniegelenk. Sie gleitet beim Beugen und Strecken in einer feinen Rinne des Oberschenkelknochens auf und ab. Weil sie direkt in der großen vorderen Oberschenkelsehne liegt, verstärkt sie deine Beinkraft beim Treppensteigen, Laufen und Springen.',
      matura: 'Die Patella ist das größte Sesambein des menschlichen Körpers — ein direkt in eine Sehne (hier die Sehne des M. quadriceps femoris) eingelagerter Knochen. Sie schützt die Vorderseite des Kniegelenks und vergrößert als Umlenkrolle den Hebelarm des Oberschenkelstreckers spürbar. Ihre Rückseite trägt die dickste Knorpelschicht des Körpers, um die hohen Anpresskräfte reibungsarm aufzufangen.',
      uni: 'Funktionell setzt sich die Quadrizepssehne distal der Patella als Lig. patellae zur Tuberositas tibiae fort. Die Facies articularis gliedert sich in eine größere laterale und kleinere mediale Facette mit bis zu 6–7 mm dickem hyalinem Knorpel. Im Femoropatellargelenk entstehen bei tiefer Kniebeuge Kontaktkräfte vom Mehrfachen des Körpergewichts; das mediale patellofemorale Ligament (MPFL) sichert gegen laterale Luxation.'
    }
  },
  {
    id: 'tibia',
    label: 'Schien- & Wadenbein',
    latin: 'Tibia & Fibula',
    color: '#2dd4bf',
    x: 45,
    y: 83,
    desc: {
      grundschule: 'Zwischen Knie und Knöchel sitzen zwei lange Knochen dicht nebeneinander: das kräftige Schienbein innen und das schmale Wadenbein außen. Das Schienbein trägt fast dein gesamtes Körpergewicht, während das Wadenbein den Unterschenkel seitlich stabilisiert und Muskeln Halt gibt. Unten bilden beide zusammen die schützende Gabel um dein Sprunggelenk.',
      matura: 'Die Tibia übernimmt rund 90 % der Gewichtsübertragung zwischen Knie und Fuß, während die schlanke Fibula kaum Last trägt, sondern vor allem als Muskelansatz und Stabilisator des Sprunggelenks dient. Eine straffe Bindegewebsmembran (Membrana interossea) verbindet beide Knochen der Länge nach. Unten formen der Innenknöchel (Tibia) und Außenknöchel (Fibula) die stabile Malleolengabel.',
      uni: 'Distal werden Tibia und Fibula durch die vordere und hintere Syndesmosis tibiofibularis (Ligg. tibiofibularia) straff zur Malleolengabel verbunden, die den Talus im oberen Sprunggelenk fasst. Am Collum fibulae schlingt sich der N. fibularis (peroneus) communis oberflächlich um den Knochen — eine Verletzung hier führt typischerweise zum Ausfall der Fußheber (Fallfuß / Steppergang).'
    }
  },
  {
    id: 'foot',
    label: 'Fußskelett',
    latin: 'Talus, Calcaneus & Ossa pedis',
    color: '#60a5fa',
    x: 44,
    y: 93,
    desc: {
      grundschule: 'Jeder Fuß besteht aus ganzen 26 genau zusammenpassenden Knochen, die wie eine stabile Hängebrücke aufgebaut sind. Dank dieser geschwungenen Wölbung federt dein Fuß jeden einzelnen Schritt sanft ab, statt hart auf dem Boden aufzuschlagen. Das starke Fersenbein bildet hinten den ersten Aufsatzpunkt beim Gehen.',
      matura: 'Das Fußskelett gliedert sich in 7 Fußwurzelknochen — Sprungbein (Talus), Fersenbein (Calcaneus), Kahnbein (Os naviculare), Würfelbein (Os cuboideum) und 3 Keilbeine (Ossa cuneiformia) — sowie 5 Mittelfußknochen (Metatarsalia) und 14 Zehenknochen (Phalanges). Starke Bänder und Fußmuskeln spannen ein elastisches Längs- und Quergewölbe auf, das Stöße dämpft und das Abrollen ermöglicht.',
      uni: 'Im oberen Sprunggelenk (OSG, Art. talocruralis) erfolgt Dorsal-/Plantarflexion über die Talusrolle; im unteren Sprunggelenk (USG, Art. subtalaris & talocalcaneonavicularis) Inversion/Eversion. Das Längsgewölbe wird passiv durch Plantaraponeurose, Lig. plantare longum und Lig. calcaneonaviculare plantare („Pfannenband“) sowie aktiv durch M. tibialis posterior, M. fibularis longus und intrinsische Fußmuskeln verspannt.'
    }
  }
];

const MUSCLE_PINS: AtlasPin[] = [
  {
    id: 'frontalis',
    label: 'Stirnmuskel',
    latin: 'Musculus frontalis',
    color: '#ef4444',
    x: 50,
    y: 11,
    desc: {
      grundschule: 'Dieser flache Muskel liegt direkt unter der Haut deiner Stirn. Wenn du staunst oder aufmerksam nach oben schaust, zieht er deine Augenbrauen nach oben und legt die Stirn in waagerechte Falten. Er arbeitet dabei eng mit der festen Sehnenkappe oben auf deinem Kopf zusammen.',
      matura: 'Der Stirnbauch (Venter frontalis) bildet zusammen mit dem Hinterhauptsbauch den M. occipitofrontalis, verbunden über die breite Sehnenhaube (Galea aponeurotica). Er zieht die Augenbrauen nach kranial und formt Querfalten auf der Stirn — ein typischer mimischer Ausdruck für Überraschung oder Konzentration. Seine Fasern strahlen direkt in die Stirnhaut ein.',
      uni: 'Als Teil der mimischen Muskulatur (2. Schlundbogen) wird der Venter frontalis durch die Rr. temporales des N. facialis (VII) innerviert. Da die Stirnhaut aufgrund der beidseitigen kortikonukleären Versorgung des Fazialiskerns geschützt ist, bleibt das Stirnrunzeln bei einer zentralen Fazialisparese typischerweise erhalten, fällt bei einer peripheren Läsion jedoch gleichseitig aus.'
    }
  },
  {
    id: 'facial',
    label: 'Mimische Gesichtsmuskulatur',
    latin: 'Mm. orbicularis oculi, oris & zygomaticus',
    color: '#fb7185',
    x: 50,
    y: 22,
    desc: {
      grundschule: 'Dicht unter deiner Gesichtshaut liegen über zwanzig feine Muskeln, die deine Augen blinzeln lassen, deinen Mund bewegen und beim Lachen die Mundwinkel anheben. Anders als die großen Arm- oder Beinmuskeln ziehen sie nicht an Knochen, sondern direkt an der Haut. So kannst du allein mit deinem Gesicht tausende feine Gefühle zeigen.',
      matura: 'Die mimischen Muskeln ordnen sich vor allem ringförmig und strahlenförmig um Augen, Nase und Mund an: Der M. orbicularis oculi schließt die Lider, der M. orbicularis oris spitzt und verschließt die Lippen, und der M. zygomaticus zieht die Mundwinkel zum Lächeln nach oben. Weil sie unmittelbar in die Haut einstrahlen, erzeugen sie selbst feinste Stimmungsänderungen und unterstützen zudem das Kauen und Sprechen.',
      uni: 'Entwicklungsgeschichtlich entstammen sämtliche mimischen Muskeln dem 2. Pharyngealbogen und werden ausnahmslos motorisch vom N. facialis (VII) über den Plexus intraparotideus versorgt (Rr. temporales, zygomatici, buccales, marginalis mandibulae). Das Fehlen typischer Muskelfaszien erlaubt unmittelbare Hautverschieblichkeit. Klinisch differenziert die Verteilung einer Schwäche exakt zwischen zentraler und peripherer Fazialisparese.'
    }
  },
  {
    id: 'masseter',
    label: 'Kaumuskel',
    latin: 'Musculus masseter',
    color: '#f59e0b',
    x: 57,
    y: 29,
    desc: {
      grundschule: 'Der Kaumuskel sitzt kräftig außen an deinem hinteren Kieferwinkel – du kannst ihn deutlich spüren, wenn du die Zähne zusammenbeißt. Gemessen an seiner kleinen Größe ist er einer der stärksten Muskeln des ganzen Körpers. Gemeinsam mit dem Schläfenmuskel zerkleinert er selbst harte Nüsse und knackige Äpfel mühelos.',
      matura: 'Der M. masseter zieht vom Jochbogen (Arcus zygomaticus) schräg hinab zur Außenseite des Unterkieferwinkels und bildet den kräftigsten Schließer (Adduktor) des Kiefers. Durch seine tiefe und oberflächliche Faserschicht erzeugt er enorme Beißkräfte im Backenzahnbereich. Er arbeitet im Zusammenspiel mit M. temporalis und den beiden Flügelmuskeln für flüssige Mahlbewegungen.',
      uni: 'Im Gegensatz zur mimischen Muskulatur stammt die Kaumuskulatur (Mm. masseter, temporalis, pterygoidei medialis et lateralis) aus dem 1. Pharyngealbogen und wird vom N. mandibularis (V3, Ast des N. trigeminus) motorisch innerviert. Eine oberflächliche Pars superficialis (Protrusion + Adduktion) und eine tiefere Pars profunda wirken synergistisch am Kiefergelenk (Art. temporomandibularis).'
    }
  },
  {
    id: 'scm',
    label: 'Kopfwender',
    latin: 'M. sternocleidomastoideus',
    color: '#a855f7',
    x: 54,
    y: 42,
    desc: {
      grundschule: 'Dieser schräg verlaufende Halsmuskel zieht beidseits vom Brust- und Schlüsselbein bis hinauf hinter dein Ohr. Wenn nur der linke Muskel arbeitet, dreht sich dein Kopf nach rechts und neigt sich leicht zur linken Seite; spannen sich beide zusammen an, nickt dein Kopf nach vorne. Beim schnellen Atmen hilft er außerdem, den Brustkorb anzuheben.',
      matura: 'Der M. sternocleidomastoideus ist ein gut sicht- und tastbarer Leitmuskel des Halses: Einseitig kontrahiert bewirkt er eine Drehung (Rotation) zur Gegenseite und eine Seitneigung zur gleichen Seite; beidseitig unterstützt er Beugung bzw. Streckung der Halswirbelsäule und dient bei aufrechtem Kopf als Atemhilfsmuskel. Direkt unter ihm verlaufen die großen Halsschlagadern und wichtige Nerven.',
      uni: 'Ursprung an Manubrium sterni und medialem Drittel der Clavicula, Ansatz am Processus mastoideus und der Linea nuchalis superior. Die motorische Innervation erfolgt durch den N. accessorius (XI, R. externus) mit propriozeptiven Fasern aus dem Plexus cervicalis (C2–C3). Topografisch gliedert er die seitliche Halsregion in vorderes und hinteres Halsdreieck und bedeckt die Vagina carotica (A. carotis, V. jugularis interna, N. vagus).'
    }
  },
  {
    id: 'pectoralis',
    label: 'Großer Brustmuskel',
    latin: 'M. pectoralis major',
    color: '#dc2626',
    x: 39,
    y: 61,
    desc: {
      grundschule: 'Der große Brustmuskel breitet sich fächerförmig vorne über deinem Brustkorb aus und greift außen bis an den Oberarm. Er zieht deinen Arm kraftvoll vor die Brust und dreht ihn nach innen – genau die Bewegung, die du beim Klettern, Werfen oder Umarmen brauchst. Bei tiefem Luftholen nach dem Sport hebt er zudem den Brustkorb mit an.',
      matura: 'Der M. pectoralis major entspringt von Schlüsselbein, Brustbein und den vorderen Bauchmuskelfaszien und setzt an einer Leiste des Oberarmknochens an. Seine Hauptfunktionen im Schultergelenk sind Heranführen (Adduktion), Vorführen (Anteversion) und Innenrotation des Arms. Sind die Arme fest aufgestützt, wirkt er als kräftiger Atemhilfsmuskel für die Einatmung.',
      uni: 'Man unterscheidet Pars clavicularis, Pars sternocostalis und Pars abdominalis, deren Sehnen vor dem Ansatz an der Crista tuberculi majoris humeri eine charakteristische 180°-Umschlagtasche bilden. Die motorische Innervation erfolgt über N. pectoralis medialis (C8–Th1) und N. pectoralis lateralis (C5–C7) aus dem Plexus brachialis. Gemeinsam mit dem M. pectoralis minor bildet er die vordere Wand der Achselhöhle.'
    }
  },
  {
    id: 'intercostals',
    label: 'Tiefe Brust- & Zwischenrippenmuskeln',
    latin: 'Mm. intercostales & pectoralis minor',
    color: '#38bdf8',
    x: 59,
    y: 62,
    desc: {
      grundschule: 'Diese tiefere Muskelschicht liegt gut geschützt unter dem großen Brustmuskel genau zwischen den einzelnen Rippen. Beim Einatmen heben die äußeren Zwischenrippenmuskeln deine Rippen leicht an und machen den Brustkorb breiter, damit die Lunge sich ausdehnen kann. Hier verlaufen auch wichtige Blutgefäße und die dicken Nervenbündel für den Arm.',
      matura: 'Auf der rechten Bildseite ist der oberflächliche Brustmuskel entfernt, sodass die Rippen, der kleine Brustmuskel (M. pectoralis minor), die Zwischenrippenmuskeln sowie die Armnerven (Plexus brachialis) sichtbar werden. Die äußeren Zwischenrippenmuskeln heben die Rippen bei der Einatmung, während die inneren sie bei kräftiger Ausatmung aktiv wieder senken.',
      uni: 'Die Mm. intercostales externi (Faserverlauf von oben-hinten nach unten-vorne) wirken inspiratorisch; die Mm. intercostales interni und intimi (gegenläufiger Faserverlauf) unterstützen die forcierte Exspiration. Zwischen M. intercostalis internus und intimus verläuft im Sulcus costae das interkostale Gefäß-Nerven-Bündel. Der M. pectoralis minor zieht von der 3.–5. Rippe zum Processus coracoideus und markiert die Grenze für die axilläre Gefäß-Nerven-Topografie.'
    }
  },
  {
    id: 'arm-muscles',
    label: 'Deltamuskel & Oberarm',
    latin: 'M. deltoideus & M. biceps brachii',
    color: '#fb923c',
    x: 29,
    y: 62,
    desc: {
      grundschule: 'Der kräftige Deltamuskel legt sich wie eine runde Schulterkappe über das Schultergelenk und hebt deinen Arm seitlich in die Höhe. Darunter schmiegt sich vorne am Oberarm der Bizeps an, der deinen Ellbogen beugt und den Unterarm nach außen drehen kann. Beide arbeiten bei fast jeder Armbewegung Hand in Hand.',
      matura: 'Der M. deltoideus bildet die rundliche Schulterkontur und ist mit vorderem, mittlerem und hinterem Anteil der wichtigste Abduktor des Arms (ab ~15° bis zur Waagerechten). Der zweiköpfige Oberarmmuskel (M. biceps brachii) überspannt Schulter- und Ellbogengelenk; er beugt den Ellbogen und ist zugleich der stärkste Auswärtsdreher (Supinator) des Unterarms — zum Beispiel beim Eindrehen einer Schraube.',
      uni: 'Der M. deltoideus wird vom N. axillaris (C5–C6) innerviert, der um das Collum chirurgicum humeri zieht und bei subkapitalen Humerusfrakturen oder Schulterluxationen gefährdet ist. Der M. biceps brachii (Caput longum durch das Schultergelenk vom Tuberculum supraglenoidale, Caput breve vom Processus coracoideus) wird vom N. musculocutaneus (C5–C6) versorgt und setzt über die Tuberositas radii sowie den Lacertus fibrosus an.'
    }
  },
  {
    id: 'rectus',
    label: 'Gerader Bauchmuskel',
    latin: 'M. rectus abdominis',
    color: '#eab308',
    x: 51,
    y: 86,
    desc: {
      grundschule: 'Die geraden Bauchmuskeln laufen wie zwei starke Gurte senkrecht vom Brustbein hinab bis zum Schambein. Sie beugen deinen Oberkörper nach vorne, stützen die Wirbelsäule bei jedem Schritt und helfen dir beim kräftigen Ausatmen, Lachen und Husten. Dünne quere Sehnenbänder teilen sie in mehrere gleichmäßige Muskelabschnitte.',
      matura: 'Der M. rectus abdominis verläuft beidseits der Mittellinie (Linea alba) in einer schützenden Bindegewebshülle (Rektusscheide). Er zieht den Brustkorb Richtung Becken (Rumpfbeugung), richtet das Becken auf und wirkt gemeinsam mit den schrägen Bauchmuskeln als natürliche Bauchpresse. Die 3–4 queren Zwischensehnen erzeugen bei trainierter Bauchdecke das bekannte Muskelrelief.',
      uni: 'Die segmentalen Intersectiones tendineae verbinden den Muskel fest mit dem vorderen Blatt der Vagina musculi recti abdominis und verhindern ein weites Auseinanderweichen bei Verletzung. Unterhalb der Linea arcuata liegen alle Aponeurosen der seitlichen Bauchmuskeln ventral des Muskels. Die Innervation erfolgt segmental durch die Nn. intercostales Th5–Th12; die Durchblutung sichern Aa. epigastricae superior et inferior (Anastomose!).'
    }
  }
];

interface Props {
  level: KnowledgeLevel;
  defaultMode?: 'skeleton' | 'layers';
}

export const MusculoskeletalPlate: React.FC<Props> = ({ level, defaultMode = 'skeleton' }) => {
  const [mode, setMode] = useState<'skeleton' | 'layers'>(defaultMode);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap' }}>
        <button type="button" className={`sim-btn ${mode === 'skeleton' ? 'primary' : ''}`} onClick={() => setMode('skeleton')}>
          Skelett (Knochennamen)
        </button>
        <button type="button" className={`sim-btn ${mode === 'layers' ? 'primary' : ''}`} onClick={() => setMode('layers')}>
          Muskulatur (Kopf bis Rumpf)
        </button>
      </div>

      {mode === 'skeleton' ? (
        <InteractiveAtlasPlate
          title="Skelett — Gesamtansicht (Tafel)"
          subtitle={{
            grundschule: 'Tippe auf jede Körperregion und entdecke die wichtigsten Knochen.',
            matura: 'Systematische Übersicht: Cranium, Wirbelsäule, Thorax, Becken & Extremitäten',
            uni: 'Terminologia Anatomica: Osteologie (206 Knochen beim Erwachsenen)'
          }}
          imageFile="skeleton.jpg"
          imageAlt="Medizinische Lehrbuchtafel des vollständigen menschlichen Skeletts"
          level={level}
          pins={SKELETON_PINS}
        />
      ) : (
        <InteractiveAtlasPlate
          title="Muskulatur — Kopf, Hals & Oberkörper (Tafel)"
          subtitle={{
            grundschule: 'Mimische Muskeln, Kaumuskel sowie Brust-, Arm- und Bauchmuskulatur.',
            matura: 'Oberflächliche (links) & tiefe Schicht (rechts) mit Nerven & Gefäßen',
            uni: 'Myologie: mimische/Kaumuskulatur, Schultergürtel & Plexus brachialis'
          }}
          imageFile="muscles.jpg"
          imageAlt="Medizinische Lehrbuchtafel der Kopf-, Hals- und Oberkörpermuskulatur"
          level={level}
          pins={MUSCLE_PINS}
        />
      )}
    </div>
  );
};
