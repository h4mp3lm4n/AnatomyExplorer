import type { OrganData } from '../../types/anatomy';

export const ENDOCRINE_IMMUNE_SKIN_REPRO_ORGANS: OrganData[] = [
  {
    id: 'hypothalamus-hypophyse',
    name: 'Hypothalamus & Hypophyse',
    latinName: 'Hypothalamus & Hypophysis',
    everydayName: 'Der Ober-Chef der Hormone',
    systemId: 'endokrin',
    region: 'kopf-hals',
    hotspot: { x: 180, y: 63 },
    animationId: 'hormone',
    metrics: [
      { label: 'Größe (Hypophyse)', value: 'ca. erbsengroß' },
      { label: 'Gewicht', value: 'ca. 0,6 g' },
      { label: 'Achsen', value: '5 Hauptachsen' }
    ],
    relatedIds: ['grosshirn', 'schilddruese', 'nebennieren', 'bauchspeicheldruese'],
    levels: {
      grundschule: {
        tagline: 'Winzig klein im Gehirn – und trotzdem der Chef über Wachstum, Schlaf und Durst.',
        summary:
          'Tief mitten in deinem Kopf wohnen zwei ganz kleine Freunde: der Hypothalamus und die erbsengroße Hypophyse. Zusammen schicken sie winzige Botenbriefe (Hormone) durchs Blut an andere Organe.',
        howItWorks:
          'Sie merken zum Beispiel, ob du durstig bist, ob du wachsen sollst oder ob es Zeit zum Aufstehen ist – und geben dann der Schilddrüse oder den Nieren freundliche Aufträge.',
        keyProcesses: [
          { title: 'Wachstum steuern', description: 'Im Schlaf schickt die Hypophyse Wachstumshormone in deinen Körper.' },
          { title: 'Durst & Temperatur', description: 'Der Hypothalamus ist dein eingebautes Thermometer!' },
          { title: 'Aufträge verteilen', description: 'Er sagt anderen Drüsen: „Bitte ein bisschen mehr!“ oder „Jetzt reicht es!“' }
        ],
        facts: [
          'Obwohl die Hypophyse nicht größer als eine grüne Erbse ist, regiert sie fast dein ganzes Hormon-Orchester!',
          'Deshalb ist guter Schlaf für Kinder so wichtig – genau dann wächst man am meisten!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Dein eingebautes Thermometer im Gehirn hält deine Körpertemperatur Tag und Nacht bei ungefähr 37 Grad!',
        vocabulary: [
          { term: 'Hormone', explanation: 'Winzige chemische Botenstoffe, die langsam, aber genau über das Blut reisen.' },
          { term: 'Thermostat', explanation: 'Der Temperaturregler im Gehirn, der entscheidet, wann du schwitzt oder frierst.' }
        ],
        quiz: {
          question: 'Wie groß ist deine wichtige Hormondrüse Hypophyse ungefähr?',
          options: ['So groß wie eine Melone', 'So groß wie eine Erbse', 'So groß wie ein Schuh', 'So groß wie eine Hand'],
          correctIndex: 1,
          explanation: 'Die Hypophyse ist nur etwa erbsengroß und liegt perfekt geschützt unter dem Gehirn.'
        }
      },
      matura: {
        tagline: 'Zentrale Schnittstelle zwischen Nervensystem und Hormonsystem.',
        summary:
          'Der Hypothalamus (Zwischenhirn) überwacht Temperatur, Hunger, Durst und Tagesrhythmus. Über einen Stiel steuert er die Hypophyse (Hirnanhangdrüse), deren Vorderlappen zahlreiche Steuerhormone produziert und deren Hinterlappen Hormone freisetzt.',
        howItWorks:
          'Der Hypothalamus sendet Freisetzungshormone (Releasing-Hormone) an den Hypophysenvorderlappen → dieser schickt glandotrope Hormone (z. B. TSH, ACTH, FSH/LH) ins Blut → periphere Drüsen antworten mit Effektorhormonen, die den Chef negativ rückkoppeln.',
        keyProcesses: [
          { title: 'Negative Rückkopplung', description: 'Steigt ein Zielhormon (z. B. Thyroxin) ausreichend an, bremst es automatisch Hypothalamus und Hypophyse.' },
          { title: 'Vorderlappen (Adenohypophyse)', description: 'Bildet u. a. Wachstumshormon (STH), TSH, ACTH, Prolaktin, LH und FSH.' },
          { title: 'Hinterlappen (Neurohypophyse)', description: 'Speichert und schüttet ADH (Wasserhaushalt) und Oxytocin (Wehen/Bindung) aus.' }
        ],
        facts: [
          'Die Hypophyse liegt direkt in einer kleinen Knochennische der Schädelbasis („Türkensattel“).',
          'Die benachbarte Zirbeldrüse (Epiphyse) produziert bei Dunkelheit das Schlafhormon Melatonin.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Besonders wichtig für das Verständnis: ADH und Oxytocin werden im Hypothalamus gebildet und in der Neurohypophyse lediglich gespeichert und bei Bedarf freigesetzt.',
        vocabulary: [
          { term: 'Negative Rückkopplung', explanation: 'Selbststabilisierender Regelkreis, bei dem das Endprodukt seine eigene Nachproduktion hemmt.' },
          { term: 'STH (Somatotropin)', explanation: 'Wachstumshormon der Adenohypophyse.' }
        ],
        quiz: {
          question: 'Wo werden die Hormone ADH und Oxytocin tatsächlich synthetisiert?',
          options: ['In der Schilddrüse', 'In den Nieren', 'Im Hypothalamus', 'Im Hypophysenvorderlappen'],
          correctIndex: 2,
          explanation: 'Sie entstehen in neurosekretorischen Kernen des Hypothalamus und werden über Axone zur Neurohypophyse transportiert.'
        }
      },
      uni: {
        tagline: 'Hypothalamisch-hypophysäres Pfortadersystem, Adenohypophyse vs. Neurohypophyse und Endokrine Achsen.',
        summary:
          'Der Hypothalamus steuert den Vorderlappen vaskulär über das hypophysäre Pfortadersystem (Releasing-/Inhibiting-Hormone) und den Hinterlappen axonal über den Tractus hypothalamohypophysialis (Nucl. supraopticus & paraventricularis → ADH & Oxytocin).',
        howItWorks:
          'Die vier klassischen glandotropen Achsen (HPA: CRH-ACTH-Cortisol; HPT: TRH-TSH-T₃/T₄; HPG: GnRH-LH/FSH-Sexualhormone; Somatotrope Achse: GHRH/SST-GH-IGF-1) werden pulsatil reguliert und unterliegen ultra-short-, short- und long-loop-Feedback. Dopamin (PIH) hemmt tonisch die Prolaktinsekretion.',
        keyProcesses: [
          { title: 'Vaskulärer Portalweg', description: 'Eminentia mediana → Primärplexus → Portalvenen → Sekundärplexus der Adenohypophyse.' },
          { title: 'Zelltypen (HVL)', description: 'Azidophil: somatotrop (GH), laktotrop (PRL). Basophil: kortikotrop (ACTH), thyreotrop (TSH), gonadotrop (LH/FSH).' },
          { title: 'Pulsatilität', description: 'Kontinuierliche GnRH-Gabe desensibilisiert die Rezeptoren und supprimiert LH/FSH (klinisch genutzt).' }
        ],
        facts: [
          'Unmittelbar über der Sella turcica kreuzt der Sehnerv im Chiasma opticum.',
          'Der Nucleus suprachiasmaticus ist der zentrale zirkadiane Taktgeber des Körpers.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein Prolaktinom ist der häufigste hormonaktive Hypophysentumor; bei Verdrängung droht eine bitemporale Hemianopsie.',
        vocabulary: [
          { term: 'Herring-Körper', explanation: 'Axonale Speichergranula für ADH/Oxytocin in der Neurohypophyse.' },
          { term: 'Dopamin (PIH)', explanation: 'Tonischer Inhibitor der Prolaktinfreisetzung.' },
          { term: 'Sella turcica', explanation: 'Knöcherne Grube des Keilbeins, die die Hypophyse beherbergt.' }
        ],
        quiz: {
          question: 'Welcher hypothalamische Botenstoff hemmt tonisch die Sekretion von Prolaktin aus der Adenohypophyse?',
          options: ['TRH', 'Dopamin', 'CRH', 'Oxytocin'],
          correctIndex: 1,
          explanation: 'Anders als die meisten anderen HVL-Hormone steht Prolaktin unter tonischer Hemmung durch hypothalamisches Dopamin (D₂-Rezeptor).'
        }
      }
    }
  },
  {
    id: 'schilddruese',
    name: 'Schilddrüse',
    latinName: 'Glandula thyroidea',
    everydayName: 'Dein Stoffwechsel-Schmetterling',
    systemId: 'endokrin',
    region: 'kopf-hals',
    hotspot: { x: 180, y: 147 },
    animationId: 'hormone',
    metrics: [
      { label: 'Gewicht', value: 'ca. 20 – 25 g' },
      { label: 'Spurenelement', value: 'Jod (unverzichtbar)' },
      { label: 'Hormone', value: 'T₃, T₄ & Calcitonin' }
    ],
    relatedIds: ['hypothalamus-hypophyse', 'kehlkopf', 'herz', 'haut'],
    levels: {
      grundschule: {
        tagline: 'Der kleine Schmetterling vorne am Hals, der das Tempo deines Körpers einstellt.',
        summary:
          'Direkt unter deinem Kehlkopf sitzt ein ganz wichtiges Organ in Form eines kleinen Schmetterlings: deine Schilddrüse! Sie bestimmt, wie schnell dein Körper Energie verbraucht.',
        howItWorks:
          'Sie schickt kleine Turbo-Botenstoffe ins Blut. Wenn alles stimmt, bist du wach, warm und voller Energie. Dafür braucht sie einen besonderen Baustein aus dem Essen: Jod (zum Beispiel aus Fisch oder Jodsalz).',
        keyProcesses: [
          { title: 'Tempo regeln', description: 'Wie das Gaspedal beim Auto stellt sie ein, ob dein Körper ruhig oder flott arbeitet.' },
          { title: 'Wärme machen', description: 'Sorgt dafür, dass deine Zellen genug Energie in Wärme umwandeln.' },
          { title: 'Knochen helfen', description: 'Hilft mit, dass deine Knochen fest und stark bleiben.' }
        ],
        facts: [
          'Deine Schilddrüse ist beim Erwachsenen nicht größer als zwei Daumen nebeneinander!',
          'Jodiertes Speisesalz sorgt dafür, dass deine Schilddrüse immer genug Baustoff bekommt.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Die Schilddrüse heißt so, weil sie direkt vor dem großen Schildknorpel deines Kehlkopfs liegt!',
        vocabulary: [
          { term: 'Jod', explanation: 'Ein winziger Mineralstoff aus dem Meer und aus Jodsalz für die Schilddrüse.' },
          { term: 'Stoffwechsel', explanation: 'Wie dein Körper Essen in Kraft und Wärme verwandelt.' }
        ],
        quiz: {
          question: 'Welches wichtige Spurenelement braucht deine Schilddrüse unbedingt?',
          options: ['Gold', 'Jod', 'Plastik', 'Sand'],
          correctIndex: 1,
          explanation: 'Ohne Jod kann die Schilddrüse ihre wichtigen Stoffwechselhormone nicht herstellen.'
        }
      },
      matura: {
        tagline: 'Endokrine Gaspedal-Drüse des Energiestoffwechsels und Gegenspieler im Calciumhaushalt.',
        summary:
          'Die schmetterlingsförmige Glandula thyroidea umschließt die Luftröhre unterhalb des Kehlkopfs. Ihre Follikelzellen bilden die jodhaltigen Hormone Thyroxin (T₄) und Triiodthyronin (T₃); die C-Zellen sezernieren Calcitonin.',
        howItWorks:
          'TSH aus der Hypophyse stimuliert die Bildung und Abgabe von T₃/T₄. Diese steigern den Grundumsatz, die Wärmeproduktion, die Herzfrequenz und fördern Wachstum sowie Gehirnreifung.',
        keyProcesses: [
          { title: 'Energiestoffwechsel', description: 'Steigert O₂-Verbrauch, Mitochondrienaktivität und Thermogenese in fast allen Zellen.' },
          { title: 'Calcium-Gegenspieler', description: 'Calcitonin senkt den Blut-Calciumspiegel; Parathormon aus den 4 Nebenschilddrüsen erhöht ihn.' },
          { title: 'Jodmangel-Kropf', description: 'Fehlt Jod, steigt TSH an und lässt die Schilddrüse vergrößern (Struma).' }
        ],
        facts: [
          'T₄ besitzt eine deutlich längere Halbwertszeit (~7 Tage) und wird in den Zielorganen ins aktivere T₃ umgewandelt.',
          'Auf der Rückseite liegen die vier winzigen Nebenschilddrüsen (Parathormon für Knochenabbau/Ca²⁺↑).'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Überfunktion (Hyperthyreose) = Herzrasen, Schwitzen, Gewichtsverlust, Unruhe. Unterfunktion (Hypothyreose) = Müdigkeit, Frieren, Gewichtszunahme.',
        vocabulary: [
          { term: 'T₃ / T₄', explanation: 'Jodhaltige Schilddrüsenhormone (T₃ biologisch deutlich aktiver).' },
          { term: 'Struma (Kropf)', explanation: 'Vergrößerung der Schilddrüse, häufig bei Jodmangel.' }
        ],
        quiz: {
          question: 'Welches Hormon bildet die Schilddrüse (neben T₃/T₄) zur Senkung des Calciumspiegels im Blut?',
          options: ['Parathormon', 'Calcitonin', 'Insulin', 'Aldosteron'],
          correctIndex: 1,
          explanation: 'Die parafollikulären C-Zellen der Schilddrüse produzieren Calcitonin (Antagonist des Parathormons).'
        }
      },
      uni: {
        tagline: 'Follikel-Architektur (Thyreoglobulin/TPO), Dejodierung und nukleäre T₃-Rezeptoren.',
        summary:
          'Die Thyreozyten bilden Follikel um hormonhaltiges Kolloid (Thyreoglobulin). T₃/T₄ sind lipophil, zirkulieren zu > 99 % proteingebunden (TBG) und binden an intrazelluläre Kernrezeptoren (TRα/TRβ) als Transkriptionsfaktoren.',
        howItWorks:
          'Jodidaufnahme über basolateralen Na⁺/I⁻-Symporter (NIS) → Transport via Pendrin ins Lumen → Oxidation & Kopplung an Tyrosinreste von Thyreoglobulin durch Thyreoperoxidase (TPO) → bei TSH-Reiz Endozytose und Proteolyse. Periphere Dejodasen wandeln T₄ in T₃ (oder rT₃) um.',
        keyProcesses: [
          { title: 'Katecholamin-Sensibilisierung', description: 'T₃ steigert die Expression kardialer β₁-Rezeptoren und der Na⁺/K⁺-ATPase.' },
          { title: 'HPT-Achse & Diagnostik', description: 'Primäre Hypothyreose: TSH↑, fT₄↓. Primäre Hyperthyreose: TSH↓, fT₃/fT₄↑.' },
          { title: 'Parathyreoidea', description: 'Hauptzellen der 4 Nebenschilddrüsen messen Ca²⁺ über CaSR und schütten PTH aus (Niere: Ca²⁺↑, PO₄³⁻↓; Osteoklasten↑).' }
        ],
        facts: [
          'Unmittelbar dorsal der Schilddrüse verläuft der N. laryngeus recurrens.',
          'Die Durchblutung erfolgt sehr intensiv über Aa. thyroideae superiores (A. carotis externa) und inferiores (Truncus thyrocervicalis).'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Morbus Basedow (TRAK-Antikörper gegen TSH-Rezeptor) führt zur Hyperthyreose mit Merseburger Trias (Struma, Exophthalmus, Tachykardie).',
        vocabulary: [
          { term: 'NIS', explanation: 'Na⁺/I⁻-Symporter für die aktive Jodidanreicherung in Thyreozyten.' },
          { term: 'Thyreoperoxidase (TPO)', explanation: 'Zentrales Enzym für Oxidation, Jodierung und Kopplung zu MIT/DIT → T₃/T₄.' },
          { term: 'TRAK', explanation: 'Stimulierende Autoantikörper gegen den TSH-Rezeptor (Morbus Basedow).' }
        ],
        quiz: {
          question: 'Welches Laborprofil ist typisch für eine primäre Hypothyreose (z. B. Hashimoto-Thyreoiditis)?',
          options: ['TSH niedrig, fT₄ hoch', 'TSH hoch, fT₄ niedrig', 'TSH normal, fT₄ hoch', 'TSH niedrig, fT₄ niedrig'],
          correctIndex: 1,
          explanation: 'Durch fehlende negative Rückkopplung bei niedrigem fT₄ steigt das hypophysäre TSH kompensatorisch stark an.'
        }
      }
    }
  },
  {
    id: 'nebennieren',
    name: 'Nebennieren',
    latinName: 'Glandulae suprarenales',
    everydayName: 'Die kleinen Stress-Hütchen',
    systemId: 'endokrin',
    region: 'bauch-becken',
    hotspot: { x: 156, y: 317 },
    animationId: 'hormone',
    metrics: [
      { label: 'Gewicht', value: 'je ca. 4 – 5 g' },
      { label: 'Zonen', value: 'Rinde (3) & Mark' },
      { label: 'Turbo-Hormon', value: 'Adrenalin' }
    ],
    relatedIds: ['nieren', 'hypothalamus-hypophyse', 'herz'],
    levels: {
      grundschule: {
        tagline: 'Zwei winzige Mützchen auf deinen Nieren, die dich bei Gefahr blitzwach machen!',
        summary:
          'Oben auf jeder Niere sitzt ein kleines, dreieckiges Hütchen: die Nebenniere. Sie macht den berühmten Mut- und Turbo-Botenstoff Adrenalin!',
        howItWorks:
          'Wenn du plötzlich erschrickst, eine Rutsche hinuntersaust oder vor einem Wettrennen stehst, schickt sie blitzschnell Adrenalin ins Blut. Dein Herz klopft schneller und du bist sofort hellwach!',
        keyProcesses: [
          { title: 'Adrenalin-Start', description: 'Gibt dir sofort extra Kraft und schnelle Beine.' },
          { title: 'Salz- & Wasserbalance', description: 'Hilft den Nieren, genau die richtige Menge Salz zu behalten.' },
          { title: 'Langzeit-Stress', description: 'Hilft dir auch, wenn eine Lernwoche mal anstrengender ist.' }
        ],
        facts: [
          'Die Nebennieren heißen nur so, weil sie auf den Nieren wohnen – Urin machen sie aber gar nicht!',
          'Schmetterlinge im Bauch vor einem Auftritt kommen oft vom Adrenalin!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Adrenalin sorgt dafür, dass dein Herz, deine Lunge und deine Beinmuskeln in Sekunden auf Sport-Modus schalten!',
        vocabulary: [
          { term: 'Adrenalin', explanation: 'Der schnelle Alarm-Botenstoff, der dich wach und startklar macht.' }
        ],
        quiz: {
          question: 'Welcher berühmte Botenstoff wird in deinen Nebennieren gebildet, wenn du aufgeregt bist?',
          options: ['Adrenalin', 'Zahnschmelz', 'Speichel', 'Magensäure'],
          correctIndex: 0,
          explanation: 'Adrenalin stammt aus dem Nebennierenmark und versetzt deinen Körper sofort in Alarmbereitschaft.'
        }
      },
      matura: {
        tagline: 'Doppeldrüse für akute Stressreaktion (Mark) sowie Salz-, Zucker- und Stresshaushalt (Rinde).',
        summary:
          'Die Nebennieren sitzen retroperitoneal auf den oberen Nierenpolen. Sie bestehen aus zwei entwicklungsgeschichtlich unterschiedlichen Teilen: der äußeren Rinde (Steroidhormone) und dem inneren Mark (Katecholamine).',
        howItWorks:
          'Die Rinde bildet in drei Schichten Aldosteron (Salz/Wasser), Cortisol (Dauerstress/Blutzucker) und kleine Mengen Androgene. Das Mark schüttet bei Sympathikusaktivierung blitzschnell Adrenalin und Noradrenalin aus.',
        keyProcesses: [
          { title: 'Zona glomerulosa → Aldosteron', description: 'Steigert Na⁺-/H₂O-Rückresorption und K⁺-Ausscheidung in der Niere.' },
          { title: 'Zona fasciculata → Cortisol', description: 'Erhöht Blutzucker (Glukoneogenese), hemmt Entzündungen und sichert Energie bei Stress.' },
          { title: 'Mark → Adrenalin (80 %)', description: 'Steigert Herzzeitvolumen, Bronchodilatation und Glykogenabbau binnen Sekunden.' }
        ],
        facts: [
          'Dauerhaft erhöhtes Cortisol schwächt langfristig das Immunsystem und begünstigt Bluthochdruck.',
          'Die Cortisolausschüttung zeigt einen klaren Tagesrhythmus: höchster Wert am frühen Morgen.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Die drei Rindenzonen von außen nach innen: Zona glomerulosa (Mineralokortikoide/Aldosteron für den Salzhaushalt), Zona fasciculata (Glukokortikoide/Cortisol für den Zucker- und Stresshaushalt) und Zona reticularis (Androgene).',
        vocabulary: [
          { term: 'Katecholamine', explanation: 'Adrenalin und Noradrenalin – wirken über den Sympathikus blitzschnell.' },
          { term: 'Cortisol', explanation: 'Wichtigstes Stresshormon (Glukokortikoid) aus der Nebennierenrinde.' }
        ],
        quiz: {
          question: 'Welches Hormon stammt aus dem NebennierenMARK (und nicht aus der Rinde)?',
          options: ['Cortisol', 'Aldosteron', 'Adrenalin', 'Östrogen'],
          correctIndex: 2,
          explanation: 'Das Nebennierenmark ist ein umgewandeltes Sympathikusganglion und bildet Adrenalin (~80 %) und Noradrenalin (~20 %).'
        }
      },
      uni: {
        tagline: 'Steroidogenese der 3 Rindenzonen (GFR) und chromaffine Zellen des Nebennierenmarks.',
        summary:
          'Embryologisch entstammt die Rinde dem Mesoderm (Zonierung: Glomerulosa, Fasciculata, Reticularis; glattes ER für Steroidsynthese aus Cholesterin), das Mark der Neuralleiste (chromaffine Zellen als modifizierte postganglionäre Sympathikusneurone).',
        howItWorks:
          'Aldosteron (über RAAS/K⁺ stimuliert) bindet an den intrazellulären MR → Transkription von ENaC & Na⁺/K⁺-ATPase. Cortisol (HPA-Achse: CRH-ACTH) wirkt über GR. Im Mark katalysiert PNMT (durch hohes lokales Cortisol induziert) die Methylierung von Noradrenalin zu Adrenalin.',
        keyProcesses: [
          { title: 'Vaskuläre Kopplung', description: 'Kortikomedulläres Blut transportiert hohe Cortisolspiegel direkt ins Mark und induziert PNMT.' },
          { title: 'Kortisol-Effekte', description: 'Glukoneogenese↑, Proteolyse/Lipolyse↑, permissiver Effekt auf Gefäß-α₁-Rezeptoren, antiinflammatorisch (NF-κB↓).' },
          { title: '11β-HSD2-Schutz', description: 'Inaktiviert in der Niere Cortisol zu Cortison, sodass nur Aldosteron den Mineralokortikoidrezeptor bindet.' }
        ],
        facts: [
          'Die rechte Nebenniere ist pyramidenförmig, die linke halbmondförmig; die rechte V. suprarenalis mündet kurz direkt in die V. cava inferior.',
          'Die Nebennieren haben drei arterielle Zuflüsse (aus A. phrenica inf., Aorta, A. renalis).'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Hyperkortisolismus führt zum Morbus/Cushing-Syndrom (Stammfettsucht, Vollmondgesicht, Striae rubrae); Ausfall zur lebensgefährlichen Addison-Krise.',
        vocabulary: [
          { term: 'PNMT', explanation: 'Phenylethanolamin-N-Methyltransferase; wandelt Noradrenalin in Adrenalin um.' },
          { term: '11β-HSD2', explanation: 'Enzym, das den Mineralokortikoidrezeptor vor Überschwemmung durch Cortisol schützt.' },
          { term: 'Phäochromozytom', explanation: 'Katecholamin-produzierender Tumor des Nebennierenmarks (Blutdruckkrisen).' }
        ],
        quiz: {
          question: 'Welches Enzym schützt in der Niere den Mineralokortikoidrezeptor vor der Aktivierung durch Cortisol?',
          options: ['PNMT', 'Aromatase', '11β-HSD2', 'ACE'],
          correctIndex: 2,
          explanation: '11β-Hydroxysteroid-Dehydrogenase Typ 2 wandelt aktives Cortisol in inaktives Cortison um, sodass Aldosteron spezifisch binden kann.'
        }
      }
    }
  },
  {
    id: 'knochenmark',
    name: 'Knochenmark',
    latinName: 'Medulla ossium',
    everydayName: 'Die Blutzellen-Fabrik',
    systemId: 'immun-lymph',
    region: 'beine-fuesse',
    hotspot: { x: 158, y: 495 },
    animationId: 'boneJoint',
    metrics: [
      { label: 'Neue Zellen/Sek.', value: '~2 – 3 Millionen!' },
      { label: 'Gesamtgewicht', value: 'ca. 2,5 – 3 kg' },
      { label: 'Typen', value: 'Rot & Gelb' }
    ],
    relatedIds: ['kapillaren', 'thymus', 'milz', 'brustkorb', 'becken'],
    levels: {
      grundschule: {
        tagline: 'Die fleißige Werkstatt tief in deinen Knochen, die ständig neues Blut herstellt.',
        summary:
          'Deine großen Knochen sind innen nicht massiv wie Stein, sondern weich und voller Leben! Im roten Knochenmark entstehen rund um die Uhr brandneue rote und weiße Blutkörperchen.',
        howItWorks:
          'Wie aus kleinen Universal-Samen wachsen hier alle verschiedenen Blutzellen heran und schwimmen dann hinaus in deine Adern, um Sauerstoff zu tragen oder Bazillen zu fangen.',
        keyProcesses: [
          { title: 'Rote Taxis bauen', description: 'Millionen neue rote Blutkörperchen jede einzige Sekunde.' },
          { title: 'Körperpolizei ausbilden', description: 'Weiße Abwehrzellen starten hier ihren Dienst.' },
          { title: 'Pflaster-Zellen', description: 'Blutplättchen für kleine Wunden werden ebenfalls hier gemacht.' }
        ],
        facts: [
          'Bei Kindern steckt noch in fast allen Knochen rotes Knochenmark – bei Erwachsenen vor allem in Becken, Brustbein, Rippen und Wirbeln!',
          'In nur einer Sekunde entstehen Millionen neue rote Blutkörperchen!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Deine flachen Knochen wie Brustbein und Becken sind gleichzeitig Schutzschilder UND riesige Blutfabriken!',
        vocabulary: [
          { term: 'Stammzelle', explanation: 'Eine echte Zauberzelle, aus der ganz verschiedene Blutzellen wachsen können.' },
          { term: 'Knochenmark', explanation: 'Das weiche Gewebe tief im Inneren der Knochen.' }
        ],
        quiz: {
          question: 'Wo werden im Körper fast alle neuen Blutzellen hergestellt?',
          options: ['Im roten Knochenmark', 'Im Magen', 'In den Haaren', 'In der Haut'],
          correctIndex: 0,
          explanation: 'Im roten Knochenmark entstehen Erythrozyten, Leukozyten und Thrombozyten aus Blutstammzellen.'
        }
      },
      matura: {
        tagline: 'Primäres lymphatisches Organ und einziger Bildungsort aller Blutzellen nach der Geburt.',
        summary:
          'Im roten Knochenmark (Medulla ossium rubra) findet die Hämatopoese statt. Aus multipotenten hämatopoetischen Stammzellen differenzieren sich myeloische (Erythrozyten, Thrombozyten, Granulozyten, Monozyten) und lymphatische Reihen (B-, T-, NK-Zellen).',
        howItWorks:
          'Hormone und Zytokine steuern den Bedarf: EPO steigert die Erythropoese bei Sauerstoffmangel. B-Lymphozyten reifen direkt im Knochenmark aus; Vorläufer der T-Lymphozyten wandern zur Reifung in den Thymus.',
        keyProcesses: [
          { title: 'Hämatopoese', description: 'Kontinuierlicher Nachschub von ~200 Mrd. Erythrozyten und Milliarden Leukozyten pro Tag.' },
          { title: 'B-Zell-Reifung', description: 'Entstehung und Toleranzselektion der antikörperbildenden B-Lymphozyten.' },
          { title: 'Umbau im Alter', description: 'Rotes Mark in langen Röhrenknochen wandelt sich schrittweise in fettreiches gelbes Mark um.' }
        ],
        facts: [
          'Bei starkem Blutverlust kann sich gelbes Mark teilweise wieder in blutbildendes rotes Mark zurückverwandeln.',
          'Knochenmarkspenden (bzw. periphere Stammzellspenden) retten Leben bei Leukämien.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Primäre lymphatische Organe = Knochenmark (B-Zellen) + Thymus (T-Zellen). Hier findet die Reifung statt; in Milz & Lymphknoten die Immunreaktion!',
        vocabulary: [
          { term: 'Hämatopoese', explanation: 'Bildung und Reifung aller zellulären Blutbestandteile.' },
          { term: 'Stammzellnische', explanation: 'Schützende Mikroumgebung im Knochenmark für die Langzeiterneuerung.' }
        ],
        quiz: {
          question: 'Welche Lymphozyten reifen direkt im Knochenmark heran (namensgebend „B“)?',
          options: ['T-Lymphozyten', 'B-Lymphozyten', 'Erythrozyten', 'Alveolarmakrophagen'],
          correctIndex: 1,
          explanation: 'B-Lymphozyten reifen beim Menschen im Knochenmark (Bone marrow); T-Zellen reifen im Thymus.'
        }
      },
      uni: {
        tagline: 'Hämatopoetische Stammzellnische, Sinusoid-Endothel, Zytokine und zentrale B-Zell-Toleranz.',
        summary:
          'Die Medulla ossium rubra (Beckenkamm, Sternum, Rippen, Wirbel, proximale Epiphysen) besteht aus retikulärem Stroma, Adipozyten, diskontinuierlichen Sinusoiden und Reifungsinseln. Megakaryozyten schnüren Thrombozyten direkt ins Sinuslumen ab.',
        howItWorks:
          'HSCs (CD34⁺) ruhen in endostalen und perivaskulären Nischen (CXCL12/SCF). Zytokine regulieren die Linienentscheidung: EPO (Erythrozyten), TPO (Megakaryozyten), G-CSF (Neutrophile). Im Rahmen der zentralen B-Zell-Toleranz werden autoreaktive B-Zellen via Rezeptor-Editing oder klonale Deletion entfernt.',
        keyProcesses: [
          { title: 'V(D)J-Rekombination', description: 'RAG1/2-vermittelte Umlagerung der Immunglobulingene erzeugt enorme Rezeptordiversität.' },
          { title: 'Erythroblastische Insel', description: 'Zentraler Makrophage versorgt heranreifende Erythroblasten mit Eisen und phagozytiert ausgestoßene Zellkerne.' },
          { title: 'Knochenmarkpunktion', description: 'Standardort ist die Spina iliaca posterior superior (Beckenkamm).' }
        ],
        facts: [
          'Die Knochenmark-Blut-Schranke erlaubt reifen Blutzellen die Diapedese durch Endothelzellen hindurch.',
          'Zelldichte nimmt physiologisch mit dem Alter ab (Faustregel: 100 % minus Lebensalter).'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Bei akuten Leukämien verdrängen maligne Blasten die normale Hämatopoese → Trias aus Anämie, Infektneigung (Neutropenie) und Blutung (Thrombozytopenie).',
        vocabulary: [
          { term: 'CD34⁺-HSC', explanation: 'Multipotente hämatopoetische Stammzelle.' },
          { term: 'Megakaryozyt', explanation: 'Riesenzelle mit polyploidem Kern; bildet durch Zytoplasma-Abschnürung Thrombozyten.' },
          { term: 'V(D)J-Rekombination', explanation: 'Somatische Genumlagerung zur Bildung diverser B-/T-Zell-Rezeptoren.' }
        ],
        quiz: {
          question: 'Welches Hormon stimuliert gezielt die Proliferation und Reifung von Megakaryozyten zu Thrombozyten?',
          options: ['Erythropoetin (EPO)', 'Thrombopoetin (TPO)', 'Aldosteron', 'Somatostatin'],
          correctIndex: 1,
          explanation: 'Thrombopoetin (vorwiegend in Leber und Niere gebildet) treibt die Megakaryopoese und Thrombozytenbildung an.'
        }
      }
    }
  },
  {
    id: 'thymus',
    name: 'Thymus',
    latinName: 'Thymus',
    everydayName: 'Ausbildungsort der T-Zellen',
    systemId: 'immun-lymph',
    region: 'brustkorb',
    hotspot: { x: 180, y: 180 },
    animationId: 'immune',
    metrics: [
      { label: 'Größe (Kind)', value: 'bis ca. 35 – 40 g' },
      { label: 'Lage', value: 'hinter Brustbein' },
      { label: 'Bildung', value: 'T-Lymphozyten' }
    ],
    relatedIds: ['knochenmark', 'milz', 'lymphknoten', 'brustkorb'],
    levels: {
      grundschule: {
        tagline: 'Das kleine Reifungsorgan hinter deinem Brustbein, in der Abwehrzellen lernen, Freund und Feind zu unterscheiden.',
        summary:
          'Hinter deinem Brustbein liegt ein besonderes Reifungsorgan für deine Körperpolizei: der Thymus! Hier gehen junge Abwehrzellen (T-Zellen) hin und reifen gezielt heran.',
        howItWorks:
          'Die wichtigste Grundregel lautet: „Kämpfe nur gegen fiese Viren und Bakterien – und greife niemals deinen eigenen Körper an!“ Wenn du erwachsen wirst, hat der Thymus die meisten T-Zellen ausgebildet und wird ganz klein.',
        keyProcesses: [
          { title: 'Freund erkennen', description: 'Die Zellen lernen, wie deine eigenen gesunden Zellen aussehen.' },
          { title: 'Feinde abwehren', description: 'Sie üben, fremde Eindringlinge sicher zu erkennen.' },
          { title: 'Aufträge erledigen', description: 'Fertige T-Zellen ziehen dann in Lymphknoten und Milz.' }
        ],
        facts: [
          'Bei Babys und Kindern ist der Thymus am größten – da lernt das Immunsystem jeden Tag ganz viel Neues!',
          'Deshalb haben manche Erwachsene kaum noch aktiven Thymus, aber jede Menge kluge Erinnerungs-Zellen.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Dein Thymus schützt dich davor, dass deine eigene Körperpolizei versehentlich deine gesunden Zellen verwechselt!',
        vocabulary: [
          { term: 'T-Zellen', explanation: 'Besonders schlaue Polizistenzellen, die im Thymus ausgebildet werden.' }
        ],
        quiz: {
          question: 'Was lernen die jungen T-Zellen in ihrer Reifungsorgan, dem Thymus?',
          options: ['Fahrrad fahren', 'Eigene Zellen von fremden Eindringlingen zu unterscheiden', 'Mathe rechnen', 'Sauerstoff zu pumpen'],
          correctIndex: 1,
          explanation: 'Im Thymus lernen T-Lymphozyten, körpereigene Strukturen zu tolerieren und nur fremde Erreger zu bekämpfen.'
        }
      },
      matura: {
        tagline: 'Primäres lymphatisches Organ zur Reifung und Selektion der T-Lymphozyten.',
        summary:
          'Der Thymus liegt im oberen Mediastinum hinter dem Sternum. Hier wandern unreife T-Vorläufer aus dem Knochenmark ein, erhalten funktionelle T-Zell-Rezeptoren und durchlaufen eine strenge Qualitätskontrolle.',
        howItWorks:
          'Bei der positiven Selektion überleben nur T-Zellen, die körpereigene Erkennungsmerkmale (MHC) ablesen können. Bei der negativen Selektion werden alle Zellen aussortiert, die zu stark auf körpereigene Proteine reagieren (Schutz vor Autoimmunerkrankungen).',
        keyProcesses: [
          { title: 'T-Zell-Differenzierung', description: 'Reifung zu T-Helferzellen (CD4⁺) oder zytotoxischen T-Zellen (CD8⁺).' },
          { title: 'Zentrale Toleranz', description: 'Rund 95–98 % der unreifen Thymozyten durchlaufen die Selektion nicht erfolgreich und sterben per Apoptose.' },
          { title: 'Thymusinvolution', description: 'Ab der Pubertät schrumpft das Funktionsgewebe zugunsten von Fettgewebe (Fettkörper).' }
        ],
        facts: [
          'Die T-Helferzellen dirigieren als „Generäle“ fast die gesamte erworbene Immunantwort.',
          'Zytotoxische T-Zellen zerstören virusinfizierte Körperzellen und Krebszellen direkt.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'T-Zell-Reifung = doppelte Selektion: positiv (MHC-Erkennung) in der Rinde, negativ (Selbsttoleranz) im Mark!',
        vocabulary: [
          { term: 'MHC-Moleküle', explanation: 'Ausweise auf Körperzellen, auf denen Bruchstücke von Proteinen präsentiert werden.' },
          { term: 'Thymusinvolution', explanation: 'Natürlicher Rückgang des Thymusgewebes ab der Pubertät.' }
        ],
        quiz: {
          question: 'Welchen Zweck hat die negative Selektion der T-Zellen im Thymus?',
          options: ['Beschleunigung der Atmung', 'Aussortieren autoreaktiver Zellen zum Schutz vor Autoimmunerkrankungen', 'Bildung roter Blutkörperchen', 'Wachstum der Knochen'],
          correctIndex: 1,
          explanation: 'Durch negative Selektion gehen T-Zellen in Apoptose, die körpereigene Antigene zu stark binden.'
        }
      },
      uni: {
        tagline: 'Zweistufige Thymozyten-Selektion, AIRE-Transkriptionsfaktor, Hassall-Körperchen und Blut-Thymus-Schranke.',
        summary:
          'Der Thymus besteht aus Läppchen mit dunkler Rinde (Kortex: dicht gepackte Thymozyten, kortikale Epithelzellen) und hellem Mark (Medulla: medulläre Epithelzellen mTECs, dendritische Zellen, Hassall-Körperchen).',
        howItWorks:
          'In der Rinde prüft die positive Selektion doppelt-positive (CD4⁺CD8⁺) Thymozyten an MHC-I/II (Entscheidung zur CD8⁺- oder CD4⁺-Linie). Im Mark exprimieren mTECs mithilfe des Transkriptionsfaktors AIRE gewebsspezifische periphere Selbstantigene für die negative Selektion und Induktion regulatorischer T-Zellen (T_reg).',
        keyProcesses: [
          { title: 'Blut-Thymus-Schranke', description: 'Im Kortex schützen Endothel-Tight-Junctions und epitheliale Retikulumzellen unreife Thymozyten vor fremden Antigenen.' },
          { title: 'AIRE-Gen', description: 'Sorgt für ektope Expression von z. B. Insulin im Thymus; Defekt führt zum APS-1 (Autoimmun-Polyendokrinopathie).' },
          { title: 'DiGeorge-Syndrom', description: '22q11.2-Mikrodeletion mit Fehlen der 3./4. Schlundtasche → Thymusaplasie und schwerer T-Zell-Defekt.' }
        ],
        facts: [
          'Hassall-Körperchen (zwiebelschalenartige Epithelzellnester) sind das unverwechselbare histologische Merkmal des Thymusmarks.',
          'Fehlen des Bindegewebsparenchyms? Nein: Im Gegensatz zu Lymphknoten hat der Thymus KEINE Lymphfollikel und KEINEN zuführenden Lymphfluss.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein Thymom (Tumor des Thymusepithels) ist häufig mit Myasthenia gravis assoziiert.',
        vocabulary: [
          { term: 'Hassall-Körperchen', explanation: 'Zwiebelschalenförmige verhornende Epithelkörperchen im Thymusmark.' },
          { term: 'AIRE', explanation: 'Autoimmune Regulator – steuert die Präsentation peripherer Selbstantigene im Mark.' },
          { term: 'Blut-Thymus-Schranke', explanation: 'Barriere im Kortex zur Abschirmung gegen unzeitgemäßen Antigenkontakt.' }
        ],
        quiz: {
          question: 'Welches histologische Strukturmerkmal identifiziert den Thymus eindeutig unter dem Mikroskop?',
          options: ['Brunner-Drüsen', 'Hassall-Körperchen im Mark', 'Glomeruli', 'Leberläppchen'],
          correctIndex: 1,
          explanation: 'Hassall-Körperchen (zwiebelschalenartige Aggregate medullärer Epithelzellen) sind pathognomonisch für das Thymusmark.'
        }
      }
    }
  },
  {
    id: 'milz',
    name: 'Milz',
    latinName: 'Splen (Lien)',
    everydayName: 'Der große Blut-Wächter',
    systemId: 'immun-lymph',
    region: 'bauch-becken',
    hotspot: { x: 210, y: 292 },
    animationId: 'immune',
    metrics: [
      { label: 'Maße (Faustformel)', value: '4 × 7 × 11 cm' },
      { label: 'Gewicht', value: 'ca. 150 – 200 g' },
      { label: 'Aufgabe', value: 'Blut filtern' }
    ],
    relatedIds: ['kapillaren', 'knochenmark', 'lymphknoten', 'leber'],
    levels: {
      grundschule: {
        tagline: 'Die rote Kontroll-Station links unter den Rippen, die altes Blut aussortiert.',
        summary:
          'Die Milz liegt links oben im Bauch neben dem Magen – gut geschützt von deinen unteren Rippen. Sie ist fast so groß wie eine geballte Faust und ein echter Sicherheits-Profi!',
        howItWorks:
          'Jedes rote Blutkörperchen muss regelmäßig durch die Milz. Junge und fitte Zellen dürfen weiterfahren. Alte, müde Zellen werden aussortiert und recycelt! Gleichzeitig schnappt die Milz Bakterien aus dem Blut weg.',
        keyProcesses: [
          { title: 'Alte Zellen recyceln', description: 'Macht aus verbrauchten roten Blutkörperchen wieder wertvolles Eisen.' },
          { title: 'Blut waschen', description: 'Fängt Keime ab, die sich ins Blut verirrt haben.' },
          { title: 'Blut-Lager', description: 'Speichert wichtige Blutzellen für Notfälle.' }
        ],
        facts: [
          'Du kannst dir die Größe der Milz leicht merken: „4–7–11“ Zentimeter – fast wie eine kleine Computermaus!',
          'Wenn man Seitenstechen beim Rennen bekommt, meckern manchmal Muskeln und Zwerchfell – nicht selten in der Nähe von Milz oder Leber.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Eine gesunde Milz ist so weich, dass sie durch die starken linken Rippen besonders gut geschützt werden muss!',
        vocabulary: [
          { term: 'Recycling', explanation: 'Die Milz hebt das gute Eisen aus alten Blutkörperchen auf.' },
          { term: 'Blutfilter', explanation: 'Sie prüft jedes einzelne Blutkörperchen, das vorbeischwimmt.' }
        ],
        quiz: {
          question: 'Was macht die Milz mit ganz alten roten Blutkörperchen?',
          options: ['Sie malt sie blau an', 'Sie sortiert sie aus und baut sie ab', 'Sie schickt sie in die Ohren', 'Sie klebt sie zusammen'],
          correctIndex: 1,
          explanation: 'Alte Erythrozyten (ca. 120 Tage alt) werden in der Milz aussortiert, abgebaut und ihr Eisen wiederverwertet.'
        }
      },
      matura: {
        tagline: 'Größtes sekundäres lymphatisches Organ und Qualitätskontrolle der Blutzellen.',
        summary:
          'Die Milz (Splen) liegt intraperitoneal im linken Oberbauch. Sie gliedert sich in die rote Pulpa (Blutfilterung und Abbau alter Erythrozyten/Thrombozyten) und die weiße Pulpa (Immunabwehr gegen blutgetragene Erreger).',
        howItWorks:
          'Überalterte, starre Erythrozyten bleiben im engen Maschenwerk der roten Pulpa hängen und werden von Makrophagen phagozytiert. In der weißen Pulpa aktivieren Antigene B- und T-Lymphozyten.',
        keyProcesses: [
          { title: 'Rote Pulpa', description: 'Blutmauserung, Eisenrückgewinnung und Speicherung von Thrombozyten (~30 %).' },
          { title: 'Weiße Pulpa', description: 'Bildung von Antikörpern und Abwehr vor allem bekapselter Bakterien (z. B. Pneumokokken).' },
          { title: 'Pfortader-Anschluss', description: 'Abbauprodukte (z. B. Bilirubin) fließen über die Milzvene zur Pfortader und Leber.' }
        ],
        facts: [
          'Merke die Maße der gesunden Milz: 4 × 7 × 11 cm (normalerweise unter dem Rippenbogen nicht tastbar).',
          'Nach einer Milzentfernung (Splenektomie) sind spezielle Impfungen gegen bekapselte Bakterien lebenswichtig.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Weiße Pulpa = Immunabwehr (Lymphozyten); Rote Pulpa = Blutfilterung & Abbau überalterter Erythrozyten!',
        vocabulary: [
          { term: 'Rote / weiße Pulpa', explanation: 'Die zwei funktionellen Gewebszonen der Milz.' },
          { term: 'OPSI-Syndrom', explanation: 'Schwere Infektionsgefahr (v. a. Pneumokokken) nach Milzverlust.' }
        ],
        quiz: {
          question: 'Welche Hauptfunktion übernimmt die rote Pulpa der Milz?',
          options: ['Insulinproduktion', 'Filterung und Abbau überalterter Erythrozyten', 'Gallenbildung', 'Surfactant-Synthese'],
          correctIndex: 1,
          explanation: 'In der roten Pulpa werden starre, alte Erythrozyten aussortiert und von Makrophagen abgebaut.'
        }
      },
      uni: {
        tagline: 'Intraperitoneales Organ (4×7×11 cm): PALS, Marginalzone, offener/geschlossener Kreislauf.',
        summary:
          'Die Milz besitzt eine Organkapsel ohne Rinden-Mark-Gliederung. Die weiße Pulpa umgibt Zentralarterien als periarterioläre lymphatische Scheiden (PALS, T-Zell-Zone) und Malpighi-Körperchen (B-Zell-Follikel). Die rote Pulpa besteht aus Billroth-Strängen und Sinusoiden mit Fassdauben-Endothel.',
        howItWorks:
          'Im offenen Kreislauf ergießt sich Blut aus Pinselarteriolen frei ins retikuläre Stroma; nur verformbare, junge Erythrozyten zwängen sich durch die ~1–2 µm schmalen Endothelspalten der Sinusoide. Die Marginalzone fängt polysaccharidhaltige Kapselantigene (T-Zell-unabhängig) ab.',
        keyProcesses: [
          { title: 'Malpighi-Körperchen', description: 'Charakteristischer histologischer Nachweis: lymphatischer Follikel mit exzentrischer Zentralarterie.' },
          { title: 'Bilirubin-Stoffwechsel', description: 'Makrophagen bauen Häm zu Biliverdin → unkonjugiertem Bilirubin ab (Transport zur Leber).' },
          { title: 'Embryonale Blutbildung', description: 'In der Fetalzeit (ca. 3.–7. Monat) bedeutendes hämatopoetisches Organ.' }
        ],
        facts: [
          'Bei schwerem Trauma droht eine zweizeitige Milzruptur mit massivem intraabdominellem Blutverlust.',
          'Die V. lienalis bildet zusammen mit der V. mesenterica superior die V. portae.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Bei fehlender Milzfunktion (Asplenie/Splenektomie) zeigen sich im Blutausstrich Howell-Jolly-Körperchen (Kernreste in Erythrozyten).',
        vocabulary: [
          { term: 'PALS', explanation: 'Periarterioläre lymphatische Scheide (T-Zell-Zone um die Zentralarterie).' },
          { term: 'Billroth-Stränge', explanation: 'Retikuläre Gewebsstränge zwischen den Sinusoiden der roten Pulpa.' },
          { term: 'Howell-Jolly-Körperchen', explanation: 'Basophile Kernreste in Erythrozyten bei Funktionsverlust der Milz.' }
        ],
        quiz: {
          question: 'Welcher Befund im peripheren Blutausstrich ist klassisch für eine fehlende oder nicht funktionierende Milz (Asplenie)?',
          options: ['Retikulozytopenie', 'Howell-Jolly-Körperchen', 'Hypersegmentierte Neutrophile', 'Eosinophilie'],
          correctIndex: 1,
          explanation: 'Normalerweise entfernt die Milz („Pitting“) Kernreste aus Erythrozyten; bei Asplenie bleiben Howell-Jolly-Körperchen sichtbar.'
        }
      }
    }
  },
  {
    id: 'lymphknoten',
    name: 'Lymphknoten & Lymphgefäße',
    latinName: 'Nodi lymphoidei & Vasa lymphatica',
    everydayName: 'Die Polizei-Stationen im Körper',
    systemId: 'immun-lymph',
    region: 'kopf-hals',
    hotspot: { x: 161, y: 152 },
    animationId: 'immune',
    metrics: [
      { label: 'Anzahl Knoten', value: 'ca. 400 – 600' },
      { label: 'Lymphe/Tag', value: 'ca. 2 – 3 Liter' },
      { label: 'Größe', value: 'bohnenförmig (mm–cm)' }
    ],
    relatedIds: ['milz', 'thymus', 'knochenmark', 'rachen', 'kapillaren'],
    levels: {
      grundschule: {
        tagline: 'Hunderte kleine Kontroll-Stationen am Hals, unter den Achseln und in der Leiste.',
        summary:
          'Wenn du mal Halsschmerzen hast, kannst du manchmal kleine weiche Knubbel seitlich am Hals fühlen – das sind deine Lymphknoten! Gerade dann arbeitet deine Körperpolizei dort auf Hochtouren.',
        howItWorks:
          'Durch ganz feine durchsichtige Kanäle fließt Gewebewasser (Lymphe) an den Lymphknoten vorbei. Sitzen dort Viren oder Bakterien, werden sie festgehalten und sofort bekämpft!',
        keyProcesses: [
          { title: 'Wasser einsammeln', description: 'Die Lymphgefäße tragen überschüssiges Wasser aus dem Gewebe zurück ins Blut.' },
          { title: 'Kontrolle', description: 'Jeder Tropfen wird in den Lymphknoten genau nach Eindringlingen durchsucht.' },
          { title: 'Anschwellen bei Infekt', description: 'Weil so viele Polizisten Verstärkung holen, werden die Knoten vorübergehend größer.' }
        ],
        facts: [
          'Du hast zwischen 400 und 600 Lymphknoten im ganzen Körper verteilt!',
          'Die Lymphbahnen haben kein eigenes Herz – deine Muskeln schieben die Flüssigkeit weiter.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Ein leicht geschwollener Lymphknoten bei Erkältung ist ein gutes Zeichen: Deine Körperabwehr trainiert und kämpft!',
        vocabulary: [
          { term: 'Lymphe', explanation: 'Klare Flüssigkeit aus dem Gewebe, die durch die Lymphbahnen zurück zum Blut fließt.' },
          { term: 'Lymphknoten', explanation: 'Kleine Filter-Stationen, in denen Abwehrzellen wohnen.' }
        ],
        quiz: {
          question: 'Warum schwellen die Lymphknoten am Hals bei einer Erkältung manchmal an?',
          options: ['Weil sie sich mit Essen füllen', 'Weil sich dort viele Abwehrzellen versammeln und vermehren', 'Weil zu viel Luft im Hals ist', 'Weil sie wachsen müssen wie Zähne'],
          correctIndex: 1,
          explanation: 'Bei einem Infekt arbeiten und vermehren sich B- und T-Lymphozyten intensiv in den nächstgelegenen Lymphknoten.'
        }
      },
      matura: {
        tagline: 'Drainagesystem des Interstitiums und zentrale Filter- & Aktivierungsstationen der Immunabwehr.',
        summary:
          'Das Lymphsystem sammelt täglich 2–3 Liter überschüssige Gewebsflüssigkeit (Lymphe) und führt sie über den Ductus thoracicus zurück in die großen Venen am Hals. Unterwegs durchströmt sie 400–600 bohnenförmige Lymphknoten.',
        howItWorks:
          'Dendritische Zellen präsentieren in den Lymphknoten fremde Antigene. Findet eine passende B- oder T-Zelle ihr Ziel, vermehrt sie sich stark (klonale Selektion): B-Zellen werden zu antikörperproduzierenden Plasmazellen, T-Zellen starten die zelluläre Abwehr.',
        keyProcesses: [
          { title: 'Drainage & Ödemschutz', description: 'Verhindert Flüssigkeitsstau (Lymphödem) im Gewebe.' },
          { title: 'Spezifische Immunantwort', description: 'B-Zell-Follikel (Rinde), T-Zell-Zone (Parakortex), Plasmazellen (Mark).' },
          { title: 'Fetttransport', description: 'Darmlymphe (Chylus) transportiert Chylomikronen aus der Fettverdauung.' }
        ],
        facts: [
          'Lymphkapillaren beginnen blind im Gewebe und nehmen auch große Proteine und Tumorzellen auf.',
          'Der Ductus thoracicus drainiert ~75 % des Körpers (beide Beine, Bauch, linker Oberkörper) in den linken Venenwinkel.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Der rechte obere Quadrant (rechter Arm, rechte Kopf-/Brusthälfte) mündet über den Ductus lymphaticus dexter; alles andere über den Ductus thoracicus!',
        vocabulary: [
          { term: 'Klonale Selektion', explanation: 'Gezielte Massenvermehrung genau der Lymphozyten, die zum Erreger passen.' },
          { term: 'Antikörper (Ig)', explanation: 'Y-förmige Proteine der Plasmazellen zur Markierung und Neutralisation von Antigenen.' }
        ],
        quiz: {
          question: 'In welches Blutgefäßsystem mündet die Lymphe letztlich wieder zurück?',
          options: ['In die Aorta', 'In die beiden Venenwinkel (Anguli venosi)', 'In die Pfortader', 'In die Lungenarterie'],
          correctIndex: 1,
          explanation: 'Ductus thoracicus (links) und Ductus lymphaticus dexter (rechts) geben die Lymphe im Venenwinkel zurück ins Venensystem.'
        }
      },
      uni: {
        tagline: 'Kortex/Parakortex/Medulla, Hochendotheliale Venolen (HEV), Keimzentrumsreaktion und Lymphabfluss.',
        summary:
          'Lymphknoten besitzen eine bindegewebige Kapsel, Randsinus (Subkapsulärsinus), Intermediär-/Marksinus und mehrere zuführende (Vasa afferentia), aber meist nur ein abführendes Gefäß (Vas efferens) am Hilum.',
        howItWorks:
          'Naive Lymphozyten treten über L-Selektin/CCR7 an hochendothelialen Venolen (HEV) im Parakortex ein. Bei Antigenkontakt bildet sich ein Sekundärfollikel mit Keimzentrum (somatische Hypermutation, Affinitätsreifung, Klassenwechsel IgM → IgG/A/E).',
        keyProcesses: [
          { title: 'Zonale Gliederung', description: 'Kortex (B-Zellen/Follikel), Parakortex (T-Zellen/HEVs/IDZ), Medulla (Markstränge mit Plasmazellen).' },
          { title: 'Wächterlymphknoten', description: 'Sentinel-Node-Biopsie prüft die erste Lymphknotenstation im Tumorabflussgebiet.' },
          { title: 'Virchow-Lymphknoten', description: 'Linker supraklavikulärer Knoten (am Ende des Ductus thoracicus) – Hinweis auf abdominelle Malignome.' }
        ],
        facts: [
          'Die Cisterna chyli (Th12–L2) sammelt die fettreiche Darmlymphe und bildet den Ursprung des Ductus thoracicus.',
          'Lymphödem unterscheidet sich vom venösen Ödem durch ein positives Stemmer-Zeichen (Hautfalte an der 2. Zehe nicht abhebbar).'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein schmerzhafter, weicher, verschieblicher Knoten spricht eher für einen Infekt; ein derber, schmerzloser, verbackener Knoten für Malignität (Lymphom/Metastase).',
        vocabulary: [
          { term: 'HEV', explanation: 'Hochendotheliale Venolen mit kubischem Endothel für die Lymphozyten-Rezirkulation.' },
          { term: 'Somatische Hypermutation', explanation: 'Zufallsmutationen in der variablen Ig-Region zur Affinitätsreifung.' },
          { term: 'Cisterna chyli', explanation: 'Lymphsammelsack im Retroperitoneum als Beginn des Ductus thoracicus.' }
        ],
        quiz: {
          question: 'Über welche Gefäßstruktur treten naive Lymphozyten hauptsächlich aus dem Blut in den Lymphknoten ein?',
          options: ['Vasa afferentia', 'Hochendotheliale Venolen (HEV) im Parakortex', 'Marksinus', 'Vas efferens'],
          correctIndex: 1,
          explanation: 'Etwa 90 % der Lymphozyten rezirkulieren direkt aus dem Blut über die kubischen HEVs im Parakortex in den Lymphknoten.'
        }
      }
    }
  },
  {
    id: 'haut',
    name: 'Haut, Haare & Nägel',
    latinName: 'Integumentum commune',
    everydayName: 'Dein größter Schutzanzug',
    systemId: 'haut',
    region: 'arme-haende',
    hotspot: { x: 64, y: 392 },
    animationId: 'skin',
    metrics: [
      { label: 'Fläche', value: 'ca. 1,5 – 2 m²' },
      { label: 'Gewicht', value: 'ca. 3 – 4 kg (ohne Fett)' },
      { label: 'Erneuerung', value: 'alle ~28 Tage' }
    ],
    relatedIds: ['periphere-nerven', 'kapillaren', 'hypothalamus-hypophyse'],
    levels: {
      grundschule: {
        tagline: 'Dein größtes Organ: schützt, kühlt mit Schweiß, wärmt und spürt jede Umarmung!',
        summary:
          'Deine Haut bedeckt dich komplett von Kopf bis Fuß. Sie hält Regen, Schmutz und Bazillen draußen, lässt dich Kälte, Wärme und Kitzeln spüren und kühlt dich im Sommer mit kleinen Schweißtropfen.',
        howItWorks:
          'Sie besteht aus drei Stockwerken: Oben liegt eine feste Schutzschicht, in der Mitte wohnen Fühler, Haare und Schweißdrüsen, und ganz unten liegt eine weiche Fett-Decke gegen Kälte.',
        keyProcesses: [
          { title: 'Schwitzen bei Hitze', description: 'Verdunstender Schweiß kühlt deinen Körper wie eine Klimaanlage!' },
          { title: 'Gänsehaut bei Kälte', description: 'Winzige Muskeln stellen die Härchen auf.' },
          { title: 'Reparieren & Erneuern', description: 'Kleine Kratzer heilen schnell zu, und die Haut erneuert sich wie von selbst.' }
        ],
        facts: [
          'An deinen Augenlidern ist deine Haut hauchdünn – an deinen Fersen richtig dick!',
          'Deine Haare und Fingernägel sind eigentlich besonders harte Haut-Helfer.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Ein einziger Quadratzentimeter deiner Haut enthält hunderte Schweißdrüsen, winzige Blutgefäße und tausende Gefühls-Fühler!',
        vocabulary: [
          { term: 'Schweißdrüsen', explanation: 'Winzige Poren, die bei Hitze kühlende Tropfen auf die Haut schicken.' },
          { term: 'Melanin', explanation: 'Der Farbstoff, der deine Haut braun macht und dich vor Sonne schützt.' }
        ],
        quiz: {
          question: 'Welches ist das flächenmäßig größte Organ deines ganzen Körpers?',
          options: ['Das Herz', 'Die Haut', 'Der Magen', 'Das Ohr'],
          correctIndex: 1,
          explanation: 'Mit fast 2 Quadratmetern Fläche ist die Haut das größte Organ des Menschen!'
        }
      },
      matura: {
        tagline: 'Dreischichtige Barriere, Sinnesorgan, Vitamin-D-Bildner und Thermoregulator.',
        summary:
          'Das Integument gliedert sich in Oberhaut (Epidermis: verhorntes Plattenepithel), Lederhaut (Dermis: Bindegewebe, Gefäße, Drüsen, Rezeptoren) und Unterhaut (Subkutis: Fettpolster als Isolator und Energiespeicher).',
        howItWorks:
          'Bei Hitze weiten sich die Hautgefäße (Vasodilatation → Wärmeabgabe) und ekkrine Schweißdrüsen sorgen für Verdunstungskälte. Bei Kälte verengen sich die Gefäße (Vasokonstriktion), um den Körperkern warm zu halten. UV-B-Strahlung startet in der Haut die Vitamin-D-Synthese.',
        keyProcesses: [
          { title: 'Schutzbarriere', description: 'Säureschutzmantel (pH ~5,5), Hornschicht und Melanozyten (UV-Schutz).' },
          { title: 'Thermoregulation', description: 'Steuerung von Hautdurchblutung und Schweißproduktion durch den Hypothalamus.' },
          { title: 'Tastsinn', description: 'Spezialrezeptoren für Druck, Vibration, Temperatur, Berührung und Schmerz.' }
        ],
        facts: [
          'Man unterscheidet Leistenhaut (Handflächen/Fußsohlen – haarlos, Fingerabdruck!) von Felderhaut (übriger Körper).',
          'Die Epidermis ist gefäßfrei und erneuert sich aus dem Stratum basale in rund 4 Wochen.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Merke die 3 Hautschichten von außen nach innen: Epidermis (epithelial) → Dermis/Corium (bindegewebig) → Subkutis (Fettgewebe).',
        vocabulary: [
          { term: 'Melanozyten', explanation: 'Pigmentzellen im Stratum basale; geben Melanin gegen UV-Schäden ab.' },
          { term: 'Vasodilatation', explanation: 'Gefäßerweiterung in der Haut zur Wärmeabgabe bei Hitze.' }
        ],
        quiz: {
          question: 'Welches Vitamin wird mithilfe von UV-B-Licht in der menschlichen Haut gebildet?',
          options: ['Vitamin C', 'Vitamin D (Cholecalciferol)', 'Vitamin B12', 'Vitamin K'],
          correctIndex: 1,
          explanation: 'Sonnenlicht (UV-B) wandelt 7-Dehydrocholesterol in der Haut in eine Vorstufe von Vitamin D₃ um.'
        }
      },
      uni: {
        tagline: 'Epidermisschichten, Mechanorezeptoren (Meissner/Merkel/Ruffini/Pacini) und AV-Anastomosen.',
        summary:
          'Die Epidermis (mehrschichtig verhorntes Plattenepithel) gliedert sich von basal nach apikal in Stratum basale, spinosum, granulosum, (lucidum nur Leistenhaut) und corneum. Sie enthält Keratinozyten, Melanozyten (Neuralleiste), Langerhans-Zellen (APCs) und Merkel-Zellen (Druck).',
        howItWorks:
          'Zur Thermoregulation öffnen/schließen sympathisch gesteuerte arteriovenöse Anastomosen (Glomusorgane in Akren). Ekkrine Schweißdrüsen werden ungewöhnlicherweise sympathisch-cholinerg (M₃) aktiviert. Die Mechanosensorik teilt sich in schnell- (Meissner, Vater-Pacini) und langsam-adaptierende Rezeptoren (Merkel, Ruffini).',
        keyProcesses: [
          { title: '4 Mechanorezeptoren', description: 'Merkel (SA-I, Druck/Kanten), Meissner (RA-I, Berührung), Ruffini (SA-II, Dehnung), Vater-Pacini (RA-II, Vibration).' },
          { title: 'Barrierefunktion', description: 'Tight Junctions, Keratin-Filaggrin-Netzwerk, lamelläre Lipidkörper (Ceramide) und antimikrobielle Peptide.' },
          { title: 'Wundheilung', description: 'Exsudative (Entzündung) → proliferative (Granulation/Epithelialisierung) → reparative Phase (Narbe).' }
        ],
        facts: [
          'Apokrine Duftdrüsen (Achsel/Genital) münden in Haarfollikel; ekkrine Schweißdrüsen direkt auf die Hautoberfläche.',
          'Die Verbrennungsfläche wird klinisch nach der Wallace-Neuner-Regel abgeschätzt.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein Verlust der Hemidesmosomen zwischen Stratum basale und Basalmembran führt zu blasenbildenden Autoimmundermatosen (bullöses Pemphigoid).',
        vocabulary: [
          { term: 'Langerhans-Zellen', explanation: 'Dendritische antigenpräsentierende Zellen im Stratum spinosum.' },
          { term: 'Vater-Pacini-Körperchen', explanation: 'Lamellenkörperchen in der Subkutis für hochfrequente Vibration (RA-II).' },
          { term: 'Glomusorgane', explanation: 'Arteriovenöse Kurzschlussanastomosen in Fingern/Zehen für die Thermoregulation.' }
        ],
        quiz: {
          question: 'Welcher Neurotransmitter aktiviert die ekkrinen Schweißdrüsen bei Hitze (Ausnahme des Sympathikus)?',
          options: ['Noradrenalin', 'Acetylcholin (muskarinisch)', 'Dopamin', 'Histamin'],
          correctIndex: 1,
          explanation: 'Postganglionäre sympathische Fasern an ekkrinen Schweißdrüsen setzen Acetylcholin frei (M₃-Rezeptor).'
        }
      }
    }
  },
  {
    id: 'fortpflanzung-w',
    name: 'Weibliches Fortpflanzungssystem',
    latinName: 'Organa genitalia feminina',
    everydayName: 'Ort für neues Leben (weiblich)',
    systemId: 'fortpflanzung',
    region: 'bauch-becken',
    hotspot: { x: 194, y: 441 },
    animationId: 'reproCycle',
    metrics: [
      { label: 'Zyklus (Schnitt)', value: 'ca. 28 Tage' },
      { label: 'Schwangerschaft', value: '~40 Wochen' },
      { label: 'Eierstöcke', value: '2 (Ovarien)' }
    ],
    relatedIds: ['hypothalamus-hypophyse', 'becken', 'fortpflanzung-m'],
    levels: {
      grundschule: {
        tagline: 'Ermöglicht, dass im Bauch einer Frau ein kleines Baby geschützt heranwachsen kann.',
        summary:
          'Zu den wichtigsten Teilen gehören zwei kleine Eierstöcke, die winzigen Eileiter und die Gebärmutter. Die Gebärmutter ist wie ein superdehnbarer, warmer Muskelbeutel im unteren Bauch.',
        howItWorks:
          'Wenn eine Eizelle und eine Samenzelle zusammenkommen, beginnt in der Gebärmutter ein winziges Baby zu wachsen. Während der Schwangerschaft dehnt sie sich einfach mit dem Baby aus!',
        keyProcesses: [
          { title: 'Eizellen reifen', description: 'In den Eierstöcken ruhen winzige Eizellen – etwa einmal im Monat reift eine heran.' },
          { title: 'Schützende Wiege', description: 'Die Gebärmutter wärmt, schützt und versorgt ein wachsendes Baby.' },
          { title: 'Natürlicher Rhythmus', description: 'Ab der Pubertät bereitet sich der Körper jeden Monat neu vor.' }
        ],
        facts: [
          'Die Gebärmutter ist vor einer Schwangerschaft nur so groß wie eine kleine Birne – und wächst dann riesig mit!',
          'Jedes Baby startet als winzige einzige Zelle, die kleiner ist als ein Punkt auf diesem Bildschirm.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Eine menschliche Eizelle ist tatsächlich die größte einzelne Zelle im menschlichen Körper – man könnte sie fast gerade so mit bloßem Auge sehen!',
        vocabulary: [
          { term: 'Gebärmutter', explanation: 'Der starke, dehnbare Muskelbeutel (Uterus), in dem ein Baby heranwächst.' },
          { term: 'Eizelle', explanation: 'Die winzige runde Zelle aus dem Eierstock, aus der neues Leben starten kann.' }
        ],
        quiz: {
          question: 'Wo wächst ein Baby vor seiner Geburt sicher heran?',
          options: ['Im Magen', 'In der Gebärmutter (Uterus)', 'In der Lunge', 'Im Herzen'],
          correctIndex: 1,
          explanation: 'Die Gebärmutter ist ein speziell dafür gebauter, starker und dehnbarer Muskelbeutel im Becken.'
        }
      },
      matura: {
        tagline: 'Eizellreifung, hormoneller Monatszyklus (Östrogen/Progesteron) und Schutz der Embryonalentwicklung.',
        summary:
          'Die inneren Organe umfassen Ovarien (Eierstöcke), Tubae uterinae (Eileiter), Uterus (Gebärmutter mit Endometrium und Myometrium) und Vagina. Gesteuert wird der ca. 28-tägige Zyklus über die Hypothalamus-Hypophysen-Ovar-Achse.',
        howItWorks:
          'Follikelphase: FSH lässt einen Follikel reifen (Östrogen↑ → Aufbau der Gebärmutterschleimhaut). Der LH-Peak löst um Tag 14 den Eisprung (Ovulation) aus. Lutealphase: Der Gelbkörper bildet Progesteron zur Erhaltung der Schleimhaut; bleibt eine Befruchtung aus, folgt die Menstruation.',
        keyProcesses: [
          { title: 'Ovarialzyklus', description: 'Follikelreifung → Eisprung (Tag ~14) → Gelbkörperphase (Corpus luteum).' },
          { title: 'Uteruszyklus', description: 'Menstruation → Proliferationsphase (Östrogen) → Sekretionsphase (Progesteron).' },
          { title: 'Befruchtung & Einnistung', description: 'Die Befruchtung erfolgt meist in der Ampulle des Eileiters; die Einnistung (Nidation) ca. Tag 5–6 im Uterus.' }
        ],
        facts: [
          'Die Plazenta (Mutterkuchen) verbindet den kindlichen und mütterlichen Kreislauf, ohne dass sich das Blut direkt vermischt.',
          'Oxytocin löst unter der Geburt kräftige Wehen des Myometriums aus.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Merke die 2 Haupthormone: Östrogen = Aufbau der Schleimhaut (1. Hälfte); Progesteron = Vorbereitung & Erhalt für die Einnistung (2. Hälfte)!',
        vocabulary: [
          { term: 'Ovulation', explanation: 'Eisprung, ausgelöst durch den steilen Anstieg von LH.' },
          { term: 'Corpus luteum', explanation: 'Gelbkörper nach dem Eisprung; produziert Progesteron.' }
        ],
        quiz: {
          question: 'Welches Hormon löst mit seinem steilen Konzentrationsanstieg (Peak) den Eisprung aus?',
          options: ['Insulin', 'LH (luteinisierendes Hormon)', 'ADH', 'Adrenalin'],
          correctIndex: 1,
          explanation: 'Hohe Östrogenspiegel führen kurzfristig zur positiven Rückkopplung – der daraus folgende LH-Peak induziert die Ovulation.'
        }
      },
      uni: {
        tagline: 'HPG-Achse, Follikulogenese, Zwei-Zell-Theorie, Decidualisierung und plazentare Hormonsynthese.',
        summary:
          'Das Ovar produziert Gameten (Arretierung der Oozyte I in Prophase I bis Pubertät, Oozyte II in Metaphase II bis Fertilisation) sowie Steroidhormone. Der Uterus gliedert sich in Endometrium (Stratum functionale/basale), dreischichtiges Myometrium und Perimetrium.',
        howItWorks:
          'Zwei-Zell-Theorie: Theka-interna-Zellen (LH-Rezeptor) bilden Androgene aus Cholesterin; Granulosazellen (FSH-Rezeptor) aromatisieren sie via Aromatase zu Östradiol (E₂). Über ~200 pg/ml E₂ über > 36 h kippt das Feedback von negativ auf positiv → präovulatorischer LH-Surge.',
        keyProcesses: [
          { title: 'Plazenta & hCG', description: 'Der Synzytiotrophoblast bildet β-hCG und erhält das Corpus luteum graviditatis in den ersten ~8–10 Wochen.' },
          { title: 'Spiralarterien', description: 'Im Stratum functionale; hormonabhängiger Vasospasmus durch Progesteronabfall leitet die Desquamation ein.' },
          { title: 'Lymphabfluss', description: 'Ovarien drainieren paraaortal; Corpus uteri lumbal/iliakal; distale Vagina/Vulva inguinal.' }
        ],
        facts: [
          'Progesteron wirkt leicht thermogen (~+0,3–0,5 °C Anstieg der Basaltemperatur nach Ovulation).',
          'Die Meiose II wird erst durch das Eindringen des Spermiums abgeschlossen.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine Einnistung außerhalb des Uteruskavums (meist Tubargravidität) stellt einen akut lebensbedrohlichen Notfall (Ruptur/Blutung) dar.',
        vocabulary: [
          { term: 'Aromatase', explanation: 'CYP19A1 in Granulosazellen; konvertiert Androgene zu Östrogenen.' },
          { term: 'β-hCG', explanation: 'Glykoproteinhormon des Trophoblasten (Basis aller Schwangerschaftstests).' },
          { term: 'Stratum functionale', explanation: 'Abstoßbare Funktionsschicht des Endometriums während der Menstruation.' }
        ],
        quiz: {
          question: 'Welches Hormon erhält nach erfolgreicher Einnistung das Corpus luteum graviditatis aufrecht?',
          options: ['Prolaktin', 'hCG (humanes Choriongonadotropin)', 'Oxytocin', 'TSH'],
          correctIndex: 1,
          explanation: 'Der Synzytiotrophoblast sezerniert hCG, das LH-ähnlich wirkt und die Progesteronproduktion des Gelbkörpers sichert.'
        }
      }
    }
  },
  {
    id: 'fortpflanzung-m',
    name: 'Männliches Fortpflanzungssystem',
    latinName: 'Organa genitalia masculina',
    everydayName: 'Ort für neues Leben (männlich)',
    systemId: 'fortpflanzung',
    region: 'bauch-becken',
    hotspot: { x: 168, y: 454 },
    animationId: 'reproCycle',
    metrics: [
      { label: 'Temperatur', value: 'ca. 34 – 35 °C' },
      { label: 'Reifung', value: 'ca. 64 – 74 Tage' },
      { label: 'Haupthormon', value: 'Testosteron' }
    ],
    relatedIds: ['hypothalamus-hypophyse', 'becken', 'fortpflanzung-w'],
    levels: {
      grundschule: {
        tagline: 'Bildet winzige Samenzellen und den Botenstoff Testosteron.',
        summary:
          'Zu den wichtigsten Teilen gehören die beiden Hoden, die Nebenhoden und die Samenleiter. Die Hoden liegen außen in einem schützenden Hautsäckchen, weil es ihnen im warmen Bauch zu heiß wäre!',
        howItWorks:
          'Ab der Pubertät stellen die Hoden winzige Samenzellen mit einem langen Schwänzchen her. Außerdem produzieren sie Testosteron, das dafür sorgt, dass Jungen stärker wachsen und eine tiefere Stimme bekommen.',
        keyProcesses: [
          { title: 'Kühl halten', description: 'Im Hodensack ist es etwa 2 Grad kühler als im Rest des Körpers.' },
          { title: 'Samenzellen bilden', description: 'Jeden Tag entstehen Millionen winziger Schwimmer.' },
          { title: 'Wachstum & Stimme', description: 'Testosteron macht den Kehlkopf größer (Stimmwechsel in der Pubertät).' }
        ],
        facts: [
          'Eine Samenzelle ist die kleinste Zelle im ganzen menschlichen Körper – ganz anders als die große Eizelle!',
          'Sie schwimmt mit ihrem dünnen Schwänzchen wie eine mini-kleine Kaulquappe.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Eine einzige Samenzelle enthält genau die Hälfte des Bauplans für ein neues Kind – die andere Hälfte steckt in der Eizelle!',
        vocabulary: [
          { term: 'Hoden', explanation: 'Zwei kleine Drüsen, die Samenzellen und Testosteron herstellen.' },
          { term: 'Testosteron', explanation: 'Ein Botenstoff, der in der Pubertät Muskeln und tiefere Stimme fördert.' }
        ],
        quiz: {
          question: 'Warum liegen die Hoden etwas außerhalb des warmen Bauchraums?',
          options: ['Um besser zu hören', 'Weil Samenzellen es etwa 2 Grad kühler brauchen', 'Aus Platzmangel für das Herz', 'Zum Atmen'],
          correctIndex: 1,
          explanation: 'Für die gesunde Bildung von Samenzellen ist eine Temperatur von rund 34–35 °C optimal.'
        }
      },
      matura: {
        tagline: 'Spermatogenese, Reifung, akzessorische Drüsen und Testosteron-Steuerung.',
        summary:
          'Das System umfasst Hoden (Testes), Nebenhoden (Epididymis), Samenleiter (Ductus deferens), akzessorische Geschlechtsdrüsen (Prostata, Bläschen- und Cowper-Drüsen) sowie den Penis mit der Harnröhre.',
        howItWorks:
          'FSH wirkt auf Sertoli-Zellen und unterstützt die Spermatogenese in den Hodenkanälchen. LH stimuliert Leydig-Zellen zur Testosteronproduktion. In den Nebenhoden reifen Spermien zu beweglichen Zellen heran.',
        keyProcesses: [
          { title: 'Spermatogenese', description: 'Durch Meiose entstehen aus einer diploiden Urkeimzelle vier haploide Spermien.' },
          { title: 'Akzessorische Drüsen', description: 'Bläschendrüse (Fruktose als Energie), Prostata (alkalisches Sekret zum Säureschutz) bilden das Ejakulat.' },
          { title: 'Hormonelle Rückkopplung', description: 'Hohes Testosteron hemmt GnRH/LH; Inhibin aus Sertoli-Zellen bremst FSH.' }
        ],
        facts: [
          'Die Prostata (Vorsteherdrüse) umschließt kastaniengroß den oberen Teil der männlichen Harnröhre direkt unter der Blase.',
          'Der Hoden-Abstieg (Descensus testis) findet meist kurz vor der Geburt statt.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Zelltypen im Hoden: Leydig-Zellen (interstitiell, LH → Testosteron) vs. Sertoli-Zellen (intratubulär, FSH → Stützzellen & Blut-Hoden-Schranke).',
        vocabulary: [
          { term: 'Meiose', explanation: 'Reifeteilung, die den Chromosomensatz von diploid (2n) auf haploid (1n) halbiert.' },
          { term: 'Prostata', explanation: 'Vorsteherdrüse; produziert leicht saures bis alkalisches Sekret für die Spermienbeweglichkeit.' }
        ],
        quiz: {
          question: 'Welche Zellen im Hoden produzieren auf LH-Signal hin das Hormon Testosteron?',
          options: ['Sertoli-Zellen', 'Leydig-Zwischenzellen', 'Belegzellen', 'Melanozyten'],
          correctIndex: 1,
          explanation: 'Leydig-Zellen im Interstitium zwischen den Samenkanälchen bilden Testosteron unter dem Einfluss von LH.'
        }
      },
      uni: {
        tagline: 'Tubuli seminiferi, Blut-Hoden-Schranke, HPG-Achse und Ejakulat-Biochemie.',
        summary:
          'Die Spermatogenese läuft in den Tubuli seminiferi contorti ab, umgeben von Sertoli-Zellen (Tight Junctions = Blut-Hoden-Schranke zum Schutz haploider Keimzellen vor dem Immunsystem). Der Plexus pampiniformis kühlt das arterielle Hodenblut im Gegenstromprinzip.',
        howItWorks:
          'Sertoli-Zellen produzieren Androgen-bindendes Protein (ABP) zur lokalen Testosteronanreicherung und Inhibin B. Peripher wird Testosteron durch 5α-Reduktase in das potentere Dihydrotestosteron (DHT; Prostata, äußere Genitalien) oder durch Aromatase in Östradiol umgewandelt.',
        keyProcesses: [
          { title: 'Spermiogenese & Kapazitation', description: 'Im Hoden/Nebenhoden morphologische Reifung; volle Befruchtungsfähigkeit (Kapazitation) erst im weiblichen Genitaltrakt.' },
          { title: 'Ejakulat-Zusammensetzung', description: 'Glandula vesiculosa (~65 %, Fruktose), Prostata (~30 %, Citrat, Zink, PSA), Spermien (< 5 %).' },
          { title: 'Erektion & Ejakulation', description: 'Erektion: parasympathisch (S2–S4, NO → cGMP↑, „Point“); Ejakulation: sympathisch („Shoot“).' }
        ],
        facts: [
          'Die V. testicularis sinistra mündet rechtwinklig in die V. renalis sinistra (erhöhte Varikozele-Neigung links).',
          'Die arterielle Versorgung zieht durch den Canalis inguinalis im Funiculus spermaticus.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine benigne Prostatahyperplasie (BPH) betrifft meist die innere Transitionszone (Miktionsbeschwerden), ein Prostatakarzinom bevorzugt die periphere Zone.',
        vocabulary: [
          { term: 'Blut-Hoden-Schranke', explanation: 'Tight-Junction-Barriere der Sertoli-Zellen zwischen basalem und adluminalem Kompartiment.' },
          { term: 'Plexus pampiniformis', explanation: 'Venengeflecht zur Gegenstromkühlung der A. testicularis.' },
          { term: '5α-Reduktase', explanation: 'Enzym zur Aktivierung von Testosteron zu DHT (Angriffspunkt von Finasterid).' }
        ],
        quiz: {
          question: 'Welches Enzym wandelt Testosteron in der Prostata in das wirksamere Dihydrotestosteron (DHT) um?',
          options: ['Aromatase', '5α-Reduktase', 'Thyreoperoxidase', 'Enterokinase'],
          correctIndex: 1,
          explanation: '5α-Reduktase katalysiert die Bildung von DHT, das besonders stark auf Prostata, Haarfollikel und äußere Genitalien wirkt.'
        }
      }
    }
  },
  {
    id: 'immunsystem-abwehr',
    name: 'Immunabwehr: Bakteriell vs. Viral',
    latinName: 'Defensio immunitatis (antibacterialis vs. antiviralis)',
    everydayName: 'Zwei Einsatzpläne gegen Eindringlinge',
    systemId: 'immun-lymph',
    region: 'brustkorb',
    hotspot: { x: 204, y: 204 },
    animationId: 'immune',
    metrics: [
      { label: 'Bakterien', value: 'meist extrazellulär' },
      { label: 'Viren', value: 'immer intrazellulär' },
      { label: 'Gedächtnis', value: 'B- & T-Gedächtniszellen' }
    ],
    relatedIds: ['knochenmark', 'thymus', 'milz', 'lymphknoten'],
    levels: {
      grundschule: {
        tagline: 'Dein Körper hat zwei schlaue Tricks: einen gegen Bakterien im Gewebe und einen gegen Viren in den Zellen!',
        summary:
          'Bakterien sind winzige eigene Lebewesen, die meist außen zwischen den Zellen herumschwimmen. Viren sind noch viel kleiner – sie schleichen sich direkt IN eine Körperzelle hinein! Deshalb schickt dein Immunsystem für beide verschiedene Spezial-Helfer los.',
        howItWorks:
          'Gegen Bakterien eilen hungrige Fresszellen (Neutrophile und Makrophagen) herbei und fressen sie auf; Y-förmige Antikörper kleben die Bakterien zusammen. Gegen Viren warnen Nachbarzellen mit Alarm-Botenstoffen (Interferonen), und Killerzellen schalten befallene Zellen sicher ab, damit keine neuen Viren gebaut werden.',
        keyProcesses: [
          { title: 'Bakterielle Infektion (draußen)', description: 'Fresszellen schnappen Bakterien direkt zwischen den Zellen; Antikörper markieren sie wie kleine Leucht-Aufkleber.' },
          { title: 'Virale Infektion (in der Zelle)', description: 'Alarmstoffe warnen gesunde Zellen; Killerzellen stoppen befallene Zellen, bevor sich die Viren vermehren.' },
          { title: 'Immungedächtnis', description: 'Nach beiden Infekten merkt sich dein Körper den Erreger – beim nächsten Mal reagiert er blitzschnell!' }
        ],
        facts: [
          'Antibiotika wirken nur gegen Bakterien – gegen Viren wie Schnupfen oder Grippe helfen sie nicht!',
          'Fieber ist oft ein hilfreicher Trick deines Körpers, weil viele Keime bei Wärme langsamer wachsen.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Eine einzige aktivierte Abwehrzelle kann innerhalb weniger Tage tausende Kopien von sich selbst bilden, um dich wieder gesund zu machen!',
        vocabulary: [
          { term: 'Fresszellen', explanation: 'Weiße Blutkörperchen (Makrophagen & Neutrophile), die Bakterien umschließen und verdauen.' },
          { term: 'Killerzellen', explanation: 'Spezialisierte Abwehrzellen, die virusbefallene Körperzellen gezielt abschalten.' }
        ],
        quiz: {
          question: 'Warum braucht dein Körper gegen Viren andere Abwehr-Helfer als gegen Bakterien?',
          options: ['Weil Viren sich in den Körperzellen verstecken', 'Weil Viren aus Zucker bestehen', 'Weil Bakterien nur in den Haaren leben', 'Weil Viren größer sind als Zellen'],
          correctIndex: 0,
          explanation: 'Viren vermehren sich im Inneren von Körperzellen, wo Fresszellen sie nicht direkt packen können.'
        }
      },
      matura: {
        tagline: 'Vergleich der extrazellulären bakteriellen Abwehr mit der intrazellulären antiviralen Immunantwort.',
        summary:
          'Bakterien vermehren sich überwiegend extrazellulär und werden primär durch Phagozytose (Neutrophile, Makrophagen), das Komplementsystem und opsonisierende Antikörper bekämpft. Viren sind obligat intrazelluläre Parasiten – gegen sie dominieren Interferone, NK-Zellen und zytotoxische CD8⁺-T-Zellen.',
        howItWorks:
          'Bakterienaktivierung: PAMPs → PRR-Signal → Komplementspaltung (C3b-Opsonisierung, MAC-Pore) & Neutrophilen-Rekrutierung; später präsentiert MHC-II bakterielle Antigene an CD4⁺-T-Helferzellen → B-Zell-Antikörper. Virusabwehr: Typ-I-Interferone (α/β) versetzen Nachbarzellen in einen antiviralen Zustand; NK-Zellen erkennen fehlendes MHC-I; zytotoxische CD8⁺-T-Zellen erkennen Viruspeptide auf MHC-I und induzieren Apoptose (Perforin/Granzyme).',
        keyProcesses: [
          { title: 'Bakteriell (extrazellulär)', description: 'Neutrophile Granulozyten, Makrophagen, Komplementkaskade (C3b/MAC) & opsonisierende/neutralisierende Antikörper (IgM/IgG/IgA).' },
          { title: 'Viral (intrazellulär)', description: 'Interferon-α/β-Warnkaskade, NK-Zellen (unspezifisch), MHC-I-Präsentation → zytotoxische CD8⁺-T-Zellen + neutralisierende Antikörper gegen freie Virionen.' },
          { title: 'Adaptives Gedächtnis', description: 'Langlebige Plasmazellen, B- und T-Gedächtniszellen verkürzen die Reaktionszeit bei Zweitkontakt drastisch.' }
        ],
        facts: [
          'Bakterielle Infekte führen im Blutbild häufig zu einer Neutrophilie (Linksverschiebung), virale eher zu einer Lymphozytose.',
          'Neutralisierende Antikörper blockieren die Bindungsstelle freier Viren, noch bevor diese eine Wirtszelle betreten können.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Wichtige Trennung der MHC-Wege: Extrazelluläre Antigene (z. B. Bakterien) werden auf MHC-II an CD4⁺-T-Helferzellen gezeigt; intrazelluläre Antigene (z. B. Viren) auf MHC-I an CD8⁺-T-Killerzellen.',
        vocabulary: [
          { term: 'Opsonisierung', explanation: 'Markierung von Bakterien mit C3b oder Antikörpern zur leichteren Phagozytose.' },
          { term: 'Interferone (IFN-α/β)', explanation: 'Botenstoffe virusbefallener Zellen, die Nachbarzellen warnen und die Virusreplikation hemmen.' }
        ],
        quiz: {
          question: 'Über welches Molekül präsentieren virusbefallene Körperzellen Virusbruchstücke an zytotoxische CD8⁺-T-Zellen?',
          options: ['MHC-I', 'Insulinrezeptor', 'Hämoglobin', 'Albumin'],
          correctIndex: 0,
          explanation: 'Alle kernhaltigen Körperzellen präsentieren intrazelluläre Peptide auf MHC-I-Molekülen.'
        }
      },
      uni: {
        tagline: 'Differenzielle Immunpathologie: TH17/Komplement/Neutrophile (bakteriell) vs. IFN-I/NK/CTL-Achse (viral).',
        summary:
          'Die angeborene Erkennung differenziert über subzelluläre PRRs: Oberflächen-TLRs (TLR2/4/5) detektieren bakterielle Lipopeptide, LPS und Flagellin; endosomale TLRs (TLR3/7/8/9) sowie zytosolische Sensoren (RIG-I, MDA5, cGAS-STING) erkennen virale Nukleinsäuren (dsRNA, ssRNA, dsDNA).',
        howItWorks:
          'Extrazelluläre Bakterien: Komplementaktivierung (alternativ/Lektin/klassisch) → C3a/C5a (Anaphylatoxine), C3b (Opsonin via CR1), C5b–C9 (MAC); Neutrophile nutzen NADPH-Oxidase (respiratorischer Burst), Myeloperoxidase und NETs; IL-1/IL-6/TNF-α/CXCL8 steuern Entzündung; TH17/TH2/Tfh unterstützen Phagozytose & IgG/IgA-Klassenwechsel. Viren: IRF3/7 → IFN-α/β → JAK-STAT → ISGs (PKR, OAS/RNase L, Mx); fehlendes MHC-I („Missing-self“) aktiviert NK-Zellen; MHC-I-restringierte CD8⁺-CTLs lysieren Zielzellen via Perforin/Granzym B und FasL/Fas; IFN-γ (TH1) potenziert antivirale Immunität.',
        keyProcesses: [
          { title: 'Bakterielle Abwehrkaskade', description: 'TLR2/4 → NF-κB → CXCL8 → Neutrophilen-Extravasation (Selektine/Integrine) + C3b-Opsonisierung + Phagozytose & NETosis + IgG/IgA-Antikörper.' },
          { title: 'Antivirale Abwehrkaskade', description: 'RIG-I/cGAS-STING → IFN-α/β (PKR/RNase L) → NK-Zellen (Missing-self) → Kreuzpräsentation (cDC1) → CD8⁺-CTL-Apoptoseinduktion + neutralisierende Ig.' },
          { title: 'Klinische Abgrenzung', description: 'Typisch bakteriell: CRP/Procalcitonin stark↑, Neutrophilie, eitriges Exsudat; typisch viral: CRP moderat, Lymphozytose, Interferon-Signatur.' }
        ],
        facts: [
          'Intrazelluläre Bakterien (z. B. Mykobakterien) erfordern ebenfalls eine TH1/IFN-γ-Antwort zur Makrophagenaktivierung (Granulombildung).',
          'Die Immunevasion von Viren umfasst u. a. Herunterregulation von MHC-I (Herpesviren), antigene Drift/Shift (Influenza) und Interferon-Antagonisten.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein Defekt der NADPH-Oxidase (septische Granulomatose) führt zu schweren bakteriellen/mykotischen Infektionen; Perforin-/MHC-I-Defekte prädisponieren zu lebensbedrohlichen Virusinfektionen.',
        vocabulary: [
          { term: 'cGAS-STING / RIG-I', explanation: 'Zytosolische Mustererkennungsrezeptoren für virale DNA bzw. RNA zur Induktion von Typ-I-Interferonen.' },
          { term: 'NETosis', explanation: 'Freisetzung extrazellulärer Chromatin-Netze mit antimikrobiellen Peptiden durch Neutrophile.' },
          { term: 'Missing-self-Hypothese', explanation: 'Aktivierung von NK-Zellen, wenn virusbefallene oder Tumorzellen MHC-I herunterregulieren.' }
        ],
        quiz: {
          question: 'Welcher Signalweg wird in Wirtszellen typischerweise durch virale RNA im Zytosol aktiviert, um Typ-I-Interferone zu bilden?',
          options: ['RIG-I / MDA5 → IRF3/7 → IFN-α/β', 'RAAS-Kaskade', 'Harnstoffzyklus', 'β-Oxidation'],
          correctIndex: 0,
          explanation: 'RIG-I und MDA5 erkennen virale RNA-Strukturen im Zytosol und induzieren über MAVS und IRF3/7 die Synthese von IFN-α/β.'
        }
      }
    }
  }
];
