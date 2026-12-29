import type { KnowledgeLevel } from '../../types/anatomy';

export interface MedicalPartMeta {
  label: string;
  latin: string;
  color?: string;
  opacity?: number;
  roughness?: number;
  clearcoat?: number;
  /** Aufbau & Lage */
  structure: Record<KnowledgeLevel, string>;
  /** Konkrete Funktion */
  func: Record<KnowledgeLevel, string>;
  /** Klinischer / Physiologischer Hinweis */
  clinical: Record<KnowledgeLevel, string>;
  /** Concise combined summary */
  desc: Record<KnowledgeLevel, string>;
}

interface RichPartDef {
  label: string;
  latin: string;
  color?: string;
  opacity?: number;
  clearcoat?: number;
  /** [Einstieg, Vertieft, Fachwissen] for Aufbau & Lage */
  aufbau: [string, string, string];
  /** [Einstieg, Vertieft, Fachwissen] for Funktion */
  funktion: [string, string, string];
  /** [Einstieg, Vertieft, Fachwissen] for Klinischer / Physiologischer Hinweis */
  hinweis: [string, string, string];
}

function mkRich(
  label: string,
  latin: string,
  aufbau: [string, string, string],
  funktion: [string, string, string],
  hinweis: [string, string, string],
  extra?: { color?: string; opacity?: number; clearcoat?: number }
): RichPartDef {
  return { label, latin, aufbau, funktion, hinweis, ...extra };
}

function toRecord(t: [string, string, string]): Record<KnowledgeLevel, string> {
  return { grundschule: t[0], matura: t[1], uni: t[2] };
}

/** Rich German + Latin structured anatomical metadata for BodyParts3D & Z-Anatomy scan parts */
const PART_DICTIONARY: Record<string, RichPartDef> = {
  // === BRAIN (brain.glb) ===
  'left-frontal': mkRich(
    'Stirnlappen (links)',
    'Lobus frontalis sinister',
    ['Liegt ganz vorne links direkt hinter deiner Stirn.', 'Vorderster Großhirnlappen vor dem Sulcus centralis mit Gyrus praecentralis und Broca-Areal.', 'Telencephaler Frontallappen links: M1 (BA 4), prämotorischer Cortex (BA 6), präfrontaler Cortex & BA 44/45.'],
    ['Plant Ideen, steuert bewusste Bewegungen der rechten Körperseite und formt gesprochene Wörter.', 'Exekutive Handlungsplanung, Willkürmotorik der rechten Körperhälfte und motorische Sprachbildung.', 'Kontralaterale Willkürmotorik über Pyramidenbahn (Lamina V Betz-Zellen) und expressive Sprachprogrammierung.'],
    ['Bei den meisten Menschen sitzt das aktive Sprach-Motorik-Zentrum genau hier links.', 'Schädigungen des Broca-Areals führen zu stockender Sprache bei gutem Sprachverständnis.', 'Läsion im linken Frontallappen: Broca-Aphasie, kontralaterale spastische Hemiparese oder Dysexekutivsyndrom.'],
    { color: '#e5989b' }
  ),
  'right-frontal': mkRich(
    'Stirnlappen (rechts)',
    'Lobus frontalis dexter',
    ['Liegt vorne rechts hinter der Stirn, symmetrisch zum linken Stirnlappen.', 'Vorderster Lappen der rechten Hemisphäre bis zur Zentralfurche (Sulcus centralis).', 'Rechter Frontallappen mit M1, supplementär-motorischem Areal (SMA) und orbitofrontalem Cortex.'],
    ['Steuert Bewegungen deiner linken Hand und hilft beim Planen, Konzentrieren und Gefühle einschätzen.', 'Kontralaterale Willkürmotorik (links), Aufmerksamkeitslenkung und Sprachmelodie (Prosodie).', 'Steuerung linksseitiger Motorik, sozial-emotionaler Impulskontrolle und affektiver Prosodie.'],
    ['Arbeitet über den Balken millisekundenschnell mit der linken Seite zusammen.', 'Spielt eine Schlüsselrolle für soziales Verhalten und Impulskontrolle.', 'Orbitofrontale Läsionen führen klinisch zu Wesensveränderung und Enthemmung (Frontalhirnsyndrom).'],
    { color: '#df8c90' }
  ),
  'left-parietal': mkRich(
    'Scheitellappen (links)',
    'Lobus parietalis sinister',
    ['Liegt oben seitlich links am Schädeldach direkt hinter dem Stirnlappen.', 'Hinter dem Sulcus centralis gelegen; umfasst den Gyrus postcentralis sowie oberen/unteren Scheitellappen.', 'S1 (BA 3a/3b/1/2), posteriorer Parietalcortex (BA 5/7) sowie Gyrus angularis & supramarginalis (BA 39/40).'],
    ['Spürt Berührung, Druck, Wärme und Schmerz rechts am Körper und hilft beim Lesen und Rechnen.', 'Somatosensorische Verarbeitung rechts sowie Integration von Sprache, Zahlen und feinen Handgriffen.', 'Somatotope Projektion (Homunkulus) der rechten Körperhälfte; multisensorische Praxie-Integration.'],
    ['Lippen und Fingerspitzen nehmen hier besonders viel Platz ein, weil sie extrem feinfühlig sind!', 'Ausfälle stören das gezielte Hantieren mit Werkzeugen (Apraxie).', 'Läsion im linken Gyrus angularis kann ein Gerstmann-Syndrom (Akalkulie, Agraphie, Rechts-Links-Störung) auslösen.'],
    { color: '#f2cc8f' }
  ),
  'right-parietal': mkRich(
    'Scheitellappen (rechts)',
    'Lobus parietalis dexter',
    ['Liegt oben rechts unter dem Scheitelbein hinter der Zentralfurche.', 'Rechte Scheitelregion zwischen Stirn-, Schläfen- und Hinterhauptslappen.', 'Rechter S1-Cortex und dominant räumlich-visueller parietaler Assoziationscortex.'],
    ['Sagt dir ohne Hinsehen, wo deine Arme liegen, und hilft beim Orientieren im Raum.', 'Verarbeitet Tastsinn links sowie räumliche Aufmerksamkeit für beide Gesichtsfeldhälften.', 'Räumlich-konstruktive Orientierung, Tiefenwahrnehmung und bilaterale Aufmerksamkeitssteuerung.'],
    ['Dank dieser Region fängst du Bälle sicher und findest dich auf Karten zurecht.', 'Ist bei den meisten Menschen dominant für räumliches Denken.', 'Rechts-parietale Infarkte verursachen klassischerweise einen linksseitigen Hemineglect.'],
    { color: '#e8bf7d' }
  ),
  'left-temporal': mkRich(
    'Schläfenlappen (links)',
    'Lobus temporalis sinister',
    ['Liegt seitlich links hinter der Schläfe und knapp oberhalb des Ohrs.', 'Unterhalb der Sylvius-Furche (Sulcus lateralis) mit Hörrinde und Wernicke-Sprachregion.', 'Gyri temporales sup./med./inf., Heschl-Querwindungen (BA 41/42) und Wernicke-Areal (BA 22).'],
    ['Entschlüsselt gehörte Wörter, versteht ganze Sätze und speichert sprachliches Wissen.', 'Primäre Hörverarbeitung, Sprachverständnis und semantisches Gedächtnis.', 'Auditive Tonotopie und rezeptive Sprachverarbeitung im dorsalen/ventralen Sprachnetzwerk.'],
    ['Erkennt blitzschnell feinste Unterschiede zwischen ähnlich klingenden Lauten.', 'Störungen im Wernicke-Areal lassen Sprache flüssig klingen, aber ohne passenden Sinn.', 'Wernicke-Aphasie entsteht bei Infarkt im posterioren Versorgungsgebiet der linken A. cerebri media.'],
    { color: '#90be6d' }
  ),
  'right-temporal': mkRich(
    'Schläfenlappen (rechts)',
    'Lobus temporalis dexter',
    ['Liegt seitlich rechts hinter der Schläfe unterhalb der großen seitlichen Hirnfurche.', 'Rechter Schläfenlappen mit primärer Hörrinde und Gesichtserkennungsregion an der Unterseite.', 'Rechter auditorischer Cortex (A1), Sulcus temporalis superior & Gyrus fusiformis (FFA).'],
    ['Erkennt Musik, Melodien, Stimmlagen und bekannte Gesichter in Sekundenbruchteilen.', 'Verarbeitet Klangfarbe, Rhythmus, emotionale Stimmlage und visuelle Objekt-/Gesichtserkennung.', 'Spezialisiert auf spektrale Musikverarbeitung, affektive Prosodie und Gesichtsverarbeitung.'],
    ['Deshalb kannst du vertraute Freunde schon an einem kurzen „Hallo“ am Telefon erkennen!', 'Hilft einzuschätzen, ob jemand fröhlich, erstaunt oder verärgert spricht.', 'Bilaterale oder rechtsseitige Läsionen des Gyrus fusiformis führen zu Prosopagnosie („Gesichtsblindheit“).'],
    { color: '#7fb05b' }
  ),
  'left-occipital': mkRich(
    'Hinterhauptslappen (links)',
    'Lobus occipitalis sinister',
    ['Liegt ganz hinten links am Hinterkopf oberhalb des Kleinhirns.', 'Hinterster Großhirnlappen beidseits des Sulcus calcarinus.', 'Primäre Sehrinde V1 (BA 17, Cortex striatus mit Gennari-Streifen) & extrastriäre Areale V2–V5.'],
    ['Setzt die Lichtsignale aus den Augen zu scharfen Bildern der rechten Sichthälfte zusammen!', 'Analysiert Kanten, Farben, Kontraste und Bewegungen im rechten Gesichtsfeld.', 'Retinotope Verarbeitung der rechten Gesichtsfeldhälfte beider Augen über die Sehstrahlung.'],
    ['Deshalb „sieht“ man bei einem Stoß auf den Hinterkopf kurz Lichtblitze!', 'Die Makula (schärfstes Sehen) beansprucht fast die Hälfte der gesamten Sehrinde.', 'Einseitiger V1-Infarkt (A. cerebri posterior) verursacht eine kontralaterale homonyme Hemianopsie.'],
    { color: '#72b5e8' }
  ),
  'right-occipital': mkRich(
    'Hinterhauptslappen (rechts)',
    'Lobus occipitalis dexter',
    ['Liegt hinten rechts am Hinterkopf direkt über dem Kleinhirnzelt.', 'Hinterhauptspol rechts mit primärer und sekundärer Sehrinde.', 'Rechter Cortex striatus (BA 17) und sekundäre visuelle Assoziationsareale (BA 18/19).'],
    ['Erzeugt klare Bilder von allem, was sich links in deinem Blickfeld bewegt.', 'Verarbeitet Form, Farbe, Tiefe und Bewegung aus der linken Gesichtsfeldhälfte.', 'Retinotope Projektion des linken Halbfeldes mit Weiterleitung in dorsalen und ventralen Strom.'],
    ['Beide Hinterhauptslappen verschmelzen ihre Teilbilder nahtlos zu einem 3D-Gesamtbild.', 'Die Sehbahn kreuzt am Chiasma opticum nur teilweise, sodass räumliches Sehen entsteht.', 'Zentrale Sehstörungen treten trotz völlig gesunder Augen auf, wenn V1 geschädigt ist.'],
    { color: '#5fa4db' }
  ),
  'left-hippocampus': mkRich(
    'Hippocampus (links)',
    'Hippocampus sinister',
    ['Ein gebogenes, seepferdchenförmiges Zentrum tief im Inneren des linken Schläfenlappens.', 'Liegt im medialen Temporallappen am Boden des Unterhorns des linken Seitenventrikels.', 'Dreischichtiger Archicortex (CA1–CA3, Gyrus dentatus, Subiculum) im limbischen Papez-Kreis.'],
    ['Speichert neue Wörter, Vokabeln und Erlebnisse vom Kurzzeit- ins Langzeitgedächtnis!', 'Zentrale Schaltstelle für das deklarative (bewusste, sprachliche) Gedächtnis.', 'Synaptische Langzeitpotenzierung (LTP, NMDA-Rezeptor-vermittelt) zur Konsolidierung neuer Inhalte.'],
    ['Im Schlaf spielt der Hippocampus Gelerntes erneut ab und verankert es dauerhaft!', 'Guter Schlaf nach dem Lernen verbessert die Gedächtnisspeicherung messbar.', 'Früher Funktionsverlust im Hippocampus ist ein Leitmerkmal der Alzheimer-Demenz.'],
    { color: '#f472b6' }
  ),
  'right-hippocampus': mkRich(
    'Hippocampus (rechts)',
    'Hippocampus dexter',
    ['Liegt tief im Inneren des rechten Schläfenlappens spiegelbildlich zur linken Seite.', 'Bogenförmige Struktur im medialen Temporallappen in enger Verbindung zur Amygdala.', 'Rechte Hippocampusformation (CA1–CA3, Gyrus dentatus) mit Efferenzen über den Fornix.'],
    ['Erstellt innere Landkarten, damit du dir Wege, Räume und Orte leicht merkst!', 'Spezialisiert auf räumliche Navigation (Ortszellen) und visuell-räumliche Erinnerungen.', 'Kognitive Raumkarten über Place Cells und entorhinale Grid Cells; Gedächtniskonsolidierung.'],
    ['Menschen, die täglich viele Stadtrouten navigieren, trainieren diesen Bereich besonders stark.', 'Die enge Verbindung zur Amygdala erklärt, warum emotionale Erlebnisse so gut haften bleiben.', 'CA1-Pyramidenzellen („Sommer-Sektor“) reagieren besonders empfindlich auf Sauerstoffmangel.'],
    { color: '#ec4899' }
  ),
  cerebellum: mkRich(
    'Kleinhirn',
    'Cerebellum',
    ['Sitzt hinten unten unter den Hinterhauptslappen, fein gefaltet in zwei Hälften und Mittelteil.', 'Zwei Kleinhirnhemisphären und zentraler Wurm (Vermis) in der hinteren Schädelgrube.', 'Dreischichtige Rinde (Str. moleculare, purkinjense, granulosum) mit tiefen Kleinhirnkernen.'],
    ['Hält dich perfekt im Gleichgewicht und macht Bewegungen beim Sport und Schreiben flüssig!', 'Koordiniert Feinmotorik, Muskelspannung und vergleicht geplante mit echter Bewegung in Echtzeit.', 'Soll-Ist-Abgleich über Moos-/Kletterfasern; hemmende GABAerge Purkinje-Zellen modulieren Motorkerne.'],
    ['Obwohl es nur ~10 % des Gehirnvolumens ausmacht, enthält es über die Hälfte aller Nervenzellen!', 'Einmal gelernte Abläufe wie Radfahren werden hier hochautomatisch abgespeichert.', 'Kleinhirnläsionen führen zur Ataxie (Gangunsicherheit, Intentionstremor, skandierende Sprache).'],
    { color: '#c47e74' }
  ),
  midbrain: mkRich(
    'Mittelhirn',
    'Mesencephalon',
    ['Bildet das oberste Stück des Hirnstamms genau zwischen Zwischenhirn und Brücke.', 'Enthält Hirnschenkel vorne, Vierhügelplatte hinten und die dunkle Substantia nigra.', 'Tectum (Colliculi sup./inf.), Tegmentum (Nucleus ruber, Substantia nigra, PAG) & Crura cerebri.'],
    ['Steuert blitzschnelle Augenbewegungen, Pupillenreflexe und deine allgemeine Wachheit.', 'Umschaltstation für optische und akustische Reflexe sowie Dopamin-Steuerung der Motorik.', 'Ursprung der Nn. III & IV; nigrostriatale Dopaminbahn und absteigende Schmerzhemmung (PAG).'],
    ['Wenn plötzlich ein Geräusch knallt, dreht das Mittelhirn blitzschnell deinen Blick dorthin.', 'Die Substantia nigra produziert den wichtigen Bewegungs-Botenstoff Dopamin.', 'Degeneration dopaminerger Neurone in der Substantia nigra führt zum Morbus Parkinson.'],
    { color: '#d4a398' }
  ),
  pons: mkRich(
    'Brücke (Pons)',
    'Pons',
    ['Die markante Vorwölbung mitten im Hirnstamm direkt vor dem Kleinhirn.', 'Liegt zwischen Mittelhirn und verlängertem Mark; querverlaufende Faserzüge zum Kleinhirn.', 'Pars basilaris (Nuclei pontis, Fibrae pontocerebellares) & Tegmentum pontis (Hirnnervenkerne V–VIII).'],
    ['Verbindet Großhirn und Kleinhirn wie eine Autobahnbrücke und stimmt den Atemrhythmus mit ab.', 'Leitet Bewegungsbefehle ans Kleinhirn weiter und reguliert Schlafphasen sowie Gesichtssensorik.', 'Relais der kortikopontozerebellären Bahn, pontine Atemzentren und Ursprung von N. V, VI, VII & VIII.'],
    ['Hier entspringen wichtige Nerven für dein Gesicht, Kauen, Hören und Gleichgewicht.', 'Steuert unter anderem den Übergang in den Traumschlaf (REM-Schlaf).', 'Brückenläsionen betreffen oft gleichzeitig Gesichtsmotorik und absteigende Körperbahnen.'],
    { color: '#cbbba9' }
  ),
  medulla: mkRich(
    'Verlängertes Mark',
    'Medulla oblongata',
    ['Unterster Abschnitt des Hirnstamms – geht am Hinterhauptsloch direkt ins Rückenmark über.', 'Liegt kaudal der Brücke; trägt vorne die Pyramiden und seitlich die Oliven.', 'Myelencephalon mit Decussatio pyramidum, Formatio reticularis, Nucleus tractus solitarii & Nn. IX–XII.'],
    ['Dein lebenswichtiger Autopilot für Atmung, Herzschlag, Blutdruck, Husten und Schlucken!', 'Steuert autonome Vitalfunktionen und kreuzt ~80–90 % der motorischen Nervenbahnen zur Gegenseite.', 'Prä-Bötzinger-Komplex (Atemrhythmus), Barorezeptorreflex (Kreislauf) und Pyramidenkreuzung.'],
    ['Weil sich die Bahnen hier kreuzen, steuert deine linke Gehirnhälfte die rechte Hand!', 'Arbeitet auch im Tiefschlaf absolut zuverlässig weiter.', 'Schädigungen der Medulla sind wegen des Atem- und Kreislaufzentrums unmittelbar lebensbedrohlich.'],
    { color: '#bda996' }
  ),
  'ventricles-group': mkRich(
    'Hirnkammern (Ventrikelsystem)',
    'Ventriculi cerebri (Liquorraum)',
    ['Vier miteinander verbundene Hohlräume tief im Inneren beider Großhirnhälften und des Hirnstamms.', 'Beide Seitenventrikel, 3. Ventrikel, Aquaeductus mesencephali und 4. Ventrikel vor dem Kleinhirn.', 'Ependym-ausgekleidete innere Liquorräume mit Plexus choroideus und Aperturae zum Subarachnoidalraum.'],
    ['Produzieren klares Hirnwasser (Liquor), in dem das Gehirn fast schwerelos und stoßgeschützt schwimmt!', 'Bilden täglich ~500 mL Liquor zur mechanischen Polsterung und zum Abtransport von Stoffwechselresten.', 'Auftrieb reduziert das effektive Gehirngewicht von ~1.400 g auf ~50 g; glymphatische Clearance.'],
    ['Durch den Auftrieb drückt das schwere Gehirn nicht auf empfindliche Nerven an der Schädelbasis.', 'Das Hirnwasser wird etwa dreimal täglich vollständig erneuert.', 'Abflussstörungen (z. B. Aquäduktstenose) führen zu einem Druckanstieg (Hydrozephalus).'],
    { color: '#38bdf8', opacity: 0.78 }
  ),

  // === HEART (heart.glb) ===
  'right-atrium': mkRich(
    'Rechter Vorhof',
    'Atrium dextrum',
    ['Bildet die rechte obere Ecke des Herzens; hier münden obere und untere Hohlvene.', 'Dünnwandige Sammelkammer mit Herzohr und dem elektrischen Taktgeber in der oberen Wand.', 'Sinus venarum cavarum, Mm. pectinati, Crista terminalis, Fossa ovalis & Sinusknoten (Keith-Flack).'],
    ['Sammelt sauerstoffarmes Blut aus dem ganzen Körper und gibt den Takt für jeden Herzschlag vor!', 'Leitet venöses Blut über die Trikuspidalklappe in die rechte Kammer; Sinusknoten startet Erregung.', 'Spontandepolarisation (~60–80/min) im Sinusknoten; Dehnung setzt blutdrucksenkendes ANP frei.'],
    ['Der Sinusknoten arbeitet wie ein natürliches Metronom und passt den Puls sofort an Sport an.', 'Bei Dehnung schüttet der Vorhof ein Hormon (ANP) aus, das die Nieren Salz ausscheiden lässt.', 'Vorhofflimmern entsteht oft an den Venenmündungen und stört die geordnete Vorhofkontraktion.'],
    { color: '#2563eb', clearcoat: 0.35 }
  ),
  'left-atrium': mkRich(
    'Linker Vorhof',
    'Atrium sinistrum',
    ['Liegt oben hinten am Herzen direkt vor der Speiseröhre; empfängt 4 Lungenvenen.', 'Glattwandige obere Kammer der linken Herzhälfte mit kleinem linken Herzohr.', 'Bildet die dorsale Herzbasis; Mündung der 4 Vv. pulmonales, Übergang über Valva mitralis.'],
    ['Nimmt frisch mit Sauerstoff beladenes Blut aus beiden Lungenflügeln auf und füllt die linke Kammer.', 'Reservoir und aktive Restfüllpumpe (~20 % Füllungsbeitrag) für den linken Ventrikel.', 'Niederdruck-Empfangskammer (~6–12 mmHg), eng gekoppelt an Lungenvenendruck und Mitralfluss.'],
    ['Weil der linke Vorhof direkt vor der Speiseröhre liegt, können Ärzte ihn von innen schallen (TEE).', 'Die 4 Lungenvenen transportieren ausnahmsweise sauerstoffreiches Blut in Venen!', 'Vergrößerung bei Mitralklappenfehlern begünstigt Thromben im linken Herzohr bei Vorhofflimmern.'],
    { color: '#dc2626', clearcoat: 0.35 }
  ),
  'right-ventricle': mkRich(
    'Rechte Herzkammer',
    'Ventriculus dexter',
    ['Liegt vorne rechts am Herzen direkt hinter dem Brustbein und umschließt die linke Kammer halbmondförmig.', 'Dünnere Muskelwand (~3–4 mm) mit Trikuspidal-Einlass und Pulmonalklappen-Auslass.', 'Sichelförmiger Querschnitt, Trabeculae carneae, Moderatorband (Trabecula septomarginalis) & Conus arteriosus.'],
    ['Pumpt das sauerstoffarme Blut sanft und mit niedrigem Druck direkt nebenan in die Lunge!', 'Baut ~25 mmHg systolischen Druck für den kurzen, widerstandsarmen Lungenkreislauf auf.', 'Niederdruckpumpe (~25/4 mmHg) mit gleichem Schlagvolumen (~70 mL) wie der linke Ventrikel.'],
    ['Braucht viel weniger Muskelkraft als links, weil die Lunge direkt neben dem Herzen liegt.', 'Beide Kammern müssen trotzdem pro Schlag exakt dieselbe Blutmenge auswerfen!', 'Chronischer Lungenhochdruck (Cor pulmonale) führt zu Hypertrophie und Rechtsherzbelastung.'],
    { color: '#1d4ed8', clearcoat: 0.38 }
  ),
  'left-ventricle': mkRich(
    'Linke Herzkammer',
    'Ventriculus sinister',
    ['Bildet die kräftige linke Seite und die Herzspitze (Apex) mit extrem dicker Muskelwand.', 'Rund dreimal dickere Muskelwand (10–14 mm) als rechts mit kegelförmigem Innenraum.', 'Konzentrische Myokardarchitektur, 2 kräftige Papillarmuskeln, Sehnenfäden & Aorten-Ausstrombahn.'],
    ['Die stärkste Pumpe im Körper – drückt frisches Blut mit Kraft bis in Kopf, Hände und Zehen!', 'Erzeugt ~120 mmHg Druck und wirft pro Schlag ~70 mL Blut in die Aorta aus.', 'Hochdruckpumpe (120/8 mmHg), Ejektionsfraktion (EF) 55–70 %, Frank-Starling-Mechanismus.'],
    ['Du spürst ihren kräftigen Schlag links unter der Brustwarze als Herzspitzenstoß!', 'Ausdauertraining macht die Kammer geräumiger, sodass der Ruhepuls sinken kann.', 'Dauerhafter Bluthochdruck führt zur linksventrikulären Hypertrophie (Wandverdickung).'],
    { color: '#991b1b', clearcoat: 0.42 }
  ),
  'ventricular-wall': mkRich(
    'Herzmuskelwand & Scheidewand',
    'Myocardium & Septum interventriculare',
    ['Die kräftige mittlere Muskelschicht bildet die Außenwände und die feste Trennwand zwischen beiden Kammern.', 'Spiralig verflochtene Herzmuskelzellen plus muskulär-membranöse Kammerscheidewand.', 'Quergestreiftes Arbeitsmyokard (Glanzstreifen/Gap Junctions) & Septum mit His-Tawara-Schenkeln.'],
    ['Zieht sich rhythmisch zusammen und trennt frisches rotes von verbrauchtem blauem Blut sauber!', 'Erzeugt die Pumpkraft der Systole und leitet die elektrische Erregung blitzschnell bis zur Herzspitze.', 'Funktionelles Synzytium mit Ca²⁺-induzierter Ca²⁺-Freisetzung; Tawara-Schenkel im Septum.'],
    ['Herzmuskelzellen ermüden niemals – sie schlagen über 100.000-mal jeden einzelnen Tag!', 'Über winzige Poren (Gap Junctions) schlagen Millionen Zellen perfekt synchron.', 'Eine Unterbrechung der Blutversorgung führt zum Herzinfarkt (Myokardnekrose).'],
    { color: '#a8222d', clearcoat: 0.38 }
  ),
  'ascending-aorta': mkRich(
    'Aufsteigende Aorta',
    'Aorta ascendens',
    ['Erster Abschnitt der Hauptschlagader direkt oberhalb der Aortenklappe mitten über dem Herzen.', 'Ca. 5 cm langes, elastisches Anfangsrohr mit drei kleinen Aussackungen an der Klappenbasis.', 'Bulbus aortae (Sinus Valsalvae) mit Abgängen der rechten und linken Koronararterie.'],
    ['Fängt die volle Druckwelle jedes Herzschlags elastisch auf und speist sofort die Herzkranzgefäße.', 'Elastische Wand dehnt sich in der Systole und treibt das Blut in der Diastole gleichmäßig weiter.', 'Windkesselfunktion wandelt pulsatilen Auswurf in kontinuierlichen peripheren Fluss um.'],
    ['Unmittelbar hinter der Aortenklappe versorgt sich das Herz zuerst selbst mit frischem Blut!', 'Im Alter lässt die Elastizität nach, wodurch der obere Blutdruckwert (Systole) ansteigen kann.', 'Erweiterungen (Aneurysmen) oder Einrisse (Dissektion Typ A) sind kardiologische Notfälle.'],
    { color: '#ef4444', clearcoat: 0.48 }
  ),
  'aortic-arch': mkRich(
    'Aortenbogen',
    'Arcus aortae',
    ['Macht hoch oben am Herzen einen kräftigen Bogen nach hinten links über die Lungenarterie.', 'Entlässt oben drei große Hauptäste für Kopf, Gehirn und beide Arme.', 'Arcus aortae mit Truncus brachiocephalicus, A. carotis communis sinistra & A. subclavia sinistra.'],
    ['Verteilt sauerstoffreiches Blut gezielt nach oben ins Gehirn, in beide Arme und abwärts in den Körper.', 'Trägt Drucksensoren (Barorezeptoren), die dem Hirnstamm laufend den Blutdruck melden.', 'Barorezeptor-Afferenzen (N. X) regulieren kurzfristig Herzfrequenz und Gefäßwiderstand.'],
    ['Sein Bogen lenkt den starken Blutstrom verwirbelungsarm in Richtung Wirbelsäule um.', 'Dehnungsfühler in der Wand verhindern Blutdruck-Achterbahnen beim schnellen Aufstehen.', 'Aortenisthmusstenose bezeichnet eine angeborene Engstelle am Übergang zur Brustaorta.'],
    { color: '#dc2626', clearcoat: 0.48 }
  ),
  'pulmonary-trunk': mkRich(
    'Lungenarterie (Truncus pulmonalis)',
    'Truncus pulmonalis',
    ['Steigt vorne links aus der rechten Herzkammer auf und gabelt sich unter dem Aortenbogen.', 'Kurzer Hauptstamm (~5 cm), der sich in linke und rechte Lungenarterie verzweigt.', 'Beginnt an der Valva trunci pulmonalis; Bifurcatio trunci pulmonalis in Aa. pulmonales dex./sin.'],
    ['Transportiert das sauerstoffarme Blut aus der rechten Kammer direkt in beide Lungenflügel.', 'Leitet venöses Blut zum Gasaustausch an die Lungenbläschen (Niederdrucksystem ~15 mmHg).', 'Ausnahme-Regel: Arterie (vom Herzen weg), führt aber O₂-armes Blut (SO₂ ~75 %).'],
    ['Hier gilt: „Arterie“ bedeutet immer „vom Herzen weg“ – auch wenn das Blut noch keinen Sauerstoff hat!', 'Die Pulmonalklappe verhindert, dass Blut in der Ruhephase zurück in die rechte Kammer läuft.', 'Ein verschlepptes Blutgerinnsel aus Beinvenen kann hier eine Lungenembolie auslösen.'],
    { color: '#3b82f6', clearcoat: 0.42 }
  ),
  'superior-vena-cava': mkRich(
    'Obere Hohlvene',
    'Vena cava superior',
    ['Dicke blaue Sammelvene rechts neben der Aorta – mündet von oben in den rechten Vorhof.', 'Entsteht aus dem Zusammenfluss beider Kopf-Arm-Venen (Vv. brachiocephalicae).', 'Klappenloses zentrales Gefäß im oberen Mediastinum mit Einmündung der V. azygos.'],
    ['Bringt das gesamte verbrauchte Blut aus Kopf, Gehirn, Hals und beiden Armen zurück ins Herz.', 'Sichert den kontinuierlichen venösen Rückstrom der oberen Körperhälfte (ZVD ~2–8 mmHg).', 'Der zentrale Venendruck (ZVD) spiegelt Volumenstatus und Rechtsherzfüllung wider.'],
    ['Beim Einatmen entsteht Unterdruck im Brustkorb, der das Blut hier aktiv zum Herzen saugt!', 'Ärzte nutzen diese große Vene auf Intensivstationen für zentrale Venenkatheter (ZVK).', 'Kompression im Mediastinum führt zur oberen Einflussstauung (Vena-cava-superior-Syndrom).'],
    { color: '#1e40af', clearcoat: 0.38 }
  ),
  'left-coronary': mkRich(
    'Linke Herzkranzarterie',
    'Arteria coronaria sinistra (LCA)',
    ['Zweigt links aus der Aortenwurzel ab und überzieht Vorderwand und linke Herzseite wie ein Geäst.', 'Kurzer Hauptstamm teilt sich in vorderen Ast (RIVA/LAD) und Kranzast (RCX).', 'LCA (Hauptstamm → RIVA/LAD & RCX) versorgt Vorderwand, vordere 2/3 des Septums & linke Kammer.'],
    ['Versorgt die extrem arbeitende linke Herzkammer ununterbrochen mit Sauerstoff und Nährstoffen!', 'Deckt den Hauptteil des enormen Sauerstoffbedarfs der linken Kammerwand.', 'Funktionelle Endarterie; Durchblutung erfolgt wegen des hohen Wanddrucks vorwiegend in der Diastole!'],
    ['Die Herzkranzgefäße füllen sich vor allem dann, wenn sich der Herzmuskel kurz entspannt!', 'Bei Sport weiten sie sich blitzschnell und steigern die Durchblutung bis ums Vierfache.', 'Ein Verschluss der RIVA verursacht einen großen Vorderwandinfarkt (lebenswichtige Akuttherapie).'],
    { color: '#fb7185', clearcoat: 0.5 }
  ),
  'right-coronary': mkRich(
    'Rechte Herzkranzarterie',
    'Arteria coronaria dextra (RCA)',
    ['Entspringt rechts aus der Aortenwurzel und zieht in der Furche zwischen rechtem Vorhof und Kammer nach hinten.', 'Verläuft im Sulcus coronarius dexter bis zur Herzhinterwand (Ramus interventricularis posterior).', 'RCA versorgt rechten Vorhof/Ventrikel, meist Sinus- & AV-Knoten sowie inferoposteriore Wand.'],
    ['Ernährt die rechte Herzseite, die Hinterwand und die wichtigen elektrischen Schrittmacher-Knoten!', 'Sichert die Energieversorgung von Sinusknoten (~60 %) und AV-Knoten (~85–90 %).', 'Autoregulierte Koronarperfusion; hohe Sauerstoffextraktion (~70 %) bereits in Ruhe.'],
    ['Fällt ihre Durchblutung aus, kann nicht nur Muskelgewebe leiden, sondern auch der Herzrhythmus stolpern.', 'Gesunde Ernährung und Bewegung halten die feinen Herzkranzgefäße elastisch und frei.', 'RCA-Verschluss führt typischerweise zum Hinterwandinfarkt, oft begleitet von AV-Blockierungen.'],
    { color: '#f43f5e', clearcoat: 0.5 }
  ),

  // === EAR (ear.glb) ===
  helix: mkRich('Ohrkrempe (Helix)', 'Helix auriculae', ['Geschwungener äußerer Knorpelrand deiner gesamten Ohrmuschel.', 'Besteht aus elastischem Knorpel, straff von dünner Haut überzogen.', 'Außenbogen des elastischen Ohrknorpels von Crus helicis bis Cauda helicis.'], ['Fängt Schallwellen von allen Seiten auf und lenkt sie ins Innere des Ohrs.', 'Erzeugt feine Klangfärbungen, anhand derer dein Gehirn erkennt, ob ein Ton von oben oder hinten kommt.', 'Prägt die richtungsabhängige Außenohr-Transferfunktion (HRTF) für vertikale Schalllokalisation.'], ['Jede Ohrmuschel ist so einzigartig wie ein Fingerabdruck!', 'Elastischer Knorpel biegt sich leicht und springt sofort in seine Form zurück.', 'Schlecht durchbluteter Knorpel reagiert empfindlich auf Erfrierungen und Infektionen (Perichondritis).'], { color: '#e6b898' }),
  antihelix: mkRich('Gegenleiste (Antihelix)', 'Antihelix', ['Die gebogene innere Knorpelwölbung parallel innerhalb der äußeren Ohrkrempe.', 'Teilt sich oben Y-förmig in zwei Schenkel und begrenzt die Ohrmuschelgrube.', 'Crura antihelicis & Fossa triangularis des elastischen Auricularknorpels.'], ['Bündelt eintreffende Schallwellen gezielt in den Gehörgang.', 'Verstärkt Frequenzen der menschlichen Sprache und unterstützt das Richtungshören.', 'Akustischer Reflektor im Außenohr-Relief für den Bereich 2–6 kHz.'], ['Ohne dieses Relief könnten wir vorn und hinten bei Geräuschen kaum unterscheiden.', 'Die Form der Antihelix bestimmt wesentlich, wie eng das Ohr am Kopf anliegt.', 'Eine flache Antihelix-Falte ist die häufigste anatomische Ursache für abstehende Ohren.'], { color: '#dfa987' }),
  'scapha-and-fossa': mkRich('Kahn- & Dreiecksgrube', 'Scapha & Fossa triangularis', ['Die längliche Mulde zwischen Helix und Antihelix sowie die kleine Dreiecksgrube oben.', 'Knorpelige Vertiefungen im oberen Relief der Ohrmuschel.', 'Reliefmulden des elastischen Ohrknorpels zwischen Helix und Crura antihelicis.'], ['Reflektieren feine Schall-Echos mit winziger Zeitverzögerung Richtung Gehörgang.', 'Liefern dem Gehirn spektrale Hinweise zur Höhenortung von Schallquellen.', 'Kammfilter-Resonanzen im Hochfrequenzbereich (>6 kHz) für Elevationsortung.'], ['Dein Gehirn wertet diese winzigen Klangfarben-Tricks völlig unbewusst aus!', 'Selbst mit geschlossenen Augen kannst du so Vögel über dir von Schritten neben dir trennen.', 'Blutergüsse in diesen Mulden (Othämatom) können bei fehlender Behandlung zu „Blumenkohlohren“ führen.'], { color: '#d89f7c' }),
  concha: mkRich('Ohrmuschelgrube (Concha)', 'Concha auriculae', ['Die tiefe, muschelförmige Schale genau vor dem Eingang deines Gehörgangs.', 'Trichterförmige Grube im Zentrum der Ohrmuschel vor dem Porus acusticus externus.', 'Cavitas & Cymba conchae; bildet akustisch einen offenen Viertelwellen-Resonator.'], ['Sammelt Schallwellen wie ein kleiner Megafon-Trichter und verstärkt sie!', 'Erhöht den Schalldruck besonders im Sprachbereich um ~4–5 kHz spürbar.', 'Passive akustische Verstärkung um +10 bis +15 dB zusammen mit dem Gehörgang.'], ['Wenn du die Hand hinter das Ohr hältst, vergrößerst du genau diesen Trichtereffekt!', 'Deshalb sitzen In-Ear-Kopfhörer genau in dieser ergonomischen Schale.', 'Entzündungen der Gehörgangshaut können schmerzhaft in die Concha ausstrahlen.'], { color: '#d49572' }),
  tragus: mkRich('Ohrdeckel (Tragus)', 'Tragus', ['Der kleine, feste Knorpelvorsprung direkt vorne am Eingang des Gehörgangs.', 'Elastischer Knorpelfortsatz ventral des äußeren Gehörgangseingangs.', 'Deckt den Porus acusticus externus teilweise ab; sensibel innerviert u. a. über N. V3.'], ['Schützt den empfindlichen Gehörgang vor Wind, Staub und Fremdkörpern.', 'Hilft Schall aus rückwärtigen Richtungen akustisch vom Direktschall abzugrenzen.', 'Schutzstruktur & akustische Blende für Vorne-Hinten-Differenzierung.'], ['Wenn du den Tragus leicht hineindrückst, kannst du dein Ohr blitzschnell zuhalten!', 'Feine Härchen am Eingang halten zusätzlich Staub und kleine Insekten fern.', 'Druckschmerz auf den Tragus („Tragusdruckschmerz“) ist ein typisches Zeichen einer Gehörgangsentzündung.'], { color: '#e0ae8e' }),
  lobule: mkRich('Ohrläppchen', 'Lobulus auriculae', ['Der weiche untere Abschluss der Ohrmuschel – ganz ohne Knorpel.', 'Besteht aus gut durchblutetem Binde- und Fettgewebe unter weicher Haut.', 'Knorpelfreies Subkutangewebe, reich an Kapillaren (Innervation N. auricularis magnus).'], ['Rundet die Ohrmuschel weich ab und speichert etwas Wärme.', 'Hat keine eigene Knorpelstütze und ist reich mit feinen Blutkapillaren durchzogen.', 'Klinisch häufig genutzt für kapilläre Blutgasanalysen (arterialisiertes Kapillarblut).'], ['Weil kein Knorpel darin steckt, fühlt sich das Ohrläppchen so angenehm weich an.', 'Im Alter wächst das Bindegewebe des Ohrläppchens langsam weiter.', 'Wegen guter Durchblutung heilen kleine Hautverletzungen dort meist rasch ab.'], { color: '#eabfa0' }),
  'back-of-auricle': mkRich('Ohrmuschel-Rückseite', 'Facies posterior auriculae', ['Die gewölbte Rückfläche der Ohrmuschel direkt hinter dem Ohr am Schläfenbein.', 'Wird durch kleine Bänder und feine Ohrmuskeln stabil am Schädel gehalten.', 'Eminentia conchae & Sulcus retroauricularis; Gefäßversorgung über A. auricularis posterior.'], ['Verankert die Ohrmuschel stabil am Kopf und führt Blutgefäße und Nerven ins Ohr.', 'Bietet die anatomische Schutzfalte hinter dem Ohr (Retroaurikularfalte).', 'Zugangsregion für mittel- und innenohrchirurgische Eingriffe (z. B. Cochlea-Implantat).'], ['Viele Tiere können ihre Ohrmuskeln noch gezielt drehen – beim Menschen sind sie nur noch winzige Reste!', 'Hier sitzen auch Brillenbügel und Hörgeräte sicher in der Falte.', 'Rötung und Schwellung hinter dem Ohr bei Mittelohrentzündung warnen vor einer Mastoiditis.'], { color: '#d9a484' }),
  'tympanic-membrane': mkRich('Trommelfell', 'Membrana tympanica', ['Eine hauchdünne (~0,1 mm), leicht schräg gespannte Haut am Ende des Gehörgangs.', 'Trennt Außen- und Mittelohr; in ihrer Mitte (Umbo) ist der Hammerstiel angewachsen.', 'Pars tensa (3-schichtig: Epidermis, Lamina propria, Mukosa) & Pars flaccida (Shrapnell-Membran).'], ['Zittert bei jeder ankommenden Schallwelle mit – genau wie ein echtes Trommelfell!', 'Wandelt Luftdruckschwankungen in mechanische Schwingungen der Gehörknöchelchenkette um.', 'Impedanzanpassung: ~55 mm² schwingende Fläche bündeln Energie auf die kleine Stapes-Fußplatte.'], ['Schon die winzigsten Töne bewegen das Trommelfell um weniger als den Durchmesser eines Atoms!', 'Darum niemals mit Wattestäbchen tief ins Ohr gehen – das Trommelfell ist extrem dünn.', 'Im Otoskop zeigt ein gesundes Trommelfell einen perlmuttgrauen Glanz mit dreieckigem Lichtreflex.'], { color: '#fbbf24', opacity: 0.85, clearcoat: 0.4 }),
  malleus: mkRich('Hammer', 'Malleus', ['Das erste und größte (~8 mm) der drei winzigen Gehörknöchelchen direkt am Trommelfell.', 'Besteht aus Hammerkopf, Hals und Hammergriff (Manubrium), der fest im Trommelfell sitzt.', 'Articuliert über ein Sattelgelenk mit dem Amboss; Ansatz des M. tensor tympani (N. V3).'], ['Nimmt jede Bewegung des Trommelfells auf und gibt sie per Hebel an den Amboss weiter.', 'Erster Hebelarm der mechanischen Schallverstärkung im luftgefüllten Mittelohr.', 'Schallübertragung + Schutzreflex: M. tensor tympani spannt bei extremem Lärm das Trommelfell.'], ['Alle drei Gehörknöchelchen zusammen passen locker auf einen kleinen Fingernagel!', 'Sie sind schon bei der Geburt nahezu vollständig ausgewachsen.', 'Verkalkungen oder Unterbrechungen der Kette führen zur Schallleitungsschwerhörigkeit.'], { color: '#f5f0e4' }),
  incus: mkRich('Amboss', 'Incus', ['Das mittlere Gehörknöchelchen in der Paukenhöhle zwischen Hammer und Steigbügel.', 'Körper (Corpus), kurzer Schenkel und langer Schenkel mit kleinem Gelenkköpfchen.', 'Bildet die Articulatio incudomallearis zum Hammer und incudostapedialis zum Steigbügel.'], ['Wirkt wie eine winzige Wippe und verstärkt die Schwingungskraft für den Steigbügel.', 'Übersetzt die Drehbewegung des Hammers über seinen Hebelarm (~1,3:1 Kraftgewinn).', 'Mechanischer Kraftwandler der Ossikelkette im Mittelohr.'], ['Sein langer Fortsatz ist besonders fein und wird sehr sparsam durchblutet.', 'Zusammen mit der Flächenverkleinerung steigern die 3 Knöchelchen den Schalldruck ~20-fach!', 'Bei chronischer Mittelohrentzündung ist der lange Ambossschenkel am häufigsten von Abbau betroffen.'], { color: '#ebe2cf' }),
  stapes: mkRich('Steigbügel', 'Stapes', ['Der kleinste Knochen deines ganzen Körpers (~3 mm, ~3 mg) – geformt wie ein echter Steigbügel!', 'Köpfchen, zwei zarte Schenkel und eine ovale Fußplatte im ovalen Fenster zum Innenohr.', 'Basis stapedis im Lig. anulare der Fenestra vestibuli; Ansatz des M. stapedius (N. VII).'], ['Stempelt die verstärkte Schwingung in die Flüssigkeit der Hörschnecke!', 'Überwindet den großen Widerstand zwischen Luft (Mittelohr) und Flüssigkeit (Innenohr).', 'Stapediusreflex (N. VII) dämpft plötzliche laute Geräusche (>70–85 dB) zum Schutz der Haarzellen.'], ['Ohne diese Verstärkung würden 98 % aller Töne einfach an der Innenohrflüssigkeit abprallen!', 'Der M. stapedius ist zugleich der kleinste Skelettmuskel des Menschen.', 'Bei Otosklerose verknöchert die Steigbügelfußplatte und verursacht zunehmende Schwerhörigkeit.'], { color: '#e5dcc8' }),
  'auditory-tube': mkRich('Ohrtrompete (Eustachi-Röhre)', 'Tuba auditiva', ['Ein ~3,5 cm langer schmaler Verbindungsgang zwischen Mittelohr und Nasenrachen.', 'Knöcherner Teil am Ohr und knorpeliger Teil zum Rachen; in Ruhe sanft geschlossen.', 'Öffnung beim Schlucken/Gähnen durch M. tensor & levator veli palatini.'], ['Sorgt für gleichen Luftdruck vor und hinter dem Trommelfell – darum hilft Schlucken im Flugzeug!', 'Belüftet die Paukenhöhle und leitet normalen Schleim in den Rachen ab.', 'Druckausgleich & Drainage des Mittelohrs; schützt gegen Druckschwankungen (Barotrauma).'], ['Bei Schnupfen schwillt der Eingang im Rachen leicht zu – dann klingt alles wie durch Watte!', 'Bei Kindern ist die Röhre kürzer und flacher, weshalb Keime leichter ins Mittelohr wandern.', 'Tubenbelüftungsstörungen führen zu Unterdruck im Mittelohr und Paukenerguss.'], { color: '#f472b6' }),
  'chorda-tympani': mkRich('Paukensaite (Geschmacksnerv)', 'Chorda tympani (N. VII)', ['Ein haarfeiner Nervenzweig, der überraschend mitten durch das Mittelohr zwischen Hammer und Amboss zieht!', 'Abzweig des Gesichtsnervs (N. facialis VII), verläuft durch die Paukenhöhle Richtung Zunge.', 'Führt sensorische Geschmacksfasern (vordere 2/3 der Zunge) und parasympathische Speichelfasern.'], ['Überträgt Geschmackssignale von deiner vorderen Zunge und regt Speicheldrüsen an.', 'Verbindet Geschmacksknospen der vorderen Zungendrittel mit dem Hirnstamm.', 'Speziell-viszerosensible Geschmacksafferenz + präganglionäre Parasympathikusfasern (Gll. submand./subling.).'], ['Ein verblüffender Umweg der Natur: ein Zungennerv reist quer durchs Ohr!', 'Deshalb können Eingriffe am Mittelohr vorübergehend den Geschmack beeinflussen.', 'Reizung oder Läsion der Chorda tympani erzeugt oft einen metallischen Geschmack auf der gleichen Zungenseite.'], { color: '#fde047' }),
  cochlea: mkRich('Hörschnecke', 'Cochlea', ['Ein knöchernes Schneckenhaus mit 2,5 Windungen tief im harten Felsenbein des Schädels.', 'Enthält drei flüssigkeitsgefüllte Gänge (Scalae) und das feine Corti-Organ auf der Basilarmembran.', 'Scala vestibuli/tympani (Perilymphe), Ductus cochlearis (Endolymphe +80 mV) & innere/äußere Haarzellen.'], ['Verwandelt mechanische Schwingungen in elektrische Nervenimpulse fürs Gehirn!', 'Sortiert Töne nach ihrer Höhe (Tonotopie): hohe Töne vorne am Eingang, tiefe ganz an der Spitze.', 'Wanderwelle lenkt Stereozilien aus → K⁺-Einstrom → Depolarisation; äußere Haarzellen verstärken aktiv (Prestin).'], ['Etwa 15.000 winzige Haarzellen pro Ohr ermöglichen dir Musik, Sprache und Flüstern!', 'Einmal durch extremen Lärm zerstörte Haarzellen wachsen beim Menschen leider nicht nach.', 'Lärmschäden treffen meist zuerst hohe Frequenzen (~4 kHz, c⁵-Senke); Hörverlust kann per Cochlea-Implantat überbrückt werden.'], { color: '#14b8a6', clearcoat: 0.42 }),
  vestibule: mkRich('Vorhof & 3 Bogengänge', 'Vestibulum & Canales semicirculares', ['Sitzt direkt neben der Hörschnecke: ein zentraler Vorhof mit drei senkrechten Flüssigkeits-Ringen.', 'Drei Bogengänge in allen drei Raumachsen (X, Y, Z) plus zwei Makulaorgane (Utriculus & Sacculus).', 'Ampullae mit Crista ampullaris/Cupula (Winkelbeschleunigung) & Maculae mit Statokonien/Otolithen (Linearbeschleunigung).'], ['Dein eingebauter 3D-Gleichgewichtssinn meldet jede Drehung, Neigung und Aufzugfahrt!', 'Registriert Drehbeschleunigungen in den Bogengängen und Schwerkraft/Beschleunigung im Vorhof.', 'Stabilisiert Blick (vestibulookulärer Reflex, VOR) und Körperhaltung in Millisekunden.'], ['Wenn du dich schnell drehst und plötzlich stoppst, schwappt die Flüssigkeit kurz weiter – dir wird schwindelig!', 'Deshalb bleiben deine Augen beim Gehen ruhig auf einem Schild fixiert (VOR).', 'Gelöste Kalkkristalle (Otolithen) in einem Bogengang verursachen den gutartigen Lagerungsschwindel (BPLS).'], { color: '#a855f7', clearcoat: 0.35 }),
  'vestibulocochlear-nerve': mkRich('Hör- & Gleichgewichtsnerv', 'Nervus vestibulocochlearis (VIII)', ['Doppeltes Datenkabel, das aus dem Felsenbein direkt zum Hirnstamm (Kleinhirnbrückenwinkel) zieht.', 'Vereint zwei getrennte Nervenbündel: den Hörnerv (N. cochlearis) und den Gleichgewichtsnerv (N. vestibularis).', 'Verläuft im Meatus acusticus internus mit Ganglion spirale & Ganglion vestibulare (Scarpa).'], ['Überträgt sowohl Musik und Sprache als auch Balance-Signale blitzschnell ans Gehirn.', 'Leitet codierte Frequenz-, Lautstärke- und Gleichgewichtsinformationen zu den Hirnstammkernen.', 'Primäre Afferenzen zu Nuclei cochleares (Hörbahn) und Nuclei vestibulares (Gleichgewicht/VOR).'], ['Laufzeitunterschiede von wenigen Mikrosekunden zwischen linkem und rechtem Nerv verraten dir die Schallrichtung!', 'Verläuft im inneren Gehörgang eng neben dem Gesichtsnerv (N. facialis VII).', 'Gutartige Tumoren der Nervenscheide (Vestibularisschwannom) äußern sich durch einseitige Hörminderung und Tinnitus.'], { color: '#facc15' }),

  // === EYE (eye.glb) ===
  cornea: mkRich('Hornhaut', 'Cornea', ['Das stark gewölbte, glasklare Frontfenster deines Auges ohne ein einziges Blutgefäß.', 'Ca. 0,55 mm dünne transparente Kuppel, vorne direkt vor der wassergefüllten Vorderkammer.', '5-schichtig: mehrschichtiges Epithel, Bowman-Lamelle, reguläres Kollagenstroma, Descemet & Endothel.'], ['Bündelt einfallendes Licht extrem stark – sie leistet über zwei Drittel der gesamten Sehkraft!', 'Starke Lichtbrechung (~43 dpt) und robuster mechanischer Schutz vor Staub und Keimen.', 'Endothelpumpen (Na⁺/K⁺-ATPase) halten das Stroma leicht entwässert für kristallklare Transparenz.'], ['Die Hornhaut besitzt die höchste Dichte an Schmerz- und Berührungsnerven im ganzen Körper – für den Lidschlussreflex!', 'Sie bekommt ihren Sauerstoff direkt aus der Luft und dem Tränenfilm.', 'Ungleichmäßige Krümmung heißt Hornhautverkrümmung (Astigmatismus) und lässt sich mit Brille korrigieren.'], { color: '#bae6fd', opacity: 0.56, clearcoat: 1.0 }),
  sclera: mkRich('Lederhaut (Weiße Augenhaut)', 'Sclera', ['Die kräftige, undurchsichtige weiße Schutzkugel außen rund um den gesamten Augapfel.', 'Macht rund 80 % der äußeren Augenhaut aus; vorne geht sie nahtlos in die klare Hornhaut über.', 'Tunica fibrosa bulbi aus gekreuztem Kollagen Typ I/III mit Siebplatte (Lamina cribrosa) hinten.'], ['Schützt das empfindliche Augeninnere und dient allen 6 Augenmuskeln als feste Ankerfläche.', 'Hält die exakte Kugelform gegen den Augeninnendruck konstant für scharfe optische Abbildung.', 'Mechanische Druckstabilisierung des Bulbus; Durchtrittsstelle für Sehnerv und Vortexvenen.'], ['Am Weiß der Augen kann man den Blick eines Menschen über weite Distanzen ablesen.', 'Bei Babys wirkt die dünnere Lederhaut manchmal leicht bläulich schimmernd.', 'Gelbfärbung der Skleren (Sklerenikterus) ist oft das erste sichtbare Zeichen erhöhten Bilirubins.'], { color: '#f1f5f9', clearcoat: 0.35 }),
  choroid: mkRich('Aderhaut', 'Choroidea', ['Dunkelbraun-rote, extrem blutreiche Mittelschicht direkt zwischen Lederhaut und Netzhaut.', 'Hinterer Teil der Uvea, voll feiner Gefäße und dunkler Melanin-Pigmentzellen.', 'Lamina vasculosa, dicht fenestrierte Choriokapillaris und Bruch-Membran unter dem RPE.'], ['Ernährt die lichtempfindlichen Zellen der Netzhaut und schluckt störendes Streulicht wie eine Kamera-Innenwand!', 'Sichert Sauerstoffversorgung, Nährstoffzufuhr und Wärmeabfuhr der äußeren Netzhautschichten.', 'Höchste Durchblutungsrate pro Gramm Gewebe im gesamten menschlichen Körper!'], ['Weil sie so stark durchblutet ist, schimmern Augen auf Blitzlichtfotos manchmal rot.', 'Melanin verhindert Lichtreflexe im Auge und sorgt für gestochen scharfe Kontraste.', 'Degeneration der Bruch-Membran und Choriokapillaris spielt eine Kernrolle bei der Makuladegeneration (AMD).'], { color: '#881337', clearcoat: 0.25 }),
  retina: mkRich('Netzhaut (Retina)', 'Retina & Fovea centralis', ['Hauchdünne lichtempfindliche Innenauskleidung im hinteren Teil des Augapfels.', 'Enthält ~120 Mio. Stäbchen (Hell/Dunkel) und ~6 Mio. Zapfen (Rot/Grün/Blau), gebündelt in der Makula.', '10-schichtige inverse Retina mit Pigmentepithel (RPE), Photorezeptoren, Bipolar- und Ganglienzellen.'], ['Fängt das scharf gebündelte Licht auf und übersetzt Farben und Formen in elektrische Nervensignale!', 'Phototransduktion in Stäbchen (Dämmerung) und Zapfen (Farbe & Schärfe in der Fovea centralis).', 'Rhodopsin/Opsin-Aktivierung → Transducin → PDE → cGMP↓ → Hyperpolarisation; 1:1-Verschaltung in der Fovea.'], ['Die Fovea centralis ist winzig (~1,5 mm) – nur was direkt auf sie fällt, siehst du gestochen scharf!', 'Am Austritt des Sehnervs sitzen keine Lichtzellen (Blinder Fleck), dein Gehirn ergänzt ihn nahtlos.', 'Netzhautablösung (Amotio retinae) trennt Photorezeptoren von der Aderhaut – augenärztlicher Notfall!'], { color: '#f97316', clearcoat: 0.2 }),
  iris: mkRich('Regenbogenhaut (Iris)', 'Iris & Pupilla', ['Die farbige, scheibenförmige Blende zwischen Hornhaut und Linse mit der runden Pupille in der Mitte.', 'Enthält zwei gegenspielende glatte Muskeln (Ringmuskel & Radiärmuskel) und individuelles Melanin-Pigment.', 'Vorderster Abschnitt der Uvea: M. sphincter pupillae (N. III, Miosis) & M. dilatator pupillae (Sympathikus, Mydriasis).'], ['Regelt blitzschnell wie eine Kamerablende, wie viel Licht durch die Pupille ins Auge fällt!', 'Schützt bei greller Sonne durch Verengung und lässt im Dunkeln mehr Licht ein; steigert Tiefenschärfe.', 'Pupillenlichtreflex (direkt & konsensuell) über Afferenz N. II → Area praetectalis → Edinger-Westphal-Kern.'], ['Wenig Melanin lässt die Iris durch Lichtstreuung blau erscheinen, viel Melanin macht sie braun!', 'Im Nahbereich verengt sich die Pupille automatisch mit, damit Buchstaben noch schärfer erscheinen.', 'Ungleiche Pupillenweiten (Anisokorie) oder fehlender Lichtreflex sind wichtige neurologische Warnzeichen.'], { color: '#2563eb' }),
  'anterior-chamber': mkRich('Vorderkammer (Kammerwasser)', 'Camera anterior bulbi', ['Der klare, mit Flüssigkeit gefüllte Raum zwischen Hornhaut-Rückseite und Regenbogenhaut.', 'Enthält ständig neu gebildetes, kristallklares Kammerwasser aus dem Ziliarkörper.', 'Abfluss im Kammerwinkel über Trabekelwerk und Schlemm-Kanal in episklerale Venen.'], ['Ernährt die gefäßfreie Hornhaut und Linse und hält den runden Innendruck des Auges konstant.', 'Garantiert optische Klarheit und reguliert den Augeninnendruck (~10–21 mmHg).', 'Fließgleichgewicht zwischen Kammerwassersekretion (Ziliarepithel) und trabekulärem/uveoskleralem Abfluss.'], ['Das Kammerwasser wird alle 1–2 Stunden einmal komplett ausgetauscht!', 'Es enthält kaum Eiweiß, damit es absolut glasklar bleibt.', 'Abflussbehinderung erhöht den Augeninnendruck und schädigt den Sehnerv (Grüner Star / Glaukom).'], { color: '#38bdf8', opacity: 0.32, clearcoat: 0.9 }),
  lens: mkRich('Augenlinse', 'Lens crystallina', ['Elastische, beidseitig gewölbte (bikonvexe) Kristalllinse direkt hinter der Pupille.', 'Glasklar, gefäßfrei und von einer elastischen Kapsel umschlossen; ringsum an Zonulafasern aufgehängt.', 'Zellkernfreie Linsenfasern mit hochkonzentrierten Kristallinen; Brechkraft ~19 dpt (plus bis +14 dpt).'], ['Verformt sich blitzschnell flacher oder kugelförmiger, damit du sowohl Berge als auch Schrift scharf siehst!', 'Ermöglicht die dynamische Scharfstellung (Akkommodation) zwischen Ferne und Nähe.', 'Kontraktion des Ziliarmuskels entspannt Zonulafasern → Eigenelastizität kugelt die Linse ab (Nahsehen).'], ['Kinder können noch aus 7 cm Entfernung scharf lesen – ab ~45 Jahren wird die Linse fester (Alterssichtigkeit).', 'Sie wächst zeitlebens langsam weiter, indem sich neue Schichten wie Zwiebelschalen anlagern.', 'Trübung der Linse heißt Grauer Star (Katarakt) und kann durch eine Kunstlinse erfolgreich behoben werden.'], { color: '#e0f2fe', opacity: 0.82, clearcoat: 1.0 }),
  'suspensory-ligament': mkRich('Zonulafasern (Linsenaufhängung)', 'Fibrae zonulares', ['Ein feiner Kranz aus hunderten elastischen Haltefäden rund um den Rand der Augenlinse.', 'Spannen sich vom ringförmigen Ziliarkörper (Corpus ciliare) direkt zur Linsenkapsel.', 'Zinn-Aufhängeapparat (Fibrillin-1-reiche Mikrofibrillen) als Kraftüberträger der Akkommodation.'], ['Ziehen die Linse beim Blick in die Ferne flach und lassen sie beim Lesen entspannt abkugeln!', 'Übertragen die feine Muskelkraft des Ziliarkörpers gleichmäßig rund um die Linse.', 'Mechanische Kopplung zwischen M. ciliaris (parasympathisch N. III) und Linsenkrümmung.'], ['Beim entspannten Blick in die Ferne sind die Fasern straff gespannt – erst beim Lesen entspannen sie sich!', 'Darum entspannt ein kurzer Blick aus dem Fenster die Augenmuskeln bei langer Bildschirmarbeit.', 'Genetische Schwäche der Fibrillin-Fasern (Marfan-Syndrom) kann zur Linsenverlagerung (Ectopia lentis) führen.'], { color: '#fde68a' }),
  'vitreous-body': mkRich('Glaskörper', 'Corpus vitreum', ['Das klare, gelartige Polster füllt den gesamten großen Innenraum zwischen Linse und Netzhaut.', 'Besteht zu ~98 % aus Wasser, stabilisiert durch ein feines Netz aus Kollagen und Hyaluronsäure.', 'Grenzmembran liegt der Fossa hyaloidea (Linse) und Membrana limitans interna (Retina) an.'], ['Hält deinen Augapfel prall und rund und drückt die empfindliche Netzhaut sanft an die Rückwand.', 'Sichert freien, verzerrungsfreien Lichtdurchgang von der Linse bis zur Fovea.', 'Formstabilisierung, mechanische Dämpfung und optische Transparenz im hinteren Augenabschnitt.'], ['Kleine harmlose Schlieren im Alter sieht man gegen hellen Himmel manchmal als tanzende „fliegende Mücken“.', 'Im Gegensatz zum Kammerwasser wird der Glaskörper nach der Geburt nicht neu nachgebildet.', 'Plötzliche Lichtblitze und „Rußregen“ können auf Zug des Glaskörpers an der Netzhaut hinweisen.'], { color: '#a5f3fc', opacity: 0.30, clearcoat: 0.8 }),
  'optic-nerve': mkRich('Sehnerv', 'Nervus opticus (II)', ['Kräftiger Nervenstrang an der Rückseite des Augapfels, der nach innen-hinten ins Gehirn zieht.', 'Bündelt rund 1 Million Nervenfasern der retinalen Ganglienzellen; umhüllt von allen 3 Hirnhäuten.', 'ZNS-Fasertrakt (Oligodendrozyten-Myelin) mit A./V. centralis retinae zum Chiasma opticum.'], ['Überträgt alle fertigen Licht- und Farbsignale blitzschnell an das Sehzentrum im Hinterhauptslappen!', 'Verbindet die Netzhaut über Sehkreuzung und Thalamus (CGL) mit der primären Sehrinde.', 'Übermittelt retinotope Signale und Pupillenreflex-Afferenzen; partiell gekreuzt im Chiasma opticum.'], ['Anatomisch ist der Sehnerv eigentlich ein vorgeschobener Teil deines Gehirns!', 'Weil Hirnhäute ihn umhüllen, überträgt sich erhöhter Hirndruck direkt bis an den Augenhintergrund.', 'Bei der Augenspiegelung lässt sich die Sehnervenpapille (Stauungspapille, Glaukom-Exkavation) direkt beurteilen.'], { color: '#facc15' }),
  'superior-muscles': mkRich('Obere Augenmuskeln & Rolle', 'M. rectus superior, M. obliquus sup. & Trochlea', ['Sitzen oben auf dem Augapfel; der obere schräge Muskel läuft über eine kleine knorpelige Umlenkrolle (Trochlea).', 'Oberer gerader Augenmuskel und oberer schräger Muskel in der oberen Augenhöhle.', 'M. rectus superior (N. III) und M. obliquus superior (N. trochlearis IV über Trochlea).'], ['Heben deinen Blick blitzschnell nach oben und rollen das Auge beim Kopfneigen stabil aus!', 'M. rectus superior hebt und adduziert; M. obliquus superior senkt im Innenblick und rollt einwärts.', 'Koordinierte Vertikal- und Zykloduktionskontrolle für stabiles binokulares Einfachsehen.'], ['Dank dieser Roll-Muskeln bleibt dein Blickbild selbst dann gerade, wenn du den Kopf schief legst!', 'Sie gehören zu den präzisesten und schnellsten Muskeln im gesamten Körper.', 'Lähmung des N. trochlearis (IV) verursacht Doppelbilder besonders beim Treppensteigen und Lesen.'], { color: '#dc2626' }),
  'inferior-muscles': mkRich('Untere Augenmuskeln', 'M. rectus inferior & M. obliquus inferior', ['Verlaufen unter dem Augapfel am Boden der knöchernen Augenhöhle.', 'Unterer gerader und unterer schräger Augenmuskel als Gegenspieler der oberen Muskelgruppe.', 'Beide innerviert über den unteren Ast des N. oculomotorius (III).'], ['Senken deinen Blick beim Lesen oder Gehen und gleichen Neigungen blitzschnell aus.', 'M. rectus inferior senkt den Blick; M. obliquus inferior hebt im Innenblick und rollt auswärts.', 'Antagonistische Steuerung vertikaler und rotatorischer Augenbewegungen.'], ['Beide Augen führen jeden Tag über 100.000 blitzschnelle Blicksprünge (Sakkaden) aus!', 'Exaktes Teamwork verhindert, dass du jemals Doppelbilder siehst.', 'Bei Orbitabodenfrakturen kann der M. rectus inferior einklemmen und den Blick nach oben blockieren.'], { color: '#b91c1c' }),
  'medial-rectus': mkRich('Innerer gerader Augenmuskel', 'M. rectus medialis', ['Kräftiger gerader Muskel an der nasenseitigen Innenwand des Augapfels.', 'Zieht vom Sehnenring hinten in der Augenhöhle gerade nach vorne innen an die Sklera.', 'Stärkster äußerer Augenmuskel; innerviert vom N. oculomotorius (III).'], ['Zieht dein Auge Richtung Nase – unverzichtbar zum Schielen auf nahe Buchseiten (Konvergenz)!', 'Reiner Einwärtszieher (Adduktion) im perfekten Zusammenspiel mit dem äußeren Muskel des anderen Auges.', 'Präzise horizontale Konvergenz und horizontale Blickfolge (MLF-Kopplung mit N. VI).'], ['Beim Lesen ziehen beide inneren Muskeln gleichzeitig an, damit beide Augen dasselbe Wort treffen.', 'Deshalb fühlen sich Augen nach stundenlangem Nahsehen manchmal müde an.', 'Störung der Verschaltung (MLF) führt zur internukleären Ophthalmoplegie mit Adduktionsschwäche.'], { color: '#ef4444' }),
  'lateral-rectus': mkRich('Äußerer gerader Augenmuskel', 'M. rectus lateralis', ['Gerader Zugmuskel an der schläfenseitigen Außenwand des Augapfels.', 'Verläuft vom gemeinsamen Sehnenring seitlich an der Augenhöhlenwand nach vorne.', 'Wird allein vom 6. Hirnnerven (N. abducens VI) gesteuert.'], ['Dreht deinen Blick kraftvoll nach außen zur Seite!', 'Führt die reine Auswärtsbewegung (Abduktion) in der Horizontalen aus.', 'Horizontales Blickzentrum (PPRF) steuert N. VI direkt und koppelt über MLF das Gegenauge.'], ['Sein Nerv (N. abducens) hat einen besonders langen Weg an der Schädelbasis entlang.', 'Gemeinsam mit dem inneren Muskel des anderen Auges ermöglicht er rasche Blickwechsel.', 'Bei erhöhtem Hirndruck ist der N. abducens oft als Erster betroffen → Einwärtsschielen und Doppelbilder.'], { color: '#c92a2a' }),
  'lacrimal-adnexa': mkRich('Tränendrüse, Lidheber & Lidplatten', 'Gl. lacrimalis, M. levator & Tarsi', ['Die Tränendrüse sitzt oben außen unter dem Brauenbogen; Lidplatten stabilisieren Ober- und Unterlid.', 'Schutz- und Befeuchtungsapparat rund um die vordere Augenöffnung.', 'Glandula lacrimalis (N. VII), M. levator palpebrae sup. (N. III) & kollagene Lidtarsi (Meibom-Drüsen).'], ['Heben das Oberlid und verteilen bei jedem Blinzeln einen keimtötenden Tränenfilm über die Hornhaut!', 'Halten die Hornhaut spiegelglatt, feucht und geschützt vor Austrocknung und Bakterien (Lysozym).', 'Dreischichtiger Tränenfilm (Mucin-, Wasser-, Lipidschicht) optimiert die optische Brechung.'], ['Du blinzelst rund 15-mal pro Minute – fast 15.000-mal täglich – ganz automatisch!', 'Tränenflüssigkeit fließt an der inneren Nase über den Tränenkanal ab (darum läuft beim Weinen die Nase).', 'Ausfall des Lidhebers (N. III) führt zum Herabhängen des Oberlids (Ptosis).'], { color: '#f4a28c' }),

  // === LUNGS (lungs.glb FMA groups) ===
  'lung-trachea': mkRich('Luftröhre & Teilung', 'Trachea & Bifurcatio tracheae', ['Elastisches ~11 cm langes Rohr mit hufeisenförmigen Knorpelspangen vom Kehlkopf bis zur Brustmitte.', 'Teilt sich auf Höhe des 4./5. Brustwirbels (Carina) in rechten und linken Hauptbronchus.', '16–20 hyaline C-Knorpelspangen, dorsaler M. trachealis & mehrreihiges Flimmerepithel.'], ['Leitet eingeatmete Luft offen und sicher in beide Lungen und fegt Staub nach oben hinaus!', 'Hält den Luftweg auch bei Unterdruck offen; Flimmerhärchen betreiben ständige Selbstreinigung.', 'Mukoziliäre Clearance transportiert Schleim + Partikel mit ~1 cm/min Richtung Rachen.'], ['Hinten ist die Luftröhre weich, damit sich die dahinterliegende Speiseröhre beim Schlucken dehnen kann!', 'Die Teilungsstelle (Carina) ist extrem empfindlich und löst bei Verschlucken sofort Husten aus.', 'Rauchen lähmt die Flimmerhärchen dauerhaft und begünstigt chronische Bronchitis.'], { color: '#cbd5e1' }),
  'lung-r-upper': mkRich('Rechter Oberlappen (S1–S3)', 'Lobus superior pulmonis dextri', ['Oberster Lappen des größeren, dreilappigen rechten Lungenflügels bis hinter das Schlüsselbein.', 'Umfasst 3 eigenständige Lungensegmente (apikal, posterior, anterior) oberhalb der Fissura horizontalis.', 'Segmente S1–S3 mit eigener Segmentarterie und Segmentbronchus; abgegrenzt durch Fissura horizontalis/obliqua.'], ['Nimmt beim Einatmen frischen Sauerstoff auf und dehnt sich bis in die Lungenspitze aus.', 'Trägt über Millionen Lungenbläschen zum stetigen O₂/CO₂-Gasaustausch bei.', 'Apikal höheres Ventilations-Perfusions-Verhältnis (V/Q > 1) in aufrechter Körperhaltung.'], ['Jeder Lungenlappen besteht aus selbstständigen Segmenten wie einzelne Wohnungen in einem Haus.', 'Bei ruhiger Atmung nutzt du nur einen kleinen Teil der riesigen Reserve aller 5 Lappen!', 'Einzelne bronchopulmonale Segmente können chirurgisch gezielt entfernt werden, ohne den Restlappen zu verlieren.'], { color: '#e69498', clearcoat: 0.16 }),
  'lung-r-middle': mkRich('Rechter Mittellappen (S4–S5)', 'Lobus medius pulmonis dextri', ['Keilförmiger mittlerer Lappen vorne rechts – nur der rechte Lungenflügel besitzt ihn!', 'Liegt vorne zwischen der horizontalen und schrägen Lungenfurche (Segmente S4 lateral, S5 medial).', 'Zwischen Fissura horizontalis und Fissura obliqua gelegen; liegt vorne dem rechten Herzen an.'], ['Ergänzt Ober- und Unterlappen und vergrößert die Atemfläche auf der rechten Brustseite.', 'Sorgt für gleichmäßige Belüftung im vorderen unteren rechten Brustkorb.', 'Eigenständige Bronchus- und Gefäßversorgung (S4/S5) im dreilappigen Pulmo dexter.'], ['Links fehlt dieser dritte Lappen, damit dein Herz bequem nach links rüberragen kann!', 'Ein gesunder Erwachsener atmet täglich rund 10.000 Liter Luft durch seine Lappen.', 'Der relativ enge Mittellappenbronchus neigt klinisch gelegentlich zu Sekretstau (Mittellappensyndrom).'], { color: '#d87e84', clearcoat: 0.16 }),
  'lung-r-lower': mkRich('Rechter Unterlappen (S6–S10)', 'Lobus inferior pulmonis dextri', ['Der größte Lappen rechts – ruht mit seiner gewölbten Unterseite direkt über Zwerchfell und Leber.', 'Umfasst 5 große Segmente (S6 apikal sowie S7–S10 basal) hinter und unter der schrägen Furche.', 'Große Facies diaphragmatica über der rechten Zwerchfellkuppel; höchste basale Perfusion.'], ['Leistet bei tiefer Bauchatmung den größten Anteil am Gasaustausch!', 'Dehnt sich beim Absenken des Zwerchfells weit nach unten in den Pleuraraum aus.', 'Schwerkraftbedingt stärkste Durchblutung (Zone 3 nach West) und optimale O₂-Aufnahme.'], ['Wegen der großen Leber darunter steht die rechte Lungenbasis etwas höher als die linke.', 'Tiefe Zwerchfellatmung belüftet gezielt die großen Unterlappen und beruhigt den Puls.', 'Lungenentzündungen oder Stauungen betreffen schwerkraftbedingt häufig die gut durchbluteten Unterlappen.'], { color: '#c96c72', clearcoat: 0.16 }),
  'lung-l-upper': mkRich('Linker Oberlappen (S1–S5)', 'Lobus superior pulmonis sinistri', ['Oberer der zwei linken Lungenlappen – mit sanfter Einbuchtung für das Herz!', 'Enthält 4–5 Segmente inklusive der zungenförmigen Lingula als Gegenstück zum rechten Mittellappen.', 'Incisura cardiaca pulmonis sinistri; apikoposteriores, anteriores und Lingula-Segment.'], ['Füllt den oberen linken Brustraum weich um das Herz herum und tauscht O₂ gegen CO₂.', 'Bewegt sich reibungsfrei im feuchten Pleuraspalt und liefert ~45 % der Gesamtleistung mit dem Unterlappen.', 'Surfactant der Typ-II-Pneumozyten verhindert das Zusammenfallen der winzigen Alveolen.'], ['Die Herzeinbuchtung zeigt perfekt, wie harmonisch alle Organe im Brustkorb verzahnt sind.', 'Alle Lungenbläschen zusammen ergeben eine riesige Fläche (~70–100 m²) wie ein halbes Tennisplatzfeld!', 'Beim Abhören vorne links liegt der linke Oberlappen direkt unter der Brustwand.'], { color: '#df888e', clearcoat: 0.16 }),
  'lung-l-lower': mkRich('Linker Unterlappen (S6–S10)', 'Lobus inferior pulmonis sinistri', ['Kräftiger unterer Lappen des zweilappigen linken Lungenflügels über Zwerchfell, Magen und Milz.', 'Liegt dorsal und basal hinter der schrägen Lungenfurche (Fissura obliqua).', 'Segmente S6–S10 (S7/S8 oft als anteromediales Basalsegment vereint).'], ['Nimmt beim tiefen Einatmen besonders viel frische Luft auf und leitet O₂ ins Blut.', 'Riesiges Kapillarnetz umhüllt Millionen Alveolen für blitzschnelle Gasdiffusion (~0,25 s).', 'Blut-Luft-Schranke ist nur ~0,5–1 µm dünn; effektive Diffusion nach Fick-Gesetz.'], ['Der Gasaustausch geht so schnell, dass Blut selbst beim Sprint in unter 1 Sekunde voll aufgeladen ist!', 'Das Zwerchfell zieht beim Einatmen direkt unter diesem Lappen nach unten.', 'Beim Abhören am Rücken beurteilen Ärzte vor allem beide Unterlappen.'], { color: '#c4646c', clearcoat: 0.16 }),
  'lung-bronchi-r': mkRich('Rechter Bronchialbaum', 'Arbor bronchialis dexter', ['Verzweigt sich wie ein dichter Baum vom rechten Hauptbronchus bis in alle 10 rechten Segmente.', 'Kürzer, weiter und steiler als der linke Hauptbronchus; teilt sich in 3 Lappenbronchien.', '23 Teilungsgenerationen: konduktive Zone (0–16) → respiratorische Bronchiolen (17–23).'], ['Verteilt eingeatmete Luft gleichmäßig, wärmt sie auf 37 °C an und filtert feinen Staub heraus.', 'Ringmuskeln in den Bronchiolen können die Weite der Atemwege aktiv anpassen.', 'β₂-Adrenozeptoren erweitern (Bronchodilatation), M₃-Cholinozeptoren verengen die Bronchien.'], ['Weil der rechte Hauptbronchus steiler verläuft, rutschen verschluckte Erdnüsse fast immer nach rechts!', 'Bei körperlicher Anstrengung öffnet Adrenalin die Bronchien für maximalen Luftstrom.', 'Bei Asthma bronchiale verengen sich die kleinen Bronchiolen anfallsartig durch Muskelkrampf und Schleim.'], { color: '#2dd4bf' }),
  'lung-bronchi-l': mkRich('Linker Bronchialbaum', 'Arbor bronchialis sinister', ['Zieht flacher unter dem Aortenbogen nach links und verzweigt sich in beide linken Lungenlappen.', 'Längerer und etwas engerer linker Hauptbronchus mit Teilung in 2 Lappenbronchien.', 'Bronchus principalis sinister → Ober- und Unterlappenbronchus → Segmentbronchien → Alveolargänge.'], ['Leitet Luft verwirbelungsarm bis in die feinsten Verästelungen der linken Lunge.', 'Reguliert über glatte Muskulatur den Atemwegswiderstand und schützt die Alveolen.', 'Totraumvolumen (~150 mL) der leitenden Atemwege klimatisiert und reinigt die Atemluft.'], ['Zusammen bilden beide Bronchialbäume ein über 2.000 km langes Netzwerk aus Luftkanälen!', 'Flimmerhärchen schlagen ~1.000-mal pro Minute synchron Richtung Luftröhre.', 'Bei chronischer Reizung (z. B. Rauch) verdickt sich die Schleimhaut und erhöht den Atemwiderstand (COPD).'], { color: '#14b8a6' }),

  // === LIVER & GALLBLADDER ===
  liver: mkRich('Leber', 'Hepar', ['Größte Drüse im rechten Oberbauch direkt unter dem Zwerchfell (~1,5 kg, dunkelrotbraun).', 'Rechter und linker Lappen, aufgebaut aus ~500.000 winzigen sechseckigen Leberläppchen.', '8 funktionelle Couinaud-Segmente, Lebersinusoide (Kupffer-Zellen, Disse-Raum) & Glisson-Trias.'], ['Entgiftet Blut, baut Galle, speichert Zucker als Glykogen und produziert fast alle wichtigen Bluteiweiße!', 'Zentrale Stoffwechselfabrik: Kohlenhydrat-, Fett- und Proteinstoffwechsel, Harnstoffzyklus & Biotransformation.', 'Reguliert Blutzucker (Glykogenese/Glukoneogenese), Gerinnungsfaktoren, Albumin und CYP450-Entgiftung.'], ['Die Leber ist ein Regenerationswunder – selbst nach Verlust großer Teile wächst sie nach!', 'Sie hat selbst keine Schmerzrezeptoren; erst Druck auf ihre Kapsel erzeugt ein Druckgefühl.', 'Erhöhte Leberwerte (ALT/AST, γ-GT) zeigen Belastungen der Leberzellen oder Gallenwege an.'], { color: '#7d2f20', clearcoat: 0.42 }),
  gallbladder: mkRich('Gallenblase', 'Vesica biliaris', ['Kleiner birnenförmiger grüner Beutel (~40–50 mL) geschmiegt an die Unterseite der Leber.', 'Besteht aus Boden (Fundus), Körper und Hals mit glatter Muskelschicht in der Wand.', 'Einschichtiges hochprismatisches Epithel mit Mikrovilli; gesteuert durch Cholezystokinin (CCK).'], ['Speichert die in der Leber gebildete Galle und spritzt sie nach fettigem Essen in den Darm!', 'Dickt Lebergalle bis zu 10-fach ein und emulgiert Fette wie natürliches Spülmittel in feine Tröpfchen.', 'Wasser-/NaCl-Resorption konzentriert Gallensäuren; CCK aus dem Duodenum löst Kontraktion aus.'], ['Man kann nach einer Operation auch ohne Gallenblase leben – die Leber liefert weiter Galle direkt in den Darm.', 'Gallensäuren werden im Dünndarm recycelt und bis zu 10-mal am Tag wiederverwendet!', 'Ausfallendes Cholesterin oder Bilirubin bildet Gallensteine (Cholelithiasis), die Koliken auslösen können.'], { color: '#22c55e', clearcoat: 0.5 }),
  portal: mkRich('Pfortader', 'Vena portae hepatis', ['Dicke, nährstoffreiche Sammelvene, die von unten zentral in die Leberpforte einmündet.', 'Vereinigt das gesamte venöse Blut aus Magen, Darm, Bauchspeicheldrüse und Milz.', 'Liefert ~75 % des Leberblutvolumens (V. mesenterica superior + V. splenica) in die Lebersinusoide.'], ['Bringt alle frisch verdauten Nährstoffe direkt vom Darm zur Kontrolle und Speicherung in die Leber!', 'Ermöglicht der Leber, Zucker, Aminosäuren und Schadstoffe abzufangen, bevor sie ins Körperblut gelangen.', 'First-Pass-Metabolismus reguliert postprandiale Substrate und baut resorbierte Toxine/Medikamente ab.'], ['Einzigartig im Körper: zwischen zwei Kapillarnetzen (Darm und Leber) geschaltet!', 'Alles was du isst, passiert zuerst diese „Zollstation“ in der Leber.', 'Rückstau bei Leberzirrhose erzeugt Pfortaderhochdruck (portale Hypertension) mit Umgehungskreisläufen.'], { color: '#6366f1', clearcoat: 0.35 }),
  'portal-vein': mkRich('Pfortader', 'Vena portae hepatis', ['Große Sammelvene an der Leberpforte, entstanden aus Darm- und Milzvene.', 'Zieht im Lig. hepatoduodenale zusammen mit Leberarterie und Gallengang in die Leber.', 'Funktionelles Lebergefäß (~75 % Perfusion) zur Versorgung der Lebersinusoide.'], ['Leitet alle aus dem Darm aufgenommenen Nährstoffe direkt zur Verarbeitung in die Leber.', 'Speist das Stoffwechsel- und Entgiftungszentrum mit Darmblut.', 'First-Pass-Effekt für Nährstoffe, Hormone (Insulin/Glukagon) und oral aufgenommene Wirkstoffe.'], ['Sichert, dass Insulin aus dem Pankreas zuerst direkt in der Leber wirkt.', 'Bildet mit Leberarterie und Gallengang die berühmte Glisson-Trias.', 'Erhöhter Druck im Pfortadersystem kann zu Krampfadern in der Speiseröhre führen.'], { color: '#6366f1', clearcoat: 0.35 }),
  'hepatic-veins': mkRich('Lebervenen', 'Venae hepaticae', ['Drei große abführende Venen oben an der Leberrückseite direkt unter dem Zwerchfell.', 'Sammeln Blut aus allen Leberläppchen (Zentralvenen) und münden kurz in die untere Hohlvene.', 'Vv. hepaticae dextra, intermedia & sinistra verlaufen genau zwischen den Couinaud-Segmenten.'], ['Führen das frisch geprüfte, gereinigte und nährstoffregulierte Blut zurück Richtung Herz!', 'Halten die Leber zusätzlich an der unteren Hohlvene verankert.', 'Niederdruck-Abfluss in die V. cava inferior unmittelbar unter dem rechten Vorhof.'], ['Bei jeder Einatmung erleichtert der Druckwechsel den Blutabfluss aus der Leber ins Herz.', 'Für Leberchirurgen markieren diese 3 Venen die Grenzen der funktionellen Lebersegmente.', 'Rechtsherzschwäche kann Blut in die Lebervenen zurückstauen („Stauungsleber“).'], { color: '#2563eb', clearcoat: 0.38 }),
  artery: mkRich('Leberarterie', 'Arteria hepatica propria', ['Kräftige, hellrote Schlagader, die über den Truncus coeliacus direkt in die Leberpforte zieht.', 'Teilt sich in rechten und linken Hauptast sowie die kleine Gallenblasenarterie (A. cystica).', 'Nährgefäß (Vas privatum) der Leber im Lig. hepatoduodenale (~25 % Fluss, >50 % O₂-Lieferung).'], ['Versorgt die hochaktiven Leberzellen und Gallengänge mit frischem, sauerstoffreichem Blut!', 'Sichert die hohe Energiezufuhr für Entgiftung, Eiweißsynthese und Gallenproduktion.', 'Arterielle Buffer-Response steigert bei sinkendem Pfortaderfluss automatisch den arteriellen Zustrom.'], ['Die Leber hat eine geniale Doppelversorgung: Sauerstoff über diese Arterie, Nährstoffe über die Pfortader!', 'Die Gallengänge sind fast ausschließlich auf das Sauerstoffblut dieser Arterie angewiesen.', 'Die A. cystica liegt im chirurgisch wichtigen Calot-Dreieck.'], { color: '#ef4444', clearcoat: 0.45 }),
  biliary: mkRich('Gallengänge', 'Ductus hepaticus & choledochus', ['Feines verzweigtes Röhrensystem aus beiden Leberlappen, das zum Hauptgallengang verschmilzt.', 'Rechter & linker Lebergang → Ductus hepaticus communis + Ductus cysticus → Ductus choledochus.', 'Extrahepatischer Gallenbaum bis zur Papilla duodeni major (Vateri) mit Sphincter Oddi.'], ['Leiten täglich ~600–800 mL frisch gebildete Galle direkt von der Leber in den Zwölffingerdarm.', 'Ermöglichen die Fettverdauung und entsorgen Abbauprodukte wie Bilirubin über den Darm.', 'Sekretionsdruck & Sphincter-Oddi-Steuerung lenken Galle je nach Mahlzeit in Blase oder Duodenum.'], ['Die braune Farbe des Stuhls stammt größtenteils aus dem über die Galle entsorgten Bilirubin!', 'Gallengang und Bauchspeicheldrüsengang münden meist gemeinsam in den Zwölffingerdarm.', 'Verklemmt ein Stein im Hauptgallengang, staut sich Galle zurück und färbt Haut/Augen gelb (Ikterus).'], { color: '#16a34a', clearcoat: 0.4 }),
  cystic: mkRich('Gallenblasengang', 'Ductus cysticus', ['Kurzer (~3–4 cm), leicht gewundener Verbindungsgang zwischen Gallenblase und Hauptgallengang.', 'Innen trägt seine Schleimhaut eine charakteristische Spiralfalte (Heister-Klappe).', 'Verbindet Collum vesicae biliaris mit dem Ductus hepaticus communis im Calot-Dreieck.'], ['Zweibahn-Schleuse: leitet Galle zwischen Mahlzeiten in die Blase und beim Essen wieder hinaus!', 'Spiralfalte verhindert das Abknicken des dünnen Gangs bei Druckänderungen.', 'Bidirektionaler Fluss gesteuert durch Druckgradienten zwischen Gallenblase und Sphincter Oddi.'], ['Genau dieser schmale Gang ist die typische Engstelle für wandernde Gallensteine.', 'Beim Essen entspannt sich der Ausgang im Darm und die Blase drückt Galle durch diesen Gang.', 'Ein eingeklemmter Stein im Ductus cysticus kann eine schmerzhafte Gallenblasenentzündung auslösen.'], { color: '#4ade80', clearcoat: 0.4 }),

  // === STOMACH, ESOPHAGUS, INTESTINES, PANCREAS ===
  stomach: mkRich('Magen', 'Gaster', ['J-förmiger, extrem dehnbarer Muskelsack im linken Oberbauch zwischen Speiseröhre und Zwölffingerdarm.', 'Abschnitte: Kardia, Fundus, Korpus, Antrum & Pylorus; Wand mit 3 gekreuzten glatten Muskelschichten.', 'Magendrüsen: Belegzellen (HCl, Intrinsic Factor), Hauptzellen (Pepsinogen), Nebenzellen (HCO₃⁻-Schleim).'], ['Knetet dein Essen zu Brei, tötet Keime mit starker Salzsäure (pH 1,5–2) und startet die Eiweißverdauung!', 'Portioniert Speisebrei gezielt über den Pförtner (Pylorus) weiter und ermöglicht Vitamin-B12-Aufnahme.', 'H⁺/K⁺-ATPase-Säuresekretion (Gastrin/Histamin/ACh), Pepsin-Proteolyse & rezeptive Relaxation (~1,5 L).'], ['Eine dicke, basische Schleimschicht verhindert, dass sich der Magen mit seiner eigenen Säure selbst verdaut!', 'Ohne Intrinsic Factor aus dem Magen kann Vitamin B12 später im Dünndarm nicht aufgenommen werden.', 'Störung der Schleimbarriere (z. B. durch Helicobacter pylori oder NSAR) begünstigt Magengeschwüre.'], { color: '#c96b4d', clearcoat: 0.32 }),
  esophagus: mkRich('Speiseröhre', 'Oesophagus', ['Ca. 25 cm langer elastischer Muskelschlauch vom Rachen hinter der Luftröhre durchs Zwerchfell zum Magen.', 'Oben quergestreifte, unten glatte Ring- und Längsmuskulatur plus oberer und unterer Schließmuskel.', 'Mehrschichtig unverhorntes Plattenepithel; 3 physiologische Engstellen (Ringknorpel, Aorta, Zwerchfell).'], ['Befördert jeden Bissen per Muskelwelle (Peristaltik) in 5–8 Sekunden sicher in den Magen – selbst im Handstand!', 'Verhindert über den unteren Ösophagussphinkter (UÖS) das Zurückschwappen scharfer Magensäure.', 'Primäre/sekundäre Peristaltik über N. vagus & Plexus myentericus; NO/VIP-vermittelte UÖS-Relaxation.'], ['Flüssigkeiten rauschen in etwa 1 Sekunde hinunter, feste Bissen wandern gemütlich per Muskelwelle.', 'An der Z-Linie am Mageneingang wechselt die Schleimhaut abrupt ihr Aussehen.', 'Schwäche des unteren Schließmuskels führt zu Sodbrennen (gastroösophageale Refluxkrankheit, GERD).'], { color: '#d47c6a', clearcoat: 0.25 }),
  duodenum: mkRich('Zwölffingerdarm', 'Duodenum', ['C-förmiger erster Dünndarmabschnitt (~25 cm = 12 Fingerbreiten) rund um den Kopf der Bauchspeicheldrüse.', 'Verläuft überwiegend hinter dem Bauchfell; hier münden Gallen- und Bauchspeicheldrüsengang.', 'Pars sup./desc./horiz./asc., Papilla duodeni major (Vateri) und alkalische Brunner-Drüsen.'], ['Neutralisiert den extrem sauren Magenbrei blitzschnell und mischt Galle sowie Verdauungsenzyme unter!', 'Startet die eigentliche chemische Hauptzerlegung von Fetten, Eiweißen und Kohlenhydraten.', 'S-Zellen (Sekretin → HCO₃⁻) und I-Zellen (CCK → Galle & Enzyme) steuern die Verdauung hormonell.'], ['Trotz seiner kurzen Länge ist er die entscheidende Schaltstelle zwischen Magen, Leber und Pankreas!', 'Brunner-Drüsen bilden basischen Schleim zum Schutz vor der eintreffenden Magensäure.', 'Der Anfangsteil (Bulbus duodeni) ist besonders häufig von säurebedingten Geschwüren betroffen.'], { color: '#e39f79' }),
  jejunum: mkRich('Leerdarm', 'Jejunum', ['Zweiter, rund 2 Meter langer Abschnitt des Dünndarms im linken Mittelbauch mit dichten Schleimhautfalten.', 'Besonders hohe Kerckring-Falten, lange Darmzotten und dichte Gefäßarkaden.', 'Ca. 2/5 des freien Dünndarms; riesige Oberflächenvergrößerung (~600× inkl. Bürstensaum-Mikrovilli).'], ['Hier saugt dein Körper den Großteil aller Zucker-, Eiweiß- und Fett-Bausteine ins Blut und die Lymphe!', 'Hauptort der enzymatischen Endspaltung am Bürstensaum und der aktiven Nährstoffresorption.', 'SGLT1/GLUT5/GLUT2 (Zucker), PEPT1 (Peptide), Mizellenaufnahme & Chylomikronen-Transport über Chylusgefäße.'], ['Zusammen mit Falten, Zotten und Mikrovilli erreicht der Dünndarm eine Oberfläche wie eine kleine Wohnung!', 'Sein Name „Leerdarm“ entstand, weil er bei Untersuchungen meist rasch weiterbefördert und leer wirkt.', 'Bei Zöliakie flachen die feinen Darmzotten durch Gluten-Entzündung ab → Nährstoffmangel.'], { color: '#e6a685' }),
  ileum: mkRich('Krummdarm', 'Ileum', ['Letzter, rund 3 Meter langer Abschnitt des Dünndarms bis zur Einmündung rechts unten in den Dickdarm.', 'Etwas engere Wand mit vielen eingebauten Lymphfollikel-Haufen (Peyer-Plaques) in der Schleimhaut.', 'Mündet über die Ileozökalklappe (Bauhin-Klappe) ins Zäkum; GALT-reiches terminales Ileum.'], ['Holt lebenswichtiges Vitamin B12 und gebrauchte Gallensäuren zurück und schult das Darm-Immunsystem!', 'Resorbiert spezifisch Vitamin B12-Intrinsic-Factor-Komplexe sowie ~95 % der Gallensäuren.', 'Enterohepatischer Kreislauf über ASBT-Transporter; Cubilin-Rezeptoren für B12; M-Zellen über Peyer-Plaques.'], ['Fast 70 % aller Immunzellen deines Körpers arbeiten eng rund um die Darmschleimhaut!', 'Die Bauhin-Klappe verhindert, dass Dickdarmbakterien rückwärts in den Dünndarm wandern.', 'Entzündungen des terminalen Ileums (z. B. Morbus Crohn) können zu Vitamin-B12-Mangel führen.'], { color: '#d98e68' }),
  appendix: mkRich('Wurmfortsatz', 'Appendix vermiformis', ['Etwa fingerlanger (~8–10 cm), schmaler Blindsack am untersten Ende des Blinddarms rechts unten.', 'Wand ist extrem dicht gespickt mit lymphatischem Abwehrgewebe („Darmtonsille“).', 'Intraperitonealer Anhang am Zäkum mit eigenem Mesoappendix; hohe GALT-Dichte.'], ['Dient als sicherer Schutzbunker für nützliche Darmbakterien nach Durchfällen und hilft der Immunabwehr!', 'Unterstützt die schnelle Neubesiedlung der Darmflora nach Infektionen.', 'Reservoir („Safe House“) für kommensale Biofilme & mukosale IgA-Immunität.'], ['Lange dachte man, er sei nutzlos – heute kennt man seine wertvolle Rolle fürs Mikrobiom!', 'Eine „Blinddarmentzündung“ ist medizinisch fast immer eine Entzündung genau dieses Wurmfortsatzes.', 'Typischer Druckschmerz am McBurney-Punkt rechts im Unterbauch weist auf eine akute Appendizitis hin.'], { color: '#b57450' }),
  'ascending-colon': mkRich('Aufsteigender Dickdarm', 'Colon ascendens', ['Steigt rechts im Bauch vom Blinddarm gerade nach oben bis unter die rechte Leberkante.', 'Charakteristisch ausgebuchtet (Haustren) und von drei äußeren Muskelbändern (Tänien) durchzogen.', 'Sekundär retroperitoneal bis zur Flexura coli dextra; kraniale Weiterleitung per Segmentierung.'], ['Entzieht dem noch flüssigen Speisebrei einen Großteil seines Wassers und wichtiger Salze!', 'Startet die mikrobielle Fermentation unverdaulicher Ballaststoffe durch Milliarden gute Bakterien.', 'Hohe elektrogene Na⁺-Resorption (Aldosteron-sensitiver ENaC) & Bildung kurzkettiger Fettsäuren (SCFA).'], ['Aus etwa 1,5 Liter dünnem Brei pro Tag macht dein Dickdarm am Ende rund 150 g festen Stuhl!', 'Ballaststoffe aus Gemüse und Vollkorn sind das Lieblingsfutter deiner Darmbakterien.', 'Das produzierte Butyrat ist die wichtigste Energiequelle direkt für die Zellen der Dickdarmwand!'], { color: '#c78358' }),
  'transverse-colon': mkRich('Querverlaufender Dickdarm', 'Colon transversum', ['Zieht bogenförmig quer durch den Oberbauch von der Leber rechts hinüber bis zur Milz links.', 'Frei beweglicher, rund 50 cm langer Dickdarmabschnitt, aufgehängt am Mesocolon transversum.', 'Intraperitoneales Segment mit tiefen Haustren und Übergang der Gefäßversorgung (AMS → AMI).'], ['Mischt den Darminhalt gründlich durch, spart Wasser und lässt Darmbakterien wertvolle Vitamine bauen!', 'Verlangsamt den Transport durch kräftige Durchmischungsbewegungen (Haustration) für maximale Resorption.', 'Bakterielle Synthese von Vitamin K & B-Vitaminen; Wasser- und Elektrolyt-Homöostase.'], ['Hier sitzen Billionen nützlicher Mikroben, die deine Verdauung und Abwehr unterstützen.', 'Täglich lösen 2–3 große Massenbewegungen den Weitertransport Richtung Enddarm aus.', 'Die linke Biegung (Flexura coli sinistra, Cannon-Böhm-Punkt) markiert die Grenze von Vagus- und Sakralnerven.'], { color: '#cf8c61' }),
  'descending-colon': mkRich('Absteigender Dickdarm & Sigma', 'Colon descendens & sigmoideum', ['Verläuft links im Bauch abwärts und macht im linken Unterbauch eine elegante S-Schleife (Sigma).', 'Speichert den zunehmend eingedickten Darminhalt kurz vor dem Übergang in den Mastdarm.', 'Sekundär retroperitoneales Colon descendens → intraperitoneales Colon sigmoideum (Mesosigma).'], ['Dickt unverdauliche Reste fertig ein und schiebt sie schubweise Richtung Enddarm.', 'Regelt den letzten Schritt der Wasserrückgewinnung und dient als flexibler Zwischenspeicher.', 'Hohe Wandspannung im S-förmigen Sigma begünstigt gezielte Propulsionswellen ins Rektum.'], ['Ausreichend trinken und Bewegung halten diesen Abschnitt geschmeidig und aktiv!', 'Das S-förmige Sigma liegt beweglich im linken Unterbauch.', 'Im Sigma entstehen durch erhöhten Innendruck besonders häufig kleine Wandausstülpungen (Divertikel).'], { color: '#bc754a' }),
  rectum: mkRich('Mastdarm (Rektum)', 'Rectum', ['Letzte ~15 cm des Dickdarms direkt vor dem Kreuzbein bis zum Ausgang (Analkanal).', 'Erweiterte Ampulla recti mit feinen Dehnungsfühlern sowie innerem und äußerem Schließmuskel.', 'Kohlrausch-Falten, Plexus haemorrhoidalis & Kontinenzorgan (M. sphincter ani int./ext. + M. puborectalis).'], ['Meldet dem Gehirn zuverlässig, wenn es Zeit für die Toilette ist, und hält bis dahin sicher dicht!', 'Koordiniert den feinen Wechsel zwischen Speichern (Kontinenz) und bewusster Entleerung.', 'Rektoanaler Inhibitionsreflex prüft den Inhalt; willkürliche Entspannung des äußeren Sphinkters.'], ['Ein schlaues Gefäßpolster im Ausgang dichtet sogar Luft und Flüssigkeit fein ab!', 'Nervensensoren unterscheiden zuverlässig zwischen Luft und festem Inhalt.', 'Erweiterungen des Schwellkörper-Gefäßpolsters führen klinisch zu Hämorrhoiden.'], { color: '#a8623b' }),
  pancreas: mkRich('Bauchspeicheldrüse', 'Pancreas', ['Keilförmige, gelbliche Drüse quer tief hinter dem Magen – vom Zwölffingerdarm bis zur Milz.', 'Vereint zwei Drüsen in einem Organ: Verdauungsdrüse (98 %) und Hormon-Inseln (2 %).', 'Caput, Corpus, Cauda; exokrine Azini (Ductus Wirsungianus) & endokrine Langerhans-Inseln.'], ['Liefert die stärksten Verdauungsenzyme für Fette, Eiweiße und Stärke PLUS Insulin für den Blutzucker!', 'Bildet ~1,5 L bikarbonatreichen Verdauungssaft/Tag sowie Insulin (senkt Zucker) & Glukagon (hebt Zucker).', 'Proenzyme (Trypsinogen etc.) schützen vor Selbstverdauung; β-Zellen (Insulin) & α-Zellen (Glukagon).'], ['Die Verdauungsenzyme werden sicher „ausgeschaltet“ produziert und erst im Darm scharf geschaltet!', 'Ohne Insulin kann Zucker aus dem Blut nicht in Muskel- und Fettzellen gelangen.', 'Störungen der Insulinproduktion oder -wirkung führen zum Diabetes mellitus.'], { color: '#deb268' }),
  'pancreatic-head': mkRich('Pankreaskopf', 'Caput pancreatis', ['Dicker rechter Anfangsteil der Bauchspeicheldrüse – liegt genau in der C-Schlinge des Zwölffingerdarms.', 'Wird hinten vom Hauptgallengang durchzogen und trägt den hakenförmigen Processus uncinatus.', 'Enge topografische Beziehung zu Duodenum, Ductus choledochus, V. portae & A. mesenterica superior.'], ['Sammelt die Verdauungssäfte der gesamten Drüse und leitet sie an der Papilla Vateri ins Duodenum.', 'Produziert hochkonzentrierte Lipase, Amylase, Proteasen und säureneutralisierendes Bikarbonat.', 'Mündungszone von Ductus pancreaticus major & Ductus choledochus am Sphincter Oddi.'], ['Weil der Gallengang hier durchläuft, liegen Verdauungs- und Gallenwege eng zusammen.', 'Ein reibungsloser Abfluss schützt die Drüse vor schmerzhaftem Sekretstau.', 'Raumforderungen im Pankreaskopf fallen oft früh durch schmerzlosen Gallenstau (Ikterus) auf.'], { color: '#dcb065' }),
  'pancreatic-body-and-tail': mkRich('Pankreaskörper & -schwanz', 'Corpus & Cauda pancreatis', ['Schlanker Mittel- und Endabschnitt quer hinter dem Magen bis hinüber zum Milzhilus.', 'Körper liegt retroperitoneal vor der Wirbelsäule; Schwanz ragt frei Richtung Milz.', 'Höchste Dichte an endokrinen Langerhans-Inseln (~1 Mio. Inseln mit β-, α-, δ- & PP-Zellen).'], ['Hier sitzen besonders viele kleine Hormon-Inseln, die deinen Blutzucker rund um die Uhr steuern!', 'Misst laufend den Blutzuckerspiegel und schüttet exakt dosiertes Insulin oder Glukagon ins Blut aus.', 'Glukose-sensing über GLUT2 + Glukokinase → ATP-K⁺-Kanal-Schluss → Ca²⁺-abhängige Insulin-Exozytose.'], ['Obwohl die Hormon-Inseln nur 1–2 % der Drüse ausmachen, regeln sie deine gesamte Energieverteilung!', 'Insulin wirkt direkt über die Pfortader zuerst an der Leber.', 'Nach einer Mahlzeit schaltet Insulin die Leber sofort auf Zuckerspeicherung (Glykogen) um.'], { color: '#e5be74' }),
  'pancreatic-duct': mkRich('Bauchspeicheldrüsengang', 'Ductus pancreaticus (Wirsung)', ['Langer zentraler Sammelkanal, der wie eine Fischgräte quer durch die ganze Drüse zieht.', 'Nimmt hunderte feine Seitenäste aus den Drüsenläppchen auf und mündet ins Duodenum.', 'Ductus pancreaticus major mit zentroazinären Zellen (CFTR-gesteuerte HCO₃⁻-Sekretion).'], ['Transportiert täglich rund 1,5 Liter basischen Enzymsaft sicher in den Zwölffingerdarm!', 'Spült alkalische Bikarbonatlösung in den Darm, damit die Enzyme bei pH ~8 optimal arbeiten.', 'Sekretin stimuliert den flüssig-alkalischen Fluss, CCK den enzymreichen Anteil.'], ['Erst im Zwölffingerdarm aktiviert das Enzym Enteropeptidase die angelieferten Verdauungsenzyme.', 'So bleibt die Bauchspeicheldrüse selbst vor Verdauung geschützt.', 'Gallengangssteine an der gemeinsamen Mündung können einen Rückstau und akute Pankreatitis auslösen.'], { color: '#fef08a' }),

  // === KIDNEYS & BLADDER ===
  'right-kidney': mkRich('Rechte Niere', 'Ren dexter', ['Bohnenförmiges Filterorgan rechts hinten im Bauch – liegt wegen der großen Leber ~2 cm tiefer als links!', 'Besteht aus Rinde (~1 Mio. Nephrone), Markpyramiden, Kelchen und Nierenbecken.', 'Retroperitoneal (Th12–L3); GFR ~60 mL/min pro Niere; JGA (Renin) & Erythropoetin-Synthese.'], ['Wäscht dein Blut blitzsauber, regelt Wasser, Salze und Blutdruck und hilft bei der Blutbildung!', 'Filtert Abfallstoffe (Harnstoff, Kreatinin) und gewinnt ~99 % des Wassers und Zuckers zurück.', 'Glomeruläre Filtration, tubuläre Rückresorption, Gegenstromkonzentrierung & RAAS-Blutdrucksteuerung.'], ['Jeden Tag fließen rund 1.500 Liter Blut durch beide Nieren – etwa 300-mal dein gesamtes Blutvolumen!', 'Die Nieren bilden das Hormon EPO, das im Knochenmark neue rote Blutzellen anregt.', 'Niereninsuffizienz stört gleichzeitig Entgiftung, Blutdruck, Säure-Basen-Haushalt und Vitamin-D-Aktivierung.'], { color: '#873328', clearcoat: 0.4 }),
  'left-kidney': mkRich('Linke Niere', 'Ren sinister', ['Liegt hinten links neben der Wirbelsäule etwas höher als rechts, geschützt unter den untersten Rippen.', 'Bohnenförmige Struktur (~11 cm lang) mit Rinde, Mark und Nierenbecken am Hilus.', 'Retroperitoneal (Th11–L2); längere V. renalis sinistra kreuzt die Aorta zur V. cava inferior.'], ['Filtert gemeinsam mit der rechten Niere rund um die Uhr Schadstoffe und hält deinen Flüssigkeitshaushalt stabil!', 'Produziert ~180 L Primärharn/Tag (beide Nieren), den die Tubuli auf ~1,5 L Urin konzentrieren.', 'ADH-regulierte Aquaporine im Sammelrohr passen die Harnkonzentration flexibel ans Trinkverhalten an.'], ['Eine gesunde Niere allein kann sogar die Arbeit für beide übernehmen!', 'Ausreichend Wasser trinken entlastet die feinen Filter und beugt Nierensteinen vor.', 'Flankenschmerz mit Ausstrahlung in die Leiste ist typisch für einen Harnleiterstein (Nierenkolik).'], { color: '#943a2e', clearcoat: 0.4 }),
  'right-ureter': mkRich('Rechter Harnleiter', 'Ureter dexter', ['Schlanker, ~28 cm langer Muskelschlauch vom rechten Nierenbecken hinunter in die Harnblase.', 'Ausgekleidet mit dehnbarem Urothel und umgeben von kräftiger glatter Muskulatur.', 'Retroperitonealer Verlauf über M. psoas major und Iliakalgefäße; 3 physiologische Engstellen.'], ['Befördert den fertigen Urin in regelmäßigen kleinen Muskelwellen Tropfen für Tropfen in die Blase!', 'Mündet schräg durch die Blasenwand, sodass sich der Eingang bei voller Blase ventilartig verschließt.', 'Schrittmacherzellen im Nierenkelch starten 1–5 peristaltische Wellen pro Minute (Refluxschutz).'], ['Auch im Liegen fließt Urin dank der Muskelwellen zuverlässig Richtung Blase.', 'Die 3 natürlichen Engstellen sind die häufigsten Stellen, an denen Nierensteine hängen bleiben.', 'Stauung durch einen Stein erweitert das Nierenbecken (Hydronephrose) und verursacht heftige Koliken.'], { color: '#e6cfa8' }),
  'left-ureter': mkRich('Linker Harnleiter', 'Ureter sinister', ['Linker ~28–30 cm langer Muskelkanal zwischen linkem Nierenbecken und Harnblasenboden.', 'Verläuft symmetrisch links hinter dem Bauchfell hinab ins kleine Becken.', 'Urothel mit schützender Uroplakin-Crusta gegen hyperosmolaren Harn; 3 Engstellen.'], ['Leitet Urin aktiv und rückflussfrei von der linken Niere in die Harnblase.', 'Schräger Durchtritt durch den Blasenmuskel verhindert Rückfluss in die Niere beim Wasserlassen.', 'Antireflux-Mechanismus schützt das empfindliche Nierenparenchym vor aufsteigenden Keimen.'], ['Die spezielle Innenhaut (Urothel) ist komplett wasserdicht und hält stark konzentriertem Urin stand.', 'Bei jedem Ausstoß spritzt ein kleiner Urinstrahl (Ureterjet) in die Blase.', 'Angeborener vesikoureteraler Reflux kann zu wiederkehrenden Nierenbeckenentzündungen führen.'], { color: '#e6cfa8' }),
  'urinary-bladder': mkRich('Harnblase', 'Vesica urinaria', ['Dehnbarer, muskulärer Sammelbeutel vorne im kleinen Becken direkt hinter dem Schambein.', 'Wand aus kräftigem Blasenmuskel (M. detrusor) und extrem faltenreichem Übergangsepithel (Urothel).', 'Apex, Corpus, Fundus & Trigonum vesicae (Ostia ureterum + Ostium urethrae internum).'], ['Speichert Urin bequem bis ~350–500 mL und drückt ihn auf bewussten Befehl vollständig heraus!', 'Dehnungsrezeptoren melden ab ~200–300 mL Harndrang ans Rückenmark und Gehirn.', 'Speicherphase: Sympathikus entspannt Detrusor; Entleerung: Parasympathikus (S2–S4) kontrahiert Detrusor.'], ['Im leeren Zustand ist die Blase gefaltet wie ein schlaffer Ballon, voll dehnt sie sich glatt aus!', 'Dein Gehirn entscheidet bewusst, wann der äußere Schließmuskel geöffnet wird.', 'Blasenentzündungen (Zystitis) reizen die empfindliche Schleimhaut und verursachen häufigen Harndrang.'], { color: '#d98f71', clearcoat: 0.28 }),
  urethra: mkRich('Harnröhre', 'Urethra', ['Ausführungsgang vom Blasenboden nach außen (bei Frauen ~4 cm, bei Männern ~20 cm lang).', 'Abgedichtet durch einen unwillkürlichen inneren und einen bewusst steuerbaren äußeren Schließmuskel.', 'M. sphincter urethrae internus (autonom) & externus (quergestreift, N. pudendus).'], ['Leitet Urin beim Wasserlassen zügig nach außen und hält ihn dazwischen zuverlässig zurück.', 'Sichert gemeinsam mit dem Beckenboden die Kontinenz auch beim Husten, Lachen und Springen.', 'Koordinierte Sphinkter-Relaxation während Detrusorkontraktion (pontines Miktionszentrum).'], ['Kräftige Beckenbodenmuskeln unterstützen den Schließmuskel ein Leben lang!', 'Bei der Frau ist die kürzere Harnröhre der Grund für häufigere Harnwegsinfekte.', 'Beim Mann verläuft die obere Harnröhre mitten durch die Prostata.'], { color: '#38bdf8' }),

  // === REPRODUCTIVE (reproductive.glb & prostate.glb) ===
  prostate: mkRich('Prostata (Vorsteherdrüse)', 'Prostata', ['Kastanienförmige Drüse direkt unterhalb der männlichen Harnblase – umschließt den Anfang der Harnröhre.', 'Besteht aus ~30–50 verzweigten Drüsen in elastischem Muskel-Bindegewebe (periphere & Übergangszone).', 'Fibromuskuläres Stroma mit tubuloalveolären Drüsen, durchzogen von Pars prostatica urethrae & Ductus ejaculatorii.'], ['Bildet rund 30 % der Samenflüssigkeit – leicht sauer, schützend und wichtig für die Beweglichkeit!', 'Produziert das Enzym PSA, das den Samen nach der Ejakulation verflüssigt.', 'Androgenabhängige Drüse (DHT); trägt bei Ejakulation zum sicheren Verschluss des Blasenhalses bei.'], ['Weil sie die Harnröhre wie ein Ring umgibt, spürt man jede Größenzunahme direkt beim Wasserlassen.', 'Im höheren Alter wächst die innere Zone oft gutartig (benigne Prostatahyperplasie).', 'Vorsorgeuntersuchungen nutzen Tastbefund und PSA-Wert zur Früherkennung von Veränderungen.'], { color: '#d16b85', clearcoat: 0.25 }),
  'seminal-vesicles': mkRich('Samenbläschen', 'Glandulae vesiculosae', ['Zwei längliche, gekräuselte Drüsensäckchen hinter der Harnblase direkt oberhalb der Prostata.', 'Stark gewundene Drüsenschläuche, deren Ausgänge sich mit den Samenleitern vereinen.', 'Paarige akzessorische Geschlechtsdrüsen dorsal des Fundus vesicae → Ductus ejaculatorius.'], ['Liefern ~60–70 % des Ejakulats – voll Fruchtzucker (Fruktose) als direkter Treibstoff für Spermien!', 'Machen das Sekret leicht alkalisch, um Spermien im sauren Milieu der Scheide zu schützen.', 'Fruktosereiches, alkalisch gepuffertes Sekret mit Prostaglandinen und Koagulationsproteinen.'], ['Trotz des Namens „Bläschen“ speichern sie keine Spermien – sie sind echte Energiedrüsen!', 'Erst kurz vor der Ejakulation mischen sich Spermien mit ihrem nährstoffreichen Sekret.', 'Testosteron steuert Aktivität und Sekretvolumen dieser Drüsen direkt.'], { color: '#f59e0b' }),
  testes: mkRich('Hoden', 'Testes', ['Zwei ovale, pflaumengroße Organe geschützt im Hodensack außerhalb der warmen Bauchhöhle.', 'Unterteilt in ~250–300 Läppchen voller hauchfeiner Samenkanälchen und hormonbildender Zellen.', 'Tunica albuginea, Tubuli seminiferi (Sertoli-Zellen/Blut-Hoden-Schranke) & interstitielle Leydig-Zellen.'], ['Produzieren ab der Pubertät täglich Millionen neuer Samenzellen sowie das Hormon Testosteron!', 'Spermatogenese (FSH-gesteuert) dauert ~74 Tage; Leydig-Zellen bilden Testosteron (LH-gesteuert).', 'Meiotische Gametogenese unter HPG-Achse; optimale Reifungstemperatur liegt ~2 °C unter 37 °C.'], ['Darum liegen die Hoden außen im Hodensack – dort ist es exakt 2 °C kühler für gesunde Spermien!', 'Die Blut-Hoden-Schranke schützt die genetisch neuen Samenzellen vor dem eigenen Immunsystem.', 'Die plötzliche Drehung des Samenstrangs (Hodentorsion) ist ein dringender urologischer Notfall.'], { color: '#f4a5b5', clearcoat: 0.25 }),
  epididymides: mkRich('Nebenhoden', 'Epididymides', ['Sitzen kappenförmig hinten oben auf jedem Hoden – unterteilt in Kopf, Körper und Schwanz.', 'In ihrem Inneren windet sich ein einziger 5–6 Meter langer, haarfeiner Gang!', 'Ductuli efferentes → Ductus epididymidis mit hochprismatischem Epithel und Stereozilien.'], ['Die „Schwimmschule“ für Spermien: hier reifen sie 1–2 Wochen lang heran und lernen sich fortzubewegen!', 'Speichert reife Spermien geschützt im Nebenhodenschwanz bis zur Weiterleitung.', 'Flüssigkeitsresorption, funktionelle Reifung (Motilitätserwerb) und Reservoirfunktion.'], ['Frisch gebildete Spermien aus dem Hoden können noch gar nicht schwimmen – erst hier werden sie fit!', 'Nicht abgegebene Spermien werden vom Körper einfach sauber wieder abgebaut.', 'Schmerzhafte Schwellungen hier entstehen oft durch bakterielle Entzündungen (Epididymitis).'], { color: '#d946ef' }),
  'deferent-ducts': mkRich('Samenleiter', 'Ductus deferentes', ['Zwei kräftige, ~40 cm lange muskulöse Gänge – ziehen im hohen Bogen über die Blase bis zur Prostata.', 'Extrem dicke dreischichtige glatte Muskelwand im Verhältnis zum engen Innenkanal.', 'Verlauf im Funiculus spermaticus durch den Leistenkanal, Kreuzung des Ureters & Ampulla ductus deferentis.'], ['Transportieren reife Spermien per blitzschneller Muskelkontraktion vom Nebenhoden zur Prostata!', 'Schieben Spermien bei der Emission kraftvoll in den Ductus ejaculatorius.', 'Sympathisch (α₁) ausgelöste koordinierte Peristaltik der 3-schichtigen Tunica muscularis.'], ['Die erstaunlich lange Schleife durch den Leistenkanal rührt daher, dass die Hoden vor der Geburt hinabwandern!', 'Die kräftige Muskelwand fühlt sich fast so fest an wie eine kleine Schnur.', 'Bei einer Sterilisation des Mannes (Vasektomie) wird dieser Gang minimalinvasiv unterbrochen.'], { color: '#facc15' }),
  'corpora-cavernosa': mkRich('Schwellkörper', 'Corpora cavernosa penis', ['Zwei paarige, zylinderförmige Schwammkörper entlang der Oberseite des Penis.', 'Umgeben von einer straffen Bindegewebshülle (Tunica albuginea) und durchzogen von Bluträumen.', 'Kavernöse Sinusoide mit glatter Trabekelmuskulatur, Aa. profundae penis & Aa. helicinae.'], ['Füllen sich bei Erregung blitzschnell mit arteriellem Blut und drosseln den venösen Abfluss für Stabilität.', 'Ermöglichen die Erektion über parasympathische Gefäßerweiterung.', 'NO → Guanylatzyklase → cGMP↑ → Relaxation glatter Muskelzellen → venöse Kompression an der Tunica.'], ['Das Prinzip funktioniert wie ein biologischer Hydraulik-Mechanismus!', 'Gesunde Blutgefäße sind entscheidend – Gefäßgesundheit schützt Herz und Schwellkörper gleichermaßen.', 'PDE-5-Hemmer verlängern den Abbau von cGMP und verstärken die physiologische Gefäßerweiterung.'], { color: '#c94c6f' }),
  'corpus-spongiosum': mkRich('Harnröhrenschwellkörper', 'Corpus spongiosum', ['Unpaarer unterer Schwellkörper, der die Harnröhre weich umschließt und vorne die Eichel bildet.', 'Besitzt eine dünnere, elastischere Hülle als die beiden oberen Schwellkörper.', 'Umhüllt die Pars spongiosa urethrae von Bulbus penis bis Glans penis.'], ['Polstert die Harnröhre weich ab, damit sie auch bei Erektion offen und durchgängig bleibt!', 'Verhindert ein Abdrücken der Harnröhre während der Ejakulation.', 'Niedrigerer Innendruck als in den Corpora cavernosa schützt das Harnröhrenlumen.'], ['Ein cleveres Detail der Anatomie: weicher Druck schützt den zentralen Kanal zuverlässig.', 'Setzt sich nahtlos in die besonders sensible Eichel fort.', 'Verletzungen im Dammbereich können die empfindliche Harnröhre im Bulbus betreffen.'], { color: '#e07a96' }),
  'glans-penis': mkRich('Eichel', 'Glans penis', ['Abgerundetes vorderes Ende des Harnröhrenschwellkörpers mit der äußeren Harnröhrenmündung.', 'Dünne, äußerst nervenreiche Haut ohne Fettgewebe, meist schützend von der Vorhaut bedeckt.', 'Hohe Dichte freier Nervenendigungen und Genitalkörperchen (N. dorsalis penis aus N. pudendus).'], ['Wichtigstes Sinnes- und Berührungsorgan zur Steuerung der sexuellen Erregungsreflexe.', 'Schützt als elastisches Polster die Spitze der Schwellkörper.', 'Sensorische Afferenzen triggern sakrale (S2–S4) Erektions- und Ejakulationsreflexbögen.'], ['Ihre enorme Nervenzahl macht sie zu einer der empfindlichsten Hautregionen überhaupt.', 'Der Kranzrand (Corona glandis) enthält feine Talgdrüsen zum Hautschutz.', 'Eine zu enge Vorhaut (Phimose) lässt sich nicht schmerzfrei zurückziehen und sollte ärztlich beurteilt werden.'], { color: '#d9718b' }),

  // === LYMPH NODE (lymph-node.glb) ===
  capsule: mkRich('Lymphknoten-Kapsel', 'Capsula fibrosa', ['Feste, elastische Bindegewebshülle rund um den bohnenförmigen (~0,5–2 cm) Lymphknoten.', 'Sendet strahlenförmige Stützbälkchen (Trabekel) ins Innere; darunter liegt der Randsinus.', 'Straffes Kollagengewebe + Sinus subcapsularis als erste Auffangzone aller zuführenden Lymphgefäße.'], ['Schützt das zarte Immungewebe und lenkt einströmende Lymphe gezielt am Rand entlang ins Filterinnere.', 'Dehnt sich bei Infekten elastisch aus, wenn sich Millionen Immunzellen rasant vermehren.', 'Subkapsuläre Makrophagen fangen Viren und Bakterien sofort ab und reichen Antigene an B-Follikel weiter.'], ['Wenn du bei Halsschmerzen kleine Knötchen am Hals tastest, arbeiten genau diese Filter auf Hochtouren!', 'Über 600 Lymphknoten stehen im ganzen Körper als Wachstationen bereit.', 'Weiche, druckschmerzhafte Schwellungen sprechen meist für aktive Infektabwehr (reaktive Lymphadenitis).'], { color: '#10b981', opacity: 0.62 }),
  follicles: mkRich('B-Zell-Follikel (Keimzentren)', 'Folliculi lymphoidei', ['Kugelige Zellnester in der äußeren Rinde des Lymphknotens direkt unter der Kapsel.', 'In Ruhe Primärfollikel; bei Kontakt mit Erregern bilden sie große, aktive Keimzentren (Sekundärfollikel).', 'B-Lymphozyten, follikuläre dendritische Zellen (FDC) & T-follikuläre Helferzellen (Tfh).'], ['Die „Antikörper-Schmiede“: hier entwickeln B-Zellen exakt passende Antikörper gegen Bakterien und Viren!', 'Wählen per Wettbewerb die treffsichersten Antikörper aus und bilden langlebige Gedächtniszellen.', 'Somatische Hypermutation, Affinitätsreifung und Immunglobulin-Klassenwechsel (IgM → IgG/IgA).'], ['Hier entsteht dein Immungedächtnis, das dich nach Impfungen oder Infekten jahrelang schützt!', 'Bei einer aktiven Infektion vergrößern sich diese Keimzentren dramatisch.', 'Das Zusammenspiel von B-Zellen und T-Helferzellen verhindert Fehlalarme gegen eigene Körperzellen.'], { color: '#38bdf8', clearcoat: 0.3 }),
  paracortex: mkRich('T-Zell-Zone (Parakortex)', 'Paracortex', ['Breite mittlere Schicht direkt unterhalb der B-Zell-Follikel rund um das innere Mark.', 'Dicht besiedelt von T-Helferzellen, T-Killerzellen und aus dem Gewebe eingewanderten dendritischen Spähern.', 'Thymusabhängige Zone mit spezialisierten hochendothelialen Venolen (HEV) für Lymphozyten-Einwanderung.'], ['Die „Einsatzzentrale“: Späher zeigen Erreger-Bruchstücke vor und aktivieren gezielt T-Killerzellen gegen Viren!', 'Stimmt zelluläre Abwehr (gegen virusbefallene Zellen) und B-Zell-Hilfe präzise aufeinander ab.', 'MHC-I-Präsentation aktiviert zytotoxische CD8⁺-T-Zellen; MHC-II aktiviert CD4⁺-T-Helferzellen (Priming).'], ['T-Zellen patrouillieren täglich durch hunderte Lymphknoten auf der Suche nach ihrem genau passenden Ziel!', 'Über spezielle Venolen (HEVs) steigen T-Zellen gezielt aus dem Blutstrom hier aus.', 'Ohne aktivierte CD4⁺-T-Helferzellen brechen sowohl Antikörper- als auch Virusabwehr stark ein.'], { color: '#c084fc' }),
  'lymph-medulla': mkRich('Lymphknoten-Mark', 'Medulla nodi lymphoidei', ['Innerste Zone nahe der Einbuchtung (Hilus) aus verzweigten Zellsträngen und weiten Sammelkanälen.', 'Markstränge voller reifer Plasmazellen umgeben von makrophagenreichen Marksinus.', 'Plasmazell-Stränge + Sinus medullares als letzte Reinigungsstufe vor dem abführenden Lymphgefäß.'], ['Fertige Plasmazellen produzieren hier tausende Antikörper pro Sekunde und geben sie in die Lymphe ab!', 'Makrophagen fischen letzte Zelltrümmer und Erreger aus der durchströmenden Flüssigkeit.', 'Humorale Effektor-Exportzone: Antikörper und aktivierte Effektorlymphozyten gelangen Richtung Blut.'], ['Eine einzige reife Plasmazelle stellt bis zu 2.000 Antikörper-Moleküle pro Sekunde her!', 'Die Lymphe verlässt den Knoten deutlich zell- und antikörperreicher, als sie ankam.', 'Dank mehrerer hintereinander geschalteter Knoten wird Lymphe mehrstufig fast keimfrei gefiltert.'], { color: '#fbbf24' }),
  'afferent-vessels': mkRich('Zuführende Lymphgefäße', 'Vasa lymphatica afferentia', ['Mehrere dünne, durchscheinende Gefäße, die rundherum von außen durch die Kapsel eintreten.', 'Tragen kleine Einbahn-Klappen, sodass Flüssigkeit niemals rückwärts fließen kann.', 'Drainieren interstitielle Flüssigkeit, freie Antigene und wandernde dendritische Zellen in den Randsinus.'], ['Bringen überschüssige Gewebsflüssigkeit und eingefangene Keime zur Kontrolle in den Filterknoten!', 'Leiten rund 2 Liter Gewebsflüssigkeit pro Tag im ganzen Körper zurück Richtung Blutkreislauf.', 'Sicherstellung der Gewebehomöostase und schneller Antigen-Transport aus entzündeten Arealen.'], ['Ohne dieses Drainagesystem würden Arme und Beine rasch stark anschwellen (Lymphödem)!', 'Viele zuführende Gänge bremsen den Strom im Knoten wie ein Flussdelta – ideal zum gründlichen Filtern.', 'Auch Tumorzellen können über diese Bahnen in den ersten Wächterlymphknoten (Sentinel) gelangen.'], { color: '#34d399' }),
  'efferent-vessel': mkRich('Abführendes Lymphgefäß', 'Vas lymphaticum efferens', ['Ein einzelnes, größeres Sammelgefäß, das an der Einbuchtung (Hilus) den Knoten verlässt.', 'Besitzt ebenfalls feine Klappen und führt zum nächsten Knoten oder großen Lymphstamm.', 'Leitet gefilterte Lymphe, Antikörper und Effektor-T-Zellen Richtung Ductus thoracicus → Venenwinkel.'], ['Transportiert die gereinigte Lymphe samt frisch alarmierten Abwehrzellen zurück ins Blut!', 'Verbindet ganze Ketten von Lymphknoten zu einer mehrstufigen Sicherheitskontrolle.', 'Rückführung in den Blutkreislauf am linken/rechten Venenwinkel (V. subclavia + V. jugularis int.).'], ['Über den Milchbrustgang (Ductus thoracicus) gelangt die Lymphe schließlich knapp vorm Herzen ins Venenblut.', 'Aus dem Darm transportiert Lymphe zusätzlich frisch aufgenommene Fette!', 'Wenn viele zuführende Gefäße auf ein abführendes treffen, steigt die Verweilzeit zur Immunprüfung.'], { color: '#059669' }),
  'blood-vessels': mkRich('Blutgefäße (Hilus)', 'Vasa sanguinea', ['Kleine Arterie und Vene treten geschützt an der Einbuchtung (Hilus) in den Lymphknoten ein.', 'Verzweigen sich tief in Rinde und Parakortex zu speziellen hochendothelialen Venolen (HEV).', 'Nährversorgung + spezialisierte HEV-Endothelien mit Adhäsionsmolekülen (L-Selektin/PNAd, CCL21).'], ['Versorgen die arbeitenden Immunzellen mit Sauerstoff und dienen als „Ausstiegstor“ für neue T- und B-Zellen!', 'Ermöglichen die ständige Rezirkulation von Lymphozyten zwischen Blut und Lymphsystem.', 'Gezieltes Lymphozyten-Homing aus dem Blut direkt in den Parakortex.'], ['Rund 90 % aller Lymphozyten im Lymphknoten kommen über genau diese Blutgefäße hinein!', 'Bei Infekten steigt die Durchblutung im Knoten rasant an, um noch mehr Abwehrzellen anzulocken.', 'Diese Doppel-Anbindung an Blut und Lymphe vernetzt das gesamte Immunsystem binnen Stunden.'], { color: '#ef4444' }),

  // === SKIN (skin.glb) ===
  epidermis: mkRich('Oberhaut (Epidermis)', 'Epidermis', ['Äußerste, nur ~0,1 mm dünne Schutzschicht (an Handflächen/Fußsohlen bis 2 mm als Hornhaut).', 'Mehrschichtig verhorntes Plattenepithel ohne eigene Blutgefäße; enthält Melanozyten und Langerhans-Zellen.', '5 Schichten (Str. basale, spinosum, granulosum, lucidum, corneum) mit ständiger Mitose aus Basalzellen.'], ['Bildet deinen wasserdichten, keimabwehrenden Schutzanzug und bräunt bei Sonne zum UV-Schutz!', 'Erneuert sich von unten nach oben alle ~28 Tage komplett; verhindert Austrocknung.', 'Keratinozyten-Barriere, Melanin-UV-Abschirmung, Vitamin-D₃-Synthese & Langerhans-Immunüberwachung.'], ['Jeden Tag verlierst du Millionen winziger alter Hornschüppchen – unbemerkt und völlig gesund!', 'Der leicht saure pH-Wert (~5) der Oberfläche hält schädliche Bakterien auf Abstand.', 'Übermäßige UV-Strahlung schädigt DNA der Basalzellen und erhöht langfristig das Hautkrebsrisiko.'], { color: '#e6b898' }),
  'papillary-dermis': mkRich('Papillarschicht (obere Lederhaut)', 'Stratum papillare dermidis', ['Wellige obere Schicht der Lederhaut – verzahnt sich wie kleine Zapfen fest mit der Oberhaut.', 'Lockeres Bindegewebe voller feinster Kapillarschlingen und schneller Tastkörperchen.', 'Dermalpapillen mit Meissner-Tastkörperchen, freien Nervenendigungen und subepidermalen Kapillaren.'], ['Ernährt die blutgefäßfreie Oberhaut durch Diffusion und verleiht deinen Fingern feinsten Tastsinn!', 'Die wellige Verzahnung verhindert ein Abscheren der Oberhaut und formt deine Fingerabdrücke!', 'Nährstoffversorgung der Epidermis, Thermoregulation und hochauflösende Berührungssensorik.'], ['Deine einzigartigen Fingerabdrücke entstehen genau durch das Muster dieser Papillenleisten!', 'Wenn Haut bei starker Reibung Blasen wirft, trennt sich die Oberhaut genau an dieser Grenzschicht.', 'Meissner-Körperchen reagieren blitzschnell auf feinste Berührungen und Texturen.'], { color: '#e28c8e' }),
  'reticular-dermis': mkRich('Geflechtschicht (tiefe Lederhaut)', 'Stratum reticulare dermidis', ['Kräftige Hauptschicht der Lederhaut unter der Papillarschicht – gibt der Haut ihre enorme Reißfestigkeit.', 'Dicht verwobenes Netz aus zugfestem Kollagen und dehnbarem Elastin mit Drüsen und Haarwurzeln.', 'Kollagen Typ I/III entlang der Langer-Spaltlinien, Elastinnetze, Ruffini-Körperchen & Gefäßplexus.'], ['Macht deine Haut gleichzeitig reißfest wie Leder und flexibel wie Gummi!', 'Beherbergt Haarfollikel, Talg- und Schweißdrüsen sowie Dehnungsfühler (Ruffini-Körperchen).', 'Mechanische Zugfestigkeit, Elastizität, tiefe Wundheilung und kutane Durchblutungssteuerung.'], ['Im Alter nehmen Elastin und Kollagen langsam ab – deshalb entstehen ganz natürlich feine Falten.', 'Tätowierfarbe bleibt dauerhaft sichtbar, weil sie genau in dieser tiefen Lederhaut verankert wird.', 'Chirurgische Schnitte parallel zu den Langer-Spaltlinien heilen besonders schmal und narbenarm ab.'], { color: '#d16d72' }),
  hypodermis: mkRich('Unterhaut (Fettgewebe)', 'Tela subcutanea (Subcutis)', ['Weiche, unterschiedlich dicke Polsterschicht aus Fettläppchen unter der Lederhaut.', 'Bindegewebssepten (Retinacula cutis) verankern die Haut flexibel auf Muskelfaszien und Knochen.', 'Adipozyten-Läppchen, große Hautgefäße/Nerven und tief liegende Vater-Pacini-Vibrationskörperchen.'], ['Wirkt wie eine eingebaute Wärmedecke, federt Stöße ab und speichert langfristig Energie!', 'Ermöglicht das weiche Verschieben der Haut über Gelenken und Muskeln.', 'Thermische Isolation, mechanische Polsterung, endokrines Fettgewebe (Leptin) & Energiespeicher.'], ['An Fußsohlen und Gesäß bildet sie ein besonders stabiles Druckpolster!', 'Subkutane Injektionen (wie Insulin) werden genau in diese gut aufnahmefähige Schicht gegeben.', 'Hormonell unterschiedliche Bindegewebsarchitektur prägt die Verteilung der Fettläppchen.'], { color: '#f59e0b' }),
  'hair-shaft': mkRich('Haarschaft', 'Scapus pili', ['Der sichtbare, aus der Haut ragende Teil jedes Haars – besteht aus fest verhornten Keratinzellen.', 'Drei konzentrische Schichten: äußere Schuppenschicht (Cuticula), Rinde (Cortex) und Mark.', 'Pigmentiert durch Eumelanin (braun/schwarz) und Phäomelanin (rot/blond) im Cortex.'], ['Schützt den Kopf vor starker Sonne und Kälte; winzige Körperhärchen verstärken feinste Berührungen!', 'Dient über Nervengeflechte an der Wurzel als hochempfindlicher Luftzug- und Berührungshebel.', 'Wärmeschutz, UV-Schutz und mechanische Reizverstärkung an Haarfollikel-Rezeptoren.'], ['Ein gesundes Kopfhaar wächst etwa 1 cm pro Monat und hält erstaunliche ~100 g Zuggewicht aus!', 'Weil der Haarschaft keine Nerven enthält, tut Haare schneiden überhaupt nicht weh.', 'Wenn Melanozyten an der Wurzel im Alter weniger Pigment liefern, erscheinen Haare grau oder weiß.'], { color: '#3f3f46' }),
  'hair-follicle': mkRich('Haarfollikel (Haarwurzel)', 'Folliculus pili', ['Schlauchartige Einstülpung tief in der Lederhaut mit verdickter Haarzwiebel an der Basis.', 'Umschließt eine gut durchblutete Haarpapille, die die sich rasch teilenden Matrixzellen ernährt.', 'Stammzellnische in der Wulstregion; zyklisches Wachstum (Anagen-, Katagen-, Telogenphase).'], ['Produziert unermüdlich neue Haarzellen und erneuert jedes Haar nach einigen Jahren komplett!', 'Feine Nerven rund um den Follikel melden schon den leisesten Windhauch auf der Haut.', 'Regeneration des Haarschafts & Stammzellreserve sogar für die Heilung oberflächlicher Hautwunden!'], ['Auf deinem Kopf sitzen rund 100.000 aktive Haarfollikel – und jeder durchläuft seinen eigenen Zyklus.', 'Täglich 50–100 Haare zu verlieren ist völlig normaler Teil dieses Erneuerungskreislaufs.', 'Bakterielle Entzündungen eines Follikels nennt man Follikulitis (oder tiefer: Furunkel).'], { color: '#52525b' }),
  'sebaceous-gland': mkRich('Talgdrüse', 'Glandula sebacea', ['Kleine, traubenförmige Drüse direkt neben dem Haarfollikel in der Lederhaut.', 'Mündet kurz unter der Hautoberfläche in den Haarkanal (Ausnahme: Lippen/Lider direkt frei).', 'Holokrine Drüse: ganze lipidreiche Zellen zerfallen zu Talg (Sebum) und erneuern sich aus Basalzellen.'], ['Fettet Haut und Haare natürlich ein, schützt vor Austrocknung und pflegt den Säureschutzmantel!', 'Talg hält die Hornschicht geschmeidig und hemmt das Wachstum vieler schädlicher Keime.', 'Androgen-stimulierte Lipidsekretion (Triglyceride, Wachsester, Squalen) zur Barrierepflege.'], ['Besonders viele Talgdrüsen sitzen im Gesicht (T-Zone), auf der Kopfhaut und am oberen Rücken.', 'In der Pubertät regen Hormone die Talgdrüsen stark an.', 'Verstopfte Ausgänge plus Bakterien führen zu Mitessern und entzündlicher Akne.'], { color: '#fde047' }),
  'arrector-pili': mkRich('Haaraufrichtemuskel', 'M. arrector pili', ['Winziger, schräg verlaufender glatter Muskel zwischen unterem Haarfollikel und oberer Lederhaut.', 'Verläuft an der Seite der Talgdrüse und kann nicht willkürlich angespannt werden.', 'Sympathisch α₁-adrenerg innervierter glatter Muskel (Piloerektion).'], ['Zieht sich bei Kälte, Schreck oder Gänsehaut-Musik zusammen und stellt die Härchen steil auf!', 'Drückt dabei nebenbei etwas pflegenden Talg aus der benachbarten Drüse heraus.', 'Evolutionäres Relikt zur Vergrößerung des isolierenden Luftpolsters im Fell bzw. Drohgebärde.'], ['Gänsehaut ist ein direkter sichtbarer Beweis dafür, wie schnell dein Sympathikus reagiert!', 'Beim Menschen ohne dichtes Fell hält der Effekt kaum noch warm, bleibt aber als Reflex erhalten.', 'Gänsehaut bei ergreifender Musik zeigt die enge Verknüpfung von Emotionen und vegetativem Nervensystem.'], { color: '#dc2626' }),
  'sweat-gland': mkRich('Schweißdrüse', 'Glandula sudorifera eccrina', ['Aufgeknäuelte Drüse tief an der Grenze zur Unterhaut mit geschlängeltem Gang bis zur Hautpore.', 'Rund 2–4 Millionen ekkrine Schweißdrüsen sind über fast den gesamten Körper verteilt.', 'Sympathisch-cholinerg (M₃!) innerviert; produziert primär isotones, dann hypotones Sekret.'], ['Deine eingebaute Klimaanlage: verdunstender Schweiß kühlt den Körper bei Hitze und Sport blitzschnell ab!', 'Kann bei Höchstleistung über 1–2 Liter Kühlflüssigkeit pro Stunde abgeben.', 'Verdunstungskälte (~2.400 kJ/L) ist ab ~35 °C Umgebungstemperatur der einzige effektive Wärmeabgabemechanismus.'], ['Frischer Schweiß ist fast geruchlos – erst Hautbakterien spalten Bestandteile später auf.', 'Besonders viele Schweißdrüsen sitzen an Stirn, Handflächen und Fußsohlen.', 'Bei starkem Schwitzen verliert der Körper neben Wasser auch Kochsalz (NaCl) – daher Elektrolyte ersetzen!'], { color: '#38bdf8' }),
  'lamellar-corpuscle': mkRich('Vater-Pacini-Körperchen', 'Corpusculum lamellosum', ['Winziges, zwiebelschalenartig geschichtetes Tastkörperchen (~1–2 mm) tief in der Unterhaut.', 'Bis zu 60 dünne Bindegewebslamellen umschließen eine zentrale schnelle Nervenfaser.', 'Schnell adaptierender Mechanorezeptor (RA-II, Aβ-Faser) mit Optimalempfindlichkeit bei ~200–300 Hz.'], ['Spürt selbst feinste Vibrationen und plötzliche Druckänderungen in Millisekunden!', 'Meldet nur Veränderungen (schnelle Adaptation) – konstanten Druck blendet es rasch aus.', 'Mechanische Filterung durch flüssigkeitsgefüllte Lamellen registriert Beschleunigung und Vibration.'], ['Darum spürst du das feine Vibrieren eines Smartphones oder die Struktur von Holz beim Darüberstreichen!', 'Besonders dicht sitzen sie in deinen Fingerspitzen und Handflächen.', 'Prüfung des Vibrationsempfindens mit einer Stimmgabel testet gezielt diese Rezeptoren und Hinterstrangbahnen.'], { color: '#a855f7' }),

  // === TONGUE, PHARYNX, LARYNX, THYROID, SPLEEN, ADRENALS ===
  tongue: mkRich('Zunge (Zungenkörper)', 'Lingua', ['Beweglicher Muskelkörper am Boden der Mundhöhle, überzogen von feuchter Papillen-Schleimhaut.', 'Dreidimensional verflochtene Binnen- und Außenmuskeln mit Wall-, Pilz-, Blatt- und Fadenpapillen.', 'Hydrostatisches Muskelsystem (motorisch N. XII); Geschmack über N. VII (vorne), N. IX (hinten) & N. X.'], ['Schmeckt 5 Grundrichtungen (süß, sauer, salzig, bitter, umami), mischt Essen mit Speichel und formt Sprache!', 'Schiebt den geformten Speisebolus zum Start des Schluckreflexes gezielt in den Rachen.', 'Präzise Artikulation, Bolusformung, Tastwahrnehmung (N. V3) und gustatorische Chemorezeption.'], ['Fadenpapillen machen die Zunge rau zum Greifen von Nahrung, während Wall- und Pilzpapillen Geschmacksknospen tragen.', 'Jeder Geschmack wird auf der ganzen Zunge wahrgenommen – die alte „Zungenlandkarte“ stimmt nicht!', 'Einseitige Lähmung des N. hypoglossus (XII) lässt die herausgestreckte Zunge zur kranken Seite abweichen.'], { color: '#d45d6a', clearcoat: 0.3 }),
  epiglottis: mkRich('Kehldeckel', 'Epiglottis', ['Blattförmiger, biegsamer Knorpeldeckel hinter dem Zungengrund genau über dem Kehlkopfeingang.', 'Besteht aus elastischem Knorpel, überzogen von robuster Schleimhaut.', 'Cartilago epiglottica (verknöchert im Gegensatz zu Schild-/Ringknorpel lebenslang nie).'], ['Deine automatische Sicherheitsweiche: beim Schlucken klappt er die Luftröhre blitzschnell zu!', 'Lenkt Speisebrei und Getränke sicher seitlich vorbei in die Speiseröhre.', 'Passiv-aktive Abdeckung des Aditus laryngis durch Kehlkopfhebung in der pharyngealen Schluckphase.'], ['Deshalb kannst du nicht gleichzeitig sprechen/einatmen und schlucken!', 'Wenn man beim Essen lacht, schließt die Klappe zu spät – sofort schützt dich der Hustenreflex.', 'Schwere Schwellung (Epiglottitis) kann die Atemwege rasch verengen – medizinischer Notfall.'], { color: '#93c5fd' }),
  'hyoid-bone': mkRich('Zungenbein', 'Os hyoideum', ['Hufeisenförmiger kleiner Knochen hoch oben im Hals zwischen Unterkiefer und Kehlkopf.', 'Der einzige Knochen im ganzen menschlichen Körper ohne direkte Gelenkverbindung zu einem anderen Knochen!', 'Corpus, Cornu majus & minus; frei aufgehängt an Muskeln und Bändern zu Schädel, Zunge, Kiefer & Kehlkopf.'], ['Stabiles Zug-Fundament für Zungenbewegung, Mundöffnung und das Hochziehen des Kehlkopfs beim Schlucken!', 'Koppelt Mundbodenmuskulatur mechanisch mit der oberen Atemwegsöffnung.', 'Kraftüberträger der supra- und infrahyalen Muskelkette beim Schluckakt und Sprechen.'], ['Du kannst es sanft ganz oben am Hals über dem Kehlkopf spüren, wenn du schluckst!', 'Beim Schlucken wandert es blitzschnell nach vorne oben, damit sich der Speiseröhreneingang öffnet.', 'Die tiefe Lage des Zungenbeins und Kehlkopfs beim Menschen ermöglicht unsere enorme Lautvielfalt.'], { color: '#ece3d0' }),
  'thyroid-cartilage': mkRich('Schildknorpel (Adamsapfel)', 'Cartilago thyroidea', ['Größter Knorpel des Kehlkopfs – zwei vorne dachförmig zusammenstoßende Schutzplatten.', 'Vorne bildet der Winkel den tastbaren Adamsapfel (Prominentia laryngea).', 'Hyaliner Knorpel; innen setzen vorne beide Stimmlippen (Ligamenta vocalia) direkt an.'], ['Schützt die empfindlichen Stimmbänder wie ein Ritter-Schild und spannt sie über feine Gelenke!', 'Durch leichtes Kippen nach vorne werden die Stimmbänder länger und deine Stimme klingt höher.', 'Articulatio cricothyroidea ermöglicht die Tonhöhenmodulation über den M. cricothyroideus.'], ['In der Pubertät wächst der Schildknorpel bei Jungen stärker – längere Stimmbänder sorgen für tiefere Stimme!', 'Bei Frauen ist der vordere Winkel stumpfer (~120°), bei Männern spitzer (~90°).', 'Der Knorpel kann im höheren Erwachsenenalter teilweise verknöchern.'], { color: '#93c5fd' }),
  'cricoid-cartilage': mkRich('Ringknorpel', 'Cartilago cricoidea', ['Siegelringförmiger Knorpel genau unterhalb des Schildknorpels am Übergang zur Luftröhre.', 'Einziger rundum geschlossener Knorpelring der gesamten Atemwege – hinten breit, vorne schmal.', 'Fundament des Kehlkopfs; trägt oben hinten beide drehbaren Stellknorpel (Aryknorpel).'], ['Hält den unteren Kehlkopf stabil offen und trägt die drehbaren Stellknorpel für die Stimmbänder.', 'Dient als fester Anker für die Kehlkopfmuskeln zur Stimmritzen-Öffnung und -Schließung.', 'Verbindet Kehlkopf über das Lig. cricothyroideum mit dem Schildknorpel und abwärts mit der Trachea.'], ['Zwischen Schild- und Ringknorpel liegt eine kleine, flache Membran direkt unter der Haut.', 'In äußersten Notfällen bei blockiertem Kehlkopf sichert genau diese Stelle einen Notzugang (Koniotomie).', 'Beim Kleinkind ist die Ringknorpelebene die engste Stelle der oberen Atemwege.'], { color: '#bfdbfe' }),
  trachea: mkRich('Luftröhre', 'Trachea', ['Elastischer, ~11 cm langer Luftkanal mit hufeisenförmigen Knorpelspangen vom Kehlkopf zu den Bronchien.', 'Vorne und seitlich durch hyaline Knorpelspangen gestützt, hinten weich zur Speiseröhre.', '16–20 Cartilagines tracheales, Paries membranaceus & respiratorisches Flimmerepithel.'], ['Hält den Weg für deine Atemluft bei jedem Atemzug verlässlich offen und reinigt sie!', 'Flimmerhärchen und dünner Schleimfilm befördern eingeatmeten Staub laufend nach oben.', 'Mukoziliäre Clearance und Erwärmung/Befeuchtung der Atemluft auf dem Weg zur Bifurkation.'], ['Spürbar als geripptes Rohr vorne am Hals unterhalb des Kehlkopfs!', 'Husten beschleunigt die Luft in der Luftröhre auf bis zu 150 km/h, um Störenfriede herauszuschleudern.', 'Dauerhafte Reizung schädigt das Flimmerepithel und fördert Infektionen der unteren Atemwege.'], { color: '#cbd5e1' }),
  'thyroid-gland': mkRich('Schilddrüse', 'Glandula thyroidea', ['Schmetterlingsförmige, ~20 g leichte Hormondrüse vorne am Hals direkt unter dem Kehlkopf.', 'Zwei seitliche Lappen verbunden über einen schmalen Mittelsteg (Isthmus), voll mikroskopischer Follikel.', 'Follikel mit jodreichem Kolloid (Thyreoglobulin) sowie parafollikuläre C-Zellen (Calcitonin).'], ['Das „Gaspedal“ deines Körpers: steuert Stoffwechseltempo, Wärmeproduktion, Puls und Wachstum!', 'Bildet die Schilddrüsenhormone T₃ und T₄ (gesteuert über TSH aus der Hypophyse).', 'Jodidaufnahme über NIS-Symporter, TPO-Synthese; T₃ steigert Grundumsatz, O₂-Verbrauch und β-Rezeptoren.'], ['Für die Hormonbildung braucht die Schilddrüse zwingend Jod aus der Nahrung (z. B. Jodsalz, Seefisch)!', 'Eng an ihrer Rückseite sitzen die vier winzigen Nebenschilddrüsen für den Kalziumhaushalt.', 'Überfunktion (Hyperthyreose) macht unruhig und warm, Unterfunktion (Hypothyreose) müde und kälteempfindlich.'], { color: '#c084fc' }),
  spleen: mkRich('Milz', 'Splen (Lien)', ['Faustgroßes, weiches dunkelviolettes Organ (~150 g) geschützt links hinten unter dem Rippenbogen.', 'Besteht aus roter Pulpa (Blutfilter) und weißer Pulpa (Lymphfollikel für Immunabwehr).', 'Größtes sekundäres lymphatisches Organ mit offenen Sinusoiden im linken Oberbauch.'], ['Sortiert alte rote Blutzellen nach ~120 Tagen aus, speichert Blutplättchen und bekämpft Blut-Bakterien!', 'Trennt überalterte Erythrozyten ab, recycelt Eisen und aktiviert Antikörper gegen bekapselte Keime.', 'Blutmauserung in den Billroth-Strängen & humorale Abwehr (T-unabhängige B-Zellen) gegen Pneumo-/Meningokokken.'], ['Obwohl sie im Bauch liegt, gehört die Milz zum Immun- und Blutsystem – nicht zur Verdauung!', 'Man kann ohne Milz leben, benötigt danach aber besondere Schutzimpfungen gegen bestimmte Bakterien.', 'Wegen ihrer extremen Durchblutung sind Milzrisse bei Bauchverletzungen lebensgefährlich.'], { color: '#6e2860', clearcoat: 0.3 }),
  'right-adrenal-gland': mkRich('Rechte Nebenniere', 'Glandula suprarenalis dextra', ['Kleine, dreieckige gelbe Drüse (~5 g), die wie eine Kappe direkt auf dem oberen Pol der rechten Niere sitzt.', 'Zwei eigenständige Organe in einem: fettreiche Rinde außen (3 Zonen) und inneres Mark.', 'Rinde (Zona glomerulosa/fasciculata/reticularis) + chromaffines Mark; kurze V. suprarenalis → VCI.'], ['Bildet lebenswichtige Hormone für Salzhaushalt, Stressbewältigung und blitzschnelle Wachheit!', 'Rinde produziert Aldosteron (Blutdruck) und Cortisol (Stress/Energie); Mark liefert Adrenalin.', 'Steroidbiosynthese (ACTH/RAAS) und sympathische Katecholaminausschüttung (Adrenalin/Noradrenalin).'], ['Das Nebennierenmark reagiert bei plötzlicher Gefahr binnen Sekunden mit Adrenalin für Extra-Power!', 'Cortisol folgt einem natürlichen Tagesrhythmus: morgens hoch zum Aufwachen, abends niedrig.', 'Dauerhafter Cortisol-Überschuss verursacht das Cushing-Syndrom; Mangel die Addison-Krankheit.'], { color: '#eab308' }),
  'left-adrenal-gland': mkRich('Linke Nebenniere', 'Glandula suprarenalis sinistra', ['Halbmondförmige Hormondrüse direkt auf dem oberen Pol der linken Niere.', 'Identischer Schichtenaufbau aus Steroid-Rinde und Adrenalin-Mark wie rechts.', 'Abfluss der V. suprarenalis sinistra asymmetrisch in die linke Nierenvene (V. renalis sin.).'], ['Regelt gemeinsam mit der rechten Nebenniere Blutdruck, Blutzucker bei Stress und Kampf-oder-Flucht-Reaktionen!', 'Produziert Mineralokortikoide, Glukokortikoide, Androgene sowie Adrenalin und Noradrenalin.', 'Koordination von Stressachse (HPA) und Sympathikus-Nebennierenmark-System.'], ['Adrenalin steigert gleichzeitig Puls, Luftzufuhr und Blutzucker für schnelle Reaktionskraft.', 'Trotz des Namens hat die Nebenniere eine ganz andere Aufgabe als die Urinbildung der Niere!', 'Seltene Tumoren des Marks (Phäochromozytom) verursachen anfallsartige Blutdruckkrisen.'], { color: '#f59e0b' })
};

/** Fallback German anatomical keyword translator for fine BodyParts3D / Z-Anatomy mesh names */
const WORD_MAP: [RegExp, string][] = [
  [/\bleft\b/gi, 'Links'],
  [/\bright\b/gi, 'Rechts'],
  [/\bupper\b/gi, 'Oberer'],
  [/\blower\b/gi, 'Unterer'],
  [/\bsuperior\b/gi, 'Oberer'],
  [/\binferior\b/gi, 'Unterer'],
  [/\bmiddle\b/gi, 'Mittlerer'],
  [/\banterior\b/gi, 'Vorderer'],
  [/\bposterior\b/gi, 'Hinterer'],
  [/\bmedial\b/gi, 'Innerer'],
  [/\blateral\b/gi, 'Äußerer'],
  [/\bfrontal bone\b/gi, 'Stirnbein'],
  [/\bparietal bone\b/gi, 'Scheitelbein'],
  [/\boccipital bone\b/gi, 'Hinterhauptsbein'],
  [/\btemporal bone\b/gi, 'Schläfenbein'],
  [/\bsphenoid bone\b/gi, 'Keilbein'],
  [/\bethmoid bone\b/gi, 'Siebbein'],
  [/\bnasal bone\b/gi, 'Nasenbein'],
  [/\blacrimal bone\b/gi, 'Tränenbein'],
  [/\bzygomatic bone\b/gi, 'Jochbein'],
  [/\bmaxilla\b/gi, 'Oberkiefer'],
  [/\bpalatine bone\b/gi, 'Gaumenbein'],
  [/\binferior nasal concha\b/gi, 'Untere Nasenmuschel'],
  [/\bvomer\b/gi, 'Pflugscharbein (Nasenscheidewand)'],
  [/\bmandible\b/gi, 'Unterkiefer'],
  [/\bsacrum\b/gi, 'Kreuzbein'],
  [/\bhip bone\b/gi, 'Hüftbein'],
  [/\bfemur\b/gi, 'Oberschenkelknochen'],
  [/\bpatella\b/gi, 'Kniescheibe'],
  [/\btibia\b/gi, 'Schienbein'],
  [/\bfibula\b/gi, 'Wadenbein'],
  [/\bhumerus\b/gi, 'Oberarmknochen'],
  [/\bradius\b/gi, 'Speiche'],
  [/\bulna\b/gi, 'Elle'],
  [/\bclavicle\b/gi, 'Schlüsselbein'],
  [/\bscapula\b/gi, 'Schulterblatt'],
  [/\bsternum\b/gi, 'Brustbein'],
  [/\brib\b/gi, 'Rippe'],
  [/\bcostal cartilage\b/gi, 'Rippenknorpel'],
  [/\barteries\b/gi, 'Arterien'],
  [/\bartery\b/gi, 'Arterie'],
  [/\bveins\b/gi, 'Venen'],
  [/\bvein\b/gi, 'Vene'],
  [/\bnerves\b/gi, 'Nerven'],
  [/\bnerve\b/gi, 'Nerv'],
  [/\bligaments?\b/gi, 'Band'],
  [/\bcartilages?\b/gi, 'Knorpel'],
  [/\bmuscles?\b/gi, 'Muskel'],
  [/\bglands?\b/gi, 'Drüse'],
  [/\bconstrictor\b/gi, 'Rachenschnürer'],
  [/\blobe\b/gi, 'Lappen'],
  [/\bparathyroid\b/gi, 'Nebenschilddrüse'],
  [/\bduct\b/gi, 'Gang'],
  [/\bovary\b/gi, 'Eierstock'],
  [/\bcervix\b/gi, 'Gebärmutterhals'],
  [/\bvagina\b/gi, 'Scheide'],
  [/\bfundus\b/gi, 'Gebärmuttergrund (Fundus)'],
  [/\bbody\b/gi, 'Körper (Korpus)'],
  [/\bfimbriae\b/gi, 'Fimbrientrichter'],
  [/\bampulla\b/gi, 'Eileiter-Ampulle'],
  [/\bisthmus\b/gi, 'Isthmus'],
  [/\binfundibulum\b/gi, 'Eileitertrichter'],
  [/\bbladder\b/gi, 'Harnblase'],
  [/\bsubmandibular\b/gi, 'Unterkiefer-Speichel'],
  [/\bsublingual\b/gi, 'Unterzungen-Speichel'],
  [/\bgenioglossus\b/gi, 'M. genioglossus (Zungenmuskel)'],
  [/\bhyoglossus\b/gi, 'M. hyoglossus'],
  [/\bmylohyoid\b/gi, 'Mundbodenmuskel (M. mylohyoideus)'],
  [/\bgeniohyoid\b/gi, 'M. geniohyoideus'],
  [/\btaenia\b/gi, 'Dickdarm-Muskelband (Tänie)'],
  [/\bceliac trunk\b/gi, 'Truncus coeliacus (Bauchstamm)'],
  [/\bsplenic\b/gi, 'Milz-'],
  [/\bgastric\b/gi, 'Magen-'],
  [/\bhepatic\b/gi, 'Leber-'],
  [/\brenal\b/gi, 'Nieren-'],
  [/\bmesenteric\b/gi, 'Darm-'],
  [/\bthyroid\b/gi, 'Schilddrüsen-'],
  [/\bcarotid\b/gi, 'Halsschlag-'],
  [/\bjugular\b/gi, 'Drossel-'],
  [/\bsubclavian\b/gi, 'Schlüsselbein-'],
  [/\bbrachiocephalic\b/gi, 'Arm-Kopf-'],
  [/\bfemoral\b/gi, 'Oberschenkel-'],
  [/\biliac\b/gi, 'Becken-'],
  [/\baxillary\b/gi, 'Achsel-'],
  [/\bbrachial\b/gi, 'Oberarm-'],
  [/\bradial\b/gi, 'Speichen-'],
  [/\bulnar\b/gi, 'Ellen-'],
  [/\bpopliteal\b/gi, 'Kniekehlen-'],
  [/\btibial\b/gi, 'Schienbein-'],
  [/\bfibular\b/gi, 'Wadenbein-'],
  [/\bpulmonary\b/gi, 'Lungen-'],
  [/\baorta\b/gi, 'Aorta'],
  [/\bvena cava\b/gi, 'Hohlvene'],
  [/\bdiaphragm\b/gi, 'Zwerchfell'],
  [/\bvocal\b/gi, 'Stimm-'],
  [/\barytenoid\b/gi, 'Stell-']
];

/** Infers crisp category-specific Aufbau / Funktion / Hinweis when a fine scan node isn't explicitly listed */
function buildCategoryFallback(
  partId: string,
  german: string,
  latin: string
): {
  structure: Record<KnowledgeLevel, string>;
  func: Record<KnowledgeLevel, string>;
  clinical: Record<KnowledgeLevel, string>;
} {
  const key = `${partId} ${german} ${latin}`.toLowerCase();

  if (/arter|aorta|trunk|palmar/.test(key)) {
    return {
      structure: {
        grundschule: `${german} gehört zu den roten Schlagadern mit kräftiger, elastischer Gefäßwand.`,
        matura: `${german} (${latin}) besitzt eine muskelstarke Tunica media für den hohen arteriellen Blutdruck.`,
        uni: `Hochdruckgefäß (${latin}): Endothel (Intima), Lamina elastica, kräftige glatte Media und Adventitia.`
      },
      func: {
        grundschule: `Transportiert frisches, sauerstoffreiches Blut vom Herzen gezielt in die zugehörige Körperregion.`,
        matura: `Versorgt das Zielgewebe kontinuierlich mit Sauerstoff, Glukose und Hormonen und passt seine Weite dem Bedarf an.`,
        uni: `Sichert bedarfsgerechte Organperfusion über myogene Autoregulation, endotheliale NO-Dilatation und Sympathikotonus.`
      },
      clinical: {
        grundschule: `Regelmäßige Bewegung hält Schlagadern elastisch und frei von Ablagerungen.`,
        matura: `Verengungen durch Gefäßverkalkung (Arteriosklerose) mindern die Durchblutung unter Belastung.`,
        uni: `Klinische Relevanz: Stenosen, Aneurysmen oder thromboembolische Verschlüsse im Versorgungsgebiet.`
      }
    };
  }

  if (/vein|vene|cava|azygos|jugular/.test(key)) {
    return {
      structure: {
        grundschule: `${german} gehört zu den blauen Venen mit dünnerer, dehnbarer Wand und feinen Rückschlagklappen.`,
        matura: `${german} (${latin}) ist ein dehnbares Kapazitätsgefäß des venösen Niederdrucksystems.`,
        uni: `Niederdruck-Kapazitätsgefäß (${latin}) mit dünnerer Media und (in den Extremitäten) Endothel-Taschenklappen.`
      },
      func: {
        grundschule: `Sammelt verbrauchtes Blut aus dem Gewebe ein und führt es zurück Richtung Herz.`,
        matura: `Gewährleistet den venösen Rückstrom mithilfe von Venenklappen, Muskelpumpe und Atem-Sog.`,
        uni: `Speichert das Hauptblutvolumen (~65 %) und reguliert über den venösen Rückstrom die kardiale Vorlast.`
      },
      clinical: {
        grundschule: `Beinbewegung aktiviert die Muskelpumpe und hilft dem Blut gegen die Schwerkraft hinauf.`,
        matura: `Langes unbewegtes Sitzen oder Klappenschwäche begünstigen Blutstau und Krampfadern.`,
        uni: `Stase, Endothelschaden und Hyperkoagulabilität (Virchow-Trias) erhöhen das Risiko für Venenthrombosen.`
      }
    };
  }

  if (/nerv|plexus|cauda|spinal|medulla-oblongata/.test(key)) {
    return {
      structure: {
        grundschule: `${german} besteht aus tausenden feinen Nervenfasern gebündelt wie ein isoliertes Datenkabel.`,
        matura: `${german} (${latin}) bündelt myelinisierte und unmyelinisierte Axone in schützenden Bindegewebshüllen.`,
        uni: `Nervenstruktur (${latin}) aus Faszikeln (Epi-/Peri-/Endoneurium) mit Schwann-Zell-Myelin für schnelle Leitung.`
      },
      func: {
        grundschule: `Leitet blitzschnell Bewegungsbefehle an Muskeln und Sinnesmeldungen zurück ans Gehirn!`,
        matura: `Überträgt elektrische Aktionspotentiale (bis >100 m/s) für Motorik, Tastsinn, Schmerz und Reflexe.`,
        uni: `Saltatorische Erregungsleitung an Ranvier-Schnürringen für somatomotorische, sensible und autonome Steuerung.`
      },
      clinical: {
        grundschule: `Wenn ein Nerv kurz gedrückt wird, kribbelt der Arm oder das Bein wie „eingeschlafen“.`,
        matura: `Anhaltende Nerveneinklemmung verursacht Taubheitsgefühle, Kribbeln oder Muskelschwäche.`,
        uni: `Klinische Diagnostik über Kennmuskeln, Dermatome, Reflexstatus und Nervenleitgeschwindigkeit (NLG).`
      }
    };
  }

  if (/bone|knochen|bein|schädel|wirbel|rippe|becken|sternum|femur|tibia|fibula|humerus|radius|ulna|clavic|scapul|patella|sacrum|mandib|maxill|zahn|tooth|teeth|incisor|canine|premolar|molar|disc|bandscheibe|knorpel|cartilage/.test(key)) {
    return {
      structure: {
        grundschule: `${german} besteht aus hartem, zugleich leichtem Knochengewebe als stabiles Stützelement.`,
        matura: `${german} (${latin}) vereint feste äußere Rindenschicht (Kompakta) und federnde innere Bälkchen (Spongiosa).`,
        uni: `Osteologische Struktur (${latin}): Lamellenknochen aus Osteonen (Kollagen I + Hydroxylapatit) mit Periost.`
      },
      func: {
        grundschule: `Gibt deinem Körper Halt, schützt empfindliche Organe und dient Muskeln als stabiler Hebel!`,
        matura: `Überträgt mechanische Kräfte entlang der Belastungslinien und speichert Kalzium und Phosphat.`,
        uni: `Biomechanische Kraftübertragung, Mineralhomöostase und lebenslanges Remodeling (Osteoblasten/Osteoklasten).`
      },
      clinical: {
        grundschule: `Bewegung, Kalzium und Vitamin D machen Knochen ein Leben lang stark und belastbar!`,
        matura: `Knochen passt seine Dichte aktiv der Belastung an – bei Inaktivität baut er rasch ab.`,
        uni: `Frakturen heilen über Hämatom → Kallus → Remodeling; Hormon-/Bewegungsmangel fördert Osteoporose.`
      }
    };
  }

  if (/musc|muskel|constrictor|levator|tensor|palat|stylo|salpingo|myo|pelvic-floor|face|neck|chest|back|arms|thigh|leg/.test(key)) {
    return {
      structure: {
        grundschule: `${german} besteht aus vielen parallel gebündelten, elastischen Muskelfasern.`,
        matura: `${german} (${latin}) ist aus Faszikeln, Muskelfasern und mikroskopischen Aktin-Myosin-Sarkomeren aufgebaut.`,
        uni: `Quergestreifte Muskelgruppe (${latin}): von Faszie/Epimysium umhüllte motorische Einheiten.`
      },
      func: {
        grundschule: `Zieht sich auf Nervenbefehl zusammen und erzeugt genau abgestimmte Bewegung und Haltung!`,
        matura: `Wandelt chemische ATP-Energie in mechanische Zugkraft um und stabilisiert Gelenke im Team mit Gegenspielern.`,
        uni: `Elektromechanische Kopplung (Ca²⁺ → Troponin C → Querbrückenzyklus) für dynamische und isometrische Kraft.`
      },
      clinical: {
        grundschule: `Gute Durchblutung und Aufwärmen schützen Muskeln vor Zerrungen und Krämpfen.`,
        matura: `Gezieltes Training vergrößert den Faserquerschnitt (Hypertrophie) und verbessert die Koordination.`,
        uni: `Störungen reichen von muskulärer Dysbalance und Faserriss bis zu neurogenen Paresen.`
      }
    };
  }

  if (/lymph|thymus|nodi/.test(key)) {
    return {
      structure: {
        grundschule: `${german} gehört zum weit verzweigten Abwehr- und Drainagenetz deines Körpers.`,
        matura: `${german} (${latin}) besteht aus lymphatischen Filterknoten und feinen klappentragenden Sammelbahnen.`,
        uni: `Kompartiment des Systema lymphoideum (${latin}) mit hoher Dichte an T-, B-Lymphozyten und Makrophagen.`
      },
      func: {
        grundschule: `Filtert Gewebsflüssigkeit sauber und schickt Abwehrzellen gezielt gegen Bakterien und Viren!`,
        matura: `Prüft abfließende Lymphe auf Krankheitserreger und führt überschüssige Gewebsflüssigkeit ins Blut zurück.`,
        uni: `Regionale Antigen-Surveillance, adaptive Immunaktivierung und interstitielle Flüssigkeitsdrainage.`
      },
      clinical: {
        grundschule: `Vorübergehend geschwollene Lymphknoten zeigen oft einfach, dass deine Abwehr fleißig arbeitet.`,
        matura: `Regionale Lymphknoten schwellen gezielt im Abflussgebiet entzündeter Organe an.`,
        uni: `Klinische Beurteilung nach Größe, Konsistenz, Verschieblichkeit und Druckdolenz (Differenzialdiagnostik).`
      }
    };
  }

  return {
    structure: {
      grundschule: `${german} ist ein eigenständiger, präzise geformter Baustein dieser Körperregion.`,
      matura: `${german} (${latin}) – dreidimensional abgegrenzte anatomische Struktur aus dem medizinischen Referenzscan.`,
      uni: `Anatomisches Originalkompartiment (${latin}, BodyParts3D / Z-Anatomy) in topografischer Einbettung.`
    },
    func: {
      grundschule: `Arbeitet eng mit den direkt benachbarten Strukturen zusammen, damit das ganze Organ reibungslos läuft.`,
      matura: `Erfüllt eine klar abgegrenzte Teilfunktion im Zusammenspiel mit den umliegenden Gefäßen, Nerven und Geweben.`,
      uni: `Spezifischer struktureller und physiologischer Beitrag innerhalb der regionalen Organarchitektur.`
    },
    clinical: {
      grundschule: `Drehe das 3D-Modell und nutze den Zerlegungs-Regler, um die genaue Lage zu allen Nachbarteilen zu sehen!`,
      matura: `Die exakte räumliche Nachbarschaft im 3D-Modell erklärt viele klinische Zusammenhänge und Symptome.`,
      uni: `Exakte topografische Kenntnis der Lagebeziehungen ist Grundlage für Bildgebung und klinische Diagnostik.`
    }
  };
}

export function resolveMedicalPartMeta(
  partId: string,
  override?: Partial<MedicalPartMeta>
): MedicalPartMeta {
  const exact = PART_DICTIONARY[partId];
  if (exact) {
    const structure = override?.structure ?? toRecord(exact.aufbau);
    const func = override?.func ?? toRecord(exact.funktion);
    const clinical = override?.clinical ?? toRecord(exact.hinweis);
    return {
      label: override?.label ?? exact.label,
      latin: override?.latin ?? exact.latin,
      color: override?.color ?? exact.color,
      opacity: override?.opacity ?? exact.opacity,
      roughness: override?.roughness,
      clearcoat: override?.clearcoat ?? exact.clearcoat,
      structure,
      func,
      clinical,
      desc: override?.desc ?? func
    };
  }

  const spaced = partId
    .replace(/\.l$/i, ' (links)')
    .replace(/\.r$/i, ' (rechts)')
    .replace(/[-_]+/g, ' ')
    .trim();

  let german = spaced;
  for (const [re, rep] of WORD_MAP) {
    german = german.replace(re, rep);
  }
  german = german
    .replace(/\s+/g, ' ')
    .replace(/-\s+/g, '-')
    .trim();
  german = german.charAt(0).toUpperCase() + german.slice(1);

  const latin = spaced
    .split(' ')
    .map((w) => (w.length > 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(' ');

  const finalLabel = override?.label ?? german;
  const finalLatin = override?.latin ?? latin;
  const fb = buildCategoryFallback(partId, finalLabel, finalLatin);

  return {
    label: finalLabel,
    latin: finalLatin,
    color: override?.color,
    opacity: override?.opacity,
    roughness: override?.roughness,
    clearcoat: override?.clearcoat,
    structure: override?.structure ?? fb.structure,
    func: override?.func ?? fb.func,
    clinical: override?.clinical ?? fb.clinical,
    desc: override?.desc ?? fb.func
  };
}
