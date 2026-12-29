import type { OrganData } from '../../types/anatomy';

export const MUSCULOSKELETAL_ORGANS: OrganData[] = [
  {
    id: 'schaedel',
    name: 'Schädel',
    latinName: 'Cranium',
    everydayName: 'Der harte Schutzhelm',
    systemId: 'bewegungsapparat',
    region: 'kopf-hals',
    hotspot: { x: 180, y: 26 },
    animationId: 'boneJoint',
    metrics: [
      { label: 'Einzelknochen', value: '22 Knochen' },
      { label: 'Beweglich', value: 'Unterkiefer (1)' },
      { label: 'Aufgabe', value: 'Gehirn schützen' }
    ],
    relatedIds: ['grosshirn', 'wirbelsaeule', 'auge', 'ohr'],
    levels: {
      grundschule: {
        tagline: 'Der feste Ritterhelm aus Knochen, der dein wertvolles Gehirn schützt.',
        summary:
          'Dein Schädel besteht aus vielen Knochen, die wie Puzzleteile ganz fest zusammengewachsen sind. Nur ein einziger Knochen kann sich bewegen: dein Unterkiefer zum Kauen und Sprechen!',
        howItWorks:
          'Die Knochen bilden eine stabile Kugel um dein Gehirn sowie Höhlen, in denen deine Augen, deine Nase und dein Innenohr gut versteckt liegen.',
        keyProcesses: [
          { title: 'Gehirn schützen', description: 'Die dicke Schädeldecke fängt leichte Stöße zuverlässig ab.' },
          { title: 'Kauen & Lachen', description: 'Der bewegliche Unterkiefer öffnet und schließt deinen Mund.' },
          { title: 'Mitwachsen', description: 'Bei Babys sind noch kleine weiche Lücken offen, damit das Gehirn wachsen kann.' }
        ],
        facts: [
          'Beim Fahrradfahren braucht dein Schädel trotzdem einen Helm, weil ein Sturz sonst viel zu hart wäre!',
          'Deine Kiefermuskeln können beim Beißen richtig stark drücken.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Bei einem Baby fühlt man oben am Kopf noch weiche Stellen (Fontanellen) – dort schließen sich die Knochen erst im Laufe des ersten Lebensjahres!',
        vocabulary: [
          { term: 'Fontanelle', explanation: 'Die kleine weiche Lücke am Babykopf, damit das Gehirn Platz zum Wachsen hat.' },
          { term: 'Unterkiefer', explanation: 'Der einzige bewegliche Knochen am Schädel.' }
        ],
        quiz: {
          question: 'Welcher Knochen deines Schädels kann sich frei bewegen?',
          options: ['Stirnbein', 'Unterkiefer', 'Hinterhauptbein', 'Nasenbein'],
          correctIndex: 1,
          explanation: 'Der Unterkiefer (Mandibula) ist über das Kiefergelenk beweglich aufgehängt.'
        }
      },
      matura: {
        tagline: 'Schutzhülle für Gehirn und Sinnesorgane, gegliedert in Hirn- und Gesichtsschädel.',
        summary:
          'Das Cranium umfasst 22 fest über Knochennähte (Suturen) verbundene Knochen plus die bewegliche Mandibula. Der Hirnschädel (Neurocranium) umschließt das Gehirn; der Gesichtsschädel (Viscerocranium) bildet Augenhöhlen, Nase und Kiefer.',
        howItWorks:
          'Die gebogene Kalottenstruktur leitet mechanische Kräfte ab. An der Schädelbasis (vordere, mittlere, hintere Schädelgrube) treten Rückenmark, Hirnnerven und große Gefäße durch spezialisierte Foramina aus.',
        keyProcesses: [
          { title: 'Schädelnähte (Suturen)', description: 'Unbewegliche Bindegewebshaften (z. B. Kranz-, Pfeil- und Lambdanaht) ermöglichen Wachstum im Kindesalter.' },
          { title: 'Nasennebenhöhlen', description: 'Luftgefüllte Hohlräume (Stirn-, Kiefer-, Siebbein-, Keilbeinhöhle) senken das Gewicht.' },
          { title: 'Kiefergelenk', description: 'Kombiniertes Dreh-Gleit-Gelenk mit knorpeliger Gelenkscheibe (Discus).' }
        ],
        facts: [
          'Die Schädeldecke zeigt einen Sandwich-Aufbau: außen und innen harte Kompaktplatten, dazwischen schwammartige Diploe.',
          'Alle wichtigen Schädelknochen: Stirnbein (Os frontale), Scheitelbein (Os parietale, 2×), Schläfenbein (Os temporale, 2×), Hinterhauptbein (Os occipitale), Keilbein (Os sphenoidale), Siebbein (Os ethmoidale), Oberkiefer (Maxilla, 2×), Unterkiefer (Mandibula), Jochbein (Os zygomaticum, 2×), Nasenbein (Os nasale, 2×), Gaumenbein (Os palatinum, 2×) und Zungenbein (Os hyoideum).'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Neurocranium = Schutz des ZNS (u. a. Stirn-, Scheitel-, Schläfen-, Hinterhaupts-, Keil-, Siebbein). Viscerocranium = Gesicht & Kiefer.',
        vocabulary: [
          { term: 'Suturen', explanation: 'Zahnartig verzahnte Knochennähte des Schädels.' },
          { term: 'Foramen magnum', explanation: 'Großes Hinterhauptloch als Durchtritt für das verlängerte Mark.' }
        ],
        quiz: {
          question: 'Wie nennt man die unbeweglichen, verzahnten Verbindungen zwischen den Schädelknochen?',
          options: ['Suturen (Nähte)', 'Sehnen', 'Menisken', 'Bandscheiben'],
          correctIndex: 0,
          explanation: 'Schädelnähte (Suturen) sind bindegewebige Syndesmosen, die nach Wachstumsabschluss verknöchern können.'
        }
      },
      uni: {
        tagline: 'Neuro- und Viscerocranium, Schädelgruben, Foramina der Hirnnerven und desmale/chondrale Ossifikation.',
        summary:
          'Das Schädeldach (Desmocranium) verknöchert primär desmal, die Schädelbasis (Chondrocranium) sekundär chondral. Die drei Fossae cranii beherbergen Frontal-/Temporallappen und Cerebellum; das Pterion ist eine kritisch dünne Region über dem A.-meningea-media-Ast.',
        howItWorks:
          'Wichtige Durchtritte: Lamina cribrosa (I), Canalis opticus (II, A. ophthalmica), Fissura orbitalis superior (III, IV, V1, VI), Foramen rotundum (V2), Foramen ovale (V3), Foramen spinosum (A. meningea media), Meatus acusticus internus (VII, VIII), Foramen jugulare (IX, X, XI), Canalis nervi hypoglossi (XII).',
        keyProcesses: [
          { title: 'Kraftpfeilersystem', description: 'Stirn-Nasen-, Jochbein- und Flügelfortsatzpfeiler leiten Kaudruck über die Basis ab.' },
          { title: 'Epidurales Risiko', description: 'Ruptur der A. meningea media am Pterion führt zur arteriellen epiduralen Blutung (linsenförmig im CT).' },
          { title: 'Kiefergelenk-Mechanik', description: 'Art. temporomandibularis mit Discus articularis (Faserknorpel) und Mm. masseter, temporalis, pterygoidei.' }
        ],
        facts: [
          'Das Os hyoideum (Zungenbein) ist der einzige Knochen des Körpers ohne direkte artikuläre Verbindung zu einem anderen Knochen.',
          'Die große Fontanelle (Fonticulus anterior) schließt sich meist zwischen dem 12. und 18. Lebensmonat.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein Schädelbasisbruch der vorderen Grube zeigt typischerweise ein Brillenhämatom und ggf. Rhinoliquorrhoe.',
        vocabulary: [
          { term: 'Pterion', explanation: 'Nahtregion von Os frontale, parietale, temporale und sphenoidale über der A. meningea media.' },
          { term: 'Diploe', explanation: 'Blutgefäßführende Spongiosaschicht zwischen Tabula externa und interna.' },
          { term: 'Foramen jugulare', explanation: 'Durchtritt für V. jugularis interna und Hirnnerven IX, X, XI.' }
        ],
        quiz: {
          question: 'Welches Gefäß ist bei einer Fraktur im Bereich des Pterions klassisch gefährdet?',
          options: ['A. carotis interna', 'A. meningea media', 'Sinus sagittalis superior', 'A. vertebralis'],
          correctIndex: 1,
          explanation: 'Der R. anterior der A. meningea media verläuft direkt unter dem dünnen Pterion – seine Verletzung verursacht ein Epiduralhämatom.'
        }
      }
    }
  },
  {
    id: 'wirbelsaeule',
    name: 'Wirbelsäule & Bandscheiben',
    latinName: 'Columna vertebralis',
    everydayName: 'Das flexible Rückgrat',
    systemId: 'bewegungsapparat',
    region: 'brustkorb',
    hotspot: { x: 180, y: 242 },
    animationId: 'boneJoint',
    metrics: [
      { label: 'Wirbel', value: '33 – 34 Stück' },
      { label: 'Bandscheiben', value: '23 Stück' },
      { label: 'Form', value: 'Doppel-S-Kurve' }
    ],
    relatedIds: ['rueckenmark', 'schaedel', 'brustkorb', 'becken'],
    levels: {
      grundschule: {
        tagline: 'Die biegsame Stange in deinem Rücken, die dich gerade hält und dein Rückenmark schützt.',
        summary:
          'Deine Wirbelsäule besteht aus vielen übereinander gestapelten Knochen – den Wirbeln. Zwischen den Wirbeln liegen weiche Polster (Bandscheiben), die beim Hüpfen jeden Stoß super abfedern!',
        howItWorks:
          'Weil sie nicht kerzengerade, sondern leicht geschwungen wie ein „S“ ist, federt sie wie eine Sprungfeder, wenn du rennst, springst oder Seil hüpfst.',
        keyProcesses: [
          { title: 'Aufrecht stehen', description: 'Trägt deinen Kopf, deine Arme und deinen ganzen Oberkörper.' },
          { title: 'Biegen & Drehen', description: 'Viele kleine Gelenke lassen dich zur Seite beugen und zurückschauen.' },
          { title: 'Stoßdämpfer', description: 'Die Bandscheiben drücken sich tagsüber etwas platt und füllen sich nachts wieder auf!' }
        ],
        facts: [
          'Morgens nach dem Aufwachen bist du etwa 1 bis 2 Zentimeter größer als abends vor dem Schlafengehen!',
          'Dein Rückenmark liegt sicher geschützt in einem Tunnel mitten durch deine Wirbel.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Genau wie eine Giraffe hast auch du genau 7 Halswirbel – deine sind nur viel kürzer!',
        vocabulary: [
          { term: 'Bandscheibe', explanation: 'Ein elastisches Kissen zwischen zwei Wirbeln zum Abfedern.' },
          { term: 'Doppel-S-Form', explanation: 'Die kluge Wellenform der Wirbelsäule für extra Federkraft.' }
        ],
        quiz: {
          question: 'Warum bist du morgens nach dem Schlafen ein kleines Stück größer als abends?',
          options: ['Weil deine Haare nachts stark wachsen', 'Weil sich deine Bandscheiben im Liegen wieder mit Flüssigkeit vollsaugen', 'Weil deine Füße länger werden', 'Weil dein Kopf wächst'],
          correctIndex: 1,
          explanation: 'Ohne Druck im Liegen nehmen die elastischen Bandscheiben Flüssigkeit auf und dehnen sich leicht aus.'
        }
      },
      matura: {
        tagline: 'Achsenskelett mit Doppel-S-Krümmung, Bandscheiben und Wirbelkanal.',
        summary:
          'Die Wirbelsäule gliedert sich in 7 Hals- (C1–C7), 12 Brust- (Th1–Th12), 5 Lenden- (L1–L5), 5 verwachsene Kreuzbein- (Os sacrum) und 4–5 Steißbeinwirbel. Sie bildet zwei Lordosen (nach vorne gewölbt) und zwei Kyphosen.',
        howItWorks:
          'Die 23 Bandscheiben bestehen aus einem straffen Faserring (Anulus fibrosus) und einem wasserreichen Gallertkern (Nucleus pulposus). Sie verteilen Druckkräfte gleichmäßig und ermöglichen Beweglichkeit bei gleichzeitiger Stabilität.',
        keyProcesses: [
          { title: 'Doppel-S-Krümmung', description: 'Halslordose, Brustkyphose, Lendenlordose, Sakralkyphose erhöhen die Belastbarkeit enorm.' },
          { title: 'Bewegungssegment', description: 'Zwei benachbarte Wirbel, Bandscheibe, Wirbelbogengelenke, Bänder und Muskeln.' },
          { title: 'Schutzfunktion', description: 'Die Wirbelbögen bilden den knöchernen Canalis vertebralis für das Rückenmark.' }
        ],
        facts: [
          'Atlas (C1) trägt den Kopf („Ja“-Gelenk), Axis (C2) ermöglicht mit seinem Zahn das Kopfdrehen („Nein“-Gelenk).',
          'Nach dem 4. Lebensjahr werden Bandscheiben nicht mehr direkt durchblutet – sie ernähren sich per Diffusion durch Bewegung!'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Gliederung von oben nach unten: 7 Halswirbel (zervikal), 12 Brustwirbel (thorakal), 5 Lendenwirbel (lumbal), 5 verwachsene Kreuzbeinwirbel (sakral) und 4–5 Steißbeinwirbel (kokzygeal).',
        vocabulary: [
          { term: 'Lordose / Kyphose', explanation: 'Vorwärtskrümmung (HWS/LWS) vs. Rückwärtskrümmung (BWS/Kreuzbein).' },
          { term: 'Nucleus pulposus', explanation: 'Gelartiger Kern der Bandscheibe mit hohem Wasserbindungsvermögen.' }
        ],
        quiz: {
          question: 'Wie ernähren sich erwachsene Bandscheiben vorwiegend?',
          options: ['Über große eigene Arterien', 'Durch Diffusion im Wechsel von Be- und Entlastung', 'Über den Liquor', 'Gar nicht'],
          correctIndex: 1,
          explanation: 'Wechselnde Druckbelastung beim Gehen pumpt wie bei einem Schwamm Nährstoffe per Diffusion in den Faserknorpel.'
        }
      },
      uni: {
        tagline: 'Bewegungssegment nach Junghanns, Faserknorpel-Disci, Bandapparat und Bandscheibenprolaps.',
        summary:
          'Ein Wirbel besteht aus Corpus, Arcus, Processus spinosus, transversi und articulares. Die Bänder (Ligg. longitudinale anterius/posterius, flavum, interspinale, supraspinale) sichern das Junghanns-Segment; das elastische Lig. flavum steht unter Vorspannung.',
        howItWorks:
          'Im Anulus fibrosus kreuzen Kollagen-I-Lamellen scherengitterartig; der Nucleus pulposus (Chordarest) enthält Typ-II-Kollagen und Aggrecan-Proteoglykane für hohen osmotischen Quelldruck. Ab C3 bis S1 bilden Ligg. flava und Facettengelenke die dorsale Begrenzung des Epiduralraums.',
        keyProcesses: [
          { title: 'Kopfgelenke', description: 'Art. atlantooccipitalis (Flexion/Extension) und Art. atlantoaxialis mediana/lateralis (Rotation ~35°/Seite).' },
          { title: 'Bandscheibenvorfall', description: 'Dorsolaterale Herniation (Lig. longitudinale posterius schmaler) komprimiert meist die nächsttiefere Nervenwurzel (z. B. L4/L5 → L5).' },
          { title: 'Lumbalpunktion-Ebenen', description: 'Cutis → Subcutis → Lig. supraspinale → Lig. interspinale → Lig. flavum → Epiduralraum → Dura → Arachnoidea → Subarachnoidalraum.' }
        ],
        facts: [
          'Zwischen C1/C2 und am Kreuz-/Steißbein fehlen Bandscheiben.',
          'Vollständige Gliederung: Atlas (C1), Axis (C2), Vertebrae cervicales (C3–C7), Vertebrae thoracicae (Th1–Th12), Vertebrae lumbales (L1–L5), Os sacrum (S1–S5 verschmolzen), Os coccygis (Co1–Co4/5 verschmolzen).'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein L5-Syndrom zeigt Kraftschwäche der Großzehenheber (M. extensor hallucis longus); ein S1-Syndrom abgeschwächten Achillessehnenreflex.',
        vocabulary: [
          { term: 'Lig. flavum', explanation: 'Gelbes, elastinfaserreiches Band zwischen benachbarten Wirbelbögen.' },
          { term: 'Nucleus pulposus', explanation: 'Embryologischer Überrest der Chorda dorsalis.' },
          { term: 'Foramen intervertebrale', explanation: 'Zwischenwirbelloch als Austrittsstelle der Spinalnerven.' }
        ],
        quiz: {
          question: 'Welche Nervenwurzel wird bei einem typischen dorsolateralen Bandscheibenvorfall auf Höhe L4/L5 am häufigsten komprimiert?',
          options: ['L3', 'L4', 'L5', 'S2'],
          correctIndex: 2,
          explanation: 'Dorsolaterale Vorfälle bedrängen typischerweise die nächsttiefere, absteigende Wurzel im Recessus lateralis – bei L4/L5 ist dies L5.'
        }
      }
    }
  },
  {
    id: 'brustkorb',
    name: 'Brustkorb & Rippen',
    latinName: 'Thorax',
    everydayName: 'Der stabile Schutz-Käfig',
    systemId: 'bewegungsapparat',
    region: 'brustkorb',
    hotspot: { x: 214, y: 205 },
    animationId: 'boneJoint',
    metrics: [
      { label: 'Rippenpaare', value: '12 Paare (24)' },
      { label: 'Brustbein', value: '1 Sternum' },
      { label: 'Schutz für', value: 'Herz & Lunge' }
    ],
    relatedIds: ['lunge', 'herz', 'zwerchfell', 'wirbelsaeule'],
    levels: {
      grundschule: {
        tagline: 'Ein beweglicher Knochenkäfig, der dein Herz und deine Lunge sicher umarmt.',
        summary:
          'Wenn du sanft über deine Brust streichst, spürst du deine Rippen und in der Mitte das flache Brustbein. Sie bilden einen festen Schutzschild rund um deine Lunge und dein Herz.',
        howItWorks:
          'Vorne sind die meisten Rippen mit biegsamem Knorpel am Brustbein befestigt. Dadurch können sie sich bei jedem Atemzug ein kleines Stück heben und weiten!',
        keyProcesses: [
          { title: 'Schutzschild', description: 'Hält Stöße und Bälle von Herz und Lunge fern.' },
          { title: 'Mit-Atmen', description: 'Zwischenrippenmuskeln heben die Rippen wie einen Eimerhenkel hoch.' },
          { title: 'Platz für den Bauch', description: 'Die beiden untersten Rippen sind vorne frei und geben dir Bewegungsfreiheit.' }
        ],
        facts: [
          'Du hast insgesamt 24 Rippen – 12 links und 12 rechts!',
          'Männer und Frauen haben genau gleich viele Rippen.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Bei einem tiefen Atemzug vergrößert sich dein Brustkorb um mehrere Zentimeter!',
        vocabulary: [
          { term: 'Brustbein', explanation: 'Der flache Knochen vorne in der Mitte deiner Brust.' },
          { term: 'Rippen', explanation: 'Gebogene Knochenspangen rund um Herz und Lunge.' }
        ],
        quiz: {
          question: 'Wie viele Rippenpaare hat ein erwachsener Mensch normalerweise?',
          options: ['6 Paare', '12 Paare', '20 Paare', '24 Paare'],
          correctIndex: 1,
          explanation: 'Es sind 12 Rippenpaare – also insgesamt 24 einzelne Rippen.'
        }
      },
      matura: {
        tagline: 'Elastischer Knochen-Knorpel-Käfig für Organschutz und Atemmechanik.',
        summary:
          'Der Thorax besteht aus 12 Brustwirbeln, 12 Rippenpaaren (Costae) und dem Brustbein (Sternum). Rippen 1–7 (echte Rippen) sind direkt, 8–10 (falsche) indirekt über den Rippenbogen und 11–12 (freie) gar nicht mit dem Sternum verbunden.',
        howItWorks:
          'Die äußeren Zwischenrippenmuskeln (Mm. intercostales externi) heben die Rippen bei der Einatmung (Inspiration) nach oben und außen; die inneren senken sie bei forcierter Ausatmung (Exspiration).',
        keyProcesses: [
          { title: 'Brustatmung', description: 'Erweitert den Thorax im Tiefen- und Querdurchmesser.' },
          { title: 'Blutbildung', description: 'Das rote Knochenmark in Sternum und Rippen bildet zeitlebens Blutzellen.' },
          { title: 'Schutzfunktion', description: 'Schützt Herz, Lunge, große Gefäße sowie im oberen Bauch Leber und Milz.' }
        ],
        facts: [
          'Zwischenrippengefäße und -nerv verlaufen geschützt in einer Furche am unteren Rand jeder Rippe.',
          'Alle Knochen dieser Region: Brustbein (Sternum: Manubrium, Corpus, Xiphoid), echte Rippen (Costae 1–7), falsche Rippen (Costae 8–10), freie Rippen (Costae 11–12), Schlüsselbein (Clavicula, 2×) und Schulterblatt (Scapula, 2×).'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Atemmuskeln: Inspiration = Zwerchfell + Mm. intercostales externi. Forcierte Exspiration = Mm. intercostales interni + Bauchmuskulatur.',
        vocabulary: [
          { term: 'Costae verae / spuriae', explanation: 'Echte (1–7) und falsche/freie Rippen (8–12).' },
          { term: 'Sternum', explanation: 'Flacher Knochen im vorderen Brustkorb (Ort für Sternalpunktion/Herzdruckmassage).' }
        ],
        quiz: {
          question: 'Welche Rippenpaare sind als „echte Rippen“ direkt knorpelig mit dem Brustbein verbunden?',
          options: ['Rippen 1–5', 'Rippen 1–7', 'Rippen 1–10', 'Rippen 8–12'],
          correctIndex: 1,
          explanation: 'Rippen 1–7 setzen direkt am Sternum an; 8–10 bilden über den 7. Rippenknorpel den Rippenbogen.'
        }
      },
      uni: {
        tagline: 'Thoraxwand-Mechanik, Interkostalräume (VAN-Struktur) und knöcherne Landmarken.',
        summary:
          'Die Apertura thoracis superior/inferior begrenzen den Thorax. Im Sulcus costae am Unterrand jeder Rippe verlaufen von kranial nach kaudal: Vena, Arteria, Nervus intercostalis („VAN“). Der Angulus sterni (Louis-Winkel) markiert exakt den Ansatz der 2. Rippe und die Höhe von Th4/Th5.',
        howItWorks:
          'Pumpenschwengel-Bewegung (obere Rippen) vergrößert den sagittalen Durchmesser; Eimerhenkel-Bewegung (untere Rippen) den transversalen Durchmesser. Die Interkostalräume werden von Mm. intercostales externi (Inspiration), interni und intimi überbrückt.',
        keyProcesses: [
          { title: 'Pleurapunktions-Regel', description: 'Stets am Oberrand der unteren Rippe punktieren, um das VAN-Bündel am Unterrand zu schonen.' },
          { title: 'Angulus sterni', description: 'Landmarke für 2. Rippe, Aortenbogen-Ende/Beginn und Bifurcatio tracheae.' },
          { title: 'Brustkorb-Stabilität', description: 'Bei Rippenserienfraktur droht eine paradoxe Atmung („instabiler Thorax“).' }
        ],
        facts: [
          'Das Manubrium sterni artikuliert mit der Clavicula (Art. sternoclavicularis) als einzige knöcherne Verbindung des Arms zum Rumpf.',
          'Der untere Rippenbogen dient als klinische Orientierung für Leber und Milz.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine Pleurapunktion oder Thoraxdrainage erfolgt meist im 4./5. ICR in der mittleren Axillarlinie („Safe Triangle“) streng am Rippenoberrand.',
        vocabulary: [
          { term: 'Angulus sterni', explanation: 'Winkel zwischen Manubrium und Corpus sterni auf Höhe der 2. Rippe.' },
          { term: 'Sulcus costae', explanation: 'Rinne am unteren Rippenrand für Vene, Arterie und Nerv.' },
          { term: 'Instabiler Thorax', explanation: 'Paradoxe Einwärtsbewegung eines abgebrochenen Rippenstücks bei Inspiration.' }
        ],
        quiz: {
          question: 'Auf welcher Höhe setzt der Rippenknorpel direkt am Angulus sterni (Louis-Winkel) an?',
          options: ['1. Rippe', '2. Rippe', '4. Rippe', '7. Rippe'],
          correctIndex: 1,
          explanation: 'Der tastbare Angulus sterni ist die verlässlichste Landmarke zum Abzählen der Rippen, denn hier setzt immer die 2. Rippe an.'
        }
      }
    }
  },
  {
    id: 'arme-haende',
    name: 'Schulter, Arme & Hände',
    latinName: 'Membrum superius',
    everydayName: 'Deine Greif- & Tast-Werkzeuge',
    systemId: 'bewegungsapparat',
    region: 'arme-haende',
    hotspot: { x: 295, y: 280 },
    animationId: 'boneJoint',
    metrics: [
      { label: 'Knochen/Hand', value: '27 Knochen!' },
      { label: 'Schulter', value: 'beweglichstes Gelenk' },
      { label: 'Beide Hände', value: '> ¼ aller Knochen' }
    ],
    relatedIds: ['gelenke', 'skelettmuskulatur', 'periphere-nerven', 'brustkorb'],
    levels: {
      grundschule: {
        tagline: 'Super beweglich fürs Winken, Klettern, Malen und kleine Bausteine greifen.',
        summary:
          'Dein Schultergelenk ist das beweglichste Gelenk deines Körpers – du kannst deinen Arm fast wie ein Windrad rundherum drehen! Und in jeder kleinen Hand stecken erstaunliche 27 Knochen.',
        howItWorks:
          'Im Unterarm liegen zwei Knochen nebeneinander (Elle und Speiche). Wenn du deine Hand umdrehst, kreuzen sie sich ganz geschmeidig. Und dein Daumen kann jedem anderen Finger „Hallo“ sagen!',
        keyProcesses: [
          { title: 'Schulter drehen', description: 'Das Kugelgelenk lässt dich in fast jede Richtung schwingen.' },
          { title: 'Drehen im Unterarm', description: 'Elle und Speiche rollen umeinander, wenn du eine Türklinke oder einen Schlüssel drehst.' },
          { title: 'Fein greifen', description: 'Dein Daumen macht aus der Hand eine supergenaue Zange!' }
        ],
        facts: [
          'In deinen beiden Händen und Handgelenken zusammen steckt über ein Viertel aller Knochen deines ganzen Körpers!',
          'Deine Finger selbst haben gar keine Muskeln – sie werden wie Marionetten von Muskeln im Unterarm gezogen!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Dein Daumen macht es möglich, dass du einen Stift halten, eine Gitarre spielen oder einen Reißverschluss zumachen kannst!',
        vocabulary: [
          { term: 'Elle & Speiche', explanation: 'Die zwei Knochen in deinem Unterarm.' },
          { term: 'Kugelgelenk', explanation: 'Ein rundes Gelenk wie in der Schulter, das sich in alle Richtungen dreht.' }
        ],
        quiz: {
          question: 'Wo sitzen die großen Muskeln, die deine Finger beugen?',
          options: ['Direkt in den Fingerspitzen', 'Im Unterarm', 'In der Schulter', 'Im Fuß'],
          correctIndex: 1,
          explanation: 'Lange Sehnen ziehen von kräftigen Muskeln im Unterarm wie Fäden bis in deine Fingerspitzen!'
        }
      },
      matura: {
        tagline: 'Freie obere Extremität mit höchster Beweglichkeit und spezialisierter Greifhand.',
        summary:
          'Der Schultergürtel (Clavicula, Scapula) verbindet den Oberarm (Humerus) muskulär mit dem Rumpf. Der Unterarm (Radius, Ulna) erlaubt Umwendbewegungen (Pro-/Supination). Die Hand gliedert sich in 8 Handwurzel-, 5 Mittelhand- und 14 Fingerknochen.',
        howItWorks:
          'Das Schultergelenk ist primär muskelgesichert (Rotatorenmanschette) – das ermöglicht enorme Bewegungsfreiheit, erhöht aber die Luxationsgefahr. Die Hand verdankt ihre Präzision dem opponierbaren Daumensattelgelenk.',
        keyProcesses: [
          { title: 'Umwendbewegung', description: 'Bei Supination stehen Radius und Ulna parallel; bei Pronation überkreuzt der Radius die Ulna.' },
          { title: 'Daumenopposition', description: 'Das Sattelgelenk erlaubt präzisen Spitz- und Schlüsselgriff.' },
          { title: 'Muskel-Sehnen-Zug', description: 'Extrinsische Unterarmmuskeln liefern Kraft; intrinsische Handmuskeln steuern Feinmotorik.' }
        ],
        facts: [
          'Das Schlüsselbein (Clavicula) ist der am häufigsten gebrochene Knochen beim Menschen (Sturz auf ausgestreckten Arm).',
          'Alle Arm-/Handknochen (je Seite 30): Oberarm (Humerus), Speiche (Radius), Elle (Ulna), 8 Handwurzelknochen (Ossa carpi: Scaphoideum, Lunatum, Triquetrum, Pisiforme, Trapezium, Trapezoideum, Capitatum, Hamatum), 5 Mittelhandknochen (Ossa metacarpi I–V) und 14 Fingerknochen (Phalanges).'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Knochenanzahl einer Hand: 8 Ossa carpi + 5 Ossa metacarpi + 14 Phalangen = 27 Knochen (Daumen nur 2 Phalangen!).',
        vocabulary: [
          { term: 'Rotatorenmanschette', explanation: '4 stabilisierende Muskeln um den Oberarmkopf.' },
          { term: 'Pronation / Supination', explanation: 'Einwärtsdrehung (Handfläche nach unten) vs. Auswärtsdrehung des Unterarms (Handfläche nach oben).' }
        ],
        quiz: {
          question: 'Welcher Gelenktyp ermöglicht dem Daumen seine einzigartige Oppositionsbewegung?',
          options: ['Scharniergelenk', 'Sattelgelenk', 'Radgelenk', 'Ebenes Gelenk'],
          correctIndex: 1,
          explanation: 'Das Daumensattelgelenk (Art. carpometacarpalis pollicis) erlaubt Bewegungen in zwei Hauptachsen inkl. Opposition.'
        }
      },
      uni: {
        tagline: 'Art. humeri, Rotatorenmanschette, Karpaltunnel und Plexus-brachialis-Innervation.',
        summary:
          'Die Stabilität der Art. glenohumeralis (großer Humeruskopf in kleiner Cavitas glenoidalis mit Labrum glenoidale) beruht auf der Rotatorenmanschette (Mm. supraspinatus, infraspinatus, teres minor, subscapularis). Der Karpaltunnel (Retinaculum flexorum) leitet 9 Beugesehnen und den N. medianus.',
        howItWorks:
          'Der Plexus brachialis (C5–Th1) entsendet N. axillaris (M. deltoideus), N. musculocutaneus (Beuger), N. radialis (Strecker), N. medianus (Pronatoren, radiale Beuger, Thenar) und N. ulnaris (ulnare Beuger, Hypothenar, Mm. interossei).',
        keyProcesses: [
          { title: 'Karpaltunnelsyndrom', description: 'Kompression des N. medianus mit nächtlichen Parästhesien (Daumen bis radiale Ringfingerhälfte) und Thenaratrophie.' },
          { title: 'Handwurzelknochen', description: 'Proximal: Scaphoid, Lunatum, Triquetrum, Pisiforme. Distal: Trapezium, Trapezoideum, Capitatum, Hamatum.' },
          { title: 'Tabatière', description: 'Begrenzt von Daumensehnen; enthält A. radialis und das frakturgefährdete Os scaphoideum.' }
        ],
        facts: [
          'Bei der proximalen Scaphoidfraktur droht eine avaskuläre Nekrose (retrograde Gefäßversorgung).',
          'Die klassische „Schwurhand“ weist auf eine proximale N.-medianus-Läsion hin; die „Krallenhand“ auf N. ulnaris.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine Ruptur der Supraspinatussehne zeigt einen „Painful Arc“ zwischen 60° und 120° Abduktion.',
        vocabulary: [
          { term: 'SITS-Muskeln', explanation: 'Supraspinatus, Infraspinatus, Teres minor, Subscapularis (Rotatorenmanschette).' },
          { term: 'Karpaltunnel', explanation: 'Osteofibröser Kanal für N. medianus und Fingerbeugesehnen.' },
          { term: 'Os scaphoideum', explanation: 'Kahnbein; am häufigsten frakturierter Handwurzelknochen.' }
        ],
        quiz: {
          question: 'Welcher Nerv verläuft zusammen mit den neun langen Fingerbeugesehnen durch den Karpaltunnel?',
          options: ['N. ulnaris', 'N. radialis', 'N. medianus', 'N. axillaris'],
          correctIndex: 2,
          explanation: 'Der N. medianus zieht direkt unter dem Retinaculum flexorum durch den Karpaltunnel; der N. ulnaris verläuft oberflächlich durch die Loge de Guyon.'
        }
      }
    }
  },
  {
    id: 'becken',
    name: 'Becken',
    latinName: 'Pelvis',
    everydayName: 'Die stabile Trag-Schüssel',
    systemId: 'bewegungsapparat',
    region: 'bauch-becken',
    hotspot: { x: 180, y: 447 },
    animationId: 'boneJoint',
    metrics: [
      { label: 'Teilknochen', value: '2 Hüftbeine + Kreuzbein' },
      { label: 'Kraftübertrag.', value: '100 % Oberkörper' },
      { label: 'Schutz für', value: 'Blase & Beckenorgane' }
    ],
    relatedIds: ['wirbelsaeule', 'beine-fuesse', 'harnblase', 'fortpflanzung-w'],
    levels: {
      grundschule: {
        tagline: 'Die breite Knochen-Schüssel, die deinen Oberkörper auf die Beine stellt.',
        summary:
          'Wenn du deine Hände in die Hüften stemmst, fühlst du dein Becken! Es sieht ein bisschen aus wie eine starke Schüssel, die deine Bauchorgane trägt und deine Beine befestigt.',
        howItWorks:
          'Oben stützt sich die Wirbelsäule auf das Becken, und rechts und links sitzen die großen Kugelgelenke für deine Oberschenkel.',
        keyProcesses: [
          { title: 'Gewicht verteilen', description: 'Leitet das ganze Gewicht deines Oberkörpers auf beide Beine um.' },
          { title: 'Sitzen & Schützen', description: 'Die Sitzhöcker tragen dich auf dem Stuhl, und die Schüssel schützt Blase und Darm.' },
          { title: 'Platz für Babys', description: 'Bei Frauen ist das Becken innen meist etwas breiter, damit ein Baby gut hindurchpasst.' }
        ],
        facts: [
          'Die großen runden Knochen, die du beim Sitzen auf einem harten Stuhl spürst, sind deine Sitzbeinhöcker!',
          'Dein Becken ist wie ein stabiler Ring – es trägt dich bei jedem einzelnen Schritt.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Ohne das breite Becken könnten wir Menschen gar nicht so locker auf zwei Beinen gehen!',
        vocabulary: [
          { term: 'Hüftgelenk', explanation: 'Das tiefe Kugelgelenk, das dein Bein mit dem Becken verbindet.' },
          { term: 'Beckenring', explanation: 'Der stabile Ring aus Hüftknochen und Kreuzbein.' }
        ],
        quiz: {
          question: 'Welche Knochen bilden gemeinsam dein stabiles Becken?',
          options: ['Rippen und Brustbein', 'Die beiden Hüftbeine und das Kreuzbein', 'Schlüsselbein und Schulterblatt', 'Elle und Speiche'],
          correctIndex: 1,
          explanation: 'Rechtes und linkes Hüftbein schließen sich vorne zusammen und hinten schließt das Kreuzbein den stabilen Ring.'
        }
      },
      matura: {
        tagline: 'Massiver Knochenring zur Lastübertragung auf die Beine und zum Schutz der Beckenorgane.',
        summary:
          'Das Becken entsteht aus dem rechten und linken Hüftbein (Os coxae – jeweils verschmolzen aus Darm-, Sitz- und Schambein), dem Kreuzbein (Os sacrum) und dem Steißbein. Unten wird es muskulär durch den Beckenboden abgeschlossen.',
        howItWorks:
          'Die Gewichtskraft des Rumpfes läuft über die straffen Iliosakralgelenke in den Beckenring und über die Hüftgelenke in die Oberschenkelknochen. Der Beckenboden sichert die Organe und Kontinenz.',
        keyProcesses: [
          { title: 'Kraftübertragung', description: 'Wandelt axiale Wirbelsäulenlast in die Tragachse beider Beine um.' },
          { title: 'Geschlechtsdimorphismus', description: 'Weibliches Becken: weiter, niedriger, stumpfer Schambogen (> 90°) als Geburtskanal.' },
          { title: 'Hüftgelenk', description: 'Starkes Nussgelenk (Sonderform des Kugelgelenks) mit großer Stabilität.' }
        ],
        facts: [
          'Beim Kind sind Darmbein (Os ilium), Sitzbein (Os ischii) und Schambein (Os pubis) noch durch Knorpel (Y-Fuge) getrennt.',
          'Komplette Beckenknochen: 2 Hüftbeine (Ossa coxae, bestehend aus Os ilium, Os ischii, Os pubis), Kreuzbein (Os sacrum) und Steißbein (Os coccygis), verbunden über Iliosakralgelenke (ISG) und Symphysis pubica.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Drei Teile des Os coxae (Hüftbein): Os ilium (Darmbein), Os ischii (Sitzbein) und Os pubis (Schambein) treffen sich in der Hüftgelenkspfanne!',
        vocabulary: [
          { term: 'Acetabulum', explanation: 'Tiefe knöcherne Gelenkpfanne des Hüftgelenks.' },
          { term: 'Symphyse', explanation: 'Knorpelhafte Verbindung der beiden Schambeine vorne.' }
        ],
        quiz: {
          question: 'Welcher typische Unterschied zeigt sich beim weiblichen im Vergleich zum männlichen Becken?',
          options: ['Spitzerer Schambogen', 'Stumpferer Schambogen und breiteres kleines Becken', 'Kein Kreuzbein', 'Schmaleres Becken'],
          correctIndex: 1,
          explanation: 'Durch Anpassung an die Geburt ist das weibliche Becken breiter und besitzt einen stumpferen Angulus subpubicus (meist > 90°).'
        }
      },
      uni: {
        tagline: 'Beckenring-Biomechanik, Beckenebenen, Beckenboden (Diaphragma pelvis) und N. pudendus.',
        summary:
          'Das Pelvis verbindet Rumpf und untere Extremität über die straffen Amphiarthrosen (Art. sacroiliaca) und die Symphysis pubica. Der Beckenboden gliedert sich in Diaphragma pelvis (M. levator ani + M. coccygeus), Diaphragma urogenitale und äußere Sphinkterschicht.',
        howItWorks:
          'Für die Geburtshilfe relevant sind die Beckendurchmesser: Conjugata vera (Beckeneingang, ~11 cm), Interspinallinie (Beckenmitte) und Beckenausgang. Das Foramen ischiadicum majus wird vom M. piriformis in supra- und infrapiriforme Lücken geteilt.',
        keyProcesses: [
          { title: 'Gefäß-Nerven-Straßen', description: 'Foramen infrapiriforme: N. ischiadicus, N. pudendus, Vasa glutea inferiora; Canalis obturatorius: Vasa/N. obturatorius.' },
          { title: 'Canalis pudendalis (Alcock)', description: 'Leitet N. pudendus und A. pudenda interna zum Damm und Analsphinkter.' },
          { title: 'Hüftgelenk-Versorgung', description: 'Primär A. circumflexa femoris medialis; R. acetabularis im Lig. capitis femoris nur gering.' }
        ],
        facts: [
          'Die Beckenkamm-Spina (Crista iliaca, L4) ist die Standard-Orientierung für Lumbalpunktionen (Tuffier-Linie).',
          'Bei Beckenringfrakturen drohen lebensgefährliche retroperitoneale Venenplexus-Blutungen.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine Insuffizienz des M. gluteus medius (N. gluteus superior) erzeugt ein positives Trendelenburg-Zeichen (Absinken des Beckens zur Spielbeinseite).',
        vocabulary: [
          { term: 'M. levator ani', explanation: 'Zentraler Muskel des Diaphragma pelvis (Mm. puborectalis, pubococcygeus, iliococcygeus).' },
          { term: 'Conjugata vera', explanation: 'Kleinster gerader Durchmesser des Beckeneingangs (geburtshilflich entscheidend).' },
          { term: 'Trendelenburg-Zeichen', explanation: 'Beckenkippung zur Spielbeinseite bei Schwäche der kleinen Glutäen.' }
        ],
        quiz: {
          question: 'Welcher Muskel bildet den größten und funktionell wichtigsten Anteil des Diaphragma pelvis?',
          options: ['M. piriformis', 'M. levator ani', 'M. psoas major', 'M. sartorius'],
          correctIndex: 1,
          explanation: 'Der M. levator ani (mit seiner U-förmigen Puborektalisschlinge) trägt die Beckenorgane und sichert die anorektale Kontinenz.'
        }
      }
    }
  },
  {
    id: 'beine-fuesse',
    name: 'Beine, Knie & Füße',
    latinName: 'Membrum inferius',
    everydayName: 'Deine Sprung- & Lauf-Motoren',
    systemId: 'bewegungsapparat',
    region: 'beine-fuesse',
    hotspot: { x: 204, y: 618 },
    animationId: 'boneJoint',
    metrics: [
      { label: 'Größter Knochen', value: 'Femur (~45 cm)' },
      { label: 'Knochen/Fuß', value: '26 Knochen' },
      { label: 'Sprung-Achillessehne', value: 'stärkste Sehne' }
    ],
    relatedIds: ['becken', 'gelenke', 'skelettmuskulatur', 'venen'],
    levels: {
      grundschule: {
        tagline: 'Tragen dich den ganzen Tag durch die Welt – vom riesigen Oberschenkel bis zu den kleinen Zehen.',
        summary:
          'Dein Oberschenkelknochen ist der längste und stärkste Knochen in deinem ganzen Körper! Unten federn deine Füße wie kleine Bögen jeden Schritt ab, damit es in den Knien nicht rumpelt.',
        howItWorks:
          'Die Kniescheibe schützt dein Knie vorne wie ein kleines Schild. Und deine Wadenmuskeln ziehen hinten an der superdicken Achillessehne, wenn du hochhüpfst oder auf Zehenspitzen gehst!',
        keyProcesses: [
          { title: 'Knie beugen', description: 'Das Knie lässt deinen Unterschenkel nach hinten schwingen – aber nicht falsch herum!' },
          { title: 'Fußgewölbe', description: 'Die kleine Höhlung unter deinem Fuß federt wie eine Brücke bei jedem Schritt.' },
          { title: 'Abstoßen', description: 'Der große Zeh und die Waden geben dir Schwung zum Rennen.' }
        ],
        facts: [
          'In beiden Füßen zusammen stecken 52 Knochen – fast genauso viele wie in den Händen!',
          'Deine Achillessehne an der Ferse ist die stärkste Sehne deines ganzen Körpers.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'An einem aktiven Spieltag gehst du locker 10.000 Schritte – dabei tragen deine Füße zusammen hunderte Tonnen Gewicht!',
        vocabulary: [
          { term: 'Kniescheibe', explanation: 'Ein flacher Schutzknochen vorne auf deinem Knie (Patella).' },
          { term: 'Fußgewölbe', explanation: 'Der natürliche Bogen im Fuß, der wie ein Stoßdämpfer federt.' }
        ],
        quiz: {
          question: 'Welcher ist der längste und stärkste Knochen im ganzen menschlichen Körper?',
          options: ['Oberarmknochen', 'Oberschenkelknochen (Femur)', 'Schlüsselbein', 'Schienbein'],
          correctIndex: 1,
          explanation: 'Der Oberschenkelknochen (Femur) macht etwa ein Viertel deiner gesamten Körpergröße aus!'
        }
      },
      matura: {
        tagline: 'Tragende untere Extremität mit Femur, komplexem Kniegelenk und elastischem Fußgewölbe.',
        summary:
          'Der Oberschenkelknochen (Femur) ist der kräftigste Röhrenknochen. Das Kniegelenk (größtes Gelenk) besitzt Menisken und Kreuzbänder. Der Unterschenkel besteht aus Schienbein (Tibia) und Wadenbein (Fibula); der Fuß aus 26 Knochen in Längs- und Quergewölbe.',
        howItWorks:
          'Menisken vergrößern die Kontaktfläche und verteilen Druck im Knie. Vordere und hintere Kreuzbänder verhindern ein Verschieben des Schienbeins nach vorne/hinten. Im Fuß verspannen Bänder und Muskeln das federnde Gewölbe.',
        keyProcesses: [
          { title: 'Kniegelenk-Sicherung', description: 'Kreuzbänder (sagittal), Seitenbänder (frontal) und Menisken (Druckpuffer) sichern das Dreh-Scharniergelenk.' },
          { title: 'Dreipunktbelastung des Fußes', description: 'Ferse, Großzehenballen und Kleinzehenballen tragen das Körpergewicht statisch wie ein Dreibein.' },
          { title: 'Zug- & Druckbelastung', description: 'Trabekel im Oberschenkelhals orientieren sich exakt entlang der Kraftlinien (Wolffsches Gesetz).' }
        ],
        facts: [
          'Der M. quadriceps femoris (mit Patella als Sesambein) ist der stärkste Strecker des Körpers.',
          'Alle Bein-/Fußknochen (je Seite 30): Oberschenkel (Femur), Kniescheibe (Patella), Schienbein (Tibia), Wadenbein (Fibula), 7 Fußwurzelknochen (Talus, Calcaneus, Os naviculare, Os cuboideum, Ossa cuneiformia I–III), 5 Mittelfußknochen (Ossa metatarsalia I–V) und 14 Zehenknochen (Phalanges).'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Fußskelett: 7 Fußwurzel- (Tarsalia), 5 Mittelfuß- (Metatarsalia) und 14 Zehenknochen (Phalangen) = 26 Knochen.',
        vocabulary: [
          { term: 'Menisken', explanation: 'Halbmondförmige Faserknorpelscheiben im Kniegelenk als Stoßdämpfer.' },
          { term: 'Sesambein', explanation: 'In eine Sehne eingelagerter Knochen (größtes Beispiel: Patella).' }
        ],
        quiz: {
          question: 'Welche Aufgabe erfüllen die beiden Menisken im menschlichen Kniegelenk?',
          options: ['Blutbildung', 'Ausgleich der Gelenkflächen und Druckverteilung', 'Sauerstoffspeicherung', 'Nervenimpuls-Erzeugung'],
          correctIndex: 1,
          explanation: 'Innen- und Außenmeniskus gleichen die Inkongruenz zwischen Femurkondylen und Tibiaplateau aus und dämpfen Stöße.'
        }
      },
      uni: {
        tagline: 'Art. genus (Schlussrotation, Unglückliche Trias), Sprunggelenke (OSG/USG) und Fußgewölbe-Verspannung.',
        summary:
          'Die Art. genus kombiniert Femorotibial- und Femoropatellargelenk. Das vordere Kreuzband (LCA) zieht von posterolateral (Femur) nach anteromedial (Tibia) und hemmt die vordere Schublade. Der Innenmeniskus ist mit dem Innenband verwachsen (geringere Mobilität, höheres Verletzungsrisiko).',
        howItWorks:
          'Das obere Sprunggelenk (Art. talocruralis, Scharniergelenk in der Malleolengabel) ermöglicht Dorsalextension/Plantarflexion; das untere Sprunggelenk (Subtalar-/Talocalcaneonavikulargelenk) Inversion/Eversion. Das Längsgewölbe wird aktiv (Mm. tibialis posterior, fibularis longus, Fußsohle) und passiv (Aponeurosis plantaris) gesichert.',
        keyProcesses: [
          { title: 'Unhappy Triad', description: 'Klassische Verletzung bei Valgus-/Außenrotationstrauma: LCA + Innenband (MCL) + Innenmeniskus.' },
          { title: 'Achsenstellung', description: 'Physiologischer Schenkelhalswinkel (CCD) ~126° beim Erwachsenen; Mikulicz-Traglinie verläuft durch Kniemitte.' },
          { title: 'Malleolengabel', description: 'Wegen der breiteren vorderen Talusrolle ist das OSG in Dorsalextension am stabilsten.' }
        ],
        facts: [
          'Beim Supinationstrauma reißt zuerst das Lig. talofibulare anterius (LFTA).',
          'Die Patella vergrößert als Hypomochlion den Hebelarm des M. quadriceps femoris um ~30 %.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein positiver Lachman-Test oder vorderer Schubladentest spricht für eine Ruptur des vorderen Kreuzbandes (LCA).',
        vocabulary: [
          { term: 'Hypomochlion', explanation: 'Dreh-/Umlenkpunkt einer Sehne zur Vergrößerung des Hebelarms (z. B. Patella).' },
          { term: 'Mikulicz-Linie', explanation: 'Mechanische Tragachse von Hüftkopfmitte zu oberem Sprunggelenkszentrum.' },
          { term: 'Lig. talofibulare anterius', explanation: 'Häufigstes gerissenes Außenband beim Umknicken des Fußes.' }
        ],
        quiz: {
          question: 'Warum ist der Innenmeniskus deutlich häufiger von Verletzungen betroffen als der Außenmeniskus?',
          options: ['Weil er aus reinem Wasser besteht', 'Weil er fest mit dem Innenband (MCL) verwachsen und weniger verschieblich ist', 'Weil er außerhalb der Gelenkkapsel liegt', 'Weil er kein Gewicht trägt'],
          correctIndex: 1,
          explanation: 'Durch seine Verwachsung mit dem Lig. collaterale tibiale kann der Innenmeniskus Scherkräften schlechter ausweichen.'
        }
      }
    }
  },
  {
    id: 'gelenke',
    name: 'Gelenke & Knorpel',
    latinName: 'Articulationes & Cartilago',
    everydayName: 'Die geölten Scharniere',
    systemId: 'bewegungsapparat',
    region: 'beine-fuesse',
    hotspot: { x: 155, y: 558 },
    animationId: 'boneJoint',
    metrics: [
      { label: 'Echte Gelenke', value: '> 100 Stück' },
      { label: 'Reibung', value: 'geringer als Eis!' },
      { label: 'Schmiermittel', value: 'Gelenkschmiere' }
    ],
    relatedIds: ['arme-haende', 'beine-fuesse', 'skelettmuskulatur', 'wirbelsaeule'],
    levels: {
      grundschule: {
        tagline: 'Die cleveren Dreh- und Klappstellen, damit deine Knochen nicht aneinander reiben.',
        summary:
          'Wären deine Knochen ein einziges Stück, wärst du steif wie ein Roboter aus Holz! Gelenke verbinden zwei Knochen miteinander – wie Türscharniere, Kugeln oder Sättel.',
        howItWorks:
          'Auf jedem Knochenende klebt ein spiegelglattes Polster aus Knorpel. Dazwischen schwimmt ein kleines bisschen rutschige Gelenkschmiere, damit alles jahrelang lautlos gleitet.',
        keyProcesses: [
          { title: 'Glatt gleiten', description: 'Knorpel und Gelenkschmiere verhindern, dass Knochen quietschen oder wehtun.' },
          { title: 'Festhalten', description: 'Starke Bänder halten die Knochen zusammen, damit nichts herausspringt.' },
          { title: 'Schmieren durch Bewegung', description: 'Nur wenn du spielst, läufst und hüpfst, wird frische Schmiere verteilt!' }
        ],
        facts: [
          'Zwei glatte Knorpelflächen mit Gelenkschmiere rutschen besser aufeinander als Schlittschuhe auf nassem Eis!',
          'Das Knacken beim Fingerziehen entsteht meist durch winzige Gasbläschen in der Gelenkschmiere.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Wer sich viel bewegt, ölt seine Gelenke von innen – Bewegung hält Knorpel jung!',
        vocabulary: [
          { term: 'Knorpel', explanation: 'Elastisches, spiegelglattes Schutzpolster auf den Knochenenden.' },
          { term: 'Gelenkschmiere', explanation: 'Natürliches „Öl“ im Gelenkspalt, damit alles leicht flutscht.' }
        ],
        quiz: {
          question: 'Was schützt die Knochenenden im Gelenk vor Reibung?',
          options: ['Sand', 'Glatter Knorpel und Gelenkschmiere', 'Haare', 'Nur die Haut'],
          correctIndex: 1,
          explanation: 'Hyaliner Knorpel und Synovialflüssigkeit sorgen für fast reibungslose Bewegung.'
        }
      },
      matura: {
        tagline: 'Bewegliche Knochenverbindungen (Diarthrosen) mit Knorpel, Kapsel und Synovia.',
        summary:
          'Man unterscheidet unechte Gelenke (Synarthrosen: Band-/Knorpel-/Knochenhaften) von echten Gelenken (Diarthrosen) mit Gelenkspalt, hyalinem Gelenkknorpel, Gelenkkapsel und Synovialflüssigkeit.',
        howItWorks:
          'Die Innenschicht der Kapsel (Membrana synovialis) produziert die visköse Synovia (reich an Hyaluronsäure). Da Gelenkknorpel gefäßfrei ist, wird er bei wechselnder Belastung rein per Diffusion aus der Synovia ernährt.',
        keyProcesses: [
          { title: 'Gelenktypen', description: 'Kugelgelenk (3 Achsen), Ei-/Sattelgelenk (2 Achsen), Scharnier-/Zapfengelenk (1 Achse), planes Gelenk.' },
          { title: 'Sicherung', description: 'Kapsel, Bänder (passiv) und umgebende Muskulatur (aktiv) gewährleisten Führung und Stabilität.' },
          { title: 'Knorpelernährung', description: 'Wechsel zwischen Kompression und Entlastung („Schwammeffekt“) tauscht Nährstoffe und Abfallstoffe.' }
        ],
        facts: [
          'Zerstörter Gelenkknorpel regeneriert sich kaum – langfristiger Verschleiß führt zur Arthrose.',
          'Der Reibungskoeffizient eines gesunden Gelenks liegt bei nur ca. 0,001–0,01.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Vier Pflichtmerkmale jedes echten Gelenks (Diarthrose): Gelenkkopf & -pfanne mit Knorpel, Gelenkspalt, Gelenkkapsel und Synovia!',
        vocabulary: [
          { term: 'Synovia', explanation: 'Gelenkschmiere (Hyaluronsäure + Ultrafiltrat) zur Schmierung und Ernährung.' },
          { term: 'Diarthrose / Synarthrose', explanation: 'Echtes Gelenk mit Spalt vs. fugenlose Hafte.' }
        ],
        quiz: {
          question: 'Welcher Gelenktyp ermöglicht Bewegungen in drei Hauptachsen (z. B. Schulter, Hüfte)?',
          options: ['Scharniergelenk', 'Sattelgelenk', 'Kugelgelenk', 'Radgelenk'],
          correctIndex: 2,
          explanation: 'Kugelgelenke (Art. sphaeroidea) erlauben Flexion/Extension, Ab-/Adduktion und Innen-/Außenrotation.'
        }
      },
      uni: {
        tagline: 'Arthrologie: Synovialmembran (A-/B-Synoviozyten), hyaliner Knorpel (Kollagen II) und Tribologie.',
        summary:
          'Hyaliner Gelenkknorpel ist bradytroph (avaskulär, aneural) und besteht aus Chondrozyten, Kollagen Typ II (arkadenförmig nach Benninghoff) und stark wasserbindenden Proteoglykanen (Aggrecan). Die Synovialis enthält Typ-A- (Makrophagen) und Typ-B-Synoviozyten (Hyaluronan, Lubricin).',
        howItWorks:
          'Die Belastungsverteilung basiert auf Hydrostatik (biphasisches Modell: gebundenes Wasser trägt kurzfristige Lastspitzen). Die Schmierung erfolgt kombiniert durch Grenzschicht- (Lubricin/PRG4) und Flüssigkeitsfilmschmierung.',
        keyProcesses: [
          { title: 'Knorpelzonen', description: 'Tangentialzone (Scherfestigkeit), Übergangszone, Radiärzone (Druckfestigkeit), kalzifizierte Zone (Tidemark).' },
          { title: 'Gelenkformen & Freiheitsgrade', description: 'Art. sphaeroidea (3), cotylica (Nuss, 3 eingeschr.), ellipsoidea/sellaris (2), ginglymus/trochoidea (1).' },
          { title: 'Synarthrosen', description: 'Syndesmose (Band), Synchondrose (hyaliner Knorpel), Symphyse (Faserknorpel), Synostose.' }
        ],
        facts: [
          'Knorpelzellen haben keine direkte Blutversorgung und gewinnen ATP überwiegend durch anaerobe Glykolyse.',
          'Gelenkkapsel und Bänder sind reich an Mechanorezeptoren (Ruffini, Pacini) für die Propriozeption.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Bei Arthrose überwiegen katabole Zytokine (IL-1β, TNF-α, MMPs) gegenüber der Synthese → Fibrillation, Gelenkspaltverschmälerung und Osteophyten.',
        vocabulary: [
          { term: 'Lubricin (PRG4)', explanation: 'Glykoprotein der Typ-B-Synoviozyten für ultrageringe Grenzschichtreibung.' },
          { term: 'Aggrecan', explanation: 'Großes Proteoglykan mit stark negativer Ladung zur osmotischen Wasserbindung.' },
          { term: 'Benninghoff-Arkaden', explanation: 'Bogenförmige Ausrichtung der Kollagen-II-Fibrillen für maximale Druckstabilität.' }
        ],
        quiz: {
          question: 'Welcher Kollagentyp dominiert in der extrazellulären Matrix des hyalinen Gelenkknorpels?',
          options: ['Kollagen Typ I', 'Kollagen Typ II', 'Kollagen Typ IV', 'Elastin'],
          correctIndex: 1,
          explanation: 'Hyaliner (und elastischer) Knorpel wird charakteristischerweise von Kollagen Typ II (und Aggrecan) stabilisiert.'
        }
      }
    }
  },
  {
    id: 'skelettmuskulatur',
    name: 'Skelettmuskulatur & Sehnen',
    latinName: 'Musculi skeleti & Tendines',
    everydayName: 'Deine Kraft-Motoren',
    systemId: 'bewegungsapparat',
    region: 'arme-haende',
    hotspot: { x: 88, y: 262 },
    animationId: 'muscle',
    metrics: [
      { label: 'Anzahl', value: 'über 600 Muskeln' },
      { label: 'Körpergewicht', value: 'ca. 35 – 40 %' },
      { label: 'Arbeitsweise', value: 'nur ZIEHEN!' }
    ],
    relatedIds: ['gelenke', 'arme-haende', 'beine-fuesse', 'periphere-nerven'],
    levels: {
      grundschule: {
        tagline: 'Über 600 fleißige Zug-Pakete, die dich laufen, lachen, klettern und tanzen lassen.',
        summary:
          'Muskeln können nur eine einzige Sache: sich kurz zusammenziehen und loslassen! Weil sie nie drücken können, arbeiten sie immer in schlauen Zweier-Teams zusammen.',
        howItWorks:
          'Willst du deinen Arm beugen, zieht vorne der Bizeps kräftig an deinem Unterarmknochen. Willst du ihn wieder strecken, lässt der Bizeps los und hinten zieht der Trizeps!',
        keyProcesses: [
          { title: 'Im Team ziehen', description: 'Gegenspieler-Muskeln bewegen deine Arme und Beine hin und her.' },
          { title: 'Sehnen als Seile', description: 'Feste weiße Seile (Sehnen) binden jeden Muskel sicher an den Knochen.' },
          { title: 'Wärme machen', description: 'Wenn dir kalt ist, zittern deine Muskeln ganz schnell – das wärmt dich auf!' }
        ],
        facts: [
          'Schon beim Lächeln brauchst du ein ganzes Team aus vielen kleinen Gesichtsmuskeln!',
          'Dein größter Muskel ist der große Pomuskel – dein winzigster sitzt tief im Ohr.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Ein Muskel kann wirklich NUR ziehen – niemals schieben! Deswegen gibt es Beuger und Strecker.',
        vocabulary: [
          { term: 'Sehne', explanation: 'Das superstarke Seil, das den Muskel mit dem Knochen verbindet.' },
          { term: 'Bizeps & Trizeps', explanation: 'Das bekannte Muskel-Team am Oberarm fürs Beugen und Strecken.' }
        ],
        quiz: {
          question: 'Wie bewegt ein Muskel einen Knochen?',
          options: ['Er schiebt den Knochen weg', 'Er zieht sich zusammen und zieht am Knochen', 'Er pustet Luft dagegen', 'Er schmilzt kurz'],
          correctIndex: 1,
          explanation: 'Muskeln können ausschließlich Zugkraft erzeugen – deshalb brauchen sie Gegenspieler (Antagonisten) für die Rückbewegung.'
        }
      },
      matura: {
        tagline: 'Quergestreifte Willkürmuskulatur nach dem Antagonistenprinzip und der Gleitfilamenttheorie.',
        summary:
          'Über 600 Skelettmuskeln machen rund 35–40 % der Körpermasse aus. Jeder Muskel besteht aus Bündeln langer, vielkerniger Muskelfasern, die über straffe kollagene Sehnen an den Knochen verankert sind.',
        howItWorks:
          'Nach Eintreffen eines Nervenimpulses werden Ca²⁺-Ionen freigesetzt. Dadurch können sich Myosinköpfchen unter ATP-Verbrauch an Aktinfilamente heften und sie ineinanderschieben (Gleitfilamenttheorie) – das Sarkomer verkürzt sich.',
        keyProcesses: [
          { title: 'Antagonisten-Prinzip', description: 'Agonist (z. B. Bizeps) und Antagonist (Trizeps) wirken gegensinnig über ein Gelenk.' },
          { title: 'Sarkomer-Kontraktion', description: 'Z-Scheiben rücken näher zusammen; die Länge von Aktin und Myosin selbst bleibt unverändert!' },
          { title: 'Fasertypen', description: 'Typ-I-Fasern (rot, ausdauernd, aerob) vs. Typ-II-Fasern (weiß, schnell/kräftig, anaerob).' }
        ],
        facts: [
          'ATP wird sowohl zum Spannen der Myosinköpfchen als auch zum Lösen der Bindung benötigt (fehlt ATP → Totenstarre!).',
          'Die Sehnen bestehen aus dichtem, parallelem Kollagen mit sehr geringer Durchblutung.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Bei der Kontraktion verkürzt sich das Sarkomer (H-Zone und I-Bande werden schmaler), die A-Bande (Myosinlänge) bleibt exakt gleich breit!',
        vocabulary: [
          { term: 'Sarkomer', explanation: 'Kleinste kontraktile Einheit zwischen zwei Z-Scheiben.' },
          { term: 'Antagonist', explanation: 'Gegenspieler-Muskel für die umgekehrte Gelenkbewegung.' }
        ],
        quiz: {
          question: 'Was passiert bei einer Muskelkontraktion mit der Länge der einzelnen Aktin- und Myosinfilamente?',
          options: ['Beide werden halb so lang', 'Sie gleiten aneinander vorbei – ihre Einzellänge bleibt gleich', 'Nur Myosin schrumpft', 'Nur Aktin dehnt sich'],
          correctIndex: 1,
          explanation: 'Nach der Gleitfilamenttheorie verkürzen sich nicht die Filamente selbst, sondern sie überlappen stärker.'
        }
      },
      uni: {
        tagline: 'Elektromechanische Kopplung, Querbrückenzyklus, Motorische Einheit und Titin-Mechanik.',
        summary:
          'Eine Skelettmuskelfaser (Synzytium mit randständigen Kernen) enthält Myofibrillen mit Sarkomeren (~2,2 µm). Ein α-Motoneuron bildet mit allen von ihm innervierten Fasern eine motorische Einheit (klein am Auge für Feinmotorik, groß am M. gastrocnemius).',
        howItWorks:
          'Aktionspotential am Sarkolemm → T-Tubulus → DHPR (L-Typ-Ca²⁺-Sensor) öffnet mechanisch RyR1 im sarkoplasmatischen Retikulum → Ca²⁺↑ → Bindung an Troponin C → Tropomyosin gibt Aktin-Bindungsstelle frei → Querbrückenzyklus (ATP-Spaltung → Kraftschlag → ATP-Bindung zur Lösung).',
        keyProcesses: [
          { title: 'Energiebereitstellung', description: 'ATP (1–2 s) → Kreatinphosphat (bis ~10 s) → anaerobe Glykolyse (Laktat) → aerobe Oxidation.' },
          { title: 'Kraftregulation', description: 'Rekrutierung zusätzlicher motorischer Einheiten (Hennemansches Größenprinzip) und Frequenzsummation (Tetanus).' },
          { title: 'Dehnungsrezeptoren', description: 'Muskelspindeln (Länge/Geschwindigkeit) und Golgi-Sehnenorgane (Spannungsschutz).' }
        ],
        facts: [
          'Titin (größtes bekanntes Protein) verankert Myosin an den Z-Scheiben und erzeugt die passive Ruhespannung.',
          'Die SERCA-Pumpe transportiert Ca²⁺ unter ATP-Verbrauch zur Relaxation zurück ins SR.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Autoantikörper gegen nikotinische ACh-Rezeptoren an der motorischen Endplatte verursachen Myasthenia gravis (belastungsabhängige Muskelschwäche).',
        vocabulary: [
          { term: 'DHPR / RyR1', explanation: 'Spannungssensor am T-Tubulus und Ca²⁺-Freisetzungskanal des sarkoplasmatischen Retikulums.' },
          { term: 'Henneman-Prinzip', explanation: 'Erst kleine ausdauernde (S), zuletzt große schnelle motorische Einheiten (FF) rekrutiert.' },
          { term: 'Titin', explanation: 'Molekulare Feder zwischen Z-Scheibe und Myosinfilament.' }
        ],
        quiz: {
          question: 'Welches Molekül ist notwendig, damit sich das Myosinköpfchen am Ende des Kraftschlags wieder vom Aktin lösen kann?',
          options: ['Neues ATP', 'Lactat', 'Kreatin', 'Acetylcholin'],
          correctIndex: 0,
          explanation: 'Erst die Bindung eines neuen ATP-Moleküls löst den Rigor-Komplex (fehlt ATP post mortem, entsteht die Totenstarre).'
        }
      }
    }
  }
];
