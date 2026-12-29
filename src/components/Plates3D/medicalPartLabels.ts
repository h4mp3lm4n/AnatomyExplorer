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
    [
      'Der rechte Vorhof bildet die rechte obere Ecke des Herzens im mittleren Brustraum. Hier münden die obere und die untere Hohlvene sowie das eigene Sammelgefäß des Herzmuskels (Koronarsinus). Seine Wand ist deutlich dünner als die der Herzkammern, weil er das Blut nur ein kurzes Stück weiterleiten muss.',
      'Dünnwandige Sammelkammer der rechten Herzhälfte mit kammartigen Muskelbündeln (Mm. pectinati) im rechten Herzohr und glattwandiger Veneneinmündung. Oben in seiner Wand sitzt nahe der oberen Hohlvene der Sinusknoten, der elektrische Taktgeber des Herzens. An der Scheidewand zum linken Vorhof liegt eine flache Mulde (Fossa ovalis) als Überrest einer vorgeburtlichen Verbindung.',
      'Topografisch rechts-dorsal im Mediastinum (Mittelfellraum) gelegen; glattwandiger Sinus venarum cavarum getrennt durch die Crista terminalis vom trabekulierten rechten Herzohr. Im Übergangsbereich zur V. cava superior liegt der Sinusknoten (Keith-Flack-Knoten), am Boden nahe dem Septum das Koch-Dreieck mit dem AV-Knoten (Atrioventrikularknoten).'
    ],
    [
      'Er fängt das gesamte sauerstoffarme Blut auf, das aus Kopf, Armen, Bauch und Beinen zurück zum Herzen strömt. Über die dreizipfelige Einlassklappe (Trikuspidalklappe) leitet er es direkt nach unten in die rechte Herzkammer weiter. Gleichzeitig gibt sein elektrischer Taktgeber den genauen Rhythmus für jeden einzelnen Herzschlag vor.',
      'Funktioniert als elastisches Niederdruck-Reservoir und als aktive Restfüllpumpe für die rechte Herzkammer. Während der Entspannungsphase (Diastole) fließt das Blut zunächst passiv hindurch, bevor die Vorhofkontraktion die letzten rund 20 Prozent Volumen nachschiebt. Zusätzlich löst der Sinusknoten in seiner Wand alle 60 bis 80 Mal pro Minute die elektrische Herzaktion aus.',
      'Niederdruck-Empfangskammer (~2–6 mmHg) mit Schrittmacherfunktion durch spontane diastolische Depolarisation der Sinusknoten-Zellen (HCN-Schrittmacherkanäle). Bei verstärkter Wanddehnung setzen spezialisierte Kardiomyozyten das Peptidhormon ANP (atriales natriuretisches Peptid) frei, das die Natrium- und Wasserausscheidung in den Nieren steigert und den Blutdruck senkt.'
    ],
    [
      'Der eingebaute Taktgeber passt deinen Puls in wenigen Sekunden automatisch an: beim Schlafen schlägt er ruhig und sparsam, beim Treppensteigen oder Sport sofort schneller. Weil der Vorhof den Blutdruck spürt, kann er den Nieren bei zu viel Flüssigkeit sogar ein Hormonsignal senden.',
      'Wenn sich der rechte Vorhof stärker füllt, schüttet seine Wand das Hormon ANP aus, um das Blutvolumen sanft zu entlasten. Elektrische Störsignale in den Vorhöfen können zu Vorhofflimmern führen, wodurch der geordnete Takt verloren geht.',
      'Klinisch spiegelt der rechtsatriale Druck direkt den zentralen Venendruck (ZVD) und die Volumenbelastung des rechten Herzens wider. Bei Vorhofflimmern entfällt die koordinierte Vorhofkontraktion („atrial kick“), was die Herzleistung besonders bei steifen Kammern spürbar senkt.'
    ],
    { color: '#2563eb', clearcoat: 0.35 }
  ),
  'left-atrium': mkRich(
    'Linker Vorhof',
    'Atrium sinistrum',
    [
      'Der linke Vorhof liegt hinten oben am Herzen, direkt vor der Speiseröhre und der großen Brustaorta. Von links und rechts münden insgesamt vier Lungenvenen in diesen glattwandigen Raum ein. Nach unten öffnet er sich über die zweizipfelige Mitralklappe direkt in die kräftige linke Herzkammer.',
      'Bildet den größten Teil der rückwärtigen Herzbasis und besitzt eine überwiegend glatte Innenwand mit einem kleinen, muskulösen linken Herzohr. Durch die unmittelbare Nachbarschaft zur Speiseröhre (Ösophagus) trennt beide Organe nur eine dünne Bindegewebsschicht. Vier Lungenvenen (zwei linke, zwei rechte) führen ohne Klappen direkt hinein.',
      'Dorsale Empfangskammer der linken Herzhälfte im mittleren Mediastinum mit Einmündung der vier Vv. pulmonales (Lungenvenen). Das linke Herzohr (Auricula sinistra) trägt kräftige Muskelbälkchen (Mm. pectinati), während der Ausgang über das Ostium atrioventriculare sinistrum mit der Valva mitralis (Bikuspidalklappe) zur linken Kammer führt.'
    ],
    [
      'Er nimmt das frisch mit Sauerstoff beladene, hellrote Blut auf, das aus beiden Lungenflügeln zurückkehrt. In der Entspannungsphase des Herzens füllt er die starke linke Herzkammer zügig auf, damit diese sofort genug Blut für den Körperkreislauf hat. Kurz bevor die Kammer pumpt, zieht er sich einmal kräftig zusammen und drückt die letzte Portion Blut hinein.',
      'Sammelt das oxygenierte Blut aus dem Lungenkreislauf und leitet es über die Mitralklappe in den linken Ventrikel weiter. In Ruhe reicht die passive Füllung weitgehend aus, aber bei hohem Puls unter Belastung ist der aktive Druckschub des linken Vorhofs für ein hohes Schlagvolumen entscheidend. Er puffert zudem Druckschwankungen zwischen Lunge und linker Kammer ab.',
      'Niederdruck-Reservoir (~6–12 mmHg) zwischen Lungenstrombahn und linksventrikulärer Füllungsphase (E-Welle passiv, A-Welle aktiv durch Vorhofkontraktion). Ein Druckanstieg im linken Vorhof überträgt sich mangels Venenklappen unmittelbar rückwärts in die Lungenvenen und Lungenkapillaren.'
    ],
    [
      'Die vier Lungenvenen sind eine berühmte Ausnahme im Körper: Sie heißen Venen, weil sie zum Herzen hin fließen – tragen aber trotzdem leuchtend rotes, sauerstoffreiches Blut! Weil die Speiseröhre direkt dahinterliegt, können Ärztinnen und Ärzte den linken Vorhof bei Bedarf mit einer feinen Ultraschallsonde von innen gestochen scharf untersuchen.',
      'Bei einer Verengung oder Undichtigkeit der Mitralklappe muss der linke Vorhof gegen höheren Widerstand arbeiten und dehnt sich allmählich aus. Dadurch staut sich Blut in Richtung Lunge zurück, was sich zuerst als Kurzatmigkeit bei Belastung bemerkbar macht.',
      'Die transösophageale Echokardiografie (TEE) nutzt die direkte Nachbarschaft zum Ösophagus, um das linke Herzohr hochauflösend darzustellen. Bei Vorhofflimmern ist das linke Herzohr der häufigste Entstehungsort kardialer Thromben (Blutgerinnsel), weshalb eine gezielte Gerinnungshemmung vor Schlaganfällen schützt.'
    ],
    { color: '#dc2626', clearcoat: 0.35 }
  ),
  'right-ventricle': mkRich(
    'Rechte Herzkammer',
    'Ventriculus dexter',
    [
      'Die rechte Herzkammer liegt vorne am Herzen direkt hinter dem Brustbein und schmiegt sich halbmondförmig um die runde linke Kammer herum. Ihre Muskelwand ist etwa 3 bis 4 Millimeter dünn – ungefähr ein Drittel so dick wie links. Innen bilden feine Muskelbälkchen und Sehnenfäden eine stabile Haltestruktur für die Einlassklappe.',
      'Nimmt die gesamte Vorderfläche des Herzens ein und besitzt im Querschnitt eine typische Sichelform. Der Blutstrom fließt zunächst über die Trikuspidalklappe hinein und biegt dann nach oben in den trichterförmigen Ausfluss (Conus arteriosus) zur Lungenklappe ab. Ein spezielles Muskelband (Moderatorband) führt elektrische Leitungsfasern quer durch die Kammer zur Außenwand.',
      'Sichelförmige Niederdruckkammer (Wandstärke ~3–4 mm) mit kräftigen Trabeculae carneae (Fleischbalken), drei Papillarmuskeln und der Trabecula septomarginalis (Moderatorband mit rechtem Tawara-Schenkel). Einlassbahn (Valva tricuspidalis) und glattwandige Ausstrombahn (Infundibulum → Valva trunci pulmonalis) bilden einen charakteristischen V-förmigen Flussweg.'
    ],
    [
      'Sie pumpt das verbrauchte, sauerstoffarme Blut sanft und mit niedrigem Druck direkt nebenan in beide Lungenflügel. Dort gibt das Blut Kohlendioxid ab und lädt sich sofort wieder mit frischem Sauerstoff auf. Obwohl sie mit viel weniger Druck arbeitet als die linke Seite, muss sie pro Schlag exakt dieselbe Blutmenge weiterbefördern!',
      'Erzeugt in der Auswurfphase (Systole) einen milden Druck von rund 25 mmHg – genau richtig für das feine, druckempfindliche Kapillarnetz der Lunge. Dabei verkürzt sich ihre freie Wand wie ein Blasebalg gegen die feste Kammerscheidewand. Jeder Schlag wirft in Ruhe rund 70 Milliliter Blut in den Lungenkreislauf aus.',
      'Niederdruck-Volumenpumpe (~25/4 mmHg) in strenger Serienschaltung mit dem linken Ventrikel (identisches Herzzeitvolumen von ~5 L/min in Ruhe). Die Auswurfleistung entsteht überwiegend durch longitudinale Verkürzung der Basis Richtung Spitze sowie Blasebalg-Kompression gegen das muskuläre Septum.'
    ],
    [
      'Weil die Lunge unmittelbar neben dem Herzen liegt und ihre Gefäße sehr weit und elastisch sind, braucht die rechte Kammer nur etwa ein Fünftel des Drucks der linken Seite. So bleiben die hauchdünnen Lungenbläschen vor zu hohem Flüssigkeitsdruck geschützt.',
      'Steigt der Widerstand in den Lungengefäßen dauerhaft an – etwa bei chronischen Lungenerkrankungen –, muss die dünnwandige rechte Kammer viel schwerer arbeiten. Sie verdickt zunächst ihre Wand und kann langfristig überlastet werden.',
      'Eine chronische Druckbelastung durch pulmonale Hypertonie führt zum Cor pulmonale (Rechtsherzhypertrophie bis Rechtsherzinsuffizienz). Ein akuter Gefäßverschluss der Lungenstrombahn (Lungenembolie) kann die dünne rechte Kammer binnen Minuten dekompensieren lassen.'
    ],
    { color: '#1d4ed8', clearcoat: 0.38 }
  ),
  'left-ventricle': mkRich(
    'Linke Herzkammer',
    'Ventriculus sinister',
    [
      'Die linke Herzkammer bildet die kräftige linke Seite und die nach unten-links zeigende Herzspitze. Ihre Muskelwand ist mit 10 bis 14 Millimetern etwa dreimal so dick wie die der rechten Kammer. Im Inneren sitzen zwei starke kegelförmige Papillarmuskeln, die über Sehnenfäden die Einlassklappe (Mitralklappe) wie Fallschirmleinen festhalten.',
      'Kegelförmige Hochdruckkammer mit rundem Querschnitt und mächtiger konzentrischer Herzmuskulatur (Myokard). Das Blut strömt aus dem linken Vorhof über die Mitralklappe ein und wird nach oben rechts durch die Aortenklappe in die Hauptschlagader gedrückt. Die beiden großen Papillarmuskeln verhindern, dass die Klappensegel bei hohem Druck in den Vorhof zurückschlagen.',
      'Ellipsoid-kegelförmige Hochdruckkammer (Wanddicke 10–14 mm) mit zweigeteiltem Papillarmuskelapparat (M. papillaris ant./post.) und Chordae tendineae zur Valva mitralis. Die schraubenförmig gekreuzten Muskelschichten erzeugen eine effiziente Auswring-Bewegung (Torsion) in Richtung Aortenklappe (Valva aortae).'
    ],
    [
      'Sie ist das stärkste Kraftwerk des Körpers: Mit jedem einzelnen Herzschlag presst sie frisches, sauerstoffreiches Blut durch die Hauptschlagader bis hinauf ins Gehirn und hinunter bis in die Zehenspitzen. In Ruhe wirft sie pro Schlag etwa 70 Milliliter aus – bei intensiver Bewegung kann sie ihre Leistung auf mehr als das Vierfache steigern!',
      'Baut in der Anspannungs- und Auswurfphase (Systole) einen Druck von rund 120 mmHg auf, um die Aortenklappe zu öffnen und den gesamten Körperkreislauf anzutreiben. Je stärker sie in der Ruhephase gedehnt wird, desto kräftiger zieht sie sich automatisch wieder zusammen (Frank-Starling-Mechanismus). So gleicht sie Belastungswechsel von Schlag zu Schlag selbstständig aus.',
      'Hochdruckpumpe des großen Kreislaufs (~120/8 mmHg) mit normaler Ejektionsfraktion (Auswurffraktion, EF) von 55–70 %. Durch den Frank-Starling-Mechanismus passt sich die Kontraktionskraft intrinsisch an die enddiastolische Vorlast (Füllung) an, ergänzt durch sympathische Inotropie-Steigerung über β₁-Rezeptoren.'
    ],
    [
      'Wenn du nach dem Laufen deine Hand links auf die Brust legst, spürst du genau das kraftvolle Klopfen der linken Herzspitze (Herzspitzenstoß). Regelmäßiger Ausdauersport macht diese Kammer etwas geräumiger und kräftiger, weshalb trainierte Menschen oft einen angenehm niedrigen Ruhepuls haben.',
      'Muss die linke Kammer über Jahre gegen dauerhaft erhöhten Blutdruck oder eine verengte Aortenklappe anpumpen, verdickt sich ihre Muskelwand immer weiter. Irgendwann wird der dicke Muskel steifer und lässt sich schwerer wieder mit Blut füllen.',
      'Chronische Nachlasterhöhung (arterielle Hypertonie, Aortenklappenstenose) induziert eine konzentrische linksventrikuläre Hypertrophie, die das Risiko für diastolische Herzinsuffizienz und Durchblutungsstörungen der inneren Wandschichten (Subendokard) deutlich erhöht.'
    ],
    { color: '#991b1b', clearcoat: 0.42 }
  ),
  'ventricular-wall': mkRich(
    'Herzmuskelwand & Kammerscheidewand',
    'Myocardium & Septum interventriculare',
    [
      'Die dicke mittlere Muskelschicht (Myokard) umhüllt das ganze Herz und bildet innen eine stabile Scheidewand zwischen rechter und linker Herzkammer. Anders als Arm- oder Beinmuskeln sind die Herzmuskelzellen wie ein dreidimensionales Geflecht vernetzt und in Spiralen gewickelt. Außen schützt eine glatte Hülle, innen kleidet eine spiegelglatte Schicht alle Kammern aus.',
      'Das Arbeitsmyokard liegt zwischen der inneren Auskleidung (Endokard) und der äußeren Herzoberfläche (Epikard). Die Kammerscheidewand besteht unten fast vollständig aus kräftigem Muskelgewebe und ganz oben aus einer dünnen Bindegewebsplatte. Mitten durch diese Scheidewand verlaufen die schnellen elektrischen Leitungsbahnen bis in die Herzspitze.',
      'Quergestreifte, verzweigte Kardiomyozyten verbunden über Glanzstreifen (Disci intercalares mit Desmosomen und Gap Junctions) als funktionelles Synzytium. Das Septum interventriculare (Pars muscularis & Pars membranacea) beherbergt das His-Bündel und die beiden Tawara-Schenkel des Reizleitungssystems.'
    ],
    [
      'Die Herzmuskelwand zieht sich rhythmisch zusammen und wringt das Blut wie aus einem nassen Schwamm kräftig nach oben in die großen Schlagadern aus. Gleichzeitig trennt die dichte Scheidewand das frische rote Blut links zuverlässig vom verbrauchten blauen Blut rechts. Winzige Verbindungsporen zwischen den Zellen sorgen dafür, dass Millionen Muskelzellen perfekt im Gleichtakt schlagen.',
      'Wandelt chemische Energie aus Sauerstoff, Fettsäuren und Glukose pausenlos in mechanische Pumparbeit um. Über die elektrischen Leitungsbahnen in der Scheidewand erreicht der Startimpuls zuerst die Herzspitze, sodass sich die Kammern von unten nach oben zu den Auslassklappen hin entleeren. Eine lange elektrische Ruhephase verhindert, dass sich der Herzmuskel jemals verkrampft.',
      'Elektromechanische Kopplung über Ca²⁺-induzierte Ca²⁺-Freisetzung aus dem sarkoplasmatischen Retikulum (RyR2) mit ausgeprägter Plateauphase (L-Typ-Ca²⁺-Kanäle), die eine Tetanisierung (Dauerkontraktion) physiologisch ausschließt. Die extrem hohe Mitochondriendichte (~35 % Zellvolumen) sichert rein aerobe Energiegewinnung.'
    ],
    [
      'Deine Herzmuskelzellen sind echte Ausdauerwunder: Sie schlagen über 100.000 Mal pro Tag und über 2,5 Milliarden Mal in einem langen Leben – ohne jemals eine Pause einzulegen! Damit das gelingt, sind sie randvoll mit winzigen Kraftwerken (Mitochondrien) gepackt.',
      'Wird die Blutversorgung eines Wandabschnitts durch ein verschlossenes Herzkranzgefäß unterbrochen, bekommen die Muskelzellen sofort Sauerstoffmangel. Ohne rasche Hilfe stirbt das betroffene Gewebe ab und wird durch nicht-pumpendes Narbengewebe ersetzt (Herzinfarkt).',
      'Ein angeborener Defekt in der Scheidewand (Ventrikelseptumdefekt, VSD) zählt zu den häufigsten angeborenen Herzfehlern und erzeugt einen Links-Rechts-Shunt. Elektrische Leitungsstörungen in den Septum-Schenkeln zeigen sich im EKG als Rechts- oder Linksschenkelblock.'
    ],
    { color: '#a8222d', clearcoat: 0.38 }
  ),
  'ascending-aorta': mkRich(
    'Aufsteigende Aorta (Hauptschlagader)',
    'Aorta ascendens',
    [
      'Die aufsteigende Aorta ist das allererste, etwa 5 Zentimeter lange Anfangsstück der größten Schlagader deines Körpers. Sie beginnt direkt über der Aortenklappe in der Mitte über dem Herzen und steigt schräg nach rechts oben an. Unmittelbar hinter den drei halbmondförmigen Taschen der Aortenklappe bildet ihre Wand drei kleine Ausbuchtungen.',
      'Etwa 2,5 bis 3 Zentimeter weite, außerordentlich elastische Hauptarterie im mittleren Brustraum, noch größtenteils vom Herzbeutel umschlossen. Ihre dreischichtige Wand ist besonders reich an elastischen Fasernetzen, um den enormen Auswurfdruck der linken Kammer sicher abzufedern. Aus zwei der drei kleinen Taschen an ihrer Wurzel (Sinus Valsalvae) entspringen unmittelbar die rechte und linke Herzkranzarterie.',
      'Anfangssegment der Aorta (Arterie vom elastischen Typ) vom Anulus aorticus bis zum Abgang des Truncus brachiocephalicus. Der Bulbus aortae bildet drei Sinus aortae (Valsalvae); aus dem rechten und linken Sinus gehen die Ostien der RCA und LCA ab, wodurch die Klappentaschen die Mündungen während der Systole nicht verschließen.'
    ],
    [
      'Sie fängt die volle, kraftvolle Druckwelle jedes einzelnen Herzschlags elastisch auf, dehnt sich dabei leicht aus und federt danach sanft zurück. Dadurch schiebt sie das Blut selbst in den kurzen Pausen zwischen zwei Herzschlägen gleichmäßig weiter durch den Körper. Außerdem zweigt sie als allererstes frisches Blut für die Herzkranzgefäße ab!',
      'Erfüllt die lebenswichtige Windkesselfunktion: Sie speichert einen Teil der Auswurfenergie elastisch in ihrer gedehnten Wand und gibt ihn während der Entspannungsphase (Diastole) wieder an den Blutstrom ab. So verwandelt sie das ruckartige Pumpen des Herzens in einen ruhigen, kontinuierlichen Fluss. Gleichzeitig füllt dieser Rückfederungsdruck die Herzkranzarterien optimal.',
      'Elastischer Druckspeicher (Windkesseleffekt), der die systolische Druckamplitude dämpft und den diastolischen Blutfluss sowie die koronare Perfusion aufrechterhält. Rund die Hälfte des Schlagvolumens wird während der Systole kurzfristig in der gedehnten Aortenwand zwischengespeichert.'
    ],
    [
      'Das Herz denkt zuerst an seine eigene Versorgung: Unmittelbar hinter der Ausgangsklappe nimmt es sich das sauerstoffreichste Blut für seine eigenen Kranzarterien. Nur so kann es rund um die Uhr pausenlos weiterpumpen.',
      'Mit zunehmendem Alter verlieren die elastischen Fasern der Aortenwand nach und nach etwas Spannkraft. Weil die Wand weniger nachgibt, steigt häufig der obere Blutdruckwert (Systole), während der untere Wert gleich bleibt oder sinkt.',
      'Krankhafte Erweiterungen der aufsteigenden Aorta (Aortenaneurysma) oder ein Einriss der inneren Wandschicht (Aortendissektion Typ Stanford A) sind akute herzchirurgische Notfälle, da eine Ruptur in den Herzbeutel zur lebensbedrohlichen Herzbeuteltamponade führen kann.'
    ],
    { color: '#ef4444', clearcoat: 0.48 }
  ),
  'aortic-arch': mkRich(
    'Aortenbogen',
    'Arcus aortae',
    [
      'Hoch oben über dem Herzen schlägt die Hauptschlagader einen kräftigen, eleganten Bogen nach hinten und links über die Lungenarterie hinweg. An der Oberseite dieses Bogens zweigen nacheinander drei dicke Hauptäste wie Baumstämme nach oben ab. Danach zieht die Aorta links neben der Wirbelsäule senkrecht nach unten in Brust und Bauch.',
      'Verbindet die aufsteigende Aorta mit der absteigenden Brustaorta und liegt im oberen Mittelfellraum knapp hinter dem oberen Brustbein. Seine drei großen Äste sind rechts der gemeinsame Arm-Kopf-Stamm (Truncus brachiocephalicus), in der Mitte die linke Halsschlagader und links die linke Schlüsselbeinarterie. Direkt unter dem Bogen zieht ein wichtiger Stimmbandnerv in einer engen Schleife hindurch.',
      'Bogenförmiger Abschnitt im oberen Mediastinum mit den drei supraaortalen Hauptästen (Truncus brachiocephalicus, A. carotis communis sinistra, A. subclavia sinistra). An seiner konkaven Unterseite befestigt sich das Lig. arteriosum (Botalli) zur linken Lungenarterie, um das sich der linke N. laryngeus recurrens schlingt.'
    ],
    [
      'Der Aortenbogen verteilt das frische, sauerstoffreiche Blut gezielt in zwei Hauptrichtungen: über die drei oberen Äste hinauf ins Gehirn, ins Gesicht und in beide Arme, und über den absteigenden Bogen hinunter in alle Bauchorgane und Beine. Sein sanfter Schwung lenkt den schnellen Blutstrom ohne unnötige Verwirbelungen um. Eingebaute Druckfühler in seiner Wand melden dem Gehirn laufend den aktuellen Blutdruck.',
      'Sichert die bevorzugte, hochdruckstabile Durchblutung von Gehirn und oberen Extremitäten unmittelbar nach dem Herzen. Feine Dehnungsrezeptoren (Barorezeptoren) in seiner Wand registrieren jeden Druckanstieg oder -abfall binnen Millisekunden und leiten ihn über den Vagusnerv an den Hirnstamm weiter. So stabilisiert der Körper den Blutdruck blitzschnell, etwa wenn du rasch aufstehst.',
      'Strömungsmechanisch optimierte Umleitung des Herzzeitvolumens in die supraaortale und deszendierende Strombahn. Barorezeptoren (Pressorezeptoren) im Arcus aortae liefern über afferente Fasern des N. vagus (X) zentrale Regelgrößen für den arteriellen Barorezeptorreflex im Nucleus tractus solitarii.'
    ],
    [
      'Wenn du morgens schnell aus dem Bett springst, melden die Druckfühler im Aortenbogen sofort einen kurzen Druckabfall. Binnen eines einzigen Herzschlags ziehen sich die Gefäße leicht zusammen und der Puls steigt kurz an, damit dir nicht schwindelig wird!',
      'Vor der Geburt verbindet ein kurzes Gefäß (Ductus arteriosus) die Lungenarterie direkt mit dem Aortenbogen, um die noch nicht atmende Lunge zu umgehen. Kurz nach dem ersten Atemzug verschließt sich diese Abkürzung automatisch zu einem kleinen Band.',
      'Eine angeborene Engstelle am Übergang zur absteigenden Aorta nennt man Aortenisthmusstenose; sie führt typischerweise zu hohem Blutdruck in den Armen und abgeschwächtem Puls in den Beinen. Ein Aneurysma im Bogen kann durch Druck auf den linken N. laryngeus recurrens Heiserkeit auslösen.'
    ],
    { color: '#dc2626', clearcoat: 0.48 }
  ),
  'pulmonary-trunk': mkRich(
    'Lungenarterie (Truncus pulmonalis)',
    'Truncus pulmonalis',
    [
      'Die Lungenarterie steigt vorne links direkt aus der rechten Herzkammer auf und überkreuzt dabei die aufsteigende Aorta. Nach etwa 5 Zentimetern teilt sie sich genau unterhalb des Aortenbogens T-förmig in eine linke und eine rechte Lungenarterie. An ihrem Eingang sitzt die Pulmonalklappe aus drei zarten halbmondförmigen Taschen.',
      'Kurzer, weiter Hauptstamm des Lungenkreislaufs, der an der Pulmonalklappe beginnt und noch innerhalb des Herzbeutels verläuft. Seine Wand ist deutlich dünner als die der Aorta, weil der Druck im Lungenkreislauf sehr niedrig ist. Die beiden Hauptäste ziehen jeweils direkt zum rechten und linken Lungenhilus (Lungenpforte) und verzweigen sich dort entlang der Bronchien.',
      'Beginnt am Conus arteriosus der rechten Kammer mit der Valva trunci pulmonalis und teilt sich in der Bifurcatio trunci pulmonalis in A. pulmonalis dextra und sinistra. Als elastisches Niederdruckgefäß (mittlerer Druck ~15 mmHg) führt sie funktionell venöses Blut in die kapilläre Lungenstrombahn.'
    ],
    [
      'Sie bringt das gesamte sauerstoffarme, mit Kohlendioxid beladene Blut aus der rechten Herzkammer auf direktem Weg in beide Lungenflügel. In den feinsten Verästelungen rund um die Lungenbläschen wird das Blut in weniger als einer Sekunde wieder mit frischem Sauerstoff aufgeladen. Die Taschenklappe am Eingang verhindert zuverlässig, dass Blut zwischen zwei Herzschlägen zurückläuft.',
      'Verbindet das rechte Herz als Niederdruck-Verteiler mit dem riesigen Gasaustauschnetz beider Lungen. Weil sie das Blut vom Herzen wegführt, heißt sie anatomisch Arterie – obwohl sie als einzige große Arterie nach der Geburt sauerstoffarmes Blut transportiert. Die geringe Wandspannung erlaubt eine schnelle Anpassung an steigende Durchblutung bei Sport.',
      'Zuleitendes Gefäß des kleinen Kreislaufs (Vas publicum der Lunge) mit gemischtvenöser Sauerstoffsättigung (SO₂ ~75 %). Durch den Euler-Liljestrand-Reflex (hypoxische pulmonale Vasokonstriktion) drosseln nachgeschaltete Lungenarteriolen schlecht belüftete Lungenareale gezielt zugunsten gut belüfteter Abschnitte.'
    ],
    [
      'Ein klassischer Merksatz der Anatomie wird hier besonders deutlich: „Arterie“ bedeutet immer „vom Herzen weg“, und „Vene“ bedeutet immer „zum Herzen hin“ – unabhängig davon, ob das Blut gerade viel oder wenig Sauerstoff enthält!',
      'Bei körperlicher Anstrengung öffnen sich zusätzliche feine Lungengefäße, sodass dreimal so viel Blut durch die Lunge fließen kann, ohne dass der Druck in der Lungenarterie stark ansteigt.',
      'Löst sich ein Blutgerinnsel aus den tiefen Bein- oder Beckenvenen, wandert es über das rechte Herz direkt in die Lungenarterie und kann dort eine akute Lungenembolie verursachen. Ein anhaltender Druckanstieg über 20 mmHg im Mittel definiert die pulmonale Hypertonie.'
    ],
    { color: '#3b82f6', clearcoat: 0.42 }
  ),
  'superior-vena-cava': mkRich(
    'Obere Hohlvene',
    'Vena cava superior',
    [
      'Die obere Hohlvene ist eine dicke, bläuliche Sammelvene rechts direkt neben der aufsteigenden Aorta. Sie entsteht im oberen Brustraum aus dem Zusammenfluss der beiden großen Kopf-Arm-Venen und mündet von oben direkt in den rechten Vorhof. Wie alle ganz großen Körperstammvenen besitzt sie innen keine Venenklappen.',
      'Etwa 7 Zentimeter langes, rund 2 Zentimeter weites Sammelgefäß im oberen rechten Mittelfellraum. Sie vereinigt die rechte und linke V. brachiocephalica (die Blut aus Kopf, Hals und Armen bringen) und nimmt kurz vor dem Herzen zusätzlich die V. azygos von der hinteren Brustwand auf. Ihre dünne, elastische Wand lässt sich leicht dehnen und reagiert empfindlich auf Druckänderungen im Brustkorb.',
      'Klappenloses zentrales Kapazitätsgefäß rechts der Aorta ascendens im oberen Mediastinum, gebildet durch Zusammenfluss von V. brachiocephalica dextra und sinistra hinter dem 1. rechten Rippenknorpel. Mündet kranial in den Sinus venarum cavarum des rechten Vorhofs und nimmt dorsal den Arcus venae azygos auf.'
    ],
    [
      'Sie sammelt das gesamte sauerstoffarme, verbrauchte Blut aus dem Gehirn, dem Kopf, dem Hals, beiden Armen und der oberen Brustwand ein. Ohne Umwege leitet sie dieses Blut zurück in den rechten Vorhof des Herzens, damit es gleich wieder in die Lunge gepumpt werden kann. Beim Einatmen hilft der sanfte Unterdruck im Brustkorb, das Blut aktiv anzusaugen.',
      'Sichert den stetigen venösen Rückstrom der gesamten oberen Körperhälfte zum rechten Herzen. In aufrechter Haltung unterstützt zusätzlich die Schwerkraft den Blutfluss nach unten Richtung Herz. Zusammen mit der unteren Hohlvene bestimmt sie maßgeblich, wie gut das Herz für den nächsten Schlag gefüllt wird.',
      'Gewährleistet die venöse Drainage oberhalb des Zwerchfells bei niedrigem zentralem Venendruck (ZVD ~2–8 mmHg). Inspiratorischer intrathorakaler Unterdruck wirkt als zusätzliche Saugpumpe und steigert die rechtsventrikuläre Vorlast gemäß dem Frank-Starling-Gesetz.'
    ],
    [
      'Wenn du tief einatmest, dehnt sich dein Brustkorb aus und erzeugt einen feinen Sog – genau dadurch strömt das Blut in der oberen Hohlvene noch leichter ins Herz zurück! Außerdem münden in die beiden zulaufenden Kopf-Arm-Venen auch die großen Sammelgänge des Lymphsystems.',
      'Auf Intensivstationen und bei großen Operationen nutzen Ärztinnen und Ärzte genau den Übergang von der oberen Hohlvene zum rechten Vorhof als Zielpunkt für zentrale Venenkatheter (ZVK), um Medikamente sicher zu verabreichen und den Füllungsdruck zu messen.',
      'Drückt eine Raumforderung im oberen Mediastinum die dünnwandige Vene zusammen, entsteht eine obere Einflussstauung (Vena-cava-superior-Syndrom) mit gestauten Halsvenen und Gesichtsschwellung.'
    ],
    { color: '#1e40af', clearcoat: 0.38 }
  ),
  'left-coronary': mkRich(
    'Linke Herzkranzarterie',
    'Arteria coronaria sinistra (LCA)',
    [
      'Die linke Herzkranzarterie entspringt links direkt am Anfang der Aorta und zieht unter der Lungenarterie hindurch an die Herzvorderseite. Schon nach einem kurzen Hauptstamm von etwa 1 bis 2 Zentimetern gabelt sie sich in zwei große Hauptäste auf. Wie ein feines Flussnetz umschlingen ihre Zweige die gesamte Vorderwand, die linke Seite und die Herzspitze.',
      'Beginnt im linken Sinus Valsalvae der Aortenwurzel als kurzer Hauptstamm und teilt sich in den vorderen absteigenden Ast (RIVA/LAD) und den seitlichen Kranzast (RCX). Der vordere Ast läuft in der Rinne zwischen beiden Herzkammern bis zur Herzspitze hinab und versorgt zusätzlich die vorderen zwei Drittel der Kammerscheidewand. Der Kranzast zieht links um das Herz herum zur Seiten- und Hinterwand.',
      'Arteria coronaria sinistra (LCA): kurzer Hauptstamm (Truncus communis) mit Bifurkation in Ramus interventricularis anterior (RIVA/LAD, inkl. Diagonal- und Septalästen) und Ramus circumflexus (RCX, inkl. Marginalästen). Versorgt den größten Teil des linksventrikulären Myokards, die Herzspitze und die anterioren zwei Drittel des Septums.'
    ],
    [
      'Obwohl das Herz selbst innen voller Blut ist, kann der dicke Herzmuskel keinen Sauerstoff direkt aus den Herzkammern aufnehmen. Deshalb übernimmt diese Arterie die lebenswichtige Aufgabe, die extrem hart arbeitende linke Herzkammer rund um die Uhr mit frischem Sauerstoff und Energie zu versorgen! Bei körperlicher Anstrengung weitet sie sich rasch, um sofort viel mehr Blut durchzulassen.',
      'Liefert den Hauptteil des enormen Sauerstoffbedarfs für den dicksten Muskel des Herzens. Eine besondere physiologische Eigenschaft: Während sich die linke Kammer kräftig zusammenzieht, quetscht der hohe Muskeldruck ihre eigenen feinen Gefäße kurz ab – deshalb strömt das Blut in der linken Herzkranzarterie vor allem in der Entspannungsphase (Diastole)!',
      'Funktionelle Endarterie (nur spärliche Kollateralen) mit überwiegend diastolischer Perfusion, da die hohe intramyokardiale Wandspannung während der Systole den Fluss im linken Ventrikel stark drosselt. Lokale Stoffwechselprodukte (u. a. Adenosin, NO) passen die Koronarreserve bei Belastung um das 4- bis 5-Fache an.'
    ],
    [
      'Der Herzmuskel schöpft schon in Ruhe rund 70 Prozent des verfügbaren Sauerstoffs aus dem Blut der Herzkranzarterien – mehr als jedes andere Organ! Deshalb braucht er bei Sport sofort eine deutlich höhere Durchblutung.',
      'Verkalkungen (Plaques) verengen die Herzkranzarterien über Jahre schleichend (koronare Herzkrankheit). Bei Belastung entsteht dann ein typisches Engegefühl in der Brust (Angina pectoris), weil der Muskel kurzzeitig zu wenig Sauerstoff bekommt.',
      'Ein akuter thrombotischer Verschluss des vorderen Hauptastes (RIVA/LAD) verursacht einen ausgedehnten Vorderwandinfarkt und ist ein zeitkritischer Notfall („Time is Muscle“), der rasch per Herzkatheter (PCI/Stent) wiedereröffnet werden muss.'
    ],
    { color: '#fb7185', clearcoat: 0.5 }
  ),
  'right-coronary': mkRich(
    'Rechte Herzkranzarterie',
    'Arteria coronaria dextra (RCA)',
    [
      'Die rechte Herzkranzarterie zweigt rechts direkt am Beginn der Aorta ab und legt sich in die Furche zwischen rechtem Vorhof und rechter Herzkammer. Von dort zieht sie wie ein Kranz um den rechten Herzrand herum bis auf die Rückseite des Herzens. Auf ihrem Weg gibt sie feine Äste sowohl an den Herzmuskel als auch an die elektrischen Taktgeber-Knoten ab.',
      'Entspringt aus dem rechten Sinus Valsalvae und verläuft im rechten Herzkranzgefäßgraben (Sulcus coronarius dexter) zur Unter- und Rückfläche des Herzens. Dort setzt sie sich beim häufigsten Versorgungstyp (Rechtsversorgungstyp, ~70 %) als hinterer absteigender Ast bis Richtung Herzspitze fort. Sie versorgt den rechten Vorhof, die rechte Kammer, die Herzhinterwand und das hintere Drittel der Kammerscheidewand.',
      'Arteria coronaria dextra (RCA) im Sulcus coronarius dexter mit R. nodi sinuatrialis (~60 %), R. marginalis dexter, R. nodi atrioventricularis (~85–90 %) und (bei Rechts-/Normalversorgungstyp) R. interventricularis posterior (RIVP) zur diaphragmalen Hinterwand.'
    ],
    [
      'Sie ernährt die rechte Herzhälfte, die Unterseite des Herzens und versorgt bei den meisten Menschen gleichzeitig beide elektrischen Schrittmacher-Zentren (Sinusknoten und AV-Knoten). Anders als links kann das Blut hier sowohl in der Pump- als auch in der Ruhephase recht gleichmäßig fließen, weil die rechte Kammerwand dünner ist und weniger Gegendruck erzeugt.',
      'Sichert die Sauerstoff- und Nährstoffzufuhr der rechten Herzkammer, der Herzhinterwand sowie des zentralen Reizleitungssystems. Durch ihre konstante Durchblutung garantiert sie nicht nur die mechanische Pumparbeit der rechten Kammer, sondern auch die zuverlässige elektrische Impulsbildung und Weiterleitung zwischen Vorhöfen und Kammern.',
      'Biphasische (systolisch und diastolisch ausgeglichene) Koronarperfusion infolge des geringeren intramyokardialen Drucks im rechten Ventrikel. Hohe basale Sauerstoffextraktion (~70 %) erfordert bei Mehrbedarf eine unmittelbare metabolische Vasodilatation.'
    ],
    [
      'Weil die rechte Herzkranzarterie auch die elektrischen Taktgeber mit Blut beliefert, kann eine Durchblutungsstörung hier nicht nur Brustschmerzen auslösen, sondern auch den Herzschlag plötzlich stark verlangsamen oder aus dem Takt bringen.',
      'Nicht rauchen, regelmäßige Bewegung und gesunde Blutfett- und Blutdruckwerte sind der beste Schutz, um beide Herzkranzarterien ein Leben lang glatt und offen zu halten.',
      'Ein Verschluss der RCA führt typischerweise zum inferioren (Hinterwand-)Myokardinfarkt (ST-Hebungen in II, III, aVF), der wegen der Ischämie von Sinus- und AV-Knoten auffallend häufig mit Bradykardien oder AV-Blockierungen einhergeht.'
    ],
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
  'left-adrenal-gland': mkRich('Linke Nebenniere', 'Glandula suprarenalis sinistra', ['Halbmondförmige Hormondrüse direkt auf dem oberen Pol der linken Niere.', 'Identischer Schichtenaufbau aus Steroid-Rinde und Adrenalin-Mark wie rechts.', 'Abfluss der V. suprarenalis sinistra asymmetrisch in die linke Nierenvene (V. renalis sin.).'], ['Regelt gemeinsam mit der rechten Nebenniere Blutdruck, Blutzucker bei Stress und Kampf-oder-Flucht-Reaktionen!', 'Produziert Mineralokortikoide, Glukokortikoide, Androgene sowie Adrenalin und Noradrenalin.', 'Koordination von Stressachse (HPA) und Sympathikus-Nebennierenmark-System.'], ['Adrenalin steigert gleichzeitig Puls, Luftzufuhr und Blutzucker für schnelle Reaktionskraft.', 'Trotz des Namens hat die Nebenniere eine ganz andere Aufgabe als die Urinbildung der Niere!', 'Seltene Tumoren des Marks (Phäochromozytom) verursachen anfallsartige Blutdruckkrisen.'], { color: '#f59e0b' }),

  // === COMPACT NOSE (nase — skeleton.glb subset) ===
  'nasal-bones': mkRich(
    'Nasenbeine (Nasenrücken)',
    'Ossa nasalia',
    [
      'Zwei kleine, längliche Knochenplatten direkt zwischen den beiden Augen – sie bilden den festen oberen Nasenrücken. Weiter vorne an der Nasenspitze schließen sich biegsame Nasenknorpel an, die sich leicht bewegen lassen.',
      'Paarige Deckknochen am Übergang vom Stirnbein zur knorpeligen äußeren Nase; in der Mitte über eine feine Knochennaht (Sutura internasalis) verbunden. Sie bilden das schützende knöcherne Dach der vorderen Nasenöffnung.',
      'Paarige Ossa nasalia als kranialer Rahmen der Apertura piriformis (birnenförmige Nasenöffnung). Artikulieren kranial mit dem Os frontale und lateral mit dem Stirnfortsatz der Maxilla.'
    ],
    [
      'Sie geben der oberen Nase ihre stabile Form, halten den Lufteingang offen und dienen zugleich als natürlicher Steg für eine Brille. Darunter strömt die Atemluft sanft in die geschützte Nasenhöhle.',
      'Bilden ein stabiles Gewölbe über dem Naseneingang und schützen die empfindliche Nasenschleimhaut sowie die Nasenscheidewand vor Stößen. Sie leiten den Luftstrom gezielt nach hinten Richtung Nasenmuscheln.',
      'Mechanischer Schutz des vorderen Cavitas-nasi-Dachs und stabile Verankerung für die Cartilagines nasi laterales (Dreiecksknorpel) des äußeren Nasengerüsts.'
    ],
    [
      'Weil die Nasenbeine sehr dünn sind und weit vorne im Gesicht liegen, gehören Nasenbeinbrüche beim Sport zu den häufigsten Knochenverletzungen. Dank guter Durchblutung heilen sie nach fachgerechtem Richten meist rasch aus.',
      'Die untere Nasenhälfte besteht aus elastischem Knorpel, damit leichte Stöße abgefedert werden, ohne dass sofort ein Knochen bricht.',
      'Klinisch ist bei Nasenbeinfrakturen stets eine Inspektion der Nasenscheidewand wichtig, um ein Septumhämatom (Bluterguss unter der Schleimhaut) frühzeitig zu erkennen und Knorpelschäden zu verhindern.'
    ],
    { color: '#f5efe0' }
  ),
  'ethmoid-bone': mkRich(
    'Siebbein (Riechplatte & obere Muscheln)',
    'Os ethmoidale & Lamina cribrosa',
    [
      'Das Siebbein ist ein federleichter, schwammartiger Knochen genau zwischen beiden Augenhöhlen und unter dem vorderen Gehirn. Oben trägt es eine fein durchlöcherte Knochenplatte (Siebplatte), darunter hängen die obere und mittlere Nasenmuschel sowie luftgefüllte Hohlräume (Siebbeinzellen).',
      'Zentraler Knochen der Nasenhöhle mit waagerechter Siebplatte (Lamina cribrosa) zum Schädelinneren, senkrechter Trennplatte (Lamina perpendicularis) als oberem Teil der Nasenscheidewand und seitlichen lufthaltigen Siebbeinzellen (Cellulae ethmoidales).',
      'Unpaarer pneumatisierter Knochen der vorderen Schädelbasis: Crista galli, Lamina cribrosa (Durchtritt der Fila olfactoria des N. I), Labyrinthus ethmoidalis mit Concha nasalis superior/media und Lamina papyracea zur Orbita.'
    ],
    [
      'Es beherbergt die Riechschleimhaut am Nasendach: Durch die winzigen Poren der Siebplatte ziehen feine Riechnervenfasern direkt hinauf zum Riechkolben des Gehirns! Gleichzeitig machen die luftgefüllten Siebbeinzellen den Schädel leichter und vergrößern die Schleimhautfläche.',
      'Ermöglicht das Riechen, bildet den oberen Teil der Nasenscheidewand und trägt die oberen beiden Nasenmuscheln zum Anwärmen und Befeuchten der Atemluft. Seine lufthaltigen Zellen dienen außerdem als Resonanzraum für die Stimme.',
      'Funktionelle Schnittstelle zwischen Cavitas nasi und Fossa cranii anterior für die olfaktorische Afferenz (N. olfactorius I) sowie Teil des paranasalen Nebenhöhlensystems.'
    ],
    [
      'Wenn du kräftig durch die Nase schnüffelst, wirbelt die Luft gezielt ganz nach oben unter die Siebplatte – genau dort sitzen Millionen Riechzellen, die tausende Düfte unterscheiden können!',
      'Bei einem starken Schnupfen schwillt die Schleimhaut vor der Riechregion an, sodass Duftmoleküle kaum noch nach oben gelangen – das Essen schmeckt dann plötzlich fade, weil „Schmecken“ zum Großteil Riechen ist.',
      'Die hauchdünne Seitenwand zur Augenhöhle (Lamina papyracea) und die dünne Lamina cribrosa sind bei Schädelbasisfrakturen verletzungsanfällig (Risiko für Nasen-Liquorfluss/Rhinoliquorrhoe oder Riechverlust/Anosmie).'
    ],
    { color: '#facc15' }
  ),
  'nasal-conchae': mkRich(
    'Untere Nasenmuscheln (L & R)',
    'Conchae nasales inferiores',
    [
      'Zwei geschwungene, muschelförmige Knochenspangen an der linken und rechten Seitenwand der unteren Nasenhöhle. Im lebenden Körper sind sie von einer dicken, extrem gut durchbluteten rosafarbenen Schleimhaut mit kleinem Schwellkörper-Netz überzogen.',
      'Eigenständige paarige Gesichtsknochen unterhalb der mittleren Nasenmuschel; sie bilden das Dach des unteren Nasengangs, in den der Tränen-Nasen-Gang mündet. Ihre Schleimhaut trägt zahllose Flimmerhärchen und Schleimdrüsen.',
      'Concha nasalis inferior als eigenständiges Os faciei mit ausgeprägtem venösem Schwellkörpergeflecht (Plexus cavernosus concharum) und mehrreihigem respiratorischem Flimmerepithel.'
    ],
    [
      'Sie wirken wie eine eingebaute Klimaanlage für deine Lunge: Indem sie die eingeatmete Luft sanft verwirbeln, wärmen sie selbst eiskalte Winterluft blitzschnell auf rund 34 °C an, feuchten sie an und kleben Staub und Pollen am feuchten Schleim fest!',
      'Vergrößern die wirksame Oberfläche der Nasenhöhle massiv und regulieren über ihren wechselnden Blutfluss abwechselnd die Luftdurchlässigkeit beider Nasenseiten (Nasenzyklus). Die Flimmerhärchen fegen abgefangenen Staub laufend Richtung Rachen.',
      'Physiologische Luftkonditionierung (Erwärmung, Befeuchtung auf ~95 % relative Feuchte, Partikelfiltration) und vegetative Strömungsregulation über den alle 2–4 Stunden wechselnden Nasenzyklus.'
    ],
    [
      'Wusstest du, dass fast immer eine Nasenseite etwas freier ist als die andere? Alle paar Stunden wechseln sich linke und rechte Nasenmuschel beim Anschwellen ab, damit sich die Schleimhaut zwischendurch regenerieren kann!',
      'Bei Erkältungen oder Heuschnupfen füllen sich die Schwellkörper der Nasenmuscheln stark mit Blut – die Nase fühlt sich sofort verstopft an. Abschwellende Sprays verengen genau diese Gefäße, sollten aber nur kurz verwendet werden.',
      'Eine dauerhafte Schleimhautschwellung (Conchahyperplasie) oder ein Missbrauch von abschwellenden Nasensprays (Rhinitis medicamentosa) verengt den unteren Nasengang nachhaltig.'
    ],
    { color: '#fb7185' }
  ),
  vomer: mkRich(
    'Pflugscharbein (Nasenscheidewand)',
    'Vomer (Septum nasi osseum)',
    [
      'Ein flacher, trapezförmiger Knochen genau in der Mitte der hinteren Nasenhöhle – er sieht tatsächlich ein bisschen wie die Klinge einer Pflugschar aus. Zusammen mit dem Siebbein oben und dem biegsamen Nasenknorpel vorne teilt er die Nase in zwei getrennte Gänge.',
      'Bildet den hinteren-unteren knöchernen Abschnitt der Nasenscheidewand (Septum nasi) zwischen Nasenboden (Gaumen) und Keilbein. Beidseits überzieht ihn glatte, gefäßreiche Nasenschleimhaut.',
      'Unpaares Os faciei als kaudodorsaler Anteil des Septum nasi osseum; artikuliert mit Lamina perpendicularis des Siebbeins, Os sphenoidale, Maxilla und Os palatinum.'
    ],
    [
      'Es stützt die Nasenscheidewand stabil in der Mitte und teilt den Atemstrom sauber in eine linke und eine rechte Nasenhöhle. So können beide Seiten unabhängig voneinander Luft reinigen, anwärmen und abwechselnd regenerieren.',
      'Sichert eine laminare, gleichmäßige Luftführung bis in den Nasenrachen und trennt die beiden hinteren Nasenöffnungen (Choanen) sauber voneinander.',
      'Zentrale sagittale Leitstruktur der Nasenströmungsmechanik und strukturelle Stütze zwischen vorderer Schädelbasis und hartem Gaumen.'
    ],
    [
      'Fast kein Mensch hat eine exakt kerzengerade Nasenscheidewand – eine leichte Biegung ist völlig normal und fällt im Alltag gar nicht auf.',
      'Wenn die Nasenscheidewand durch Wachstum oder einen Stoß stark verbogen ist (Septumdeviation), wird eine Nasenseite dauerhaft enger, was Schnarchen oder häufigere Nebenhöhlenentzündungen begünstigen kann.',
      'Am vorderen Abschnitt der Nasenscheidewand treffen viele feine Blutgefäße zusammen (Locus Kiesselbachi) – die mit Abstand häufigste Quelle für harmloses Nasenbluten.'
    ],
    { color: '#e8dec8' }
  ),
  'lacrimal-bones': mkRich(
    'Tränenbeine (Nasentränengang)',
    'Ossa lacrimalia',
    [
      'Zwei winzige, fingernagelgroße Knochenplättchen ganz vorne an der Innenwand jeder Augenhöhle direkt neben dem Nasenrücken. Sie bilden zusammen mit dem Oberkiefer eine kleine Rinne für den Tränensack.',
      'Kleinste und zarteste Knochen des Gesichtsschädels am medialen Rand der Augenhöhle (Orbita). Sie formen die knöcherne Grube (Fossa sacci lacrimalis) für den Übergang der Tränenwege in die Nasenhöhle.',
      'Paarige Ossa lacrimalia in der medialen Orbitawand mit Crista lacrimalis posterior und Sulcus lacrimalis als knöcherne Leitstruktur des Ductus nasolacrimalis zum Meatus nasi inferior.'
    ],
    [
      'Sie bilden das stabile kleine Schutzbett für den Tränensack und leiten über den Tränen-Nasen-Gang überschüssige Tränenflüssigkeit direkt unter die untere Nasenmuschel in die Nase ab!',
      'Ermöglichen die ständige, unbemerkte Ableitung des Tränenfilms aus den Augen in die Nasenhöhle, damit Tränen nicht ständig über die Wangen laufen.',
      'Knöcherne Fassung des ableitenden Tränenwegsystems (Saccus und Ductus nasolacrimalis), unterstützt durch die Pumpwirkung des M. orbicularis oculi beim Blinzeln.'
    ],
    [
      'Genau wegen dieses kleinen knöchernen Kanals läuft dir beim Weinen oder bei kaltem Gegenwind sofort die Nase – die vielen Tränen fließen direkt in den unteren Nasengang!',
      'Bei einem starken Schnupfen kann die geschwollene Nasenschleimhaut den unteren Ausgang dieses Gangs kurz zudrücken, weshalb die Augen dann leicht tränen.',
      'Bei Säuglingen öffnet sich eine feine Schleimhautfalte am Ausgang (Hasner-Klappe) manchmal erst in den ersten Lebensmonaten vollständig, was zu harmlos tränenden Augen führt.'
    ],
    { color: '#93c5fd' }
  ),

  // === PERIPHERAL & SPINAL NERVOUS SYSTEM (z-nervous.glb) ===
  'pns-cranial': mkRich(
    'Hirnnerven (Nn. I–XII)',
    'Nervi craniales (I–XII)',
    [
      'Zwölf paarige Hauptnerven, die nicht aus dem Rückenmark, sondern direkt an der Unterseite von Gehirn und Hirnstamm entspringen. Durch genau passende kleine Öffnungen in der Schädelbasis ziehen sie in Augen, Ohren, Nase, Gesicht, Zunge und Hals – und einer sogar bis tief in Brust und Bauch!',
      'Die 12 Hirnnervenpaare (I Riechnerv bis XII Zungenmuskelnerv) versorgen fast alle Sinnesorgane, die Gesichtsmimik, das Kauen und das Schlucken. Der 10. Hirnnerv (N. vagus, „Umherschweifender“) wandert als einziger weit über den Kopf hinaus bis zu Herz, Lunge und Darm.',
      '12 paarige Nervi craniales (I & II eigentlich ZNS-Ausstülpungen; III–XII mit Kerngebieten im Hirnstamm). Führen hochspezialisierte somatomotorische, branchiomotorische, sensibel-sensorische und parasympathische (III, VII, IX, X) Qualitäten.'
    ],
    [
      'Sie bringen alle Bilder, Töne, Gerüche und Geschmäcker ins Gehirn, lassen dich lächeln, blinzeln, kauen, sprechen und schlucken. Der Vagusnerv (X) bremst zudem den Herzschlag in Ruhe und bringt deine Verdauung entspannt in Schwung!',
      'Ermöglichen sowohl bewusste Kopf- und Sinnesfunktionen als auch lebenswichtige Schutzreflexe wie Lidschluss, Pupillenverengung, Husten und Würgereflex. Sie bilden die direkten Hochgeschwindigkeits-Datenleitungen zwischen Sinnesorganen und Gehirn.',
      'Steuern sensorische Spezialafferenz (Sehen, Hören, Gleichgewicht, Riechen, Schmecken), kraniale Motorik (Okulomotorik, Mimik, Phonation, Schluckakt) sowie ~75 % aller parasympathischen Efferenzen über den N. vagus.'
    ],
    [
      'Ein kurzer ärztlicher Test (Augen folgen lassen, Stirn runzeln, Zähne zeigen, Zunge herausstrecken) überprüft in wenigen Minuten fast alle 12 Hirnnerven gleichzeitig!',
      'Wird der 7. Hirnnerv (Gesichtsnerv, N. facialis) durch Entzündung gereizt, hängt eine Gesichtshälfte plötzlich schlaff herab – meist bildet sich diese Gesichtslähmung mit Behandlung gut zurück.',
      'Typische Hirnnerven-Syndrome (z. B. Trigeminusneuralgie an N. V, Fazialisparese an N. VII oder Heiserkeit bei Rekurrensparese des N. X) erlauben eine präzise topografische Höhenlokalisation.'
    ],
    { color: '#fef08a' }
  ),
  'pns-spine': mkRich(
    'Rückenmark, Nervenwurzeln & Grenzstrang',
    'Medulla spinalis, Radices & Truncus sympathicus',
    [
      'Das Rückenmark ist ein rund 45 Zentimeter langer, fingerdicker Nervenstrang sicher geschützt mitten im knöchernen Wirbelkanal. Auf jeder Wirbelhöhe treten links und rechts Nervenwurzeln heraus, während ganz unten ein Büschel feiner Nervenfäden wie ein Pferdeschweif (Cauda equina) weiterzieht. Rechts und links neben der Wirbelsäule liegt zusätzlich der perlenschnurartige Sympathikus-Grenzstrang.',
      'Unterteilt in 31 Segmente (8 Hals-, 12 Brust-, 5 Lenden-, 5 Kreuzbein- und 1 Steißbeinsegment), die jeweils über vordere (motorische) und hintere (sensible) Wurzeln die Spinalnerven bilden. Das eigentliche Rückenmark endet beim Erwachsenen schon auf Höhe des 1./2. Lendenwirbels; darunter verlaufen nur noch freie Nervenwurzeln.',
      'Zentrales Leitungs- und Reflexorgan mit schmetterlingsförmiger grauer Substanz innen (Vorder-, Seiten-, Hinterhorn) und weißer Substanz außen (auf-/absteigende Bahnen), flankiert vom paravertebralen Truncus sympathicus.'
    ],
    [
      'Es ist die zentrale Datenautobahn zwischen Gehirn und gesamtem Körper und steuert gleichzeitig blitzschnelle Schutzreflexe völlig selbstständig! Zieht dich ein Reflex von einer heißen Herdplatte weg, hat dein Rückenmark den Befehl schon gegeben, noch bevor der Schmerz überhaupt im Gehirn ankommt.',
      'Leitet Bewegungsbefehle über die vorderen Wurzeln zu allen Muskeln und meldet Berührung, Wärme, Schmerz und Gelenkstellung über die hinteren Wurzeln hinauf ins Gehirn. Der begleitende Sympathikus-Grenzstrang reguliert unbewusst Puls, Blutgefäße, Schwitzen und Organaktivität.',
      'Bidirektionale Bahnenleitung (Tractus corticospinalis, Hinterstrangsystem, Vorderseitenstrang), monosynaptische Eigenreflexe und segmentale Verschaltung des vegetativen Sympathikus (Seitenhorn C8–L2).'
    ],
    [
      'Weil das eigentliche Rückenmark schon im oberen Lendenbereich endet, können Ärztinnen und Ärzte weiter unten im Lendenwirbelbereich sicher Nervenwasser entnehmen (Lumbalpunktion), ohne das Rückenmark zu verletzen!',
      'Drückt eine verrutschte Bandscheibe auf eine einzelne austretende Nervenwurzel, entstehen stechende Schmerzen oder Kribbeln genau entlang des zugehörigen Hautstreifens (Dermatom).',
      'Jedes Rückenmarkssegment versorgt ein festes Hautareal (Dermatom) und einen charakteristischen Kennmuskel – die Grundlage jeder neurologischen Höhen- und Querschnittsdiagnostik.'
    ],
    { color: '#facc15' }
  ),
  'pns-brachial': mkRich(
    'Armplexus & Armnerven',
    'Plexus brachialis (N. medianus, ulnaris & radialis)',
    [
      'Aus den unteren Hals- und obersten Brustnerven (C5 bis Th1) verflechten sich zwischen Hals und Achselhöhle dicke Nervenstränge zu einem raffinierten Nervengeflecht (Armplexus). Aus diesem Knotenpunkt gehen die drei berühmten Hauptnerven des Arms hervor: Speichennerv (N. radialis), Mittelnerv (N. medianus) und Ellennerv (N. ulnaris).',
      'Zieht hinter dem Schlüsselbein durch die Achselhöhle in Oberarm, Unterarm und bis in jede einzelne Fingerspitze. Jeder der drei Hauptäste übernimmt klar getrennte Muskelgruppen und Hautflächen an Handfläche, Handrücken und Fingern.',
      'Plexus brachialis (Radices C5–Th1 → Trunci → Fasciculi) mit den Endästen N. axillaris, N. musculocutaneus, N. radialis (Streckermuskeln), N. medianus (Beuger/Daumenballen) und N. ulnaris (Kleinfinger/Feinmotorik).'
    ],
    [
      'Dieses Nervennetz ermöglicht das ganze Spektrum von grober Hebekraft in der Schulter bis zum millimetergenauen Klavierspielen, Schreiben und Fühlen mit den Fingerspitzen! Gleichzeitig meldet es Temperatur, Druck und kleinste Unebenheiten von der Hand blitzschnell ans Gehirn.',
      'Teilt die Armarbeit perfekt auf: Der N. radialis streckt Handgelenk und Finger, der N. medianus beugt die Finger und steuert den Daumen-Gegengriff, und der N. ulnaris lenkt die feinen kleinen Handmuskeln zum Spreizen und Greifen.',
      'Durch die Faser-Durchmischung im Plexus wird fast jeder Armmuskel aus mehreren Rückenmarkssegmenten gespeist, sodass der Ausfall einer einzelnen Wurzel selten zu einer kompletten Muskellähmung führt.'
    ],
    [
      'Wenn du dir am Ellbogen den „Musikantenknochen“ stößt und es bis in den kleinen Finger elektrisierend kribbelt, hast du genau den dicht unter der Haut liegenden Ellennerv (N. ulnaris) erwischt!',
      'Wird der Mittelnerv (N. medianus) im engen Handgelenkstunnel gedrückt, schlafen nachts Daumen, Zeige- und Mittelfinger ein – das bekannte Karpaltunnelsyndrom.',
      'Typische Ausfallbilder erlauben eine Blickdiagnose: Fallhand bei N.-radialis-Läsion, Schwurhand bei N.-medianus-Schaden und Krallenhand bei N.-ulnaris-Läsion.'
    ],
    { color: '#fbbf24' }
  ),
  'pns-trunk': mkRich(
    'Rumpf-, Zwerchfell- & Zwischenrippennerven',
    'Nn. intercostales, N. phrenicus & Rumpfwurzeln',
    [
      'Zwölf paarige Zwischenrippennerven ziehen gürtelförmig genau unter jeder Rippe rund um den Brustkorb nach vorne, während die unteren Äste schräg in die Bauchwand laufen. Zusätzlich zieht der lebenswichtige Zwerchfellnerv (N. phrenicus) ganz vom Hals (C3–C5) hinunter mitten durch den Brustkorb bis zur Zwerchfellkuppel!',
      'Die Brust-Spinalnerven (Th1–Th12) bilden kein großes Geflecht, sondern verlaufen streng geordnet Segment für Segment zwischen den Rippen. Oben am Hals versorgt der Halsplexus (C1–C4) Nacken, Schulterhaut und das Zwerchfell; ganz unten steuern Leisten- und Beckennerven Bauchwand und Beckenboden.',
      'Plexus cervicalis (inkl. N. phrenicus C3–C5), segmentale Nn. intercostales (Th1–Th11) & N. subcostalis (Th12) sowie obere Äste des Plexus lumbalis (N. iliohypogastricus, ilioinguinalis) und N. pudendus.'
    ],
    [
      'Sie treiben deine gesamte Atmung an: Der Zwerchfellnerv senkt das Zwerchfell bei jedem Atemzug ab, und die Zwischenrippennerven heben und senken den Brustkorb! Außerdem spannen sie die Bauchmuskeln zum Schutz der Organe an und melden jede Berührung an Brust, Rücken und Bauch.',
      'Koordinieren die rhythmische Atemmechanik (Zwerchfell + Zwischenrippenmuskeln), die Rumpfstabilität beim Stehen und Laufen sowie die feine Schließmuskelkontrolle im Beckenboden (N. pudendus).',
      'Segmentale motorische und sensible Innervation von Thorax- und Bauchwand sowie entscheidende motorische Versorgung des Diaphragmas (Merksatz: „C3, 4, 5 keeps the diaphragm alive“).'
    ],
    [
      'Ein lustiger, harmloser Reflex genau dieses Zwerchfellnervs ist der Schluckauf: Wenn der N. phrenicus gereizt wird, zuckt das Zwerchfell plötzlich kurz zusammen und die Stimmritze schnappt mit einem „Hicks“ zu!',
      'Die strenge Gürtel-Ordnung der Brustnerven wird bei einer Gürtelrose sichtbar: Reaktivierte Windpockenviren wandern genau entlang eines einzelnen Rippennervs bis in die Haut.',
      'Weil der N. phrenicus schon hoch oben am Hals (C3–C5) entspringt, bleibt die Zwerchfellatmung bei Rückenmarksverletzungen unterhalb von C5 glücklicherweise meist erhalten.'
    ],
    { color: '#eab308' }
  ),
  'pns-lumbosacral': mkRich(
    'Beinplexus & Oberschenkelnerven',
    'Plexus lumbosacralis (N. femoralis & obturatorius)',
    [
      'Aus den Lenden- und oberen Kreuzbeinwurzeln (L1 bis S4) formt sich tief hinter den Bauchorganen und im Becken das kräftige Lendengeflecht. Daraus entspringt vorne der starke Oberschenkelnerv (N. femoralis), der unter dem Leistenband hindurch die gesamte Vorderseite des Oberschenkels erreicht, sowie innen der N. obturatorius.',
      'Verläuft geschützt durch den großen Lendenmuskel (M. psoas major) hinab ins Becken und in die Leiste. Der Oberschenkelnerv versorgt den riesigen vierköpfigen Kniestrecker und gibt als langen Hautast den N. saphenus bis zur Innenseite von Unterschenkel und Fuß ab.',
      'Plexus lumbalis (Th12–L4) mit N. femoralis, N. obturatorius und N. cutaneus femoris lateralis sowie kraniale Anteile des Plexus sacralis (Nn. glutei superior & inferior).'
    ],
    [
      'Diese Nerven geben dir die gewaltige Streckkraft zum Aufstehen, Treppensteigen, Springen und Fußballspielen! Gleichzeitig stabilisieren die Gesäßnerven dein Becken bei jedem Schritt, damit du auf einem Bein nicht zur Seite wegkippst.',
      'Steuern Hüftbeugung, Kniestreckung (M. quadriceps femoris), das Heranziehen der Oberschenkel (Adduktoren) und die sensible Wahrnehmung an Leiste, Oberschenkel-Vorderseite und innerem Unterschenkel.',
      'Vermittelt unter anderem den bekannten Patellarsehnenreflex (L2–L4) und sichert über den N. gluteus superior (M. gluteus medius) die horizontale Beckenstabilisierung in der Standphase.'
    ],
    [
      'Wenn Ärztinnen oder Ärzte mit dem kleinen Reflexhammer sanft unter die Kniescheibe klopfen und dein Unterschenkel vorschnellt, testen sie blitzschnell genau den Oberschenkelnerv und das Lenden-Rückenmark!',
      'Eng anliegende Gürtel oder Druck am äußeren Leistenband können einen reinen Hautnerv (N. cutaneus femoris lateralis) reizen und ein harmloses, aber lästiges Brennen am äußeren Oberschenkel verursachen.',
      'Eine Schwäche des N. gluteus superior zeigt sich beim Gehen als Trendelenburg-Zeichen (Absinken des Beckens zur Spielbeinseite).'
    ],
    { color: '#f59e0b' }
  ),
  'pns-sciatic': mkRich(
    'Ischias-, Unterschenkel- & Fußnerven',
    'N. ischiadicus, N. tibialis & N. fibularis',
    [
      'Der Ischiasnerv ist der längste und dickste Nerv deines gesamten Körpers – an seinem Ursprung im Gesäß fast so breit wie ein kleiner Finger! Er zieht an der Rückseite des Oberschenkels hinab und teilt sich in der Kniekehle in den Schienbeinnerv (N. tibialis) und den Wadenbeinnerv (N. fibularis/peroneus) bis in jede einzelne Zehe.',
      'Entsteht aus den Nervenwurzeln L4 bis S3 im Becken, tritt unter dem Birnenmuskel (M. piriformis) ins Gesäß aus und versorgt alle hinteren Oberschenkelmuskeln sowie sämtliche Muskeln und fast die gesamte Haut von Unterschenkel und Fuß.',
      'N. ischiadicus (L4–S3) als gemeinsamer Bindegewebsstamm aus N. tibialis (Wadenmuskeln/Fußsohle) und N. fibularis communis (Fußheber/Fußrücken), der sich oberhalb der Fossa poplitea aufteilt.'
    ],
    [
      'Er steuert das Beugen des Knies, das kraftvolle Abdrücken der Wade beim Laufen und Springen sowie das saubere Anheben des Fußes bei jedem Schritt! Über die empfindliche Fußsohle meldet er dem Gehirn zudem ständig, ob der Boden glatt, weich oder uneben ist.',
      'Während der Schienbeinnerv (N. tibialis) die Wadenmuskulatur für den Zehenstand anspannt, sorgt der Wadenbeinnerv (N. fibularis) dafür, dass die Fußspitze beim Gehen angehoben wird und nicht am Boden hängen bleibt.',
      'Koordiniert das gesamte Gangbild (Abroll- und Schwungphase), den Achillessehnenreflex (S1) sowie die propriozeptive Rückmeldung aus Fußgelenken und Fußsohle für den aufrechten Stand.'
    ],
    [
      'Weil der Ischiasnerv vom unteren Rücken bis in die Zehen reicht, kann eine gereizte Nervenwurzel im Lendenbereich (z. B. durch einen Bandscheibenvorfall) einen ziehenden Schmerz bis hinunter in die Wade auslösen – die bekannte „Ischialgie“!',
      'Wenn du lange mit übereinandergeschlagenen Beinen sitzt, wird der oberflächlich am Wadenbeinköpfchen liegende N. fibularis leicht gedrückt – der Fuß „schläft ein“ und kribbelt kurz.',
      'Eine anhaltende Schädigung des N. fibularis communis führt zur Fußheberschwäche (Steppergang), während eine Läsion des N. tibialis den Zehenspitzenstand unmöglich macht.'
    ],
    { color: '#d97706' }
  ),

  // === ARTERIES, VEINS, CAPILLARIES & VESSELS SYSTEM (vessels.glb) ===
  'art-head': mkRich(
    'Kopf-, Hals- & Gehirnarterien',
    'Aa. carotides & Aa. vertebrales',
    [
      'Vier starke Schlagadern ziehen rechts und links durch den Hals hinauf in den Kopf: vorne beidseits die Halsschlagadern (Aa. carotides) und hinten gut geschützt durch die Halswirbel die beiden Wirbelarterien (Aa. vertebrales). Oben an der Schädelbasis schließen sie sich zu einem cleveren Sicherheitsring zusammen.',
      'Die gemeinsame Halsschlagader teilt sich am Hals in einen äußeren Ast für Gesicht/Kopfhaut und einen inneren Ast direkt ins Gehirn. Die beiden Wirbelarterien versorgen Hirnstamm, Kleinhirn und hinteres Großhirn.',
      'Vier-Gefäß-Versorgung des Gehirns (Aa. carotides internae + Aa. vertebrales → A. basilaris) mit Anastomosierung im Circulus arteriosus cerebri (Willisii).'
    ],
    [
      'Sie beliefern dein hochaktives Gehirn ununterbrochen mit rund 15 bis 20 Prozent des gesamten Herz-Blutvolumens! Der Gefäßring an der Schädelbasis sorgt wie ein Kreisverkehr dafür, dass Blut bei Bedarf sogar über Nachbaräste umgeleitet werden kann.',
      'Sichern eine konstante Gehirndurchblutung auch bei schwankendem Blutdruck (zerebrale Autoregulation). An der Gabelung der Halsschlagader sitzen zusätzlich feine Druck- und Sauerstofffühler (Karotissinus).',
      'Gewährleisten über myogene Autoregulation (~60–160 mmHg MAP) und CO₂-Reaktivität eine konstante Hirnperfusion (~50 mL/100 g/min) sowie Barorezeptor-Feedback über N. IX.'
    ],
    [
      'Du kannst deinen kräftigen Herzschlag sanft seitlich neben dem Kehlkopf an der Halsschlagader tasten – aber immer nur vorsichtig auf einer Seite gleichzeitig!',
      'Kalkablagerungen an der Teilungsstelle der Halsschlagader (Karotisstenose) lassen sich heute völlig schmerzfrei per Ultraschall frühzeitig erkennen.',
      'Verschlüsse oder verschleppte Gerinnsel in den Hirnarterien führen zu einem ischämischen Schlaganfall – bei plötzlicher Sprachstörung oder einseitiger Schwäche zählt jede Minute.'
    ],
    { color: '#dc2626', clearcoat: 0.48 }
  ),
  'art-aorta': mkRich(
    'Aorta & Brustarterien',
    'Aorta ascendens, Arcus & Aorta thoracica',
    [
      'Die Hauptschlagader (Aorta) entspringt oben aus der linken Herzkammer, schlägt den Aortenbogen und zieht als kräftiges, etwa 2,5 Zentimeter weites Rohr senkrecht vor der Wirbelsäule durch den gesamten Brustkorb nach unten. Unterwegs gibt sie Rippenarterien für die Brustwand ab.',
      'Größte Arterie vom elastischen Typ im menschlichen Körper; ihre dicke, federnde Wand hält dem höchsten Druck des gesamten Kreislaufs stand. Neben dem Hauptstamm versorgen innere Brustarterien die vordere Brustwand.',
      'Aorta ascendens, Arcus aortae, Aorta thoracica descendens (mit Aa. intercostales posteriores, Rr. bronchiales & oesophagei) sowie A. thoracica interna.'
    ],
    [
      'Sie dient als zentrale Hauptleitung und elastischer Druckspeicher (Windkessel): Bei jedem Herzschlag dehnt sie sich leicht und schiebt das Blut anschließend ruhig und gleichmäßig weiter bis in die kleinsten Gefäße.',
      'Verteilt das gesamte Auswurfvolumen der linken Herzkammer verlustarm in alle großen Körperregionen und ernährt unterwegs Brustwand, Speiseröhre, Bronchien und Rückenmark.',
      'Elastische Windkesselfunktion dämpft die Pulsdruckamplitude und gewährleistet kontinuierliche diastolische Perfusion aller nachgeschalteten Stromgebiete.'
    ],
    [
      'Durch die Aorta strömen in Ruhe rund 5 Liter Blut pro Minute – bei intensivem Sport sogar über 20 Liter pro Minute!',
      'Ein dauerhaft zu hoher Blutdruck belastet genau diese elastische Aortenwand rund um die Uhr und lässt sie schneller altern.',
      'Die innere Brustarterie (A. thoracica interna / LIMA) ist wegen ihrer besonderen Haltbarkeit das bevorzugte Gefäß für Herz-Bypass-Operationen.'
    ],
    { color: '#ef4444', clearcoat: 0.48 }
  ),
  'art-arms': mkRich(
    'Schlüsselbein-, Arm- & Handarterien',
    'Aa. subclaviae, brachiales, radiales & ulnares',
    [
      'Unter jedem Schlüsselbein zieht eine starke Arterie durch die Achselhöhle in den Oberarm hinab. In der Ellenbeuge teilt sie sich in zwei Unterarm-Schlagadern: die Speichenarterie (daumenseitig) und die Ellenarterie (kleinfingerseitig), die sich in der Handfläche zu zwei doppelten Gefäßbögen zusammenschließen.',
      'Kontinuierlicher arterieller Hauptstamm (A. subclavia → A. axillaris → A. brachialis), der sich distal der Ellenbeuge in A. radialis und A. ulnaris aufspaltet und über oberflächliche und tiefe Hohlhandbögen alle Finger versorgt.',
      'Arterielle Strombahn der oberen Extremität mit kollateralem Gefäßnetz am Ellenbogen sowie Arcus palmaris superficialis & profundus als redundante Doppelversorgung der Finger.'
    ],
    [
      'Sie versorgen Arm- und Handmuskeln mit enormer Ausdauerenergie und regeln über die Hautdurchblutung der Hände sogar spürbar deine Körpertemperatur mit! Dank der doppelten Gefäßbögen bleibt die Hand selbst dann gut durchblutet, wenn du etwas sehr fest anpackst.',
      'Ermöglichen sowohl kraftvolle Muskelarbeit als auch die enorme Wärmeabgabe oder -einsparung über die Fingerhaut. Die doppelte Versorgung über Speichen- und Ellenarterie schützt die empfindlichen Finger vor Durchblutungsengpässen.',
      'Hohe funktionelle Anpassung (Arteriolen-Dilatation bei Muskelarbeit, sympathische Vasokonstriktion bei Kälte) und verlässliche Kollateralisation im Handbereich.'
    ],
    [
      'An der daumenseitigen Innenseite deines Handgelenks liegt die Speichenarterie (A. radialis) direkt über dem Knochen – genau dort tastest du am einfachsten deinen Puls!',
      'Am Oberarm wird klassischerweise die Blutdruckmanschette angelegt, um den Druck in der Oberarmarterie (A. brachialis) exakt zu messen.',
      'Vor Punktionen der A. radialis prüft der einfache Allen-Test, ob die A. ulnaris die gesamte Hand allein über die Hohlhandbögen versorgen kann.'
    ],
    { color: '#f43f5e', clearcoat: 0.45 }
  ),
  'art-organs': mkRich(
    'Bauch-Aorta & Organarterien',
    'Aorta abdominalis, Truncus coeliacus, AMS & Aa. renales',
    [
      'Nach dem Durchtritt durch das Zwerchfell zieht die Hauptschlagader als Bauch-Aorta genau vor der Lendenwirbelsäule hinab. Aus ihr zweigen kräftige, kurze Seitenäste direkt zu Leber, Magen, Milz, Bauchspeicheldrüse, dem gesamten Darm und beiden Nieren ab.',
      'Drei unpaare vordere Hauptstämme (Truncus coeliacus, obere und untere Darmarterie) versorgen alle Verdauungsorgane, während zwei kurze, dicke seitliche Äste (Aa. renales) das Blut direkt in die Nieren führen.',
      'Aorta abdominalis mit Truncus coeliacus, A. mesenterica superior/inferior (verbunden über Riolan-Anastomose), paarigen Aa. renales & Aa. gonadales bis zur Aortenbifurkation auf Höhe L4.'
    ],
    [
      'Sie lenkt riesige Blutmengen gezielt dorthin, wo sie gerade am meisten gebraucht werden: Allein die beiden Nieren bekommen rund ein Fünftel des gesamten Herzbluts zum Filtern, und nach einer großen Mahlzeit fließt spürbar mehr Blut in die Darmarterien!',
      'Passt die Durchblutung der Bauchorgane flexibel an Ruhe, Verdauung oder Sport an. Bei körperlicher Höchstleistung drosseln die Bauch- und Darmarterien ihren Fluss kurzzeitig zugunsten der arbeitenden Bein- und Armmuskeln.',
      'Organselektive Perfusion (Nieren ~20 % HZV, Splanchnikusgebiet ~25 % HZV) mit ausgeprägter postprandialer Hyperämie und kollateraler Absicherung über Arkaden.'
    ],
    [
      'Weil nach einem üppigen Essen mehr Blut in die Verdauungsarterien strömt, fühlst du dich danach oft angenehm müde – ein kleiner Spaziergang hilft dem Kreislauf sanft!',
      'Die Bauch-Aorta lässt sich bei schlanken Menschen manchmal im Liegen als sanftes Pulsieren knapp oberhalb des Bauchnabels ertasten.',
      'Eine krankhafte Aussackung der Bauch-Aorta (Bauchaortenaneurysma, BAA) verursacht oft lange keine Beschwerden und wird deshalb ab dem 65. Lebensjahr per einfachem Ultraschall-Screening gesucht.'
    ],
    { color: '#dc2626', clearcoat: 0.45 }
  ),
  'art-pelvis': mkRich(
    'Beckenarterien',
    'Aa. iliacae communes, internae & externae',
    [
      'Etwa auf Höhe des Bauchnabels (4. Lendenwirbel) gabelt sich die große Bauch-Aorta wie ein umgedrehtes Y in die rechte und linke gemeinsame Beckenarterie. Jede teilt sich bald noch einmal in einen inneren Ast für die Beckenorgane und einen äußeren Ast Richtung Bein.',
      'Die Aortenbifurkation teilt den Hauptstrom symmetrisch in beide Körperhälften. Die inneren Beckenarterien bilden ein reiches Netz für Blase, Mastdarm, Gesäß und Fortpflanzungsorgane; die äußeren ziehen unter dem Leistenband ins Bein.',
      'Aa. iliacae communes → A. iliaca interna (viszerale und parietale Beckenäste inkl. A. uterina / A. pudenda interna) & A. iliaca externa (Übergang in A. femoralis unter dem Lig. inguinale).'
    ],
    [
      'Sie bilden die zentrale Weiche zwischen Bauchraum, kleinem Becken und beiden Beinen. Mit ihren vielen Querästen sichern sie die zuverlässige Durchblutung von Blase, Beckenboden, Gesäßmuskeln und Geschlechtsorganen.',
      'Gewährleisten eine hohe, ausfallsichere Versorgung der Beckenorgane und leiten den Hauptblutstrom mit vollem Druck weiter in die starken Beinarterien.',
      'Starke bilaterale Kollateralisierung im kleinen Becken schützt viszerale Beckenorgane und Gesäßmuskulatur vor lokalen Flussengpässen.'
    ],
    [
      'Die elegante Y-Gabelung lenkt den starken Blutstrom nahezu ohne Druckverlust in beide Beine – ideal für ausdauerndes Gehen und Laufen.',
      'Auf Höhe der Leiste liegt der Übergang von der Becken- zur Oberschenkelarterie dicht unter der Haut, sodass Ärztinnen dort einen kräftigen Leistenpuls tasten können.',
      'Arteriosklerotische Engstellen an der Aorten- oder Beckengabelung können Schmerzen beim Gehen in Gesäß und Oberschenkeln verursachen (periphere arterielle Verschlusskrankheit, pAVK).'
    ],
    { color: '#e11d48', clearcoat: 0.44 }
  ),
  'art-legs': mkRich(
    'Oberschenkel-, Unterschenkel- & Fußarterien',
    'Aa. femorales, popliteae, tibiales & pedis',
    [
      'Unter dem Leistenband wird die Beckenarterie zur großen Oberschenkelarterie (A. femoralis), die tief geschützt durch die Oberschenkelmuskeln bis in die Kniekehle zieht. Hinter dem Knie teilt sie sich in drei Unterschenkelarterien auf, die den ganzen Fuß bis in die Zehen versorgen.',
      'Kräftige Hauptstrombahn der Beine (A. femoralis → A. poplitea → vordere und hintere Schienbeinarterie sowie Wadenbeinarterie) mit einem verzweigten Gefäßbogen auf dem Fußrücken und an der Fußsohle.',
      'A. femoralis (inkl. A. profunda femoris als muskulärer Hauptversorger), A. poplitea (Kniekehlen-Gelenknetz), Aa. tibiales anterior/posterior & A. fibularis bis zur A. dorsalis pedis.'
    ],
    [
      'Sie versorgen die größten und stärksten Muskeln deines Körpers mit Sauerstoff und Energie für tausende Schritte am Tag! Beim Laufen oder Radfahren können sie ihren Blutfluss binnen Sekunden vervielfachen.',
      'Halten Beinmuskeln, Gelenke und Fußhaut selbst bei Kälte und langer Bewegung leistungsfähig. Die Kniekehlenarterie bildet ein feines Umgehungsnetz rund um das Kniegelenk, damit der Blutfluss auch bei stark gebeugtem Knie nicht abreißt.',
      'Hohe arterielle Perfusionsreserve für die Skelettmuskulatur der unteren Extremität; reguliert über lokale Stoffwechselmetaboliten und sympathischen Gefäßtonus.'
    ],
    [
      'Auf dem Fußrücken und hinter dem Innenknöchel kannst du bei guter Durchblutung sogar den feinen Fußpuls tasten – ein einfacher Schnelltest für freie Beinarterien!',
      'Verengen Verkalkungen die Beinarterien, schmerzen die Waden beim Gehen nach kurzen Strecken und zwingen zum Stehenbleiben („Schaufensterkrankheit“).',
      'Regelmäßiges Gehtraining regt den Körper an, winzige natürliche Umgehungsgefäße (Kollateralen) um verengte Beinarterien herum auszubauen.'
    ],
    { color: '#b91c1c', clearcoat: 0.44 }
  ),
  'vn-head': mkRich(
    'Kopf- & Halsvenen (Drosselvenen)',
    'Vv. jugulares & Vv. brachiocephalicae',
    [
      'Rechts und links am Hals führen die weiten inneren und äußeren Drosselvenen (Vv. jugulares) das verbrauchte Blut aus Gehirn, Schädel, Gesicht und Hals hinab Richtung Brustkorb. Hinter dem Schlüsselbein vereinen sie sich mit den Armvenen zu den großen Kopf-Arm-Venen.',
      'Die innere Drosselvene liegt geschützt neben der Halsschlagader und sammelt das gesamte venöse Blut der großen Hirnblutleiter (Sinus durae matris). Gemeinsam mit der Schlüsselbeinvene bildet sie den Venenwinkel, in den auch die Lymphe mündet.',
      'V. jugularis interna (Abfluss aus Sinus sigmoideus) & externa → Zusammenfluss mit V. subclavia am Angulus venosus zur V. brachiocephalica dextra/sinistra.'
    ],
    [
      'Sie sorgen dafür, dass das verbrauchte Blut aus dem Gehirn jederzeit reibungslos und ohne Stau abfließen kann – im Stehen hilft dabei die Schwerkraft, im Liegen die weite, dehnbare Gefäßwand. Gleichzeitig nehmen sie am Venenwinkel die gereinigte Lymphe aus dem ganzen Körper wieder ins Blut auf.',
      'Halten den Druck im Schädelinneren konstant, indem sie pro Minute rund 750 Milliliter venöses Blut aus dem Gehirn abführen. Weil sie direkt oberhalb des Herzens liegen, schwankt ihr Füllungszustand sichtbar mit jedem Herzschlag und Atemzug.',
      'Drainage der zerebralen und fazialen Zirkulation in die obere Hohlvene; klinischer Indikator des rechtsatrialen Drucks (Jugularvenenpuls).'
    ],
    [
      'Wenn du laut singst, lachst oder etwas Schweres hebst, steigt kurz der Druck im Brustkorb – dann zeichnen sich die äußeren Halsvenen für einen Moment deutlich unter der Haut ab!',
      'Anders als Beinvenen haben Kopfvenen kaum Venenklappen – deshalb spürst du beim Kopfstand sofort, wie das Blut sanft in Richtung Kopf zurückdrückt.',
      'Deutlich gestaute Halsvenen im Sitzen sind für Ärztinnen ein wichtiges Hinweiszeichen auf eine Überlastung des rechten Herzens.'
    ],
    { color: '#3b82f6', clearcoat: 0.42 }
  ),
  'vn-cava': mkRich(
    'Obere & untere Hohlvene & Azygos-System',
    'V. cava superior, V. cava inferior & V. azygos',
    [
      'Die obere und die untere Hohlvene sind die beiden größten Sammelvenen des menschlichen Körpers: Die obere kommt von Kopf und Armen, die untere steigt rechts vor der Wirbelsäule aus Beinen, Becken, Nieren und Leber hinauf. Beide münden direkt in den rechten Vorhof des Herzens.',
      'Die untere Hohlvene ist das weiteste Blutgefäß des Körpers (~2–3 cm Durchmesser) und verläuft durch das Zwerchfell direkt ins rechte Herz. Parallel neben der Wirbelsäule verbindet das Azygos-Venensystem die Brustwand und bildet eine clevere natürliche Umgehungsbrücke zwischen unterer und oberer Hohlvene.',
      'Zentrale klappenlose Sammelstämme (V. cava superior & inferior) mit kavokavaler Anastomose über das V.-azygos-/V.-hemiazygos-System an der hinteren Thoraxwand.'
    ],
    [
      'Sie bringen jeden einzelnen Tropfen sauerstoffarmes Blut aus dem gesamten Körper zurück ins rechte Herz, damit es sofort wieder in die Lunge gepumpt wird. Beim Einatmen dehnt sich der Brustkorb und saugt das Blut aus beiden Hohlvenen sanft an!',
      'Speichern als dehnbare Kapazitätsgefäße eine wichtige Blutreserve und passen die Herzfüllung (Vorlast) laufend an Körperhaltung und Belastung an. Das Azygos-System sammelt zusätzlich das Blut der Rippen, Speiseröhre und Bronchien.',
      'Bestimmen über den venösen Rückstrom (Venous Return) maßgeblich das Herzzeitvolumen; das Azygos-System fungiert als entscheidender Umgehungskreislauf bei Hohlvenen-Kompression.'
    ],
    [
      'Die untere Hohlvene liegt rechts neben der Aorta – deshalb raten Ärztinnen Schwangeren in den letzten Monaten oft zur Linksseitenlage, damit die schwere Gebärmutter die weiche Hohlvene nicht abdrückt!',
      'In der dünnwandigen unteren Hohlvene herrscht nur ein winziger Druck von wenigen Millimetern Quecksilbersäule – ein Bruchteil des Drucks in der benachbarten Aorta.',
      'Über einen Herzultraschall lässt sich der Durchmesser und die Atemvariabilität der unteren Hohlvene messen, um den Flüssigkeitshaushalt sehr genau einzuschätzen.'
    ],
    { color: '#1d4ed8', clearcoat: 0.42 }
  ),
  'vn-arms': mkRich(
    'Armvenen (oberflächlich & tief)',
    'Vv. subclaviae, axillares, cephalicae & basilicae',
    [
      'Deine Arme besitzen ein doppeltes Venensystem: tief innen direkt neben den Arterien und zusätzlich gut sichtbar direkt unter der Haut an Handrücken, Unterarm und Ellenbeuge. Innen zieht die V. basilica, außen die V. cephalica hinauf in die Achsel- und Schlüsselbeinvene.',
      'Zweigeteiltes venöses Rückflusssystem mit zahlreichen Querverbindungen (z. B. der großen Ellenbeugenvene, V. mediana cubiti) und feinen Venenklappen gegen den Rückfluss.',
      'Tiefe Begleitvenen (Vv. comitantes) + epifasziales oberflächliches Netz (V. cephalica, V. basilica, V. mediana cubiti) → V. axillaris → V. subclavia.'
    ],
    [
      'Sie führen das verbrauchte Blut aus Fingern, Händen und Armmuskeln zuverlässig zurück zum Herzen. Gleichzeitig helfen die oberflächlichen Hautvenen enorm bei der Wärmeregulation: Bei Hitze öffnen sie sich weit und strahlen überschüssige Körperwärme über die Haut ab!',
      'Nutzen jede Bewegung der Hand- und Armmuskeln als kleine Pumpe für den Rücktransport. Die vielen Querverbindungen sichern den Abfluss auch dann, wenn eine Vene durch Druck kurz abgeklemmt wird.',
      'Duales tiefes/oberflächliches Drainagesystem für venösen Rückstrom und kutane Thermoregulation (arteriovenöse Anastomosen in den Akren).'
    ],
    [
      'Wenn dir beim Arzt Blut abgenommen wird, sticht die feine Nadel fast immer in die schmerzarm erreichbare oberflächliche Vene genau in der Ellenbeuge (V. mediana cubiti)!',
      'Wenn du deine Hand nach unten hängen lässt, füllen sich die Venen auf dem Handrücken sichtbar – hebst du die Hand über Herzhöhe, entleeren sie sich binnen zwei Sekunden!',
      'Die Schlüsselbeinvene (V. subclavia) dient als wichtiger zentraler Sammelstamm für die gesamte obere Extremität und nimmt am Venenwinkel die Lymphe auf.'
    ],
    { color: '#2563eb', clearcoat: 0.4 }
  ),
  'vn-portal': mkRich(
    'Nierenvenen & Pfortader-System',
    'Vv. renales, V. portae & Vv. mesentericae',
    [
      'Hier treffen zwei ganz besondere Venenbereiche im Bauch zusammen: Die kurzen Nierenvenen leiten frisch gereinigtes Blut aus beiden Nieren direkt in die untere Hohlvene, während die Darm- und Milzvenen zur dicken Pfortader verschmelzen und zuerst mitten in die Leber ziehen!',
      'Die linke Nierenvene ist deutlich länger als die rechte und kreuzt vorne über die Bauch-Aorta. Das Pfortadersystem (V. mesenterica superior/inferior + V. splenica → V. portae) bildet ein eigenes Sammelnetz für fast alle unpaaren Bauchorgane.',
      'V. renalis dextra/sinistra (direkt zur V. cava inferior) und das klappenlose Pfortadersystem (V. portae hepatis) zwischen intestinalem Kapillarbett und Lebersinusoiden.'
    ],
    [
      'Das Blut der Nierenvenen gehört zum saubersten Blut im ganzen Körper, weil die Nieren gerade erst Abfallstoffe herausgefiltert haben! Das Blut der Pfortader dagegen ist randvoll mit frisch verdauten Nährstoffen aus dem Darm und wird in der Leber zuerst geprüft, gespeichert und entgiftet.',
      'Trennt gezielt gereinigtes Nierenblut (sofort zurück zum Herzen) von nährstoff- und schadstoffbeladenem Darmblut (erst verpflichtende Qualitätskontrolle in der Leber).',
      'Sichert den First-Pass-Stoffwechsel aller enteral resorbierten Substrate in der Leber sowie die schnelle Rückführung des hohen renalen Blutflusses (~20 % HZV) in die V. cava inferior.'
    ],
    [
      'Die Pfortader ist das einzige große Venensystem, das nicht direkt zum Herzen führt, sondern erst ein zweites feines Kapillarnetz in der Leber durchläuft!',
      'Deshalb wirken viele geschluckte Medikamente anders als Spritzen – ein Teil wird bei der ersten Passage durch die Leber sofort umgebaut.',
      'Steigt der Widerstand in einer vernarbten Leber (Zirrhose), staut sich Blut im Pfortadersystem zurück und sucht sich gefährliche Umgehungswege (portokavale Anastomosen).'
    ],
    { color: '#6366f1', clearcoat: 0.4 }
  ),
  'vn-legs': mkRich(
    'Becken- & Beinvenen (Muskelpumpe)',
    'Vv. iliacae, femorales, popliteae & saphenae',
    [
      'In deinen Beinen arbeiten ebenfalls zwei Venen-Ebenen Hand in Hand: die großen tiefen Beinvenen mitten in den kräftigen Muskeln und die langen oberflächlichen Rosenvenen (V. saphena magna & parva) direkt unter der Haut. Innen sitzen alle paar Zentimeter zarte, segelartige Venenklappen wie Einbahn-Schleusen.',
      'Die große Rosenvene (V. saphena magna) zieht als längste Vene des gesamten Körpers vom Innenknöchel bis in die Leiste. Über kleine Verbindungsvenen (Perforansvenen) fließt das Blut immer von außen nach innen in das tiefe Venensystem ab.',
      'Tiefes System (Vv. tibiales → poplitea → femoralis → iliaca externa/communis) und oberflächliches System (V. saphena magna/parva), gekoppelt durch klappentragende Vv. perforantes.'
    ],
    [
      'Sie vollbringen jeden Tag eine Meisterleistung gegen die Schwerkraft: Sie müssen das Blut über mehr als einen Meter senkrecht hinauf zum Herzen transportieren! Bei jedem Schritt pressen die Wadenmuskeln die tiefen Venen aus, während die Venenklappen wie Ventile verhindern, dass das Blut wieder nach unten fällt.',
      'Die Wadenmuskelpumpe wirkt wie ein zweites kleines Hilfsherz im Bein und senkt den Venendruck an den Knöcheln beim Gehen drastisch. Etwa 90 Prozent des venösen Beinbluts fließen über die tiefen Venen zurück.',
      'Zusammenspiel aus Muskel-Venen-Pumpe, intakten Taschenklappen und thorakoabdominaler Saugpumpe sichert den orthostatischen Rückstrom gegen eine hydrostatische Säule von ~90 mmHg.'
    ],
    [
      'Auf langen Flug- oder Busreisen einfach regelmäßig die Füße wippen und ab und zu aufstehen – schon läuft deine Wadenmuskelpumpe an und schützt vor schweren Beinen und Gerinnseln!',
      'Schließen die feinen Venenklappen in den oberflächlichen Venen nicht mehr ganz dicht, sackt Blut nach unten und weitet die Venen geschlängelt aus (Krampfadern / Varizen).',
      'Ein Blutgerinnsel in den tiefen Bein- oder Beckenvenen (tiefe Beinvenenthrombose, TVT) führt zu einseitiger Schwellung/Wärme und birgt das Risiko einer Lungenembolie.'
    ],
    { color: '#1e40af', clearcoat: 0.4 }
  ),
  'v-art-head': mkRich(
    'Kopf- & Halsarterien (rot)',
    'Aa. carotides & Aa. vertebrales',
    [
      'Die paarigen Halsschlagadern vorne und die geschützten Wirbelarterien hinten steigen durch den Hals ins Gehirn auf und versorgen Kopf, Gesicht und alle Sinnesorgane.',
      'Vier-Gefäß-Zuleitung des Gehirns aus dem Aortenbogen über A. carotis communis/interna und A. vertebralis, an der Schädelbasis ringförmig verbunden.',
      'Supraaortale Arterien des Kopf-Hals-Bereichs mit Anastomosierung im Circulus arteriosus cerebri (Willisii).'
    ],
    [
      'Liefern dem Gehirn pausenlos rund 15 bis 20 Prozent des gesamten sauerstoffreichen Herzbluts, damit Denken, Sehen und Steuern keine Sekunde stocken.',
      'Garantieren eine stabile Hirndurchblutung über feine Drucksensoren (Karotissinus) und lokale Gefäßanpassung.',
      'Konstante zerebrale Perfusion über myogene Autoregulation und Barorezeptor-Steuerung.'
    ],
    [
      'Schon nach wenigen Sekunden ohne frisches Blut aus diesen Arterien wird einem schwindelig – ein Zeichen, wie hungrig dein Gehirn nach Sauerstoff ist!',
      'Freie, glatte Halsschlagadern sind der beste Schutz vor Durchblutungsstörungen des Gehirns.',
      'Duplexsonografie der Karotiden erfasst frühzeitig Stenosen zur Schlaganfallprävention.'
    ],
    { color: '#dc2626', clearcoat: 0.45 }
  ),
  'v-art-central': mkRich(
    'Aorta & Brustarterien (rot)',
    'Aorta thoracica & Truncus pulmonalis',
    [
      'Die zentrale Hauptschlagader (Aorta) verlässt das Herz im hohen Bogen nach oben und zieht vor der Wirbelsäule hinab; direkt daneben leitet die Lungenarterie Blut vom rechten Herzen in beide Lungenflügel.',
      'Elastische Hauptstämme des Brustkorbs (Aorta ascendens, Arcus aortae, Aorta thoracica) plus Lungenstamm (Truncus pulmonalis) und innere Brustarterien.',
      'Zentrale elastische Hoch- und Niederdruckstämme im Mediastinum als Ausgangsverteiler von großem und kleinem Kreislauf.'
    ],
    [
      'Wandeln die kraftvollen Druckstöße des Herzens durch ihre elastische Wand (Windkessel) in einen gleichmäßigen Strom durch den gesamten Körper um und beliefern die Lungen.',
      'Verteilen das gesamte Herzzeitvolumen verlustarm in Kopf, Arme, Brustwand, Bauchorgane und Beine.',
      'Elastische Windkesselfunktion der Aorta minimiert die Herzarbeit und sichert die diastolische Perfusion.'
    ],
    [
      'Alle großen Arterien dieses Bereichs tragen hellrotes, sauerstoffreiches Blut – mit einer einzigen Ausnahme: die Lungenarterie bringt verbrauchtes Blut zum Auftanken in die Lunge.',
      'Dehnungsfühler im Aortenbogen melden dem Hirnstamm jeden einzelnen Blutdruckwechsel in Echtzeit.',
      'Strukturelle Integrität der Aortenwand schützt gegen Aneurysmen und akute Dissektionen.'
    ],
    { color: '#ef4444', clearcoat: 0.48 }
  ),
  'v-art-arms': mkRich(
    'Arm- & Handarterien (rot)',
    'Aa. subclaviae bis Arcus palmares',
    [
      'Ziehen unter dem Schlüsselbein durch Achsel, Oberarm und zweigeteilt durch den Unterarm (Speichen- und Ellenarterie) bis in die doppelten Gefäßbögen der Handfläche.',
      'Arterielle Hauptversorgung der oberen Extremität mit kollateraler Doppelversorgung in Unterarm und Hand.',
      'A. subclavia → A. axillaris → A. brachialis → A. radialis & A. ulnaris → oberflächlicher und tiefer Hohlhandbogen.'
    ],
    [
      'Versorgen Schulter-, Arm- und feine Handmuskeln mit Sauerstoff und ermöglichen eine flexible Wärmeregulation über Hände und Finger.',
      'Sichern dank doppelter Gefäßbögen eine lückenlose Fingerdurchblutung selbst bei festem Zugreifen.',
      'Hohe arterielle Durchblutungsreserve für Muskelarbeit und akral gesteuerte Thermoregulation.'
    ],
    [
      'Am daumenseitigen Handgelenk liegt die Speichenarterie knapp unter der Haut – der klassische Ort zum Pulstasten!',
      'Bei Kälte verengen sich die feinen Fingerarterien automatisch, damit dein Körperkern schön warm bleibt.',
      'Der Blutdruck wird standardmäßig über die A. brachialis am Oberarm auf Herzhöhe bestimmt.'
    ],
    { color: '#f43f5e', clearcoat: 0.44 }
  ),
  'v-art-abdomen-legs': mkRich(
    'Bauch-, Becken- & Beinarterien (rot)',
    'Aorta abdominalis, Aa. iliacae & femorales',
    [
      'Die Bauch-Aorta versorgt Leber, Magen, Darm und Nieren und teilt sich am Becken Y-förmig in die Becken- und großen Beinarterien bis hinunter in die Fußsohlen.',
      'Unterer Abschnitt des arteriellen Hochdrucksystems: Bauch-Aorta mit Viszeral- und Nierenästen, Beckenarterien sowie Oberschenkel-, Kniekehlen- und Unterschenkelarterien.',
      'Aorta abdominalis (Truncus coeliacus, AMS/AMI, Aa. renales) → Aa. iliacae → Aa. femorales, popliteae & Unterschenkel-Trias.'
    ],
    [
      'Liefern den Nieren rund ein Fünftel des gesamten Blutstroms zum Filtern, speisen den gesamten Verdauungstrakt und versorgen die mächtige Beinmuskulatur beim Gehen und Laufen.',
      'Passen die Blutverteilung dynamisch an: mehr Durchblutung für den Darm nach dem Essen, blitzschnelle Umlenkung in die Beinmuskeln beim Sport.',
      'Sichert Nierenfiltration (~20 % HZV), Verdauungsperfusion und maximale Belastungsdurchblutung der unteren Extremität.'
    ],
    [
      'Alle diese Gefäße führen ausschließlich sauerstoffreiches, rotes Blut vom Herzen weg in die untere Körperhälfte.',
      'Tägliches Gehen hält die langen Beinarterien glatt und regt bei Bedarf feine Umgehungsgefäße an.',
      'Typische Prädilektionsstellen der Arteriosklerose (pAVK) liegen an der Aortenbifurkation und im Adduktorenkanal des Oberschenkels.'
    ],
    { color: '#b91c1c', clearcoat: 0.44 }
  ),
  'v-vn-central-head': mkRich(
    'Hohl-, Kopf- & Brustvenen (blau)',
    'Vv. cavae, jugulares & pulmonales',
    [
      'Die blauen zentralen Sammelvenen aus Kopf, Hals und Rumpf vereinen sich in der oberen und unteren Hohlvene und münden direkt in die rechte Herzhälfte.',
      'Zentrales venöses Niederdrucksystem aus Drosselvenen, beiden Hohlvenen, Azygos-Brustwandvenen und den vier Lungenvenen.',
      'Vv. jugulares, Vv. brachiocephalicae, V. cava superior & inferior, Azygos-System sowie Vv. pulmonales.'
    ],
    [
      'Bringen das gesamte verbrauchte Blut aus Kopf und Körperstamm sicher zurück ins rechte Herz – unterstützt vom Unterdruck beim Einatmen.',
      'Regulieren als große, dehnbare Kapazitätsgefäße die Füllung des Herzens und nehmen am Venenwinkel die gesamte Körperlymphe wieder auf.',
      'Sichern den venösen Rückstrom (ZVD ~2–8 mmHg) und koppeln Atemmechanik und kardiale Vorlast.'
    ],
    [
      'In diesem venösen Netz ist jederzeit über die Hälfte deines gesamten Blutes gespeichert – eine eingebaute Pufferreserve!',
      'Bei ruhiger, tiefer Atmung strömt das Blut in den Hohlvenen spürbar leichter Richtung Herz.',
      'Die vier Lungenvenen führen als einzige Venen sauerstoffreiches Blut (von den Lungen in den linken Vorhof).'
    ],
    { color: '#1d4ed8', clearcoat: 0.42 }
  ),
  'v-vn-arms-portal': mkRich(
    'Arm-, Nieren- & Pfortadervenen (blau)',
    'Vv. membri sup., renales & V. portae',
    [
      'Verbindet die tiefen und oberflächlichen Armvenen mit den Nierenvenen und dem Pfortadersystem, das nährstoffreiches Darmblut direkt zur Leber bringt.',
      'Venöse Rückstrombahnen der oberen Extremitäten sowie der Bauch- und Filterorgane (Nieren direkt zur Hohlvene, Darm über die Pfortader durch die Leber).',
      'Vv. subclaviae/axillares/cephalicae/basilicae, Vv. renales und V. portae hepatis (mit V. splenica & Vv. mesentericae).'
    ],
    [
      'Führen verbrauchtes Blut aus den Armen ab, leiten gereinigtes Nierenblut zurück ins Herz und liefern der Leber alle frisch aufgenommenen Nährstoffe aus dem Darm zur Kontrolle.',
      'Kombiniert Wärmeabgabe über oberflächliche Armvenen mit der zentralen Stoffwechsel- und Entgiftungsschleuse der Pfortader.',
      'First-Pass-Passage des gesamten Splanchnikus-Blutes über die Pfortader und rascher venöser Abfluss aus den Nieren.'
    ],
    [
      'Durch die Pfortader gelangt praktisch alles, was du isst und trinkst, zuerst in die Leber, bevor es in den übrigen Körperkreislauf verteilt wird.',
      'Die oberflächlichen Armvenen sind zugleich das wichtigste Fenster für einfache Blutuntersuchungen.',
      'Erhöhter Druck im Pfortadersystem (portale Hypertension) gehört zu den Hauptfolgen chronischer Lebererkrankungen.'
    ],
    { color: '#3b82f6', clearcoat: 0.4 }
  ),
  'v-vn-pelvis-legs': mkRich(
    'Becken- & Beinvenen (blau)',
    'Vv. iliacae, femorales & saphenae',
    [
      'Ein verzweigtes Netz aus tiefen Muskelvenen und langen oberflächlichen Hautvenen mit hunderten zarten Rückschlagklappen führt das Blut von den Füßen hinauf ins Becken.',
      'Venöses Niederdrucksystem der unteren Körperhälfte aus oberflächlichen Rosenvenen (Vv. saphenae), tiefen Beinvenen und Beckenvenen.',
      'Vv. saphenae magna/parva, Vv. perforantes, Vv. popliteae, Vv. femorales sowie Vv. iliacae externae/internae/communes.'
    ],
    [
      'Arbeitet bei jedem Schritt mit den Wadenmuskeln als natürliche Pumpstation zusammen, um das Blut gegen die Schwerkraft mehr als einen Meter hoch zum Herzen zu drücken.',
      'Venenklappen verhindern wie Rückschlagventile, dass Blut in den Stehpausen wieder in Richtung Knöchel absackt.',
      'Wadenmuskelpumpe + intakter Klappenapparat senken den ambulanten Knöchelvenendruck und schützen vor venöser Stauung.'
    ],
    [
      'Bewegung ist die beste Venenpflege: Schon einfaches Fußkreisen am Schreibtisch aktiviert die Muskelpumpe sofort!',
      'Langes unbewegtes Stehen oder Sitzen lässt Blut in den Beinvenen versacken, wodurch Knöchel abends leicht anschwellen können.',
      'Klappeninsuffizienz begünstigt Varizen (Krampfadern); Stase in den tiefen Venen erhöht das Risiko für Beinvenenthrombosen.'
    ],
    { color: '#2563eb', clearcoat: 0.4 }
  ),
  'cap-hands': mkRich(
    'Arterielle Hand- & Finger-Endäste (rot)',
    'Arcus palmares & Aa. digitales',
    [
      'Feine Endbögen der Schlagadern in der Handfläche, die sich in haarfeine Kapillarnetze bis in jede einzelne Fingerkuppe und unter die Fingernägel verzweigen.',
      'Übergang von den oberflächlichen und tiefen Hohlhandbögen in die Endarteriolen und extrem dichten Kapillarschlingen der Fingerhaut.',
      'Arteriovenöse Endstrombahn der Akren (Arcus palmares → Aa. digitales → Metarteriolen & Nagelfalzkapillaren).'
    ],
    [
      'Hier gibt das rote Blut Sauerstoff und Zucker an die feinen Handmuskeln und Nerven ab und regelt über direkte Kurzschlussgefäße blitzschnell Wärmeabgabe oder Wärmeschutz.',
      'Sichert hohe Tastsensibilität und feinmotorische Ausdauer durch extrem dichte Kapillarversorgung der Fingerbeeren.',
      'Stoffaustausch (Diffusion & Filtration) nach Starling-Prinzip sowie sympathisch gesteuerte Thermoregulation über AV-Anastomosen.'
    ],
    [
      'Drückst du kurz auf deinen Fingernagel, wird er weiß und binnen 1 bis 2 Sekunden wieder rosig – das nennt man Rekapillarisierungszeit, ein Schnelltest für deine kleinsten Gefäße!',
      'Unter dem Mikroskop lassen sich am Nagelfalz die feinen Kapillarschlingen sogar direkt ohne Verletzung beobachten.',
      'Anfallsartige Engstellung der Fingerarteriolen bei Kälte führt zum schmerzhaften Weißwerden der Finger (Raynaud-Phänomen).'
    ],
    { color: '#f43f5e', clearcoat: 0.45 }
  ),
  'cap-viscera-art': mkRich(
    'Organ- & Darm-Endäste (rot)',
    'Aa. renales & mesentericae → Kapillarbett',
    [
      'Fein verzweigte arterielle Zuflüsse in die Millionen Nierenfilter (Glomeruli) sowie in jede einzelne winzige Zotte der Darmschleimhaut.',
      'Arterielle Endstrombahn der Nieren (Nierenkörperchen) und des gesamten Verdauungstrakts (Darmzotten-Kapillarnetze).',
      'Fenestrierte Kapillaren in Darmzotten und renalen Glomeruli mit gezielter Drucksteuerung über Vas afferens und Vas efferens.'
    ],
    [
      'In der Niere drücken diese feinen Gefäßknäuel täglich 180 Liter Vorharn ab, und im Darm liefern sie Energie und nehmen frisch verdaute Nährstoffe direkt aus der Nahrung auf!',
      'Spezielle winzige Fenster (Poren) in der Kapillarwand lassen Wasser, Salze und kleine Nährstoffe blitzschnell hindurch, halten aber große Bluteiweiße und Blutzellen zurück.',
      'Hohe hydrostatische Filtration in den Nierenglomeruli (~50 mmHg) und effiziente Resorption kleiner Moleküle in den Zottenkapillaren.'
    ],
    [
      'Kein einziges Organ hat so spezialisierte Kapillaren wie Niere und Darm – ihre Poren wirken wie maßgeschneiderte molekulare Siebe!',
      'Weil die Kapillaren nur eine einzige Zellschicht dünn sind, legen Sauerstoff und Nährstoffe nur Bruchteile eines Tausendstelmillimeters zurück.',
      'Chronisch hoher Blutzucker (Diabetes) schädigt genau diese feinen Basalmembranen der Nieren- und Netzhautkapillaren (Mikroangiopathie).'
    ],
    { color: '#ef4444', clearcoat: 0.45 }
  ),
  'cap-feet': mkRich(
    'Arterielle Fuß- & Zehen-Endäste (rot)',
    'Aa. tibiales, dorsalis pedis & plantares',
    [
      'Schmale Endäste der Unterschenkelarterien, die sich auf dem Fußrücken und tief unter der Fußsohle zu dichten Kapillarnetzen bis in alle Zehenspitzen auffächern.',
      'Distalste arterielle Endstrombahn des Körpers am weitesten entfernt vom Herzen, versorgt über vordere und hintere Schienbeinarterie.',
      'A. dorsalis pedis & Arcus plantaris profundus als Übergang in das terminale Kapillarbett der unteren Extremität.'
    ],
    [
      'Versorgen die Haut, Gelenke und kleinen Fußmuskeln am untersten Punkt des Körpers mit frischem Sauerstoff und halten deine Zehen warm.',
      'Sichern Wundheilung und Gewebeernährung in der am stärksten druckbelasteten Körperregion.',
      'Endstrombahn mit hoher Empfindlichkeit gegenüber Druckabfall und mikrovaskulärer Endothelschädigung.'
    ],
    [
      'Kalte Füße im Winter sind oft ein cleverer Trick des Körpers: Die kleinen Fußarteriolen ziehen sich eng zusammen, damit möglichst wenig Wärme verloren geht.',
      'Weil die Füße am weitesten vom Herzen entfernt liegen, machen sich Durchblutungsstörungen hier oft als Erstes bemerkbar.',
      'Bei Diabetes mellitus erfordert die Kombination aus Nervenschaden und verengten Fußkapillaren besonders sorgfältige Fußpflege.'
    ],
    { color: '#dc2626', clearcoat: 0.44 }
  ),
  'cap-pulm': mkRich(
    'Lungen-Austauschbett (O₂ / CO₂)',
    'Truncus, Aa. & Vv. pulmonales',
    [
      'Die Lungenarterien teilen sich rund um die rund 300 Millionen Lungenbläschen in ein hauchdünnes, engmaschiges Netz aus Kapillaren, das nahtlos in die Lungenvenen übergeht.',
      'Riesiges alveolokapilläres Austauschsystem (Fläche ~70–100 m²) mit nur rund 0,5 bis 1 Mikrometer dünner Trennschicht zwischen Atemluft und Blut.',
      'Pulmonales Niederdruck-Kapillarbett (~8–12 mmHg) mit extrem geringer Diffusionsstrecke (Alveolarepithel, verschmolzene Basalmembran, Kapillarendothel).'
    ],
    [
      'Hier findet der wichtigste Tausch des Lebens statt: In etwa einer Viertelsekunde gibt das Blut verbrauchtes Kohlendioxid an die Ausatemluft ab und belädt seine roten Blutzellen randvoll mit frischem Sauerstoff!',
      'Trotz niedriger Drücke fließen hier in Ruhe 5 Liter und bei Sport über 20 Liter Blut pro Minute durch – ohne dass Flüssigkeit in die Lungenbläschen gedrückt wird.',
      'Passiver Gastransport nach dem Fick-Diffusionsgesetz; physiologische Reserve durch Rekrutierung und Distension pulmonaler Kapillaren unter Belastung.'
    ],
    [
      'Die feinen Lungenkapillaren sind so eng, dass rote Blutzellen dort brav einzeln hintereinander hindurchschlüpfen müssen – so liegt jede Zelle optimal direkt an der Luft!',
      'Selbst bei schnellem Sprint reicht die kurze Kontaktzeit (~0,25–0,3 s) bei gesunder Lunge immer noch aus, das Blut vollständig mit Sauerstoff aufzuladen.',
      'Flüssigkeitsansammlung in der hauchdünnen Blut-Luft-Schranke (Lungenödem) oder Vernarbung (Lungenfibrose) verlängert den Diffusionsweg und führt rasch zu Luftnot.'
    ],
    { color: '#a855f7', clearcoat: 0.45 }
  ),
  'cap-viscera-vn': mkRich(
    'Venöse Nieren- & Pfortader-Rückführung (blau)',
    'Vv. renales, V. portae & Vv. mesentericae',
    [
      'Aus den feinen Kapillarnetzen von Darm, Milz und Nieren sammeln kleine Venolen das Blut wieder ein und leiten es über die Pfortader zur Leber bzw. über die Nierenvenen zurück zur Hohlvene.',
      'Postkapilläre venöse Sammelbahnen der Bauchorgane, die im Pfortadersystem sogar ein zweites Kapillarbett (Lebersinusoide) speisen.',
      'Venöse Drainage des Splanchnikus- und Nierenkapillarbetts mit niedrigem hydrostatischem Druck zur Rückresorption von Gewebsflüssigkeit.'
    ],
    [
      'Am venösen Ende jedes Kapillarnetzes zieht der Eiweiß-Sog im Blut den größten Teil der vorher abgegebenen Flüssigkeit sanft wieder zurück ins Gefäß. So schwellen die Gewebe nicht an, und alle Darm-Nährstoffe erreichen direkt die Leber.',
      'Sichert das empfindliche Flüssigkeitsgleichgewicht zwischen Blut und Gewebe (Starling-Kräfte); die restlichen ~10 Prozent übernimmt das Lymphsystem.',
      'Kolloidosmotische Rückresorption im venösen Kapillarschenkel und gerichteter Transport resorbierter Nährstoffe über die Pfortader.'
    ],
    [
      'Auf diese Weise tauscht dein Körper täglich etwa 20 Liter Flüssigkeit zwischen Blut und Geweben aus – rund 18 Liter fließen direkt hier über die Venolen wieder zurück!',
      'Fehlt im Blut genug Eiweiß (Albumin) oder steigt der venöse Rückstau, bleibt mehr Wasser im Gewebe zurück (Ödeme).',
      'Das Zusammenspiel aus arteriellem Filterdruck, venöser Rückaufnahme und Lymphdrainage hält jedes Organ im idealen Feuchtigkeitsgleichgewicht.'
    ],
    { color: '#3b82f6', clearcoat: 0.4 }
  ),

  // === PHARYNX & LARYNX (pharynx.glb & larynx.glb) ===
  'ph-constrictors': mkRich(
    '3 Rachenschnürer & Raphe',
    'Mm. constrictores pharyngis sup./med./inf.',
    [
      'Drei dachziegelartig übereinander geschichtete, halbkreisförmige Muskelbögen bilden die hintere und seitliche Wand deines Rachens. Hinten in der Mitte treffen linke und rechte Muskeln an einer festen Sehnennaht (Raphe pharyngis) zusammen.',
      'Oberer, mittlerer und unterer Rachenschnürer umgreifen den Nasen-, Mund- und Kehlkopfrachen von hinten wie drei ineinander greifende Trichter. Der unterste Anteil bildet zugleich den oberen Schließmuskel der Speiseröhre.',
      'Quergestreifte Schlundschnürer (innerviert über Plexus pharyngeus, Nn. IX & X) mit physiologischen Muskellücken für Gefäße/Nerven und dem Kilian-Dreieck am Ösophagusmund.'
    ],
    [
      'Sobald du einen Bissen schluckst, ziehen sich diese drei Muskeln wie eine perfekte La-Ola-Welle von oben nach unten nacheinander zusammen! So drücken sie Essen und Trinken blitzschnell, sicher und rückflussfrei in die Speiseröhre.',
      'Erzeugen die kräftige Schluckwelle der pharyngealen Schluckphase und halten den Eingang der Speiseröhre in Ruhe dicht geschlossen, damit beim Atmen keine Luft in den Magen geschluckt wird.',
      'Sequenzielle reflexgesteuerte Kontraktion (Schluckzentrum in der Medulla oblongata) mit kurzzeitiger Relaxation des M. cricopharyngeus zur Boluspassage.'
    ],
    [
      'Du schluckst etwa 600- bis 1.000-mal am Tag – sogar im Schlaf –, ohne jemals bewusst über diese hochkomplexe Muskelwelle nachdenken zu müssen!',
      'Die gesamte Rachen-Schluckphase dauert weniger als eine Sekunde, während der die Atmung automatisch kurz angehalten wird.',
      'An einer kleinen Muskelschwäche am unteren Rachenschnürer (Kilian-Dreieck) kann sich im höheren Alter eine kleine Schleimhauttasche vorwölben (Zenker-Divertikel).'
    ],
    { color: '#d16b73' }
  ),
  'ph-elevators': mkRich(
    'Rachenheber (Schluckmuskeln)',
    'Mm. stylo-, palato- & salpingopharyngeus',
    [
      'Drei schlanke, senkrecht verlaufende Längsmuskeln an der Innenseite der Rachenwand – sie hängen den Rachen wie elastische Zugseile oben an Schädelbasis, Gaumen und Ohrtrompete auf.',
      'Längs verlaufende Hebermuskeln des Pharynx, die von oben nach unten in die Rachenwand und den hinteren Rand des Schildknorpels einstrahlen.',
      'Mm. stylopharyngeus (N. IX), palatopharyngeus und salpingopharyngeus (N. X) als longitudinale Schlundheber.'
    ],
    [
      'Beim Schlucken ziehen sie den gesamten Rachen und den Kehlkopf blitzschnell ein Stück nach oben über den ankommenden Bissen hinweg – ein bisschen wie man eine Socke über einen Fuß zieht! Gleichzeitig öffnet ein Ast dabei kurz die Ohrtrompete für den Druckausgleich.',
      'Verkürzen und weiten den Rachenraum genau im Moment des Schluckens und helfen, den Kehlkopfeingang sicher unter den Zungengrund und Kehldeckel zu schieben.',
      'Elevation von Pharynx und Larynx in der pharyngealen Schluckphase sowie aktive Öffnung des Ostium pharyngeum tubae auditivae beim Schluckakt.'
    ],
    [
      'Wenn du beim Fliegen oder Bergfahren schluckst und es im Ohr sanft „ploppt“, haben genau diese kleinen Hebermuskeln die Ohrtrompete kurz geöffnet!',
      'Das perfekte Teamwork zwischen Rachenhebern und Rachenschnürern verhindert, dass Krümel in die falsche Röhre geraten.',
      'Eine Störung dieser koordinierten Schluckmuskulatur (Dysphagie) erfordert gezielte logopädische Schluckdiagnostik.'
    ],
    { color: '#e07a7c' }
  ),
  'ph-palate': mkRich(
    'Gaumensegel & Zäpfchen',
    'Velum palatinum & M. uvulae',
    [
      'Das bewegliche, weiche Muskelvorhang-Dach ganz hinten im Mund, das in der Mitte in dem kleinen herabhängenden Zäpfchen (Uvula) endet. Rechts und links gehen zwei Bögen ab, zwischen denen die Gaumenmandeln sitzen.',
      'Weicher Gaumen aus einer sehnigen Platte und fünf kleinen Muskeln (u. a. Gaumensegelheber, -spanner und Zäpfchenmuskel), überzogen von feuchter Schleimhaut.',
      'Palatum molle (M. levator & tensor veli palatini, M. uvulae) als muskuläre Trennklappe zwischen Nasopharynx (Epipharynx) und Oropharynx.'
    ],
    [
      'Beim Schlucken klappt das Gaumensegel blitzschnell nach hinten hoch und verschließt den Weg zur Nase luft- und wasserdicht – sonst käme jedes Getränk wieder zur Nase heraus! Beim Sprechen schließt oder öffnet es den Nasenraum für klare Laute wie „b/p/k“ oder nasale Laute wie „m/n“.',
      'Steuert sowohl den sicheren Nasenabschluss beim Schlucken als auch die Klangfarbe deiner Sprache und öffnet über den Gaumensegelspanner beim Gähnen die Ohrtrompete.',
      'Velopharyngealer Verschluss (Passavant-Wulst) für fehlerfreie Artikulation, Schlucksicherheit und Tubenbelüftung.'
    ],
    [
      'Wenn man beim Trinken plötzlich lachen muss, entspannt sich das Gaumensegel im falschen Moment – und schon landet ein Schluck in der Nase!',
      'Im Schlaf erschlafft die Muskulatur des Gaumensegels etwas; schwingt es im Luftstrom mit, entsteht das typische Schnarchgeräusch.',
      'Einseitige Schwäche (z. B. bei Vagusläsion) lässt beim „A“-Sagen das Zäpfchen zur gesunden Seite abweichen (Kulissenphänomen).'
    ],
    { color: '#f472b6' }
  ),
  'ph-cartilage': mkRich(
    'Zungenbein & Kehlkopfknorpel',
    'Os hyoideum & Cartilagines laryngis',
    [
      'Das feste, aber leichte Stützgerüst vorne unten am Rachen: ganz oben das hufeisenförmige Zungenbein, darunter Schildknorpel, Ringknorpel und die beiden drehbaren Stellknorpel.',
      'Elastisch und hyalin aufgebaute Knorpelarchitektur des Kehlkopfs, aufgehängt über Bänder und Membranen am frei schwebenden Zungenbein.',
      'Os hyoideum, Cartilago thyroidea, cricoidea & arytenoideae als mechanisches Widerlager für Pharynx, Larynx und Stimmlippen.'
    ],
    [
      'Hält den empfindlichen Übergang zur Luftröhre rund um die Uhr zuverlässig offen und bietet den Schluck- und Stimmmuskeln präzise Hebelpunkte.',
      'Hebt sich beim Schlucken als ganze Einheit nach vorne-oben an, wodurch sich gleichzeitig der Speiseröhreneingang öffnet und die Atemwege geschützt werden.',
      'Formstabilität der oberen Atemwege und gelenkige Verstellbarkeit (Articulatio cricothyroidea & cricoarytenoidea) für Atmung, Schutzverschluss und Phonation.'
    ],
    [
      'Lege zwei Finger sanft vorne an deinen Hals und schlucke einmal – du spürst deutlich, wie dieses gesamte Knorpelgerüst um rund zwei Zentimeter nach oben hüpft!',
      'Die feine Abstimmung zwischen Zungenbein, Knorpeln und Zunge macht die menschliche Sprache erst so vielseitig.',
      'Verletzungen oder starke Schwellungen am Kehlkopfgerüst können die Atemwege einengen und müssen sofort ärztlich geprüft werden.'
    ],
    { color: '#93c5fd' }
  ),
  'ph-neurovasc': mkRich(
    'Rachengefäße & Schlucknerven',
    'A./V. pharyngea & N. glossopharyngeus (IX)',
    [
      'Ein dichtes Bündel aus feinen Schlagadern, einem weiten Venennetz und hochsensiblen Nervenästen (vor allem 9. und 10. Hirnnerv) direkt an der Rachenwand.',
      'Arterielle Versorgung (A. pharyngea ascendens), venöser Plexus pharyngeus und das Nervengeflecht aus N. glossopharyngeus (IX) und N. vagus (X).',
      'Plexus pharyngeus (sensible Afferenzen N. IX, motorische Efferenzen N. X) sowie vaskuläre Versorgung aus der A. carotis externa.'
    ],
    [
      'Die Nerven fühlen sofort, wenn ein gekauter Bissen den hinteren Zungengrund berührt, und lösen binnen Millisekunden den perfekt abgestimmten Schluckreflex aus! Gleichzeitig melden sie Temperatur, Berührung und drohendes Verschlucken.',
      'Koordinieren die sensible Auslösung (N. IX) und die blitzschnelle motorische Ausführung (N. X) von Schluck- und Würgereflex.',
      'Afferenter und efferenter Schenkel des pharyngealen Schluck- und Würgereflexbogens mit zentraler Verschaltung im Hirnstamm.'
    ],
    [
      'Dieser feine Reflex ist so präzise, dass er sogar im Dunkeln automatisch zwischen Speichel, Wasser und festen Bissen unterscheidet.',
      'Der Würgereflex ist ein wichtiger eingebauter Sicherheitsmechanismus, der verhindert, dass zu große oder unverdauliche Gegenstände in die Atemwege geraten.',
      'Bei neurologischen Erkrankungen oder nach einem Schlaganfall kann eine Abschwächung dieses Nervenbogens zu stillem Verschlucken führen.'
    ],
    { color: '#facc15' }
  ),
  'larynx-arytenoids': mkRich(
    'Stellknorpel & Stimmbänder',
    'Cartilagines arytenoideae & Ligamenta vocalia',
    [
      'Hinten auf dem Ringknorpel sitzen zwei winzige, dreieckige Stellknorpel (Aryknorpel) wie zwei drehbare Scharniere. Von ihren Spitzen spannen sich nach vorne zum Schildknorpel die beiden perlmuttweißen, elastischen Stimmbänder (Stimmlippen) über den Luftweg.',
      'Paarige pyramidenförmige Stellknorpel mit Stimmfortsatz (Processus vocalis) und Muskelfortsatz sowie die elastischen Stimm- und Taschenbänder, die zusammen die Stimmritze (Glottis) umrahmen.',
      'Cartilagines arytenoideae (gelenkig auf der Ringknorpelplatte) und Plicae vocales (Lig. vocale + M. vocalis + mehrschichtiges Plattenepithel mit Reinke-Raum).'
    ],
    [
      'Beim ruhigen Atmen drehen die Stellknorpel die Stimmbänder weit auseinander zu einem offenen V. Beim Sprechen oder Singen schließen sie die Ritze sanft – ausströmende Luft versetzt die gespannten Bänder in hunderte Schwingungen pro Sekunde und erzeugt deine einzigartige Stimme!',
      'Steuern Öffnung, Schluss und Grundspannung der Stimmritze: Bei Frauen schwingen die kürzeren Stimmbänder im Mittel ~200–250 Mal pro Sekunde, bei Männern die längeren ~100–130 Mal pro Sekunde.',
      'Aerodynamisch-myoelastische Phonation (Bernoulli-Effekt + Randkantenverschiebung im lockeren Reinke-Raum) sowie fester Glottisschluss bei Husten und Bauchpresse.'
    ],
    [
      'Beim Flüstern legen sich die Stimmbänder vorne aneinander, während hinten zwischen den Stellknorpeln ein kleines Dreieck offen bleibt, durch das die Luft leise rauscht!',
      'Auch wenn du etwas sehr Schweres hebst, schließen sich die Stimmbänder kurz fest, damit die Luft im Brustkorb als stabiles Polster den Rücken stützt.',
      'Schwellungen der feinen Stimmlippenschleimhaut (bei Erkältung oder Überlastung) verändern sofort die Schwingung und machen die Stimme heiser – Stimmruhe hilft am besten!'
    ],
    { color: '#fde047' }
  ),
  'larynx-muscles': mkRich(
    'Innere Kehlkopfmuskulatur',
    'Musculi laryngis (inkl. M. vocalis)',
    [
      'Eine Gruppe winziger, hochpräziser Muskeln rund um Schild-, Ring- und Stellknorpel – darunter ein einziger spezieller Öffner-Muskel (M. cricoarytenoideus posterior) und mehrere feine Schließer- und Spannmuskeln direkt neben und in den Stimmlippen.',
      'Innere Kehlkopfmuskeln zur Feineinstellung von Stimmritzenweite, Stimmlippenlänge und innerer Spannung; fast alle werden vom rückläufigen Kehlkopfnerv (N. laryngeus recurrens) gesteuert.',
      'M. cricoarytenoideus posterior („Posticus“, einziger Glottisöffner), M. cricoarytenoideus lateralis, M. arytenoideus, M. thyroarytenoideus/vocalis (alle N. recurrens) & M. cricothyroideus (N. laryngeus superior).'
    ],
    [
      'Sie stellen deine Stimme feiner ein als ein Konzertpianist ein Klavier: Der äußere Spannmuskel kippt den Schildknorpel für hohe Töne nach vorne, der Stimmbandmuskel formt feinste Klangfarben, und der Öffner hält die Luftstraße beim Einatmen zuverlässig weit!',
      'Ermöglichen blitzschnelle Wechsel zwischen Atmen, Sprechen, Singen über mehrere Oktaven und schlagartigem Schutzverschluss beim Husten.',
      'Präzise Tonhöhen-, Lautstärke- und Registermodulation durch antagonistische Steuerung von Länge, Masse und Spannung der Plicae vocales.'
    ],
    [
      'Von allen Kehlkopfmuskeln gibt es nur ein einziges Paar, das die Stimmritze aktiv öffnet (der „Posticus“) – er arbeitet bei jedem einzigen Atemzug deines Lebens!',
      'Professionelle Sängerinnen und Sänger trainieren das Zusammenspiel dieser winzigen Muskeln über Jahre wie Hochleistungssportler.',
      'Weil der Stimmbandnerv (N. laryngeus recurrens) dicht hinter der Schilddrüse vorbeiläuft, wird er bei Schilddrüsenoperationen heute besonders schonend überwacht (Neuromonitoring).'
    ],
    { color: '#dc2626' }
  ),

  // === FEMALE REPRODUCTIVE (reproductive.glb) ===
  'uterus-corpus': mkRich(
    'Gebärmutter (Fundus & Korpus)',
    'Fundus & Corpus uteri',
    [
      'Ein dickwandiges, birnenförmiges Muskelorgan (nicht schwanger etwa 7 bis 8 Zentimeter lang) zentral im kleinen Becken zwischen Harnblase und Mastdarm. Seine Wand besteht aus drei Schichten: einer schützenden Außenhaut, einer riesigen glatten Muskelschicht (Myometrium) und der zyklisch wechselnden Innen-Schleimhaut (Endometrium).',
      'Unterteilt in die gewölbte Kuppel oben (Fundus) und den kräftigen Hauptkörper (Korpus), in den links und rechts oben die beiden Eileiter einmünden. Die innere Schleimhaut baut sich jeden Monat unter Östrogen- und Progesteroneinfluss neu auf.',
      'Dreischichtige Uteruswand (Perimetrium, spiralig verflochtenes Myometrium, Endometrium aus Stratum basale & functionale) in physiologischer Anteversion/Anteflexion.'
    ],
    [
      'Die Gebärmutter ist der sichere Schutz- und Wachstumsraum für ein heranwachsendes Kind: Während einer Schwangerschaft kann sie sich auf mehr als das Zwanzigfache ihres Gewichts vergrößern! Findet keine Befruchtung statt, stößt sie die vorbereitete oberste Schleimhautschicht als Menstruation wieder ab.',
      'Nimmt die befruchtete Eizelle in der nährstoffreichen Schleimhaut auf, schützt und versorgt das Kind über die Plazenta und bringt es bei der Geburt durch kräftige, rhythmische Muskelwellen (Wehen) zur Welt.',
      'Hormonell gesteuerte zyklische Endometrium-Transformation (Proliferations-, Sekretions-, Desquamationsphase) und oxytocinvermittelte myometrane Kontraktilität.'
    ],
    [
      'Das Myometrium der Gebärmutter ist im Verhältnis zu seiner Größe einer der stärksten und anpassungsfähigsten Muskeln im gesamten menschlichen Körper!',
      'Nach einer Geburt bildet sich die riesig gedehnte Gebärmutter binnen rund sechs Wochen fast wieder auf ihre ursprüngliche Größe zurück.',
      'Gutartige Muskelknoten der Gebärmutterwand (Myome) sind sehr häufig und bleiben oft völlig beschwerdefrei.'
    ],
    { color: '#c94c6f', clearcoat: 0.28 }
  ),
  'uterus-cervix': mkRich(
    'Gebärmutterhals (Zervix)',
    'Cervix uteri & Ostia',
    [
      'Der schmale, etwa 3 bis 4 Zentimeter lange untere Halsabschnitt der Gebärmutter, der mit dem Muttermund ein kleines Stück in die Scheide hineinragt. Im Gegensatz zum weicheren Gebärmutterkörper besteht er überwiegend aus festem, elastischem Bindegewebe.',
      'Bildet den engen Zervikalkanal zwischen innerem und äußerem Muttermund; seine Drüsen produzieren den feinen Zervixschleim. Am äußeren Muttermund treffen Schleimhaut des Kanals und Plattenepithel der Scheide aufeinander.',
      'Portio supravaginalis & Portio vaginalis cervicis mit Transformationszone (Platten-/Zylinderepithelgrenze) und hormonabhängiger Mukussekretion.'
    ],
    [
      'Er wirkt wie eine schlaue biologische Sicherheitstür: Fast den ganzen Monat über verschließt zäher Schleim den Kanal dicht gegen Bakterien. Rund um den Eisprung wird der Schleim plötzlich klar und durchlässig für Spermien – und in einer Schwangerschaft hält die feste Zervix das Kind sicher bis zur Geburt!',
      'Schützt die keimfreie Gebärmutterhöhle vor aufsteigenden Infektionen, steuert die Durchlässigkeit im Zyklus und weitet sich erst unter den Geburtswehen auf rund 10 Zentimeter.',
      'Zyklusabhängige Rheologie des Zervixschleims (Östrogen → dünnflüssig/spinnbar; Progesteron → zäher Pfropf) und strukturelle Zervixreifung sub partu.'
    ],
    [
      'Die Veränderung des Zervixschleims im Zyklus ist ein faszinierendes Beispiel dafür, wie präzise Hormone ein Organ binnen Tagen umstellen können.',
      'Regelmäßige Vorsorgeabstriche (Pap-Test / HPV-Test) untersuchen genau die empfindliche Übergangszone am äußeren Muttermund, um Zellveränderungen sehr früh und gut behandelbar zu erkennen.',
      'Eine Impfung gegen humane Papillomviren (HPV) im Jugendalter senkt das Risiko für Gebärmutterhalskrebs drastisch.'
    ],
    { color: '#b83d62' }
  ),
  vagina: mkRich(
    'Scheide (Vagina)',
    'Vagina',
    [
      'Ein etwa 8 bis 10 Zentimeter langer, extrem dehnbarer Muskel- und Schleimhautkanal zwischen Gebärmutterhals und äußerem Scheideneingang. Im entspannten Zustand liegen ihre quer gefalteten Wände weich aneinander.',
      'Ausgekleidet mit mehrschichtigem unverhorntem Plattenepithel, das unter Östrogeneinfluss viel Zucker (Glykogen) einlagert; umgeben von elastischem Bindegewebe und glatter Muskulatur zwischen Blase vorne und Mastdarm hinten.',
      'Fibromuskulärer Schlauch mit Rugae vaginales, Fornix vaginae (Scheidengewölbe um die Portio) und physiologischer Laktobazillen-Flora (Döderlein-Stäbchen).'
    ],
    [
      'Sie verbindet die Gebärmutter mit der Außenwelt, leitet das Menstruationsblut ab, ermöglicht Geschlechtsverkehr und dehnt sich bei einer Geburt weit als natürlicher Geburtskanal. Gleichzeitig bildet sie eine wirksame Selbstreinigungs- und Schutzbarriere gegen Keime!',
      'Nützliche Milchsäurebakterien verwandeln den Zucker der Schleimhautzellen in schützende Milchsäure (saurer pH-Wert ~3,8–4,5), der schädliche Bakterien und Pilze zuverlässig fernhält.',
      'Physiologisches Säureschutzmilieu durch Lactobacilli, hohe elastische Compliance und autonome Lubrikation über venöse Gefäßplexus.'
    ],
    [
      'Dank der natürlichen Milchsäurebakterien reinigt sich die Scheide ganz von selbst – scharfe Seifen oder Spülungen stören dieses gesunde Gleichgewicht eher, als dass sie helfen.',
      'Die feinen Querfalten der Innenwand wirken wie eine Ziehharmonika und erlauben enorme Dehnbarkeit ohne Verletzung.',
      'Eine Störung des sauren pH-Werts (z. B. nach Antibiotika) begünstigt vorübergehend harmlose, aber lästige Pilz- oder Bakterieninfektionen.'
    ],
    { color: '#d46a88' }
  ),
  tubes: mkRich(
    'Eileiter (Isthmus & Ampulle)',
    'Tubae uterinae',
    [
      'Zwei dünne, etwa 10 bis 14 Zentimeter lange bewegliche Muskelschläuche, die oben links und rechts von der Gebärmutter in elegantem Bogen zu den Eierstöcken ziehen. Ihr innerer Kanal ist von mikroskopisch feinen Flimmerhärchen ausgekleidet.',
      'Gliedern sich von der Gebärmutter nach außen in engen Isthmus, weitere geschlängelte Ampulle (Ort der Befruchtung) und den trichterförmigen Ausgang. Ihre Wand kombiniert feine Muskelwellen mit einem dichten Flimmerepithel.',
      'Tuba uterina (Pars uterina, Isthmus, Ampulla, Infundibulum) mit hormonell reguliertem Flimmerepithel und sekretorischen Zellen zur Ernährung der frühen Zygote.'
    ],
    [
      'Sie sind viel mehr als nur Röhren: Im weiteren Abschnitt (Ampulle) treffen Eizelle und Spermium zur Befruchtung aufeinander! Danach tragen rhythmische Muskelwellen und tausende Flimmerhärchen die befruchtete Eizelle in rund vier bis fünf Tagen sanft bis in die Gebärmutter.',
      'Transportieren die selbst nicht aktiv schwimmfähige Eizelle gezielt Richtung Gebärmutter, während sie gleichzeitig den ersten Zellteilungen der befruchteten Eizelle eine nährstoffreiche Umgebung bieten.',
      'Gerichteter mucoziliärer und peristaltischer Transport (Ampulle → Cavum uteri) sowie optimale biochemische Mikroumgebung für Kapazitation und frühe Furchungsteilungen.'
    ],
    [
      'Während die Eizelle mehrere Tage gemütlich durch den Eileiter wandert, teilt sie sich bereits mehrfach zu einem kleinen Zellball (Blastozyste), bevor sie sich in der Gebärmutter einnistet.',
      'Verklebungen der feinen Eileiter nach unbehandelten Beckenentzündungen können den Transportweg blockieren.',
      'Bleibt eine befruchtete Eizelle im Eileiter hängen und wächst dort weiter, entsteht eine Eileiterschwangerschaft – ein Zustand, der frühzeitig ärztlich behandelt werden muss.'
    ],
    { color: '#e67e98' }
  ),
  fimbriae: mkRich(
    'Fimbrientrichter',
    'Fimbriae tubae',
    [
      'Die fransenförmigen, weich beweglichen Enden beider Eileiter direkt neben den Eierstöcken – sie sehen ein bisschen aus wie zarte Unterwasser-Seeanemonen! Ein etwas längerer Fransenarm liegt dem Eierstock fast direkt an.',
      'Trichterförmige Mündung des Eileiters (Infundibulum) mit rund 15 bis 20 gefäßreichen, flimmerbesetzten Schleimhautfransen, die frei in die Bauchhöhle ragen.',
      'Fimbriae tubae (inkl. Fimbria ovarica) als offene Verbindung zwischen weiblichem Genitaltrakt und Peritonealhöhle.'
    ],
    [
      'Kurz vor dem Eisprung schwellen die Fransen leicht an und streichen sanft wie feine Finger über die Oberfläche des Eierstocks! Sobald die reife Eizelle herausspringt, fangen sie sie sicher auf und fächeln sie mit ihren Flimmerhärchen in den Eileiter hinein.',
      'Sichern den zuverlässigen Übergang der ovulierten Eizelle aus dem Eierstock in den Eileiterkanal, da Eierstock und Eileiter nicht fest miteinander verwachsen sind.',
      'Östrogen-getriggerte Hyperämie und gerichtete Zilienbewegung zum Einfangen des Cumulus-oocyte-Komplexes unmittelbar nach der Ovulation.'
    ],
    [
      'Erstaunlich: Weil beide Eileiter offen beweglich sind, kann bei Verlust eines Eileiters manchmal sogar der Eileiter der anderen Seite eine Eizelle herüberfischen!',
      'Diese offene Verbindung zur Bauchhöhle ist anatomisch einzigartig und erklärt, warum Entzündungen im kleinen Becken frühzeitig ernst genommen werden sollten.',
      'Die sanfte Saugströmung der Flimmerhärchen lenkt die nur rund 0,15 Millimeter große Eizelle zielgenau ins Innere des Eileiters.'
    ],
    { color: '#f472b6' }
  ),
  ovaries: mkRich(
    'Eierstöcke (L & R)',
    'Ovaria (sinistrum & dextrum)',
    [
      'Zwei mandelförmige, etwa 3 bis 4 Zentimeter große Organe links und rechts neben der Gebärmutter im kleinen Becken. In ihrer äußeren Rinde schlummern tausende winzige Eibläschen (Follikel) in verschiedenen Reifestufen.',
      'Paarige weibliche Keimdrüsen, aufgehängt an elastischen Bändern; bestehen aus der follikelreichen Rinde außen und dem gefäß- und nervenreichen Mark innen.',
      'Gonaden mit Cortex ovarii (Primordial-, Primär-, Sekundär-, Graaf-Follikel & Corpus luteum) und Medulla ovarii; gesteuert über die Hypothalamus-Hypophysen-Achse (FSH/LH).'
    ],
    [
      'Sie erfüllen zwei zentrale Aufgaben zugleich: Etwa einmal im Monat lassen sie eine reife Eizelle heranwachsen und beim Eisprung freisetzen, und sie bilden die weiblichen Geschlechtshormone Östrogen und Progesteron! Diese Hormone steuern Zyklus, Knochengesundheit, Herzschutz und Schwangerschaft.',
      'Nach dem Eisprung wandelt sich die leere Hülle des Eibläschens in den Gelbkörper (Corpus luteum) um, der Progesteron zur Vorbereitung der Gebärmutterschleimhaut produziert.',
      'Zyklische Follikulogenese und Ovulation (LH-Peak) sowie steroidale Hormonbiosynthese (Östradiol in Granulosa-/Thekazellen, Progesteron im Corpus luteum).'
    ],
    [
      'Alle Eizellen einer Frau werden schon vor ihrer eigenen Geburt angelegt – etwa 400 davon reifen im Laufe des Lebens tatsächlich bis zum Eisprung heran!',
      'Um das 50. Lebensjahr herum ist der Follikelvorrat erschöpft und die Hormonproduktion geht langsam zurück (Wechseljahre / Menopause).',
      'Kleine flüssigkeitsgefüllte Bläschen (funktionelle Ovarialzysten) sind meist harmlose Nebenprodukte des Zyklus und bilden sich oft von selbst zurück.'
    ],
    { color: '#f5d0d8', clearcoat: 0.28 }
  ),
  'uterus-ligs': mkRich(
    'Haltebänder (Bandapparat)',
    'Ligg. latum, teres, sacrouterina & ovarii',
    [
      'Ein elastisches Netz aus Bauchfellfalten und kräftigen Bindegewebsbändern spannt sich wie die Seile einer Hängematte von Gebärmutter und Eierstöcken zur Beckenwand, zum Kreuzbein und zur Leiste.',
      'Umfasst das breite Mutterband (Lig. latum), die runden Mutterbänder nach vorne, die kräftigen Kreuzbein-Gebärmutterbänder nach hinten sowie die Aufhängebänder der Eierstöcke.',
      'Parametrium & Retinaculum uteri (Lig. cardinale, Lig. sacrouterinum, Lig. teres uteri, Lig. suspensorium ovarii) als elastische Aufhängung über dem Beckenboden.'
    ],
    [
      'Sie halten Gebärmutter, Eileiter und Eierstöcke flexibel an ihrem Platz im Becken – fest genug für sicheren Halt beim Springen und Laufen, aber gleichzeitig dehnbar genug für volle Blase, Darm und eine Schwangerschaft!',
      'Leiten außerdem schützend alle großen Blutgefäße, Lymphbahnen und Nerven bis in die Gebärmutter und die Eierstöcke hinein.',
      'Sichert die physiologische Beweglichkeit und Lage der inneren Genitalorgane und bildet die Leitstruktur für Uterus- und Ovarialgefäße.'
    ],
    [
      'In der Schwangerschaft dehnen sich besonders die runden Mutterbänder stark mit – das spüren viele Schwangere als kurzes, harmloses Ziehen in der Leiste!',
      'Das breite Mutterband trägt den Eileiter und Eierstock wie ein weiches Tuch, ohne sie starr festzuklemmen.',
      'Zusammen mit der Beckenbodenmuskulatur verhindern diese Bänder eine schmerzhafte Gebärmuttersenkung.'
    ],
    { color: '#e5dcc8', opacity: 0.72 }
  ),
  'uterus-vessels': mkRich(
    'Uterus- & Eierstockgefäße',
    'Aa. & Vv. uterinae',
    [
      'Kräftige, charakteristisch geschlängelte Schlagadern und ein weit verzweigtes Venennetz ziehen von beiden Beckenwänden seitlich an Gebärmutterhals und Gebärmutterkörper heran.',
      'Die paarige Gebärmutterarterie (A. uterina) entspringt der inneren Beckenarterie, überkreuzt kurz vor der Gebärmutter den Harnleiter und verbindet sich oben mit der Eierstockarterie.',
      'A. uterina (aus A. iliaca interna) mit geschlängeltem Verlauf (Reserve für Gravidität), Anastomose mit A. ovarica und Drainage über den Plexus venosus uterinus.'
    ],
    [
      'Sie versorgen die aktive Gebärmuttermuskulatur und die monatlich neu wachsende Schleimhaut mit frischem Blut. Durch ihren gewellten, geschlängelten Verlauf können sie sich in der Schwangerschaft einfach glatt strecken und ihren Blutfluss auf mehr als das Zehnfache steigern!',
      'Stellen sicher, dass eine wachsende Gebärmutter und später die Plazenta bis zu einem halben Liter Blut pro Minute erhalten können.',
      'Massive schwangerschaftsbedingte Gefäßremodellierung (Spiralarterien-Umbau) zur Niederdruck-Hochfluss-Perfusion der Plazenta.'
    ],
    [
      'Dass die Gebärmutterarterie im Ruhezustand wie eine kleine Spirale geschlängelt ist, hat einen genialen Grund: So reißt sie nicht, wenn die Gebärmutter während einer Schwangerschaft enorm in die Höhe wächst!',
      'Die enge Kreuzung von Gebärmutterarterie und Harnleiter („Wasser fließt unter der Brücke“) ist ein berühmtes Merkbild der Becken-Anatomie.',
      'Kräftige Venengeflechte rund um die Gebärmutter sichern auch unter hohem Bauchdruck einen verlässlichen Blutabfluss.'
    ],
    { color: '#ef4444' }
  ),

  // === THYROID, THYMUS & PELVIC FLOOR ===
  'thy-r': mkRich(
    'Rechter Schilddrüsenlappen',
    'Lobus dexter glandulae thyroideae',
    [
      'Der rechte „Schmetterlingsflügel“ der Schilddrüse schmiegt sich seitlich vorne an Luftröhre und unteren Kehlkopf – oft ist er bei Menschen sogar eine Spur größer als der linke. Innen besteht er aus Millionen winziger, mit Hormon-Vorrat gefüllter Bläschen (Follikel).',
      'Kegelförmiger Drüsenlappen rechts der Trachea, dicht benachbart zur großen Halsschlagader und zum feinen Stimmbandnerv an seiner Rückseite.',
      'Lobus dexter mit Follikel-Epithelzellen (T₃/T₄-Synthese im Kolloid), parafollikulären C-Zellen (Calcitonin) und enger topografischer Beziehung zu A. carotis communis und N. laryngeus recurrens.'
    ],
    [
      'Produziert und speichert die Schilddrüsenhormone T₃ und T₄, die in fast jeder Zelle deines Körpers das Tempo des Stoffwechsels, die Körperwärme und den Energieverbrauch einstellen! Zusätzlich bilden besondere Zellen (C-Zellen) Calcitonin für den Kalziumhaushalt.',
      'Speichert im gelartigen Kolloid seiner Bläschen einen Hormonvorrat für mehrere Wochen, sodass der Körper selbst bei schwankender Jodzufuhr stabil versorgt bleibt.',
      'TSH-regulierte Jodidaufnahme, Thyreoglobulin-Jodierung und kontrollierte Hormonfreisetzung (T₄ als Prohormon, T₃ als biologisch hochaktive Form).'
    ],
    [
      'Trotz seines geringen Gewichts von nur rund 10 Gramm pro Lappen gehört die Schilddrüse zu den am stärksten durchbluteten Organen deines gesamten Körpers!',
      'Jodmangel zwingt die Schilddrüsenlappen dazu, größer zu werden, um jedes Molekül Jod einzufangen – so entsteht ein Kropf (Struma).',
      'Per Ultraschall lassen sich Größe, Gewebestruktur und kleine Knoten in beiden Lappen schnell und strahlungsfrei beurteilen.'
    ],
    { color: '#c084fc' }
  ),
  'thy-l': mkRich(
    'Linker Schilddrüsenlappen',
    'Lobus sinister glandulae thyroideae',
    [
      'Der linke Schmetterlingsflügel der Schilddrüse liegt spiegelbildlich links neben der Luftröhre direkt hinter der dünnen vorderen Halsmuskulatur. Seine weiche Kapsel lässt die Drüse beim Schlucken sanft mit der Luftröhre auf und ab gleiten.',
      'Linker Hauptlappen der Schilddrüse zwischen 2. und 4. Luftröhrenknorpel; hinten liegt er eng an der Speiseröhre und am linken Stimmbandnerv an.',
      'Lobus sinister glandulae thyroideae mit identischer Follikel- und C-Zell-Architektur sowie enger Beziehung zu Ösophagus und linkem N. laryngeus recurrens.'
    ],
    [
      'Arbeitet im perfekten Gleichklang mit dem rechten Lappen als Stoffwechsel-Regler: Er hält dein Herz kräftig, dein Gehirn wach, deine Verdauung aktiv und deine Körpertemperatur konstant bei rund 37 °C!',
      'Setzt auf Signal der Hirnanhangsdrüse (TSH) genau dosierte Mengen T₄ und T₃ ins Blut frei, sobald Zellen mehr Energie benötigen.',
      'Koordinierte endokrine Stoffwechselsteuerung (Steigerung von Grundumsatz, Lipolyse, Glykogenolyse und β-adrenerger Empfindlichkeit).'
    ],
    [
      'Wenn Ärztinnen dich beim Abtasten des Halses bitten zu schlucken, nutzen sie genau aus, dass beide Schilddrüsenlappen an der Luftröhre mit nach oben gleiten!',
      'Ein Zuviel an Schilddrüsenhormonen macht nervös, schwitzig und treibt den Puls hoch; ein Zuwenig macht müde, frierend und antriebslos.',
      'Autoimmunprozesse wie Morbus Basedow (Überfunktion) oder Hashimoto-Thyreoiditis (Unterfunktion) betreffen typischerweise beide Lappen gleichzeitig.'
    ],
    { color: '#a855f7' }
  ),
  'thy-isthmus': mkRich(
    'Schilddrüsen-Isthmus (Mittelbrücke)',
    'Isthmus glandulae thyroideae',
    [
      'Der schmale, weiche Verbindungssteg genau vorne quer über der Luftröhre – er verbindet rechten und linken Schilddrüsenlappen zur typischen Schmetterlings- oder H-Form.',
      'Liegt auf Höhe des 2. bis 4. Luftröhrenknorpels direkt unter der Haut und dünnen Halsmuskeln; bei etwa jedem dritten Menschen zieht ein kleiner schmaler Fortsatz (Lobus pyramidalis) noch etwas nach oben.',
      'Isthmus glandulae thyroideae vor den Cartilagines tracheales II–IV; möglicher Lobus pyramidalis als embryonales Relikt des Ductus thyroglossus.'
    ],
    [
      'Verbindet beide Schilddrüsenlappen anatomisch zu einer geschlossenen Drüseneinheit und trägt ebenso aktive, hormonbildende Follikel wie die beiden seitlichen Flügel.',
      'Verankert die Schilddrüse elastisch an der Vorderseite der Luftröhre und führt feine Verbindungsgefäße zwischen linker und rechter Seite.',
      'Endokrin aktives Verbindungsgewebe und klinisch wichtige Orientierungsmarke über der oberen Trachea.'
    ],
    [
      'Dass die Schilddrüse manchmal einen kleinen Fortsatz nach oben besitzt, erinnert an ihre Reise vor der Geburt: Sie entsteht ursprünglich am Zungengrund und wandert bis in den Hals hinunter!',
      'Bei gesunden Menschen ist der Isthmus so weich und flach, dass man ihn vorne am Hals kaum spürt.',
      'Bei chirurgischen Zugängen zur Luftröhre (Tracheotomie) ist die genaue Lage des gut durchbluteten Isthmus entscheidend.'
    ],
    { color: '#d8b4fe' }
  ),
  'thy-para': mkRich(
    '4 Nebenschilddrüsen',
    'Glandulae parathyroideae (PTH)',
    [
      'Vier winzige, nur linsengroße (etwa 4 bis 6 Millimeter kleine), gelblich-braune Drüsenknötchen, die paarweise versteckt an der Rückseite beider Schilddrüsenlappen sitzen.',
      'Obere und untere Nebenschilddrüsen (Epithelkörperchen) in der hinteren Bindegewebskapsel der Schilddrüse; obwohl sie direkt anliegen, sind sie völlig eigenständige Hormondrüsen.',
      '4 Glandulae parathyroideae aus Hauptzellen (Parathormon-Synthese) und oxyphilen Zellen mit empfindlichen extrazellulären Calcium-Sensing-Rezeptoren (CaSR).'
    ],
    [
      'Sie sind die unverzichtbaren Wächter deines Kalziumspiegels im Blut! Sinkt das Kalzium zu stark ab, schütten sie Parathormon (PTH) aus: Sofort geben Knochen etwas Kalzium frei, die Nieren sparen es ein und Vitamin D holt mehr Kalzium aus dem Darm – lebenswichtig für Nerven, Herz und Muskeln!',
      'Halten die Kalziumkonzentration im Blut in extrem engen Grenzen konstant, indem sie Knochen, Nieren und Darm (über aktives Vitamin D / Calcitriol) präzise aufeinander abstimmen.',
      'Parathormon (PTH) erhöht Serum-Ca²⁺ und senkt Phosphat über Osteoklasten-Aktivierung (RANKL), renale Ca²⁺-Rückresorption und Stimulation der renalen 1α-Hydroxylase.'
    ],
    [
      'Trotz ihrer winzigen Größe sind diese vier kleinen Linsen absolut lebensnotwendig: Ohne genug Kalzium im Blut würden Nerven und Muskeln sofort schmerzhaft verkrampfen!',
      'Wegen ihrer versteckten Lage werden sie bei Schilddrüsenoperationen ganz besonders sorgfältig gesucht und geschont.',
      'Ein gutartiges Knötchen einer Nebenschilddrüse (Hyperparathyreoidismus) führt zu dauerhaft erhöhtem Blutkalzium, Knochenabbau und Nierensteinen.'
    ],
    { color: '#facc15' }
  ),
  'thy-cart': mkRich(
    'Kehlkopfknorpel & Luftröhre (Lagebezug)',
    'Larynx & Trachea',
    [
      'Das feste Knorpelgerüst aus Zungenbein, Schildknorpel, Ringknorpel und der oberen Luftröhre bildet die zentrale Säule, um die sich die Schilddrüse vorne wie ein weicher Schal herumlegt.',
      'Vordere Atemwegsachse vom Zungenbein über Kehlkopf bis in die knorpelgestützte obere Trachea als anatomisches Bett der Schilddrüse.',
      'Laryngeales und tracheales Stützgerüst (Os hyoideum, Cartilago thyroidea/cricoidea, Trachea) in unmittelbarer topografischer Verankerung mit der Schilddrüsenkapsel.'
    ],
    [
      'Hält den Luftweg stabil offen und verankert die Schilddrüse über feine Bindegewebsfasern so, dass sie alle Kopf- und Schluckbewegungen reibungslos mitmacht.',
      'Schützt die Stimmbänder oberhalb der Schilddrüse und leitet die Atemluft frei hinab in beide Lungenflügel.',
      'Mechanische Führung der Atemwege und Verankerungsebene der Glandula thyroidea im vorderen Halskompartiment.'
    ],
    [
      'Weil die Schilddrüse die Luftröhre von vorne und den Seiten umgreift, kann eine stark vergrößerte Schilddrüse die Luftröhre spürbar einengen.',
      'Im 3D-Modell siehst du sofort, wie knapp unterhalb des Kehlkopfs die Schilddrüse liegt.',
      'Die feine Membran zwischen Schild- und Ringknorpel liegt direkt oberhalb des Schilddrüsen-Isthmus.'
    ],
    { color: '#cbd5e1' }
  ),
  'th-right': mkRich(
    'Rechter Thymuslappen',
    'Lobus dexter thymi',
    [
      'Der rechte Lappen des zweigeteilten Thymus liegt direkt hinter dem oberen Brustbein, sanft aufgelegt auf dem Herzbeutel und den großen herznahen Blutgefäßen. In der Kindheit ist er groß und rosig-grau; im Erwachsenenalter wandelt sich ein Großteil allmählich in weiches Fettgewebe um.',
      'Rechter Hauptlappen des primären lymphatischen Organs im vorderen oberen Mittelfellraum, unterteilt in zahllose kleine Läppchen mit dichter Rinde und hellerem Mark.',
      'Lobus dexter thymi im oberen Mediastinum mit Blut-Thymus-Schranke in der Rinde und Hassall-Körperchen im Mark.'
    ],
    [
      'Er ist die strenge „Hochschule“ für deine T-Abwehrzellen: Unreife Vorläufer aus dem Knochenmark wandern hier ein und lernen, gefährliche Viren zu erkennen – während jede Zelle, die fälschlich deinen eigenen Körper angreifen würde, sofort aussortiert wird!',
      'Steuert die Reifung und Sicherheitsprüfung der T-Lymphozyten (positive und negative Selektion), damit ein schlagkräftiges, aber selbsttolerantes Immunsystem entsteht.',
      'Primäre T-Zell-Reifung (CD4⁺/CD8⁺-Differenzierung, zentrale Immuntoleranz über AIRE-vermittelte Selbstantigen-Präsentation im Thymusmark).'
    ],
    [
      'Über 95 Prozent aller angehenden T-Zellen bestehen diese strenge Sicherheitsprüfung im Thymus nicht und werden abgebaut – genau das schützt dich vor Autoimmunerkrankungen!',
      'In Kindheit und Jugend legt der Thymus einen riesigen Vorrat langlebiger T-Zellen an, von dem du noch bis ins hohe Alter profitierst.',
      'Obwohl der Thymus nach der Pubertät schrumpft (Altersinvolution), bleiben kleine aktive Inseln oft jahrzehntelang funktionsfähig.'
    ],
    { color: '#2eb886' }
  ),
  'th-left': mkRich(
    'Linker Thymuslappen',
    'Lobus sinister thymi',
    [
      'Der linke Lappen liegt spiegelbildlich links direkt vor dem Aortenbogen und dem oberen Herzrand hinter dem Brustbein. Lockeres Bindegewebe verbindet ihn weich mit dem rechten Thymuslappen.',
      'Linker Teil des zweilappigen Thymus im oberen vorderen Mediastinum mit identischem Läppchen-, Rinden- und Markaufbau wie rechts.',
      'Lobus sinister thymi in enger Lagebeziehung zu V. brachiocephalica sinistra, Arcus aortae und Perikard.'
    ],
    [
      'Bildet gemeinsam mit dem rechten Lappen Millionen spezialisierte T-Helferzellen und T-Killerzellen aus, die danach über das Blut in Lymphknoten, Milz und Schleimhäute ausschwärmen.',
      'Sorgt mit spezialisierten Thymus-Epithelzellen und Botenstoffen (Thymosin) dafür, dass jede entlassene T-Zelle eigene Körperzellen zuverlässig schont.',
      'Zentrale T-Lymphopoese und Etablierung der zentralen Selbsttoleranz (inkl. Bildung regulatorischer T-Zellen, Treg).'
    ],
    [
      'Erst in der modernen Medizin erkannte man die geniale Aufgabe dieses unscheinbaren Organs direkt vor dem Herzen!',
      'Bei Neugeborenen ist der Thymus im Verhältnis zur Körpergröße am größten, weil das junge Immunsystem erst vollständig aufgebaut wird.',
      'Seltene gut- oder bösartige Vergrößerungen (Thymome) stehen gelegentlich mit der Muskelschwäche-Erkrankung Myasthenia gravis in Verbindung.'
    ],
    { color: '#10b981' }
  ),
  'pelvic-floor': mkRich(
    'Beckenbodenmuskulatur',
    'M. levator ani (Pubococcygeus & Puborectalis)',
    [
      'Eine mehrschichtige, trichterförmige Muskelplatte spannt sich wie eine kräftige elastische Hängematte quer über den unteren Ausgang des knöchernen Beckens – vom Schambein vorne bis zum Steißbein hinten. Harnröhre, Mastdarm (und bei Frauen die Scheide) treten genau durch gezielte Muskelschlingen hindurch.',
      'Zentrale Tragschicht des Diaphragma pelvis (insbesondere M. pubococcygeus und die U-förmige Schlinge des M. puborectalis), ergänzt durch tiefere Schließmuskelschichten.',
      'Quergestreifte Beckenbodenmuskulatur (Diaphragma pelvis & urogenitale, innerviert über N. pudendus und direkte Sakraläste S3–S4) als dynamische Basis der Bauchhöhle.'
    ],
    [
      'Sie trägt das gesamte Gewicht deiner Bauch- und Beckenorgane, federt jeden Sprung und jedes Husten blitzschnell ab und knickt Harnröhre und Enddarm wie eine sanfte Schlinge dicht ab, damit du jederzeit sicher dicht hältst!',
      'Arbeitet automatisch mit dem Zwerchfell zusammen: Beim Husten, Niesen oder Heben spannt sie sich reflexartig an und stabilisiert Blase, Gebärmutter bzw. Prostata und Enddarm.',
      'Sicherung der Harn- und Stuhlkontinenz (u. a. durch anorektale Abknickung über den M. puborectalis) sowie dynamische Gegenlagerung des intraabdominellen Drucks.'
    ],
    [
      'Obwohl man sie von außen nicht sieht, lässt sich die Beckenbodenmuskulatur genauso gezielt trainieren wie Arm- oder Bauchmuskeln – das stärkt Haltung, Rückengesundheit und Blasenkontrolle in jedem Alter!',
      'Schwangerschaft, Geburten, chronischer Husten oder langes schweres Heben beanspruchen diese Muskelschicht besonders stark.',
      'Gezieltes Beckenbodentraining ist eine hochwirksame, nebenwirkungsfreie Vorbeugung und Therapie bei Belastungsinkontinenz und Organsenkungen.'
    ],
    { color: '#b91c1c' }
  )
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
        grundschule: `${german} gehört zu den roten Schlagadern des Hochdrucksystems. Ihre kräftige, elastische Muskelwand federt den Druck jedes einzelnen Herzschlags sicher ab.`,
        matura: `${german} (${latin}) besitzt eine dreischichtige Wand mit besonders starker glatter Muskelschicht (Tunica media), um dem hohen arteriellen Blutdruck standzuhalten.`,
        uni: `Hochdruckgefäß (${latin}): glattes Endothel (Intima), elastische Grenzmembranen, kräftige glatte Muskulatur (Media) und äußere Bindegewebsschicht (Adventitia).`
      },
      func: {
        grundschule: `Transportiert frisches, sauerstoffreiches Blut vom Herzen gezielt in die zugehörige Körperregion. Je nach Bewegung kann sich das Gefäß etwas weiten oder verengen.`,
        matura: `Versorgt das Zielgewebe pausenlos mit Sauerstoff, Nährstoffen und Hormonen und passt seine Weite in Sekunden dem aktuellen Energiebedarf an.`,
        uni: `Sichert bedarfsgerechte Organperfusion über myogene Autoregulation, endotheliale NO-vermittelte Gefäßerweiterung und sympathische Gefäßsteuerung.`
      },
      clinical: {
        grundschule: `Regelmäßige Bewegung, ausgewogene Ernährung und Nichtrauchen halten Schlagadern ein Leben lang glatt, elastisch und frei von Ablagerungen.`,
        matura: `Verengungen durch Gefäßverkalkung (Arteriosklerose) drosseln den Blutfluss vor allem bei körperlicher Belastung und erhöhen das Risiko für Durchblutungsstörungen.`,
        uni: `Klinische Relevanz: arteriosklerotische Stenosen, krankhafte Gefäßerweiterungen (Aneurysmen) oder akute thromboembolische Verschlüsse im Versorgungsgebiet.`
      }
    };
  }

  if (/vein|vene|cava|azygos|jugular/.test(key)) {
    return {
      structure: {
        grundschule: `${german} gehört zu den blauen Venen mit einer dünneren, sehr dehnbaren Gefäßwand. In Armen und Beinen sitzen innen zarte Venenklappen wie kleine Einbahn-Ventile.`,
        matura: `${german} (${latin}) ist ein dehnbares Kapazitätsgefäß des venösen Niederdrucksystems, das große Blutmengen flexibel zwischenspeichern kann.`,
        uni: `Niederdruck-Kapazitätsgefäß (${latin}) mit dünnerer Muskelschicht (Media) und – vor allem in den Extremitäten – Endothel-Taschenklappen gegen Rückfluss.`
      },
      func: {
        grundschule: `Sammelt das verbrauchte, sauerstoffarme Blut aus dem Gewebe ein und führt es ruhig zurück Richtung Herz. Muskeln und Atembewegung helfen dabei wie kleine Pumpen mit.`,
        matura: `Gewährleistet den stetigen venösen Rückstrom zum rechten Herzen mithilfe von Venenklappen, umgebender Muskelpumpe und dem Unterdruck beim Einatmen.`,
        uni: `Speichert das Hauptblutvolumen (~65 % im Niederdrucksystem) und steuert über den venösen Rückstrom direkt die Füllung (Vorlast) des Herzens.`
      },
      clinical: {
        grundschule: `Regelmäßige Bewegung – besonders Gehen und Fußwippen – aktiviert die Muskelpumpe und verhindert, dass sich Blut in den Venen staut.`,
        matura: `Langes unbewegtes Sitzen oder nachgebende Venenklappen begünstigen Blutstau, geschwollene Knöchel und erweiterte Krampfadern.`,
        uni: `Verlangsamter Blutfluss (Stase), Endothelschaden und erhöhte Gerinnungsneigung (Virchow-Trias) steigern das Risiko für Venenthrombosen.`
      }
    };
  }

  if (/nerv|plexus|cauda|spinal|medulla-oblongata/.test(key)) {
    return {
      structure: {
        grundschule: `${german} besteht aus tausenden hauchfeinen Nervenfasern, die wie ein gut isoliertes Datenkabel zu einem festen Strang gebündelt sind. Hüllen aus Bindegewebe schützen die empfindlichen Fasern.`,
        matura: `${german} (${latin}) bündelt schnell leitende (myelinisierte) und feine unmyelinisierte Nervenfasern (Axone) in schützenden Bindegewebshüllen.`,
        uni: `Periphere bzw. spinale Nervenstruktur (${latin}) aus Faszikeln (Epi-, Peri- und Endoneurium) mit Schwann-Zell-Myelinscheiden für schnelle Erregungsleitung.`
      },
      func: {
        grundschule: `Leitet blitzschnell elektrische Bewegungsbefehle an die Muskeln und meldet gleichzeitig Berührung, Wärme, Kälte und Schmerz zurück ans Gehirn!`,
        matura: `Überträgt elektrische Nervenimpulse (Aktionspotentiale) mit bis zu über 100 Metern pro Sekunde für präzise Bewegungen, feines Fühlen und Schutzreflexe.`,
        uni: `Sprunghafte (saltatorische) Erregungsleitung an den Ranvier-Schnürringen für somatomotorische, sensible und autonome Informationsübertragung.`
      },
      clinical: {
        grundschule: `Wenn ein Nerv kurz durch ungünstiges Sitzen gedrückt wird, kribbelt der betroffene Bereich wie „eingeschlafen“ – nach etwas Bewegung erholt er sich rasch wieder.`,
        matura: `Anhaltender Druck oder eine Entzündung an einem Nerv führt zu Taubheitsgefühlen, brennendem Kribbeln oder nachlassender Muskelkraft im Versorgungsgebiet.`,
        uni: `Neurologische Funktionsprüfung über Kennmuskeln, Hautareale (Dermatome), Reflexstatus sowie Messung der Nervenleitgeschwindigkeit (NLG).`
      }
    };
  }

  if (/bone|knochen|bein|schädel|wirbel|rippe|becken|sternum|femur|tibia|fibula|humerus|radius|ulna|clavic|scapul|patella|sacrum|mandib|maxill|zahn|tooth|teeth|incisor|canine|premolar|molar|disc|bandscheibe|knorpel|cartilage/.test(key)) {
    return {
      structure: {
        grundschule: `${german} besteht aus lebendigem, gleichzeitig hartem und erstaunlich leichtem Stützgewebe. Außen schützt eine feste Rindenschicht, innen sorgt ein leichtes Bälkchengerüst für Stabilität.`,
        matura: `${german} (${latin}) vereint eine dichte äußere Rindenschicht (Kompakta) mit feinen inneren Knochenbälkchen (Spongiosa), die genau entlang der größten Belastungslinien ausgerichtet sind.`,
        uni: `Stützstruktur (${latin}): lebendiger Lamellenknochen aus Osteonen (elastisches Kollagen Typ I + druckfestes Hydroxylapatit) umhüllt von gefäß- und nervenreicher Knochenhaut (Periost).`
      },
      func: {
        grundschule: `Gibt deinem Körper festen Halt, schützt empfindliche Organe darunter und dient den Muskeln als stabiler Hebel für jede Bewegung! Gleichzeitig speichert Knochen wichtiges Kalzium.`,
        matura: `Überträgt Zug- und Druckkräfte bei Bewegung zuverlässig weiter, schützt angrenzende Organe und dient als zentraler Mineralspeicher für Kalzium und Phosphat.`,
        uni: `Biomechanische Kraftübertragung, Mineralhomöostase und zeitlebens dynamischer Umbau (Remodeling) durch knochenaufbauende Osteoblasten und abbauende Osteoklasten.`
      },
      clinical: {
        grundschule: `Regelmäßige Bewegung, Sonnenlicht für Vitamin D und kalziumreiche Ernährung halten Knochen und Gelenke ein Leben lang stark und belastbar!`,
        matura: `Knochen passt seine Dichte aktiv der mechanischen Belastung an – bei längerer Bettruhe oder Bewegungsmangel baut der Körper rasch Knochensubstanz ab.`,
        uni: `Knochenbrüche heilen stufenweise über Bluterguss, Bindegewebs- und Knochenkallus bis zur vollständigen Umformung; Östrogen- oder Bewegungsmangel fördert Osteoporose.`
      }
    };
  }

  if (/musc|muskel|constrictor|levator|tensor|palat|stylo|salpingo|myo|pelvic-floor|face|neck|chest|back|arms|thigh|leg/.test(key)) {
    return {
      structure: {
        grundschule: `${german} besteht aus tausenden parallel gebündelten, elastischen Muskelfasern, die über feste Sehnen am Skelett oder an Nachbarstrukturen ansetzen. Dichte Blutgefäße liefern laufend Energie.`,
        matura: `${german} (${latin}) ist hierarchisch aus Muskelbündeln (Faszikeln), einzelnen Muskelfasern und mikroskopisch feinen Eiweißfäden (Aktin und Myosin) aufgebaut.`,
        uni: `Quergestreifte Muskelstruktur (${latin}): von Bindegewebshüllen (Faszie, Epimysium) gefasste motorische Einheiten mit charakteristischer Sarkomer-Architektur.`
      },
      func: {
        grundschule: `Zieht sich auf elektrischen Befehl deiner Nerven gezielt zusammen und erzeugt im Zusammenspiel mit Gegenspieler-Muskeln flüssige Bewegungen und stabile Haltung!`,
        matura: `Wandelt chemische Energie (ATP) blitzschnell in mechanische Zugkraft um, stabilisiert Gelenke und erzeugt nebenbei einen Großteil deiner angenehmen Körperwärme.`,
        uni: `Elektromechanische Kopplung (Kalzium-Freisetzung → Troponin C → Aktin-Myosin-Querbrückenzyklus) für dynamische Bewegung und haltende isometrische Spannung.`
      },
      clinical: {
        grundschule: `Kurzes Aufwärmen vor dem Sport, ausreichend Wasser und ausgewogene Bewegung schützen Muskeln vor Zerrungen, Muskelkater und Krämpfen.`,
        matura: `Gezieltes Training vergrößert den Querschnitt der Muskelfasern (Hypertrophie) und verbessert das Zusammenspiel zwischen Nerven und Muskelbündeln.`,
        uni: `Klinische Störungsbilder reichen von schmerzhaften Verspannungen und Muskelfaserrissen bis zu nervenbedingten Muskelschwächen (Paresen).`
      }
    };
  }

  if (/lymph|thymus|nodi/.test(key)) {
    return {
      structure: {
        grundschule: `${german} gehört zum weit verzweigten Abwehr- und Entwässerungsnetz deines Körpers. Feine Gefäße mit kleinen Klappen verbinden hunderte Filterknoten voller Abwehrzellen.`,
        matura: `${german} (${latin}) besteht aus spezialisiertem lymphatischem Filtergewebe und feinen klappentragenden Sammelbahnen, die Gewebsflüssigkeit kontrolliert ableiten.`,
        uni: `Kompartiment des lymphatischen Systems (${latin}) mit hoher Dichte an T- und B-Lymphozyten, dendritischen Antigen-Präsentierern und Makrophagen.`
      },
      func: {
        grundschule: `Filtert überschüssige Gewebsflüssigkeit blitzsauber, fängt eingedrungene Bakterien und Viren ab und schickt gezielte Abwehrzellen in den Einsatz!`,
        matura: `Prüft abfließende Lymphe mehrstufig auf Krankheitserreger, startet die spezifische Antikörper- und T-Zell-Abwehr und führt täglich rund 2 Liter Flüssigkeit ins Blut zurück.`,
        uni: `Regionale Immunüberwachung (Antigen-Surveillance), Aktivierung adaptiver Immunantworten sowie Aufrechterhaltung des interstitiellen Flüssigkeitsgleichgewichts.`
      },
      clinical: {
        grundschule: `Vorübergehend geschwollene, leicht druckempfindliche Lymphknoten bei einer Erkältung sind meist ein gutes Zeichen: Deine Immunabwehr arbeitet auf Hochtouren.`,
        matura: `Regionale Lymphknoten schwellen gezielt im Abflussgebiet entzündeter Organe an und helfen Ärztinnen, den Ursprungsort eines Infekts einzugrenzen.`,
        uni: `Klinische Beurteilung nach Größe, Konsistenz, Verschieblichkeit und Druckschmerz erlaubt die wichtige Unterscheidung zwischen reaktiver Entzündung und anderen Ursachen.`
      }
    };
  }

  return {
    structure: {
      grundschule: `${german} ist ein eigenständiger, genau geformter anatomischer Baustein dieser Körperregion. Im 3D-Modell kannst du seine genaue Größe und direkte Nachbarschaft frei aus jedem Winkel betrachten.`,
      matura: `${german} (${latin}) ist eine dreidimensional exakt abgegrenzte anatomische Struktur aus dem medizinischen Referenzscan in realistischer Proportion zu allen Nachbarorganen.`,
      uni: `Originalgetreues anatomisches Kompartiment (${latin}) in topografischer Einbettung innerhalb der zugehörigen Organ- und Systemarchitektur.`
    },
    func: {
      grundschule: `Arbeitet eng mit den direkt angrenzenden Geweben, Gefäßen und Nerven zusammen, damit das gesamte Organ zuverlässig und reibungslos funktioniert.`,
      matura: `Erfüllt eine klar definierte strukturelle oder physiologische Teilaufgabe im unmittelbaren Zusammenspiel mit der umliegenden Organ- und Gefäßarchitektur.`,
      uni: `Spezifischer morphologischer und funktioneller Beitrag innerhalb des regionalen Organverbunds.`
    },
    clinical: {
      grundschule: `Nutze den Zerlegungs-Regler und drehe das Modell rundherum, um genau zu sehen, wie dieser Baustein mit seinen Nachbarn zusammenhängt!`,
      matura: `Die exakte dreidimensionale Lagebeziehung zu Nachbarstrukturen erklärt viele typische Beschwerdebilder und Untersuchungsbefunde.`,
      uni: `Präzise Kenntnis der räumlichen Topografie bildet die Grundlage für sichere Bildgebungs-Interpretation (CT, MRT, Sonografie) und klinische Diagnostik.`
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
