import type { OrganData } from '../../types/anatomy';

export const CARDIO_AND_RESPIRATORY_ORGANS: OrganData[] = [
  {
    id: 'herz',
    name: 'Herz',
    latinName: 'Cor',
    everydayName: 'Lebenspumpe',
    systemId: 'herz-kreislauf',
    region: 'brustkorb',
    hotspot: { x: 189, y: 222 },
    animationId: 'heart',
    metrics: [
      { label: 'Schläge/Tag', value: 'ca. 100.000' },
      { label: 'Pumpleistung', value: '~5 L / min' },
      { label: 'Gewicht', value: 'ca. 300 g' }
    ],
    relatedIds: ['arterien', 'venen', 'kapillaren', 'lunge', 'hirnstamm'],
    levels: {
      grundschule: {
        tagline: 'Der stärkste Muskel deines Körpers, der dein ganzes Leben lang Blut pumpt.',
        summary:
          'Dein Herz ist ungefähr so groß wie deine eigene Faust und liegt gut geschützt hinter dem Brustbein, leicht links. Tag und Nacht drückt es Blut durch deinen Körper, damit jeder Muskel und jedes Organ frische Luft (Sauerstoff) bekommt.',
        howItWorks:
          'Es besteht aus zwei Hälften: Eine schickt dunkleres, verbrauchtes Blut in die Lunge zum Auftanken. Die andere pumpt leuchtend rotes, frisches Blut in den ganzen Körper – bis in deine Zehenspitzen!',
        keyProcesses: [
          { title: 'Zusammenziehen', description: 'Der Herzmuskel drückt sich fest zusammen und schiebt das Blut hinaus.' },
          { title: 'Klappen schließen', description: 'Vier kleine Türen (Herzklappen) sorgen dafür, dass das Blut nie rückwärts fließt.' },
          { title: 'Schneller bei Sport', description: 'Wenn du rennst, schlägt dein Herz schneller, damit deine Beine extra Energie bekommen.' }
        ],
        facts: [
          'In einem einzigen Tag pumpt dein Herz so viel Blut, dass man damit eine kleine Badewanne fast 40-mal füllen könnte!',
          'Das Geräusch „Bum-Bum“ entsteht, wenn die kleinen Herzklappen zuklappen.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Probiere es aus: Halte zwei Finger leicht an dein Handgelenk oder deinen Hals – dort spürst du jeden Herzschlag als Puls!',
        vocabulary: [
          { term: 'Puls', explanation: 'Die kleine Blutwelle, die du nach jedem Herzschlag an der Haut fühlen kannst.' },
          { term: 'Herzklappen', explanation: 'Clevere Ventile, die nur in eine einzige Richtung aufgehen.' }
        ],
        quiz: {
          question: 'Wie groß ist dein eigenes Herz ungefähr?',
          options: ['So groß wie ein Fußball', 'So groß wie deine geballte Faust', 'So klein wie eine Erbse', 'So groß wie dein Kopf'],
          correctIndex: 1,
          explanation: 'Dein Herz ist ungefähr so groß wie deine Faust – und wächst genau wie du mit!'
        }
      },
      matura: {
        tagline: 'Vierkammeriges Hohlmuskelorgan als Motor des doppelten Blutkreislaufs.',
        summary:
          'Das Herz liegt im Mediastinum und wird durch die Herzscheidewand (Septum) in eine rechte und linke Hälfte mit jeweils Vorhof (Atrium) und Kammer (Ventrikel) geteilt. Es treibt parallel den Lungen- und den Körperkreislauf an.',
        howItWorks:
          'Der Herzzyklus wechselt zwischen Systole (Austreibung/Kontraktion) und Diastole (Füllung/Entspannung). Vier Herzklappen (2 Segel-, 2 Taschenklappen) erzwingen den gerichteten Blutfluss. Ein autonomes Erregungsleitungssystem (Sinusknoten → AV-Knoten → His-Bündel → Purkinje-Fasern) erzeugt den Rhythmus.',
        keyProcesses: [
          { title: 'Lungenkreislauf', description: 'Rechter Ventrikel → Lungenarterie → Lunge (O₂-Aufnahme) → Lungenvene → linker Vorhof.' },
          { title: 'Körperkreislauf', description: 'Linker Ventrikel → Aorta → Organe/Kapillaren → Hohlvenen → rechter Vorhof.' },
          { title: 'Herzwand & EKG', description: 'Im EKG zeigt die P-Welle die Vorhoferregung, der QRS-Komplex die Kammererregung und die T-Welle die Erregungsrückbildung.' }
        ],
        facts: [
          'Die Wand des linken Ventrikels ist rund dreimal dicker als die des rechten, weil er gegen den hohen Widerstand des Körperkreislaufs pumpt.',
          'Die Herzkranzgefäße (Koronararterien) versorgen den Herzmuskel selbst mit Sauerstoff.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Wichtige Grundregel: Arterien führen IMMER vom Herzen weg – unabhängig davon, wie viel Sauerstoff im Blut ist! Deshalb trägt die Lungenarterie sauerstoffarmes Blut.',
        vocabulary: [
          { term: 'Systole / Diastole', explanation: 'Austreibungsphase (Kontraktion) und Füllungsphase (Erschlaffung) des Herzens.' },
          { term: 'Sinusknoten', explanation: 'Natürlicher Schrittmacher im rechten Vorhof (~60–80 Erregungen/min).' }
        ],
        quiz: {
          question: 'Welches Gefäß transportiert sauerstoffarmes Blut vom Herzen weg?',
          options: ['Aorta', 'Lungenvene', 'Lungenarterie (Truncus pulmonalis)', 'Linke Koronararterie'],
          correctIndex: 2,
          explanation: 'Arterien führen stets vom Herzen weg. Die Lungenarterie pumpt O₂-armes Blut aus der rechten Kammer in die Lunge.'
        }
      },
      uni: {
        tagline: 'Myokardiale Doppelpumpe mit Erregungsleitungssystem, Frank-Starling-Mechanismus und Koronarperfusion.',
        summary:
          'Das Cor gliedert sich in Endokard, Myokard (Glanzstreifen/Gap Junctions als funktionelles Synzytium) und Epikard. Es liegt im Perikardbeutel. Das Herzzeitvolumen (HZV = HF × SV) wird über Vorlast, Nachlast, Inotropie und Chronotropie reguliert.',
        howItWorks:
          'Im Sinusknoten depolarisieren If-HCN-Kanäle spontan (Präpotential). Das Arbeitsmyokard zeigt eine typische Plateauphase (L-Typ-Ca²⁺-Einstrom gegen K⁺-Ausstrom), die eine lange Refraktärzeit erzwingt und Tetanie verhindert. Die Koronardurchblutung erfolgt linksventrikulär vorwiegend während der Diastole.',
        keyProcesses: [
          { title: '4 Zyklusphasen', description: 'Anspannungsphase, Austreibungsphase (Systole), Entspannungsphase, Füllungsphase (Diastole).' },
          { title: 'Frank-Starling-Mechanismus', description: 'Steigende Vorlast (enddiastolisches Volumen) erhöht die Myofilament-Ca²⁺-Sensitivität und steigert das Schlagvolumen.' },
          { title: 'Vegetative Modulation', description: 'Sympathikus (β₁-Rezeptor → cAMP↑ → positiv inotrop/chronotrop); Parasympathikus/Vagus (M₂ → negativ chronotrop/dromotrop).' }
        ],
        facts: [
          'Der AV-Knoten verzögert die Überleitung um ~100 ms, damit sich die Ventrikel nach der Vorhofsystole vollständig füllen.',
          'Vorhofmyokard bildet bei Dehnung ANP (atriales natriuretisches Peptid) zur Natriurese.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein Verschluss einer Koronararterie (z. B. RIVA/LAD) führt zur akuten Myokardischämie und ST-Hebung im EKG (STEMI); Troponin I/T steigt sensitiv im Serum an.',
        vocabulary: [
          { term: 'Plateauphase (Phase 2)', explanation: 'Gleichgewicht aus L-Typ-Ca²⁺-Einstrom und K⁺-Ausstrom; schützt vor Tetanie.' },
          { term: 'Funktionelles Synzytium', explanation: 'Elektrische Kopplung der Kardiomyozyten über Gap Junctions in den Disci intercalares.' },
          { term: 'Ejektionsfraktion (EF)', explanation: 'Anteil des ausgeworfenen Blutvolumens (SV/EDV); normal ca. 55–70 %.' }
        ],
        quiz: {
          question: 'Warum kann das Arbeitsmyokard im Gegensatz zur Skelettmuskulatur nicht tetanisch kontrahieren?',
          options: ['Es besitzt keine Aktinfilamente', 'Die lange Plateauphase verlängert die absolute Refraktärzeit bis über das Kontraktionsende hinaus', 'Es arbeitet ohne Calcium', 'Der Sinusknoten hemmt die ATP-Synthese'],
          correctIndex: 1,
          explanation: 'Durch die lange Ca²⁺-bedingte Plateauphase dauert das Aktionspotential fast so lange wie die mechanische Zuckung – eine Summation ist unmöglich.'
        }
      }
    }
  },
  {
    id: 'arterien',
    name: 'Arterien & Aorta',
    latinName: 'Arteriae',
    everydayName: 'Die roten Schnellstraßen',
    systemId: 'herz-kreislauf',
    region: 'bauch-becken',
    hotspot: { x: 173, y: 295 },
    animationId: 'bloodPressure',
    metrics: [
      { label: 'Größte Arterie', value: 'Aorta (~2,5 cm)' },
      { label: 'Blutdruck', value: '~120/80 mmHg' },
      { label: 'Tempo (Aorta)', value: 'bis 1 m/s' }
    ],
    relatedIds: ['herz', 'venen', 'kapillaren', 'nieren'],
    levels: {
      grundschule: {
        tagline: 'Kräftige elastische Rohre, die frisches Blut vom Herzen in den Körper tragen.',
        summary:
          'Arterien sind die stabilen Autobahn-Rohre, durch die dein Herz das Blut mit Schwung hinauspumpt. Die allergrößte heißt Aorta – sie ist fast so dick wie ein Gartenschlauch!',
        howItWorks:
          'Weil das Herz bei jedem Schlag stark drückt, haben Arterien dicke, dehnbare Wände. Sie federn den Druck ab und schicken das Blut bis in den kleinen Zeh.',
        keyProcesses: [
          { title: 'Frisches Blut liefern', description: 'Die meisten Arterien bringen sauerstoffreiches, hellrotes Blut zu den Organen.' },
          { title: 'Dehnen und federn', description: 'Die elastischen Wände machen aus jedem Herzschlag einen gleichmäßigen Strom.' },
          { title: 'Immer feiner verzweigen', description: 'Aus der großen Aorta werden immer dünnere Äste.' }
        ],
        facts: [
          'Am Handgelenk und am Hals kannst du Arterien leicht als klopfenden Puls tasten.',
          'Die Aorta macht oben am Herzen einen großen Bogen – wie der Griff eines Regenschirms!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Alle Blutgefäße deines Körpers aneinandergelegt würden mehr als zweimal um die ganze Erde passen!',
        vocabulary: [
          { term: 'Aorta', explanation: 'Die riesige Hauptschlagader direkt am linken Herzen.' },
          { term: 'Schlagader', explanation: 'Anderes Wort für Arterie, weil man darin das Schlagen des Herzens fühlt.' }
        ],
        quiz: {
          question: 'Wohin fließt das Blut in jeder Arterie?',
          options: ['Immer zum Herzen hin', 'Immer vom Herzen weg', 'Nur im Kopf im Kreis', 'Hin und zurück durch dasselbe Rohr'],
          correctIndex: 1,
          explanation: 'Arterien leiten das Blut immer vom Herzen weg in den Körper (oder in die Lunge).'
        }
      },
      matura: {
        tagline: 'Hochdruckgefäße mit starker Elastika und Muskulatur zur Blutdruck- und Durchblutungssteuerung.',
        summary:
          'Arterien führen Blut vom Herzen weg. Herznahe Gefäße (elastischer Typ wie die Aorta) glätten den pulsatilen Auswurf durch den Windkesseleffekt. Periphere Arterien und Arteriolen (muskulärer Typ) steuern über ihren Gefäßdurchmesser die Verteilung des Blutes.',
        howItWorks:
          'Während der Systole dehnt sich die Aorta und speichert Energie; in der Diastole zieht sie sich elastisch zurück und treibt das Blut weiter. Arteriolen verengen (Vasokonstriktion) oder erweitern (Vasodilatation) sich.',
        keyProcesses: [
          { title: 'Windkesseleffekt', description: 'Wandelt den stoßartigen Auswurf des Herzens in eine kontinuierliche Strömung um.' },
          { title: 'Widerstandsgefäße', description: 'Arteriolen erzeugen den größten Teil des totalen peripheren Widerstands und regeln den Blutdruck.' },
          { title: 'Drei Wandschichten', description: 'Tunica intima (Endothel), dicke Tunica media (glatte Muskulatur/Elastin), Tunica externa (Adventitia).' }
        ],
        facts: [
          'Die Aorta verzweigt sich vom Brust- bis zum Bauchraum in Äste für Gehirn, Arme, Leber, Darm, Nieren und Beine.',
          'Der Blutdruck sinkt auf dem Weg von der Aorta in die Kapillaren stark ab.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Hagen-Poiseuille-Gesetz: Halbiert sich der Radius einer Arteriole, steigt der Strömungswiderstand auf das 16-Fache (r⁴)!',
        vocabulary: [
          { term: 'Windkesseleffekt', explanation: 'Elastische Zwischenspeicherung von Druckenergie in der Aortenwand.' },
          { term: 'Vasokonstriktion', explanation: 'Verengung eines Blutgefäßes durch glatte Muskulatur.' }
        ],
        quiz: {
          question: 'Welcher Effekt sorgt dafür, dass das Blut auch während der Diastole weiter durch die Arterien fließt?',
          options: ['Gravitationseffekt', 'Windkesseleffekt der elastischen Aorta', 'Venenklappen-Pumpe', 'Diffusion'],
          correctIndex: 1,
          explanation: 'Die elastische Aortenwand dehnt sich in der Systole und zieht sich in der Diastole wieder zusammen.'
        }
      },
      uni: {
        tagline: 'Elastische und muskuläre Arterien des Hochdrucksystems inkl. NO-Endothelregulation und Hämodynamik.',
        summary:
          'Histologisch gliedert sich die Arterienwand in Tunica intima, ausgeprägte Tunica media (mit Membrana elastica interna/externa) und Tunica adventitia (mit Vasa vasorum). Elastische Arterien dominieren herznah, Arteriolen kontrollieren den TPR.',
        howItWorks:
          'Schubspannung (Shear Stress) stimuliert endotheliale eNOS zur NO-Synthese → Aktivierung der löslichen Guanylatcyclase in glatten Muskelzellen → cGMP↑ → Relaxation. Endothelin-1 und Angiotensin II wirken stark vasokonstriktorisch.',
        keyProcesses: [
          { title: 'Hagen-Poiseuille & Laplace', description: 'R = 8ηl/(πr⁴) bestimmt den Strömungswiderstand; K = p·r/d beschreibt die Wandspannung bei Aneurysmen.' },
          { title: 'Endothelfunktion', description: 'Antithrombotische Oberfläche (Prostacyclin, NO, Heparansulfat) und Vasomotorik.' },
          { title: 'Pulswellengeschwindigkeit', description: 'Deutlich schneller (5–10 m/s) als die Blutströmung; steigt bei Gefäßversteifung im Alter.' }
        ],
        facts: [
          'Die großen Äste des Aortenbogens sind Truncus brachiocephalicus, A. carotis communis sinistra und A. subclavia sinistra.',
          'Abdominelle Bifurkation der Aorta in die Aa. iliacae communes liegt meist auf Höhe L4.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Arteriosklerose beginnt mit endothelialer Dysfunktion und LDL-Einlagerung (Schaumzellen/Plaques); Plaquerupturen verursachen Herzinfarkt, Schlaganfall oder pAVK.',
        vocabulary: [
          { term: 'Vasa vasorum', explanation: '„Gefäße der Gefäße“ zur Versorgung der äußeren Wand großer Arterien.' },
          { term: 'eNOS / NO', explanation: 'Endotheliale Stickstoffmonoxid-Synthase als wichtigster physiologischer Vasodilatator.' },
          { term: 'Membrana elastica interna', explanation: 'Charakteristische elastische Grenzmembran zwischen Intima und Media muskulärer Arterien.' }
        ],
        quiz: {
          question: 'Welcher intrazelluläre Botenstoff vermittelt die Stickstoffmonoxid-(NO)-induzierte Gefäßerweiterung in glatten Muskelzellen?',
          options: ['IP₃', 'cGMP', 'Calcium', 'Endothelin'],
          correctIndex: 1,
          explanation: 'NO diffundiert in glatte Muskelzellen, aktiviert die lösliche Guanylatcyclase und erhöht cGMP, was die Myosin-Leichtketten-Phosphatase aktiviert.'
        }
      }
    }
  },
  {
    id: 'venen',
    name: 'Venen & Venenklappen',
    latinName: 'Venae',
    everydayName: 'Rückweg-Adern mit Einbahn-Türen',
    systemId: 'herz-kreislauf',
    region: 'beine-fuesse',
    hotspot: { x: 147, y: 515 },
    animationId: 'vessels',
    metrics: [
      { label: 'Blutanteil', value: 'ca. 65–70 %' },
      { label: 'Druck (V. cava)', value: '2–8 mmHg' },
      { label: 'Venenklappen', value: 'vor allem Beine' }
    ],
    relatedIds: ['herz', 'arterien', 'kapillaren', 'skelettmuskulatur'],
    levels: {
      grundschule: {
        tagline: 'Bringen das verbrauchte Blut wieder sicher nach oben zurück zum Herzen.',
        summary:
          'Wenn das Blut in deinen Füßen seinen Sauerstoff abgegeben hat, muss es den weiten Weg wieder bergauf zum Herzen schaffen. Dafür gibt es die Venen – sie haben sogar eingebaute Rückschlag-Türen!',
        howItWorks:
          'Wenn du läufst oder hüpfst, drücken deine Beinmuskeln die Venen sanft zusammen. Kleine Taschenklappen sorgen dafür, dass das Blut nur nach oben gedrückt wird und nicht zurückrutscht.',
        keyProcesses: [
          { title: 'Rücktransport', description: 'Die meisten Venen sammeln dunkleres, sauerstoffarmes Blut.' },
          { title: 'Muskelpumpe', description: 'Bewegung hilft dem Blut, gegen die Schwerkraft hochzusteigen.' },
          { title: 'Taschenklappen', description: 'Wie kleine Schwingtüren verhindern sie, dass Blut nach unten fällt.' }
        ],
        facts: [
          'Die bläulichen Linien, die du manchmal am Handrücken siehst, sind Venen dicht unter der Haut.',
          'Deshalb tut langes Stillstehen müde – deine Beinmuskeln können dann nicht mitpumpen!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Wenn du beim langen Sitzen im Flugzeug oder Auto mit den Füßen wippst, machst du deine eigene Venen-Pumpe an!',
        vocabulary: [
          { term: 'Venenklappe', explanation: 'Eine kleine Tasche in der Vene, die das Blut nur Richtung Herz durchlässt.' },
          { term: 'Muskelpumpe', explanation: 'Muskeln quetschen beim Gehen die Venen aus und schieben das Blut weiter.' }
        ],
        quiz: {
          question: 'Was hilft dem Blut in den Beinen, gegen die Schwerkraft zurück zum Herzen zu fließen?',
          options: ['Die Haare am Bein', 'Venenklappen und die Muskelpumpe', 'Nur das Atmen durch den Mund', 'Die Zehennägel'],
          correctIndex: 1,
          explanation: 'Beim Gehen drücken die Muskeln die Venen zusammen, und Venenklappen verhindern den Rückfluss.'
        }
      },
      matura: {
        tagline: 'Kapazitätsgefäße des Niederdrucksystems mit Klappenapparat für den venösen Rückstrom.',
        summary:
          'Venen besitzen dünnere, dehnbarere Wände als Arterien und speichern rund zwei Drittel des gesamten Blutvolumens. Der Rücktransport gegen die Schwerkraft gelingt durch Muskelpumpe, Arterienpulsation, Atemsog und Venenklappen.',
        howItWorks:
          'Durch Kontraktion benachbarter Skelettmuskeln steigt der Druck auf die tiefen Venen; distale Klappen schließen sich, proximale öffnen sich. Beim Einatmen senkt der Unterdruck im Brustkorb zusätzlich den Sog zum rechten Vorhof.',
        keyProcesses: [
          { title: 'Kapazitätsfunktion', description: 'Als Blutreservoir können Venen bei Bedarf Volumen schnell mobilisieren.' },
          { title: 'Sog-Druck-Mechanismus', description: 'Kombination aus Muskelpumpe, thorakalem Unterdruck (Inspiration) und Ventilebenenmechanismus des Herzens.' },
          { title: 'Pfortaderkreislauf', description: 'Die Vena portae bringt nährstoffreiches Darmblut zunächst zur Leber zur Entgiftung.' }
        ],
        facts: [
          'Obere und untere Hohlvene (Vena cava superior & inferior) münden direkt in den rechten Vorhof.',
          'Schließen Venenklappen nicht mehr dicht, können sich Krampfadern (Varizen) bilden.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Blut wird von oberflächlichen Venen über Perforansvenen in die tiefen Begleitvenen geleitet – dort wirkt die Muskelpumpe besonders effizient.',
        vocabulary: [
          { term: 'Kapazitätsgefäße', explanation: 'Stark dehnbare Venen, die ~65–70 % des Gesamtblutvolumens fassen.' },
          { term: 'Varizen', explanation: 'Krampfadern durch Stauung bei insuffizienten Venenklappen.' }
        ],
        quiz: {
          question: 'Welcher Anteil des gesamten Blutvolumens befindet sich in Ruhe ungefähr in den Venen?',
          options: ['ca. 10 %', 'ca. 25 %', 'ca. 65–70 %', 'ca. 95 %'],
          correctIndex: 2,
          explanation: 'Durch ihre hohe Compliance fungieren Venen als Kapazitätsgefäße und speichern den Großteil des Blutvolumens.'
        }
      },
      uni: {
        tagline: 'Niederdrucksystem mit hoher Compliance, Endothelduplikatur-Klappen und portokavalen Anastomosen.',
        summary:
          'Venen zeigen eine dünne, kollagenreiche Media ohne deutliche Membrana elastica interna und eine breite Adventitia mit längsverlaufenden Muskelbündeln (Dehnungsschutz). Die Venae profundae begleiten Arterien in gemeinsamen Gefäß-Nerven-Straßen.',
        howItWorks:
          'Die hohe Compliance (C = ΔV/Δp) erlaubt große Volumenschwankungen bei minimaler Druckänderung. Der zentrale Venendruck (ZVD, normal 2–8 mmHg) reflektiert Volumenstatus und Rechtsherzfunktion. Die hydrostatische Drucksäule wird bei aufrechtem Stand durch die Muskel-Venen-Pumpe gebrochen.',
        keyProcesses: [
          { title: 'Virchow-Trias', description: 'Stase, Endothelläsion und Hyperkoagulabilität begünstigen die tiefe Beinvenenthrombose (TVT).' },
          { title: 'Portokavale Anastomosen', description: 'Umgehungskreisläufe bei portaler Hypertension (Ösophagusvarizen, Caput medusae, Rektalplexus).' },
          { title: 'Sauerstoffausschöpfung', description: 'Zentralvenöse Sättigung (SvO₂) beträgt in Ruhe ~70–75 % als Reserve bei Belastung.' }
        ],
        facts: [
          'Die V. saphena magna ist die längste Vene des Körpers und wird oft als Bypass-Transplantat verwendet.',
          'Die Sinus durae matris im Schädel sind klappenlose, starre venöse Leiter.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine abgelöste TVT der tiefen Bein- oder Beckenvenen kann über die V. cava inferior und den rechten Ventrikel zur lebensbedrohlichen Lungenembolie führen.',
        vocabulary: [
          { term: 'Compliance', explanation: 'Volumendehnbarkeit eines Gefäßes (ΔV/Δp); bei Venen ca. 200-mal höher als bei Arterien.' },
          { term: 'Virchow-Trias', explanation: 'Die drei Hauptpathomechanismen der Thromboseentstehung.' },
          { term: 'ZVD', explanation: 'Zentralvenöser Druck im rechten Vorhof bzw. der V. cava superior.' }
        ],
        quiz: {
          question: 'Welcher Faktor gehört NICHT zur klassischen Virchow-Trias der Thromboseentstehung?',
          options: ['Venöse Stase', 'Endothelläsion', 'Hyperkoagulabilität', 'Arterielle Hypotonie'],
          correctIndex: 3,
          explanation: 'Die Virchow-Trias besteht aus Gefäßwandschaden (Endothel), verlangsamtem Blutfluss (Stase) und erhöhter Gerinnbarkeit (Hyperkoagulabilität).'
        }
      }
    }
  },
  {
    id: 'kapillaren',
    name: 'Kapillaren & Blut',
    latinName: 'Vasa capillaria & Sanguis',
    everydayName: 'Winzige Tausch-Röhren & Lebenssaft',
    systemId: 'herz-kreislauf',
    region: 'arme-haende',
    hotspot: { x: 298, y: 392 },
    animationId: 'vessels',
    metrics: [
      { label: 'Blutmenge', value: 'ca. 5–6 Liter' },
      { label: 'Kapillarwand', value: '1 Zellschicht' },
      { label: 'Erythrozyten', value: '~25 Billionen' }
    ],
    relatedIds: ['herz', 'arterien', 'venen', 'knochenmark', 'milz'],
    levels: {
      grundschule: {
        tagline: 'Haardünne Röhrchen, in denen das rote Blut Sauerstoff und Essen abgibt.',
        summary:
          'Kapillaren sind viel dünner als ein Menschenhaar! Sie bilden ein riesiges Netz in deiner Haut, in deinen Muskeln und Organen. Hier tauscht das Blut Sauerstoff und Nährstoffe gegen Abfall aus.',
        howItWorks:
          'Dein Blut ist ein buntes Team: Rote Blutkörperchen tragen Sauerstoff, weiße kämpfen gegen Bazillen, und Blutplättchen kleben kleine Wunden schnell wieder zu.',
        keyProcesses: [
          { title: 'Rote Blutkörperchen', description: 'Die fleißigen Taxis für Sauerstoff – deshalb ist dein Blut rot.' },
          { title: 'Weiße Blutkörperchen', description: 'Die Mutigen von der Körperpolizei gegen Viren und Bakterien.' },
          { title: 'Blutplättchen', description: 'Reparieren kleine Kratzer mit einer schützenden Kruste.' }
        ],
        facts: [
          'In einem einzigen Tropfen Blut schwimmen Millionen rote Blutkörperchen!',
          'Rote Blutkörperchen sehen aus wie kleine rote Donuts ohne Loch in der Mitte.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Wenn man sich schämt und rot wird, fließt ganz schnell extra viel Blut durch die feinen Kapillaren im Gesicht!',
        vocabulary: [
          { term: 'Blutplasma', explanation: 'Die gelbliche Flüssigkeit, in der alle Blutzellen schwimmen.' },
          { term: 'Sauerstoff', explanation: 'Das unsichtbare Gas aus der Luft, das deine Zellen zum Leben brauchen.' }
        ],
        quiz: {
          question: 'Welcher Teil im Blut hilft dir, dass eine Schürfwunde wieder aufhört zu bluten?',
          options: ['Rote Blutkörperchen', 'Blutplättchen', 'Sauerstoff', 'Haare'],
          correctIndex: 1,
          explanation: 'Blutplättchen (Thrombozyten) verkleben an der Wunde und bilden einen schnellen Schutzpfropf.'
        }
      },
      matura: {
        tagline: 'Ort des Stoffaustausches und flüssiges Gewebe aus Plasma und Blutzellen.',
        summary:
          'Zwischen Arteriolen und Venolen bilden die einschichtigen Kapillaren eine riesige Austauschfläche (~1.000 m²). Das Blut besteht zu ~55 % aus Plasma und zu ~45 % aus zellulären Bestandteilen (Hämatokrit): Erythrozyten, Leukozyten und Thrombozyten.',
        howItWorks:
          'Der Stoffaustausch folgt Diffusion (O₂, CO₂, Glukose) sowie dem Gleichgewicht aus hydrostatischem Druck (treibt Flüssigkeit ins Gewebe) und kolloidosmotischem Druck der Plasmaproteine (zieht Wasser zurück).',
        keyProcesses: [
          { title: 'Sauerstofftransport', description: 'Hämoglobin in den Erythrozyten bindet reversibel bis zu 4 O₂-Moleküle an seine eisenhaltigen Häm-Gruppen.' },
          { title: 'Blutgerinnung', description: 'Verletzungen aktivieren Thrombozyten und Gerinnungsfaktoren, die Fibrinogen in unlösliches Fibrin umwandeln.' },
          { title: 'AB0- & Rhesussystem', description: 'Oberflächenantigene auf Erythrozyten bestimmen die Blutgruppenverträglichkeit.' }
        ],
        facts: [
          'Erythrozyten haben beim Menschen keinen Zellkern und leben im Schnitt 120 Tage.',
          'Pro Tag baut das Knochenmark rund 200 Milliarden neue rote Blutkörperchen nach.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Blutgruppe 0 (Rh−) gilt bei Erythrozytenkonzentraten als Universalspender; AB (Rh+) als Universalempfänger.',
        vocabulary: [
          { term: 'Hämatokrit', explanation: 'Volumenanteil der Blutzellen (vor allem Erythrozyten) am Gesamtblut (~42–47 %).' },
          { term: 'Hämoglobin', explanation: 'Eisenhaltiger roter Blutfarbstoff für den O₂-Transport.' }
        ],
        quiz: {
          question: 'Welches Protein bildet bei der Blutgerinnung das feste Fasernetz zum Wundverschluss?',
          options: ['Albumin', 'Fibrin', 'Insulin', 'Melanin'],
          correctIndex: 1,
          explanation: 'Thrombin spaltet lösliches Fibrinogen zu Fibrin, das sich zu einem stabilen Netz polymerisiert.'
        }
      },
      uni: {
        tagline: 'Mikrozirkulation (kontinuierlich/fenestriert/sinusoidal), Starling-Kräfte und Hämatologie.',
        summary:
          'Kapillaren bestehen aus Endothel, Basalmembran und Perizyten. Man unterscheidet kontinuierliche (Hirn/Muskel), fenestrierte (Niere/Darm) und diskontinuierliche Sinusoid-Kapillaren (Leber/Milz/Knochenmark). Das Plasma transportiert Albumin, Globuline, Gerinnungsfaktoren und Elektrolyte.',
        howItWorks:
          'Die Starling-Gleichung (Jv = Kf [(Pc − Pi) − σ(πc − πi)]) beschreibt Filtration am arteriellen und Resorption am venösen Kapillarschenkel. Die O₂-Bindungskurve zeigt durch Kooperativität des Hämoglobins einen sigmoidalen Verlauf (Bohr-Effekt: Rechtsverschiebung bei pH↓, CO₂↑, Temp↑, 2,3-BPG↑).',
        keyProcesses: [
          { title: 'Bohr-Effekt', description: 'In metabolisch aktiven Geweben erleichtern H⁺ und CO₂ die O₂-Abgabe aus Oxyhämoglobin.' },
          { title: 'Sekundäre Hämostase', description: 'Extrinsischer (TF/VII) und intrinsischer (XII–VIII) Weg münden im gemeinsamen Weg (Xa → Thrombin → Fibrin).' },
          { title: 'Rückstrom ins Lymphsystem', description: 'Etwa 10 % der filtrierten Flüssigkeit (~2–3 L/Tag) verbleiben als Lymphe und werden drainiert.' }
        ],
        facts: [
          'Erythrozyten besitzen einen Durchmesser von ~7,5 µm und müssen sich in 4–5 µm engen Kapillaren verformen.',
          'Der onkotische Druck (~25 mmHg) wird zu ~80 % durch Albumin aufrechterhalten.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein schwerer Albuminmangel (z. B. nephrotisches Syndrom oder Leberzirrhose) senkt den onkotischen Druck und führt zu ausgeprägten Ödemen.',
        vocabulary: [
          { term: 'Bohr-Effekt', explanation: 'Rechtsverschiebung der O₂-Bindungskurve bei Azidose, Hyperkapnie und Temperaturanstieg.' },
          { term: 'Perizyten', explanation: 'Kontraktile Stützzellen an der Außenseite der Kapillarbasalmembran.' },
          { term: 'Onkotischer Druck', explanation: 'Durch Plasmaproteine (v. a. Albumin) erzeugter osmotischer Rückhaltedruck.' }
        ],
        quiz: {
          question: 'Welche Veränderung bewirkt eine Rechtsverschiebung der O₂-Bindungskurve (erleichterte O₂-Abgabe)?',
          options: ['pH-Anstieg (Alkalose)', 'Temperaturabfall', 'CO₂-Anstieg und pH-Abfall (Bohr-Effekt)', 'Abfall von 2,3-BPG'],
          correctIndex: 2,
          explanation: 'CO₂↑, H⁺↑ (pH↓), Temperatur↑ und 2,3-BPG↑ stabilisieren die T-Form (Desoxy-Hb) und fördern die Sauerstoffabgabe im Gewebe.'
        }
      }
    }
  },
  {
    id: 'rachen',
    name: 'Rachen & Mandeln',
    latinName: 'Pharynx',
    everydayName: 'Kreuzung für Luft & Essen',
    systemId: 'atmung',
    region: 'kopf-hals',
    hotspot: { x: 180, y: 109 },
    animationId: 'lungs',
    metrics: [
      { label: 'Länge', value: 'ca. 12–15 cm' },
      { label: 'Etagen', value: '3 Abschnitte' },
      { label: 'Schluckvorgänge', value: '~1.500 / Tag' }
    ],
    relatedIds: ['nase', 'mundhoehle', 'kehlkopf', 'speiseroehre', 'lymphknoten'],
    levels: {
      grundschule: {
        tagline: 'Eine schlaue Verkehrsampel im Hals für Luft und Essen.',
        summary:
          'Im Rachen treffen sich der Weg von deiner Nase und der Weg von deinem Mund. Hier wird genau aufgepasst, dass dein Essen nicht in die Lunge rutscht und die Luft schön in die Luftröhre zieht.',
        howItWorks:
          'Wenn du schluckst, klappt ein kleiner Deckel blitzschnell zu und leitet das Essen sicher in die Speiseröhre.',
        keyProcesses: [
          { title: 'Wege sortieren', description: 'Luft biegt in die Luftröhre ab, Essen rutscht in die Speiseröhre.' },
          { title: 'Wache halten', description: 'Die Mandeln im Rachen schnappen eindringende Bazillen sofort weg.' },
          { title: 'Schlucken', description: 'Kleine Muskeln schieben den Bissen kräftig nach unten.' }
        ],
        facts: [
          'Wenn du beim Essen gleichzeitig lachst, schafft die Weiche es manchmal nicht schnell genug – und du musst husten!',
          'Deine Rachenwand vibriert beim Sprechen mit und macht deine Stimme voller.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Du schluckst sogar im Schlaf immer wieder unbemerkt deinen Speichel herunter!',
        vocabulary: [
          { term: 'Rachen', explanation: 'Der Raum ganz hinten im Mund und hinter der Nase.' },
          { term: 'Verschlucken', explanation: 'Wenn ein winziger Krümel kurz auf der falschen Straße landet.' }
        ],
        quiz: {
          question: 'Was passiert, wenn du dich beim Trinken oder Essen „verschluckst“?',
          options: ['Essen rutscht kurz Richtung Luftröhre', 'Luft geht ins Ohr', 'Der Magen dreht sich um', 'Die Zunge schläft ein'],
          correctIndex: 0,
          explanation: 'Gerät etwas in den Kehlkopfbereich, startet ein kräftiger Hustenreflex, um die Atemwege sofort wieder freizupusten.'
        }
      },
      matura: {
        tagline: 'Gemeinsame Kreuzungsstelle von Atem- und Verdauungsweg mit Schluckreflex.',
        summary:
          'Der Rachen (Pharynx) gliedert sich in Nasenrachen (Nasopharynx), Mundrachen (Oropharynx) und Kehlkopfrachen (Hypopharynx). Beim Schlucken trennt das Zusammenspiel aus Gaumensegel und Kehldeckel (Epiglottis) Luft- und Speiseweg.',
        howItWorks:
          'Beim Auslösen des Schluckreflexes hebt sich das Gaumensegel (Verschluss zur Nase), der Kehlkopf wandert nach oben und der Kehldeckel verschließt den Kehlkopfeingang, während die Rachenmuskulatur den Bolus in die Speiseröhre befördert.',
        keyProcesses: [
          { title: 'Etagenbau', description: 'Nasopharynx (Luft, Tubenmündung), Oropharynx (Luft & Nahrung), Laryngopharynx (Aufteilung).' },
          { title: 'Waldeyerscher Rachenring', description: 'Rachen-, Gaumen- und Zungenmandeln bilden die erste immunologische Barriere.' },
          { title: 'Druckausgleich', description: 'Beim Schlucken öffnet sich kurz die Tuba auditiva zum Mittelohr.' }
        ],
        facts: [
          'Beim Neugeborenen liegt der Kehlkopf so hoch, dass es gleichzeitig trinken und durch die Nase atmen kann.',
          'Der Schluckreflex wird zentral in der Medulla oblongata koordiniert.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Während der pharyngealen Schluckphase wird die Atmung reflektorisch kurz gestoppt (Schluckapnoe).',
        vocabulary: [
          { term: 'Epiglottis', explanation: 'Kehldeckel aus elastischem Knorpel, der den Kehlkopf beim Schlucken abdichtet.' },
          { term: 'Waldeyerscher Rachenring', explanation: 'Kranz aus lymphatischem Gewebe (Mandeln) um den Rachenraum.' }
        ],
        quiz: {
          question: 'Welche Struktur verschließt beim Schlucken den Zugang zur Nasenhöhle?',
          options: ['Der Kehldeckel', 'Das Gaumensegel (Velum palatinum)', 'Der Ringknorpel', 'Die Stimmlippen'],
          correctIndex: 1,
          explanation: 'Das weiche Gaumensegel hebt sich an die Rachenhinterwand und verhindert, dass Speisen in die Nase gelangen.'
        }
      },
      uni: {
        tagline: 'Epi-, Meso- und Hypopharynx mit Constrictormuskulatur, Plexus pharyngeus und Tonsillenring.',
        summary:
          'Der Pharynx ist ein bindegewebig-muskulärer Schlauch mit dachziegelartig übereinandergreifenden Schlundschnürern (Mm. constrictores pharyngis) und Schlundhebern. Die Innervation läuft weitgehend über den Plexus pharyngeus (IX, X).',
        howItWorks:
          'Die pharyngeale Schluckphase ist strikt reflektorisch (Afferenz über IX, Efferenz über IX/X/XII aus dem Nucleus ambiguus). Die Epithelgrenze wechselt vom Flimmerepithel (Epipharynx) auf mehrschichtig unverhorntes Plattenepithel (Meso-/Hypopharynx).',
        keyProcesses: [
          { title: 'Killian-Dreieck', description: 'Muskelschwache Stelle zwischen Pars obliqua und Pars fundiformis des M. constrictor pharyngis inferior.' },
          { title: 'Lymphoepitheliales Gewebe', description: 'Tonsilla pharyngea, tubaria, palatina und lingualis mit Krypten zur Antigenpräsentation.' },
          { title: 'Peristaltischer Transport', description: 'Kraniokaudale Kontraktionswelle treibt den Bolus Richtung oberem Ösophagussphinkter.' }
        ],
        facts: [
          'Der Recessus piriformis liegt beidseits neben dem Kehlkopf – ein typischer Situs für festsitzende Fischgräten.',
          'Der Würgereflex prüft die sensorische Intaktheit von N. IX und motorisch N. X.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Im Killian-Dreieck können durch hohen Schluckdruck sogenannte Zenker-Divertikel (Pulsionsdivertikel) mit Regurgitation unverdauter Speisen entstehen.',
        vocabulary: [
          { term: 'Killian-Dreieck', explanation: 'Physiologische Schwachstelle der dorsalen Hypopharynxwand.' },
          { term: 'Plexus pharyngeus', explanation: 'Nervengeflecht aus N. glossopharyngeus (IX) und N. vagus (X).' },
          { term: 'Recessus piriformis', explanation: 'Schleimhautbucht seitlich des Larynx im Hypopharynx.' }
        ],
        quiz: {
          question: 'In welcher anatomischen Schwachstelle entsteht typischerweise ein Zenker-Divertikel?',
          options: ['Im Fossa ovalis', 'Im Killian-Dreieck', 'Im Trigonum caroticum', 'Im Sulcus terminalis'],
          correctIndex: 1,
          explanation: 'Das Zenker-Divertikel ist ein Pulsionsdivertikel der dorsalen Hypopharynxwand im muskelschwachen Killian-Dreieck.'
        }
      }
    }
  },
  {
    id: 'kehlkopf',
    name: 'Kehlkopf & Stimmbänder',
    latinName: 'Larynx',
    everydayName: 'Deine eingebaute Musik-Box',
    systemId: 'atmung',
    region: 'kopf-hals',
    hotspot: { x: 180, y: 129 },
    animationId: 'vocalCords',
    metrics: [
      { label: 'Lage', value: 'Hals (C4–C6)' },
      { label: 'Stimmbänder', value: '2 Stimmlippen' },
      { label: 'Schwingung', value: '100–1.000 Hz' }
    ],
    relatedIds: ['rachen', 'luftroehre', 'zwerchfell', 'zunge'],
    levels: {
      grundschule: {
        tagline: 'Erzeugt deine Stimme und passt auf, dass kein Essen in die Lunge fällt.',
        summary:
          'Wenn du sprichst oder singst, spürst du vorne am Hals ein kleines Kitzeln – dort liegt dein Kehlkopf! Darin spannen sich zwei kleine Bänder, die wie Gitarrensaiten vibrieren.',
        howItWorks:
          'Ausgeatmete Luft streicht zwischen den Stimmbändern hindurch und bringt sie zum Zittern. Sind sie straff gespannt, klingt deine Stimme hoch; sind sie locker, klingt sie tief.',
        keyProcesses: [
          { title: 'Töne machen', description: 'Luft + zitternde Stimmbänder = dein ganz eigener Klang!' },
          { title: 'Flüstern', description: 'Beim Flüstern lassen die Bänder nur Luft rauschen, ohne zu schwingen.' },
          { title: 'Klappe zu!', description: 'Beim Schlucken schützt der Kehldeckel deine Luftröhre.' }
        ],
        facts: [
          'Bei Jungen wächst der Kehlkopf in der Pubertät stärker – deshalb sieht man den „Adamsapfel“ und die Stimme wird tiefer.',
          'Schreist du sehr laut, werden die Stimmbänder gereizt und du wirst heiser.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Leg deine Hand sanft an deinen Hals und summe „Mmmmm“ – du spürst deine Stimmbänder live vibrieren!',
        vocabulary: [
          { term: 'Stimmbänder', explanation: 'Zwei kleine Falten im Kehlkopf, die durch Luft zum Klingen gebracht werden.' },
          { term: 'Adamsapfel', explanation: 'Die kleine Beule vorne am Hals – ein Schildknorpel zum Schutz.' }
        ],
        quiz: {
          question: 'Was macht deine Stimme besonders hoch?',
          options: ['Sehr kurze, locker hängende Bänder', 'Stark gespannte Stimmbänder', 'Geschlossener Mund', 'Tiefes Schlucken'],
          correctIndex: 1,
          explanation: 'Je stärker die Stimmbänder gespannt sind, desto schneller schwingen sie – und desto höher klingt der Ton.'
        }
      },
      matura: {
        tagline: 'Knorpelgerüst zur Phonation (Stimmbildung) und zum Schutz der unteren Atemwege.',
        summary:
          'Der Kehlkopf verbindet Rachen und Luftröhre. Sein Gerüst aus Schildknorpel, Ringknorpel, Stellknorpeln und Kehldeckel (Epiglottis) schützt die Stimmritze (Glottis) und ermöglicht das Sprechen, Singen und Husten.',
        howItWorks:
          'Exspiratorische Luft versetzt die angenäherten Stimmlippen in periodische Schwingungen (Bernoulli-Effekt & Muskelspannung). Feine Kehlkopfmuskeln regeln Spannung und Öffnungsweite. Lippen, Zunge und Rachen formen den Rohklang zu Vokalen und Konsonanten.',
        keyProcesses: [
          { title: 'Phonation', description: 'Die Tonhöhe steigt mit höherer Stimmlippenspannung und schnellerer Schwingungsfrequenz.' },
          { title: 'Atmung vs. Schutz', description: 'Bei ruhiger Atmung ist die Stimmritze weit geöffnet; beim Husten staut sie Druck an und öffnet sich explosionsartig.' },
          { title: 'Stimmwechsel', description: 'Testosteron fördert in der Pubertät das Wachstum des Schildknorpels und verlängert die Stimmlippen.' }
        ],
        facts: [
          'Beim Husten kann die Luft kurzzeitig Geschwindigkeiten von über 100 km/h durch die Stimmritze erreichen.',
          'Der Ringknorpel ist der einzige vollständig geschlossene Knorpelring der gesamten Atemwege.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Während der Einatmung werden die Stimmlippen weit auseinandergezogen (M. cricoarytenoideus posterior = einziger Stimmritzenöffner).',
        vocabulary: [
          { term: 'Glottis', explanation: 'Stimmapparat aus Stimmlippen und dazwischenliegender Stimmritze.' },
          { term: 'Phonation', explanation: 'Erzeugung des primären Stimmtons im Kehlkopf.' }
        ],
        quiz: {
          question: 'Welcher Faktor erhöht direkt die Tonhöhe der menschlichen Stimme?',
          options: ['Erschlaffung der Stimmlippen', 'Erhöhte Spannung der Stimmlippen', 'Verringerte Atemluft', 'Öffnen der Ohren'],
          correctIndex: 1,
          explanation: 'Höhere Spannung führt zu höherer Schwingungsfrequenz der Stimmlippen und damit zu einem höheren Ton.'
        }
      },
      uni: {
        tagline: 'Knorpel-Muskel-Komplex mit N. laryngeus recurrens und myoelastisch-aerodynamischer Phonation.',
        summary:
          'Der Larynx (C4–C6) besteht aus Cartilago thyroidea, cricoidea, epiglottica und paarigen Cartilagines arytenoideae. Die Stimmlippen tragen mehrschichtig unverhorntes Plattenepithel (mechanische Belastung), während der übrige Larynx respiratorisches Flimmerepithel aufweist.',
        howItWorks:
          'Die myoelastisch-aerodynamische Theorie erklärt die Stimmlippenschwingung durch subglottischen Überdruck und den Bernoulli-Effekt. Die innere Muskulatur (Ausnahme M. cricothyroideus: R. externus N. laryngeus superior) wird vom N. laryngeus recurrens (inferior) versorgt.',
        keyProcesses: [
          { title: 'Einziger Glottisöffner', description: 'M. cricoarytenoideus posterior („Posticus“) abduziert die Aryknorpel zur Inspiration.' },
          { title: 'Stimmlippenspannung', description: 'M. cricothyroideus kippt Schild- gegen Ringknorpel (Grobspannung); M. vocalis leistet Feinspannung.' },
          { title: 'Sensibilität', description: 'Oberhalb der Stimmritze: N. laryngeus superior (R. internus); unterhalb: N. laryngeus recurrens.' }
        ],
        facts: [
          'Der linke N. laryngeus recurrens schlingt sich um den Aortenbogen (Lig. arteriosum), der rechte um die A. subclavia dextra.',
          'Der Reinke-Raum liegt subepithelial in der Stimmlippe und ist maßgeblich für deren Beweglichkeit.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine einseitige Parese des N. laryngeus recurrens (z. B. nach Schilddrüsen-OP) führt zu Heiserkeit; eine beidseitige Parese zur lebensbedrohlichen inspiratorischen Atemnot.',
        vocabulary: [
          { term: 'M. cricoarytenoideus posterior', explanation: '„Posticus“ – einziger Muskel, der die Stimmritze aktiv öffnet.' },
          { term: 'Reinke-Raum', explanation: 'Lockeres subepitheliales Verschiebelager der Stimmlippe (Ödemneigung bei Rauchern).' },
          { term: 'N. laryngeus recurrens', explanation: 'Motorischer Hauptnerv der inneren Kehlkopfmuskulatur (Ast des N. X).' }
        ],
        quiz: {
          question: 'Welcher Muskel ist der einzige aktive Öffner der Stimmritze?',
          options: ['M. cricothyroideus', 'M. cricoarytenoideus posterior (Posticus)', 'M. vocalis', 'M. arytenoideus transversus'],
          correctIndex: 1,
          explanation: 'Nur der M. cricoarytenoideus posterior dreht die Aryknorpel so, dass sich die Processus vocales nach lateral öffnen.'
        }
      }
    }
  },
  {
    id: 'luftroehre',
    name: 'Luftröhre & Bronchien',
    latinName: 'Trachea & Bronchi',
    everydayName: 'Luft-Rohr mit Baumästen',
    systemId: 'atmung',
    region: 'brustkorb',
    hotspot: { x: 180, y: 168 },
    animationId: 'lungs',
    metrics: [
      { label: 'Länge (Trachea)', value: 'ca. 10–12 cm' },
      { label: 'Knorpelspangen', value: '16–20 Stück' },
      { label: 'Verzweigungen', value: '~23 Generationen' }
    ],
    relatedIds: ['kehlkopf', 'lunge', 'zwerchfell', 'speiseroehre'],
    levels: {
      grundschule: {
        tagline: 'Der feste Lufttunnel und die verzweigten Äste, die Luft in jeden Lungenflügel leiten.',
        summary:
          'Die Luftröhre geht vom Kehlkopf hinunter in deine Brust. Sie teilt sich in zwei dicke Röhren – die Bronchien – und verzweigt sich dann immer feiner wie ein umgedrehter Baum.',
        howItWorks:
          'Damit die Luftröhre beim Atmen nie zusammenklappt, hat sie feste kleine Ringe aus Knorpel. Innen drin fegen winzige Flimmerhärchen Staub einfach wieder nach oben hinaus.',
        keyProcesses: [
          { title: 'Offen bleiben', description: 'Die Knorpelringe wirken wie die Ringe an einem Staubsaugerschlauch.' },
          { title: 'Luft verteilen', description: 'Rechts und links teilen sich die Bronchien in tausende mini-kleine Gänge.' },
          { title: 'Selbst putzen', description: 'Schleim und Härchen transportieren Staub wie auf einer Rolltreppe nach draußen.' }
        ],
        facts: [
          'Du kannst vorne am Hals die kleinen harten Ringe der Luftröhre ganz sanft ertasten!',
          'Rauch macht die kleinen Putzhärchen müde – deshalb müssen Raucher oft husten.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Der Bronchialbaum sieht wirklich genau so aus wie ein großer Baum mit Stamm, Ästen und tausenden Zweigen!',
        vocabulary: [
          { term: 'Knorpelspangen', explanation: 'Harte, aber biegsame Ringe, die die Luftröhre offen halten.' },
          { term: 'Bronchien', explanation: 'Die Luftäste, die sich in den beiden Lungenflügeln ausbreiten.' }
        ],
        quiz: {
          question: 'Warum hat die Luftröhre hufeisenförmige Knorpelringe?',
          options: ['Um Essen zu zerkauen', 'Damit sie beim Atmen nicht zusammenklappt', 'Um Töne zu singen', 'Um Blut zu speichern'],
          correctIndex: 1,
          explanation: 'Die stabilen Knorpelspangen halten den Atemweg selbst bei starkem Unterdruck offen.'
        }
      },
      matura: {
        tagline: 'Konduktive Atemwege mit Knorpelspangen und mukoziliärer Reinigung.',
        summary:
          'Die Trachea (16–20 hufeisenförmige hyaline Knorpelspangen) teilt sich an der Bifurcatio tracheae in den rechten und linken Hauptbronchus. Dieser verzweigt sich dichotom bis zu den knorpelfreien Bronchiolen.',
        howItWorks:
          'Die innere Auskleidung aus Flimmerepithel und Becherzellen bildet die mukoziliäre Clearance: Eingeatmete Partikel bleiben im Schleim kleben und werden rhythmisch Richtung Rachen befördert. Glatte Muskulatur in den Bronchiolen regelt den Atemwegswiderstand.',
        keyProcesses: [
          { title: 'Totraum', description: 'Die leitenden Atemwege enthalten ca. 150 ml Luft, die nicht am Gasaustausch teilnimmt.' },
          { title: 'Bronchomotorik', description: 'Sympathikus erweitert die Bronchien (Bronchodilatation); Parasympathikus verengt sie.' },
          { title: 'Knorpelaufbau', description: 'Nach hinten offen (Paries membranaceus), damit sich die dahinterliegende Speiseröhre beim Schlucken dehnen kann.' }
        ],
        facts: [
          'Der rechte Hauptbronchus ist steiler, kürzer und weiter – verschluckte Fremdkörper landen daher meist rechts.',
          'Bei Asthma verkrampft sich die glatte Muskulatur der Bronchiolen und die Schleimhaut schwillt an.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Anatomischer Totraum ≈ 2 ml/kg Körpergewicht (ca. 150 ml). Ein zu flaches Atmen bewegt fast nur Totraumluft!',
        vocabulary: [
          { term: 'Bifurcatio tracheae', explanation: 'Gabelung der Luftröhre auf Höhe Th4/Th5 in rechten und linken Hauptbronchus.' },
          { term: 'Mukoziliäre Clearance', explanation: 'Selbstreinigungsmechanismus durch Schleimfilm und Flimmerhärchen.' }
        ],
        quiz: {
          question: 'Warum sind die Knorpelspangen der Trachea nach hinten offen?',
          options: ['Um Platz für die Aorta zu sparen', 'Damit sich die direkt dahinter liegende Speiseröhre beim Schlucken ausdehnen kann', 'Zur Schallverstärkung', 'Ohne besonderen Grund'],
          correctIndex: 1,
          explanation: 'Der Paries membranaceus grenzt direkt an den Ösophagus und erlaubt das Ausdehnen beim Schlucken größerer Bissen.'
        }
      },
      uni: {
        tagline: 'Respiratorisches Flimmerepithel, CFTR-Clearance und 23 Generationen des Bronchialbaums.',
        summary:
          'Die Trachea besitzt Cartilagines tracheales (hyalin), Paries membranaceus (M. trachealis), gemischte Gl. tracheales und mehrreihiges hochprismatisches Flimmerepithel. Nach der Bifurcatio (Carina) folgen Lappen-, Segment-, Subsegmentbronchien, Bronchioli terminales (konduktiv) und Bronchioli respiratorii (Gasaustausch).',
        howItWorks:
          'Die Zilien schlagen metachron (~10–15 Hz) in einer niedrigviskösen periziliären Sol-Schicht (reguliert durch CFTR-Cl⁻- und ENaC-Na⁺-Kanäle) unterhalb einer viskösen Gel-Schicht. In den Bronchioli fehlen Knorpel und Drüsen; Clara-/Club-Zellen sezernieren schützende Sekrete.',
        keyProcesses: [
          { title: 'Widerstandsverteilung', description: 'Die mittelgroßen Bronchien tragen den höchsten Atemwegswiderstand; die große Gesamtquerschnittsfläche der Bronchiolen senkt ihn stark.' },
          { title: 'Vegetative Steuerung', description: 'β₂-Adrenozeptoren (cAMP↑) dilatieren Bronchiolen; M₃-Rezeptoren (IP₃↑) und Leukotriene konstringieren sie.' },
          { title: 'Zonengrenze', description: 'Generationen 0–16 bilden die konduktive Zone; Generationen 17–23 die respiratorische Zone.' }
        ],
        facts: [
          'Beim Mukoviszidose-Defekt (CFTR-Mutation) dehydriert der periziliäre Flüssigkeitsfilm – zäher Schleim verstopft die Atemwege.',
          'Die Carina tracheae ist extrem hustenreizempfindlich.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Bei COPD kommt es zur chronischen Entzündung der Bronchioli, Becherzellhyperplasie, Elastizitätsverlust und Überblähung (Emphysem).',
        vocabulary: [
          { term: 'CFTR-Kanal', explanation: 'cAMP-aktivierter Cl⁻-Kanal im respiratorischen Epithel; mutiert bei zystischer Fibrose.' },
          { term: 'Club-Zellen (Clara)', explanation: 'Sekretorische Epithelzellen in den Bronchiolen mit Entgiftungs- und Stammzellfunktion.' },
          { term: 'Paries membranaceus', explanation: 'Knorpelfreie Hinterwand der Trachea mit glattem M. trachealis.' }
        ],
        quiz: {
          question: 'Welcher Rezeptor vermittelt eine pharmakologisch genutzte Bronchodilatation (z. B. Salbutamol bei Asthma)?',
          options: ['β₁-Adrenozeptor', 'β₂-Adrenozeptor', 'M₃-Muskarinrezeptor', 'H₁-Histaminrezeptor'],
          correctIndex: 1,
          explanation: 'β₂-Sympathomimetika erhöhen cAMP in der glatten Bronchialmuskulatur und führen zur schnellen Relaxation (Bronchodilatation).'
        }
      }
    }
  },
  {
    id: 'lunge',
    name: 'Lunge & Alveolen',
    latinName: 'Pulmo',
    everydayName: 'Sauerstoff-Tankstelle',
    systemId: 'atmung',
    region: 'brustkorb',
    hotspot: { x: 150, y: 214 },
    animationId: 'lungs',
    metrics: [
      { label: 'Lungenbläschen', value: '~300–500 Mio.' },
      { label: 'Austauschfläche', value: '~100 m²' },
      { label: 'Atemzüge/Tag', value: 'ca. 20.000' }
    ],
    relatedIds: ['luftroehre', 'zwerchfell', 'herz', 'nase'],
    levels: {
      grundschule: {
        tagline: 'Zwei weiche Schwämme im Brustkorb, die deinen Körper mit frischer Luft auftanken.',
        summary:
          'Du hast einen linken und einen rechten Lungenflügel – geschützt von deinen Rippen. In ihnen stecken hunderte Millionen winzige Luftballons, die Lungenbläschen. Dort holt sich das Blut frischen Sauerstoff.',
        howItWorks:
          'Wenn du einatmest, füllen sich die Lungenbläschen wie winzige Seifenblasen. Der Sauerstoff hüpft direkt ins Blut, und die verbrauchte Luft (Kohlendioxid) hüpft hinaus und du atmest sie aus!',
        keyProcesses: [
          { title: 'Einatmen', description: 'Frische Luft strömt hinein und die Brust hebt sich.' },
          { title: 'Tauschen', description: 'Sauerstoff rein ins Blut, verbrauchte Luft raus in die Lunge.' },
          { title: 'Ausatmen', description: 'Du pustest die alte Luft wieder in den Raum zurück.' }
        ],
        facts: [
          'Der linke Lungenflügel ist etwas kleiner als der rechte – damit dein Herz gemütlich Platz hat!',
          'Ausgebreitet würden alle deine Lungenbläschen zusammen eine halbe Turnhalle oder ein halbes Tennisfeld bedecken!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Ein einzelner Mensch atmet in seinem ganzen Leben ungefähr so viel Luft, dass man damit hunderte Heißluftballons füllen könnte.',
        vocabulary: [
          { term: 'Lungenbläschen', explanation: 'Winzige dünne Bläschen (Alveolen), in denen Sauerstoff ins Blut gelangt.' },
          { term: 'Sauerstoff', explanation: 'Der Stoff in der Luft, ohne den keine Zelle arbeiten kann.' }
        ],
        quiz: {
          question: 'Warum ist dein linker Lungenflügel etwas kleiner als dein rechter?',
          options: ['Weil du links schwächer atmest', 'Weil daneben das Herz Platz braucht', 'Weil dort der Magen liegt', 'Das stimmt gar nicht'],
          correctIndex: 1,
          explanation: 'Der rechte Flügel hat 3 Lappen, der linke nur 2 Lappen – er macht Platz für dein leicht links liegendes Herz.'
        }
      },
      matura: {
        tagline: 'Gasaustauschorgan mit enormer Diffusionsfläche von rund 100 m².',
        summary:
          'Die Lunge besteht aus einem dreilappigen rechten und zweilappigen linken Flügel, umhüllt vom Lungenfell (Pleura). Der eigentliche Gasaustausch findet ausschließlich durch Diffusion in den 300–500 Millionen Alveolen statt.',
        howItWorks:
          'Der Sauerstoffpartialdruck (pO₂) ist in der Alveole deutlich höher (~100 mmHg) als im ankommenden O₂-armen Kapillarblut (~40 mmHg). Deshalb diffundiert O₂ durch die hauchdünne Blut-Luft-Schranke ins Blut; CO₂ diffundiert in die Gegenrichtung.',
        keyProcesses: [
          { title: 'Gasaustausch nach Partialdruck', description: 'Rein passiver Diffusionsvorgang (Fick-Gesetz) entlang des Druckgefälles.' },
          { title: 'Surfactant-Schutz', description: 'Ein oberflächenaktiver Film verhindert, dass die winzigen Alveolen beim Ausatmen verkleben.' },
          { title: 'Pleura-Unterdruck', description: 'Ein dünner Flüssigkeitsfilm im Pleuraspalt koppelt die elastische Lunge fest an den Brustkorb.' }
        ],
        facts: [
          'CO₂ diffundiert im Gewebe etwa 20-mal besser durch die Membran als O₂.',
          'Die Vitalkapazität beträgt bei Erwachsenen rund 3,5–5 Liter (Atemzugvolumen in Ruhe ca. 0,5 L).'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Drei Faktoren machen die Alveolardiffusion extrem effizient: riesige Fläche (~100 m²), winzige Diffusionsstrecke (< 1 µm) und steiles Partialdruckgefälle.',
        vocabulary: [
          { term: 'Alveolen', explanation: 'Von Kapillarnetzen umsponnene Lungenbläschen als Ort der äußeren Atmung.' },
          { term: 'Surfactant', explanation: 'Senkt die Oberflächenspannung und stabilisiert die Alveolen (Laplace-Gesetz).' }
        ],
        quiz: {
          question: 'Welcher physikalische Vorgang treibt den Gasaustausch zwischen Alveole und Blut an?',
          options: ['Aktiver ATP-Transport', 'Diffusion entlang des Partialdruckgefälles', 'Muskelkontraktion der Alveole', 'Osmose'],
          correctIndex: 1,
          explanation: 'O₂ und CO₂ passieren die Blut-Luft-Schranke rein passiv durch Diffusion vom höheren zum niedrigeren Partialdruck.'
        }
      },
      uni: {
        tagline: 'Respiratorisches Parenchym mit Pneumozyten Typ I/II, Blut-Luft-Schranke und V/Q-Matching.',
        summary:
          'Die Alveolarwand besteht aus Typ-I-Pneumozyten (95 % der Oberfläche, ~0,2 µm), kubischen Typ-II-Pneumozyten (Surfactant-Produktion aus Dipalmitoylphosphatidylcholin & Stammzellfunktion) und Alveolarmakrophagen. Die Blut-Luft-Schranke (~0,5 µm) umfasst Typ-I-Zelle, verschmolzene Basalmembran und Kapillarendothel.',
        howItWorks:
          'Die Lunge besitzt eine doppelte Gefäßversorgung (Vasa publica: Pulmonalarterien; Vasa privata: Bronchialarterien). Der Euler-Liljestrand-Mechanismus bewirkt bei lokaler Hypoxie eine Vasokonstriktion, um das Ventilations-Perfusions-Verhältnis (V/Q ≈ 0,8) zu optimieren.',
        keyProcesses: [
          { title: 'Ficksches Diffusionsgesetz', description: 'V̇ = (D · A / d) · Δp erklärt Diffusionsstörungen bei Lungenfibrose (d↑) oder Emphysem (A↓).' },
          { title: 'Surfactant & Laplace', description: 'Nach p = 2T/r senkt Surfactant die Oberflächenspannung T besonders in kleinen Alveolen und verhindert Atelektasen.' },
          { title: 'Säure-Basen-Haushalt', description: 'Hyperventilation → CO₂↓ → respiratorische Alkalose; Hypoventilation → CO₂↑ → respiratorische Azidose.' }
        ],
        facts: [
          'Surfactant wird ab der ~24. SSW gebildet und ist ab der ~34./35. SSW ausreichend vorhanden (IRDS bei Frühgeborenen).',
          'Die Lunge wandelt über endotheliale ACE Angiotensin I in Angiotensin II um.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein Pneumothorax hebt den physiologischen Unterdruck im Pleuraspalt auf – die elastische Lunge kollabiert (Retraktionskraft).',
        vocabulary: [
          { term: 'Euler-Liljestrand-Reflex', explanation: 'Hypoxische pulmonale Vasokonstriktion zur Umverteilung des Blutes in gut belüftete Areale.' },
          { term: 'Pneumozyten Typ II', explanation: 'Produzieren Surfactant (Lamellarkörperchen) und regenerieren Typ-I-Zellen.' },
          { term: 'V/Q-Verhältnis', explanation: 'Verhältnis von alveolärer Ventilation (~4 L/min) zu Perfusion (~5 L/min) ≈ 0,8.' }
        ],
        quiz: {
          question: 'Welcher Reflex drosselt in der Lunge die Durchblutung schlecht belüfteter Alveolarbezirke?',
          options: ['Bainbridge-Reflex', 'Euler-Liljestrand-Reflex', 'Frank-Starling-Mechanismus', 'Bohr-Effekt'],
          correctIndex: 1,
          explanation: 'Der Euler-Liljestrand-Mechanismus (hypoxische pulmonale Vasokonstriktion) lenkt Blut aus hypoxischen Arealen in besser ventilierte Lungenbezirke um.'
        }
      }
    }
  },
  {
    id: 'zwerchfell',
    name: 'Zwerchfell',
    latinName: 'Diaphragma',
    everydayName: 'Der große Atem-Muskel',
    systemId: 'atmung',
    region: 'brustkorb',
    hotspot: { x: 180, y: 263 },
    animationId: 'lungs',
    metrics: [
      { label: 'Atemanteil (Ruhe)', value: '~70–80 %' },
      { label: 'Dicke', value: 'ca. 3–5 mm' },
      { label: 'Versorgung', value: 'N. phrenicus' }
    ],
    relatedIds: ['lunge', 'brustkorb', 'speiseroehre', 'leber'],
    levels: {
      grundschule: {
        tagline: 'Die fleißige Muskelkuppel unter deiner Lunge, die bei jedem Atemzug arbeitet.',
        summary:
          'Unter deiner Lunge liegt eine flache Muskelplatte, die aussieht wie ein kleiner Regenschirm: das Zwerchfell. Es trennt deinen Brustkorb vom Bauch und zieht bei jedem Atemzug frische Luft hinein!',
        howItWorks:
          'Zieht sich das Zwerchfell zusammen, wandert es nach unten und macht den Brustkorb größer – sofort strömt Luft in die Lunge! Entspannt es sich, geht es nach oben und die Luft strömt wieder hinaus.',
        keyProcesses: [
          { title: 'Einatmen (Runter)', description: 'Das Zwerchfell flacht ab und dein Bauch wölbt sich leicht nach vorne.' },
          { title: 'Ausatmen (Hoch)', description: 'Es entspannt sich wie ein Gummi und drückt die verbrauchte Luft raus.' },
          { title: 'Schluckauf!', description: 'Wenn das Zwerchfell plötzlich kurz zuckt, entsteht ein lustiges „Hicks!“' }
        ],
        facts: [
          'Du merkst dein Zwerchfell super bei der Bauchatmung: Lege eine Hand auf deinen Bauch und atme tief ein!',
          'Sängerinnen und Sänger trainieren ihr Zwerchfell jeden Tag für kräftige Töne.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Ein Schluckauf ist nur ein winziger Hüpfer deines Zwerchfells – dabei schnappt die Stimmritze blitzschnell zu und macht „Hicks!“',
        vocabulary: [
          { term: 'Bauchatmung', explanation: 'Tiefes Atmen mit Hilfe des Zwerchfells – besonders ruhig und gesund.' },
          { term: 'Schluckauf', explanation: 'Ein plötzliches kurzes Zucken des Zwerchfells.' }
        ],
        quiz: {
          question: 'Was macht dein Zwerchfell, wenn du einatmest?',
          options: ['Es zieht sich zusammen und wandert nach unten', 'Es fliegt nach oben', 'Es bleibt ganz still', 'Es verwandelt sich in einen Knochen'],
          correctIndex: 0,
          explanation: 'Durch das Absenken vergrößert sich der Brustraum – es entsteht Unterdruck und Luft strömt in die Lunge.'
        }
      },
      matura: {
        tagline: 'Wichtigster Inspirationsmuskel und muskulöse Trennwand zwischen Thorax und Abdomen.',
        summary:
          'Das kuppelförmige Diaphragma leistet in Ruhe rund drei Viertel der gesamten Atemarbeit (Bauchatmung). Bei tiefer Einatmung unterstützen zusätzlich die äußeren Zwischenrippenmuskeln (Brustatmung).',
        howItWorks:
          'Kontraktion senkt die Zwerchfellkuppeln ab → Thoraxvolumen steigt → intrapulmonaler Druck sinkt unter den Atmosphärendruck (Boyle-Mariotte-Gesetz) → Luft strömt passiv ein. Normale Ruheatmung nach außen ist überwiegend passiv durch Lungenelastizität.',
        keyProcesses: [
          { title: 'Aktive Inspiration', description: 'Vergrößerung des Brustraums nach unten (Zwerchfell) und nach vorne/seitlich (Rippen).' },
          { title: 'Passive Ruhexspiration', description: 'Erschlaffung der Muskeln + Rückstellkraft des elastischen Lungengewebes.' },
          { title: 'Durchtrittsöffnungen', description: 'Große Öffnungen lassen Aorta, untere Hohlvene und Speiseröhre passieren.' }
        ],
        facts: [
          'Die rechte Zwerchfellkuppel steht durch die darunterliegende Leber etwa 1–2 cm höher als die linke.',
          'Der Nerv des Zwerchfells (N. phrenicus) stammt hoch aus dem Halsmark (C3–C5).'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Atemmechanik folgt dem Boyle-Mariotte-Gesetz (p · V = konstant): größeres Volumen im Brustkorb = geringerer Druck = Einatmung!',
        vocabulary: [
          { term: 'Inspiration / Exspiration', explanation: 'Einatmung (Unterdruck) und Ausatmung (Überdruck).' },
          { term: 'N. phrenicus', explanation: 'Steuernerv des Zwerchfells aus dem Halsbereich.' }
        ],
        quiz: {
          question: 'Auf welchem physikalischen Gesetz beruht der Luftstrom beim Einatmen?',
          options: ['Boyle-Mariotte-Gesetz (Volumen↑ ⇒ Druck↓)', 'Ohmsches Gesetz', 'Archimedisches Prinzip', 'Gravitationsgesetz'],
          correctIndex: 0,
          explanation: 'Vergrößert das Zwerchfell das Thoraxvolumen, sinkt der Druck unter den Außendruck und Luft strömt ein.'
        }
      },
      uni: {
        tagline: 'Thorakoabdominelle Muskelplatte (C3–C5) mit drei Durchtrittshiatus und Bauchpresse-Funktion.',
        summary:
          'Das Diaphragma gliedert sich in Pars sternalis, costalis und lumbalis (Crura dextrum/sinistrum), die strahlenförmig in das Centrum tendineum einstrahlen. Es wird motorisch und zentral sensibel vom N. phrenicus (C3–C5; „C3, 4, 5 keeps the diaphragm alive“) innerviert.',
        howItWorks:
          'Die 3 Hauptdurchtritte: Foramen venae cavae (Th8, Centrum tendineum; inkl. R. phrenicoabdominalis), Hiatus oesophageus (Th10, Crus dextrum; inkl. Trunci vagales) und Hiatus aorticus (Th12; inkl. Ductus thoracicus). Neben der Atmung stabilisiert es den Rumpf (Bauchpresse).',
        keyProcesses: [
          { title: 'Höhenlage der drei Öffnungen', description: 'Vena cava auf Höhe Th8, Speiseröhre (Hiatus oesophageus) auf Höhe Th10 und Aorta (Hiatus aorticus) auf Höhe Th12.' },
          { title: 'Zwerchfellhernie', description: 'Erweiterung des Hiatus oesophageus führt zu axialer Gleit- oder paraösophagealer Hernie mit Reflux.' },
          { title: 'Atemhilfsmuskulatur', description: 'Bei Dyspnoe unterstützen Mm. sternocleidomastoideus, scaleni und pectoralis minor (bei fixierten Armen).' }
        ],
        facts: [
          'Da C3–C5 auch die Schulterhaut sensibel versorgt (Nn. supraclaviculares), strahlen Zwerchfellreizungen (z. B. Gallenblase, Milz) häufig in die Schulter aus (Head-Zone).',
          'Die Arterienversorgung erfolgt über Aa. phrenicae superiores, inferiores und musculophrenica.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine einseitige Phrenikusparese zeigt radiologisch einen Zwerchfellhochstand und bei plötzlicher Inspiration eine paradoxe Aufwärtsbewegung (Kienböck-Phänomen).',
        vocabulary: [
          { term: 'Centrum tendineum', explanation: 'Zentrale, kleeblattförmige Sehnenplatte des Diaphragmas.' },
          { term: 'Hiatus oesophageus', explanation: 'Muskelschlinge bei Th10 als wichtiger äußerer Refluxschutz.' },
          { term: 'Kienböck-Phänomen', explanation: 'Paradoxe Bewegung einer gelähmten Zwerchfellhälfte bei Inspiration.' }
        ],
        quiz: {
          question: 'Auf welcher Wirbelhöhe liegt der Hiatus oesophageus des Zwerchfells?',
          options: ['Th6', 'Th8', 'Th10', 'Th12'],
          correctIndex: 2,
          explanation: 'Th8 = Foramen venae cavae, Th10 = Hiatus oesophageus, Th12 = Hiatus aorticus.'
        }
      }
    }
  }
];
