import type { KnowledgeLevel } from '../../types/anatomy';

export interface MedicalPartMeta {
  label: string;
  latin: string;
  color?: string;
  opacity?: number;
  roughness?: number;
  clearcoat?: number;
  desc: Record<KnowledgeLevel, string>;
}

interface ShortPartDef {
  label: string;
  latin: string;
  color?: string;
  opacity?: number;
  clearcoat?: number;
  einstieg: string;
  vertieft: string;
  fachwissen: string;
}

function mk(
  label: string,
  latin: string,
  einstieg: string,
  vertieft: string,
  fachwissen: string,
  extra?: { color?: string; opacity?: number; clearcoat?: number }
): ShortPartDef {
  return { label, latin, einstieg, vertieft, fachwissen, ...extra };
}

/** Exact German + Latin anatomical metadata for BodyParts3D & Z-Anatomy mesh/group IDs */
const PART_DICTIONARY: Record<string, ShortPartDef> = {
  // === BRAIN (brain.glb) ===
  'left-frontal': mk('Stirnlappen (links)', 'Lobus frontalis sinister', 'Steuert Sprache, Pläne und Bewegungen der rechten Körperhälfte.', 'Willkürmotorik (Gyrus praecentralis), Broca-Sprachzentrum & exekutive Planung.', 'M1 (BA 4), prämotorischer Cortex, Broca (BA 44/45) & präfrontaler Cortex.', { color: '#e5989b' }),
  'right-frontal': mk('Stirnlappen (rechts)', 'Lobus frontalis dexter', 'Plant Handlungen, Gefühle und steuert deine linke Körperseite.', 'Kontralaterale Motorik, Aufmerksamkeit, Sprachmelodie und Entscheidungsfindung.', 'Präfrontale Assoziationsareale & kontralaterale Pyramidenbahn (Tractus corticospinalis).', { color: '#df8c90' }),
  'left-parietal': mk('Scheitellappen (links)', 'Lobus parietalis sinister', 'Spürt Berührung, Wärme und hilft beim Rechnen und Lesen.', 'Primär somatosensorische Rinde (rechtsseitiger Körper) & Sprachintegration.', 'Gyrus postcentralis (S1, BA 3/1/2), Gyrus angularis & supramarginalis.', { color: '#f2cc8f' }),
  'right-parietal': mk('Scheitellappen (rechts)', 'Lobus parietalis dexter', 'Hilft dir, Entfernungen abzuschätzen und dich im Raum zu orientieren.', 'Räumliche Aufmerksamkeit, Körperbild & somatosensorische Verarbeitung links.', 'Posteriorer Parietalcortex (BA 5/7) & räumlich-konstruktive Verarbeitung.', { color: '#e8bf7d' }),
  'left-temporal': mk('Schläfenlappen (links)', 'Lobus temporalis sinister', 'Versteht gesprochene Wörter und speichert Wissen ab.', 'Primäre Hörrinde & Wernicke-Areal für Sprachverständnis.', 'Heschl-Querwindungen (A1, BA 41/42) & Wernicke-Sprachregion (BA 22).', { color: '#90be6d' }),
  'right-temporal': mk('Schläfenlappen (rechts)', 'Lobus temporalis dexter', 'Erkennt Melodien, Stimmen und bekannte Gesichter.', 'Auditive Verarbeitung, Musikwahrnehmung und Gesichtserkennung.', 'A1 rechts, Prosodie-Verarbeitung & Gyrus fusiformis (FFA).', { color: '#7fb05b' }),
  'left-occipital': mk('Hinterhauptslappen (links)', 'Lobus occipitalis sinister', 'Verwandelt Signale aus den Augen in klare Bilder der rechten Sichthälfte.', 'Primäre & sekundäre Sehrinde (V1–V5) für Form, Farbe und Bewegung.', 'Cortex striatus (BA 17, Gennari-Streifen) um den Sulcus calcarinus.', { color: '#72b5e8' }),
  'right-occipital': mk('Hinterhauptslappen (rechts)', 'Lobus occipitalis dexter', 'Verarbeitet Bilder und Bewegungen aus der linken Sichthälfte.', 'Visuelle Analyse von Kontrasten, Tiefe, Farben und Objekten.', 'Visueller Cortex (V1–V5) mit dorsalem („Wo“) und ventralem („Was“) Pfad.', { color: '#5fa4db' }),
  'left-hippocampus': mk('Hippocampus (links)', 'Hippocampus sinister', 'Speichert neue Wörter, Fakten und Erlebnisse ins Langzeitgedächtnis.', 'Zentrale Schaltstelle für das deklarative (sprachliche) Gedächtnis.', 'Archicortex (CA1–CA3, Gyrus dentatus) mit Langzeitpotenzierung (LTP).', { color: '#f472b6' }),
  'right-hippocampus': mk('Hippocampus (rechts)', 'Hippocampus dexter', 'Merkt sich Wege, Orte und räumliche Landkarten.', 'Räumliche Navigation (Ortszellen) und Gedächtniskonsolidierung.', 'Medialer Temporallappen im Papez-Neuronenkreis; Place & Grid Cell Netzwerk.', { color: '#ec4899' }),
  cerebellum: mk('Kleinhirn', 'Cerebellum', 'Hält dich im Gleichgewicht beim Laufen, Balancieren und Fahrradfahren!', 'Feinmotorik, Körperhaltung und blitzschneller Soll-Ist-Vergleich von Bewegungen.', 'Dreischichtige Rinde, Purkinje-Zellen (GABA) und tiefe Kleinhirnkerne.', { color: '#c47e74' }),
  midbrain: mk('Mittelhirn', 'Mesencephalon', 'Steuert Augenbewegungen, Pupillenreflexe und Wachheit.', 'Oberster Teil des Hirnstamms mit Seh-/Hörreflexzentren und Substantia nigra.', 'Tectum (Lamina quadrigemina), Tegmentum, Pedunculi cerebri & Nn. III/IV.', { color: '#d4a398' }),
  pons: mk('Brücke (Pons)', 'Pons', 'Verbindet Großhirn, Kleinhirn und Rückenmark wie eine große Kreuzung.', 'Wichtige Umschaltstation für Bewegungsbefehle und Atemregulation.', 'Nuclei pontis, Fibrae pontocerebellares & Hirnnervenkerne V–VIII.', { color: '#cbbba9' }),
  medulla: mk('Verlängertes Mark', 'Medulla oblongata', 'Dein Autopilot für Atmung, Herzschlag, Blutdruck und Schluckreflex.', 'Unterster Teil des Hirnstamms; hier kreuzen die meisten Bewegungsbahnen.', 'Prä-Bötzinger-Atemzentrum, Kreislaufzentrum, Pyramidenkreuzung & Nn. IX–XII.', { color: '#bda996' }),
  'ventricles-group': mk('Hirnkammern (Ventrikelsystem)', 'Ventriculi cerebri (Liquorraum)', 'Schützende Flüssigkeitskissen im Inneren des Gehirns federn Stöße ab.', 'Seitenventrikel, 3. & 4. Ventrikel und Aquädukt bilden und leiten Hirnwasser (Liquor).', 'Plexus choroideus (~500 mL Liquor/Tag), Aquaeductus mesencephali & Foramina.', { color: '#38bdf8', opacity: 0.78 }),

  // === HEART (heart.glb) ===
  'right-atrium': mk('Rechter Vorhof', 'Atrium dextrum', 'Sammelt verbrauchtes Blut aus dem Körper und startet jeden Herzschlag!', 'Mündung beider Hohlvenen; Sitz des Sinusknotens (~60–80 Schläge/Min.).', 'Mm. pectinati, Crista terminalis, Fossa ovalis, Sinusknoten & ANP-Bildung.', { color: '#2563eb', clearcoat: 0.35 }),
  'left-atrium': mk('Linker Vorhof', 'Atrium sinistrum', 'Empfängt frisch mit Sauerstoff beladenes Blut aus beiden Lungenflügeln.', 'Mündung der 4 Lungenvenen; leitet Blut durch die Mitralklappe weiter.', 'Dorsale Herzbasis vor dem Ösophagus; glattwandiges Atrium + Auricula sin.', { color: '#dc2626', clearcoat: 0.35 }),
  'right-ventricle': mk('Rechte Herzkammer', 'Ventriculus dexter', 'Pumpt sauerstoffarmes Blut sanft in die nahegelegene Lunge.', 'Halbmondförmige Kammer mit dünnerer Wand (~3–4 mm) für den Lungenkreislauf.', 'Trikuspidalklappe, Trabecula septomarginalis (Moderatorband) & Conus arteriosus.', { color: '#1d4ed8', clearcoat: 0.38 }),
  'left-ventricle': mk('Linke Herzkammer', 'Ventriculus sinister', 'Die kräftigste Pumpe – schickt frisches Blut bis in Kopf und Zehen!', 'Rund 3× dickere Muskelwand (10–14 mm) für den hohen Körperkreislaufdruck.', 'Mitralklappe, kräftige Papillarmuskeln, EF 55–70 % & systolisch ~120 mmHg.', { color: '#991b1b', clearcoat: 0.42 }),
  'ventricular-wall': mk('Herzmuskelwand & Scheidewand', 'Myocardium & Septum interventriculare', 'Der unermüdliche Herzmuskel trennt frisches und verbrauchtes Blut sauber.', 'Kräftiges Myokard mit zentraler Scheidewand für das elektrische Leitungssystem.', 'Arbeitsmyokard (Glanzstreifen/Gap Junctions) & Tawara-Schenkel im Septum.', { color: '#a8222d', clearcoat: 0.38 }),
  'ascending-aorta': mk('Aufsteigende Aorta', 'Aorta ascendens', 'Das erste große Stück der Hauptschlagader direkt nach der Aortenklappe.', 'Hier zweigen unmittelbar die beiden Herzkranzarterien zur Herzversorgung ab.', 'Bulbus aortae (Sinus Valsalvae); elastischer Gefäßtyp (Windkesseleffekt).', { color: '#ef4444', clearcoat: 0.48 }),
  'aortic-arch': mk('Aortenbogen', 'Arcus aortae', 'Macht einen kräftigen Bogen über dem Herzen und versorgt Kopf und Arme.', 'Entlässt Truncus brachiocephalicus, linke Halsschlagader und linke Armarterie.', 'Barorezeptoren für Blutdruckregulation; Übergang in Aorta thoracica.', { color: '#dc2626', clearcoat: 0.48 }),
  'pulmonary-trunk': mk('Lungenarterie (Truncus pulmonalis)', 'Truncus pulmonalis', 'Leitet sauerstoffarmes Blut aus der rechten Kammer direkt in die Lunge.', 'Teilt sich an der Bifurkation in rechte und linke Lungenarterie (Niederdrucksystem).', 'Pulmonalklappe am Ursprung; mittlerer Druck ~15 mmHg.', { color: '#3b82f6', clearcoat: 0.42 }),
  'superior-vena-cava': mk('Obere Hohlvene', 'Vena cava superior', 'Bringt verbrauchtes Blut aus Kopf, Hals und Armen zurück ins Herz.', 'Entsteht aus beiden Vv. brachiocephalicae und mündet in den rechten Vorhof.', 'Klappenloses zentrales Sammelgefäß im oberen Mediastinum (ZVD 2–8 mmHg).', { color: '#1e40af', clearcoat: 0.38 }),
  'left-coronary': mk('Linke Herzkranzarterie', 'Arteria coronaria sinistra (LCA)', 'Versorgt die kräftige linke Herzkammer selbst mit Sauerstoff!', 'Teilt sich in RIVA (LAD) und Ramus circumflexus (RCX).', 'Funktionelle Endarterie mit diastolischer Hauptperfusion des linken Ventrikels.', { color: '#fb7185', clearcoat: 0.5 }),
  'right-coronary': mk('Rechte Herzkranzarterie', 'Arteria coronaria dextra (RCA)', 'Versorgt die rechte Herzseite und wichtige Schrittmacher-Zentren.', 'Verläuft im rechten Sulcus coronarius zu Vorhof, Kammer und Hinterwand.', 'Speist meist Sinus- und AV-Knoten sowie den Ramus interventricularis posterior.', { color: '#f43f5e', clearcoat: 0.5 }),

  // === EAR (ear.glb) ===
  helix: mk('Ohrkrempe (Helix)', 'Helix auriculae', 'Der geschwungene Außenrand der Ohrmuschel fängt Schallwellen gezielt auf.', 'Elastischer Knorpelrand prägt Richtungshören (vorne vs. hinten/oben).', 'Außenohr-Transferfunktion (HRTF) über Reliefkanten aus elastischem Knorpel.', { color: '#e6b898' }),
  antihelix: mk('Gegenleiste (Antihelix)', 'Antihelix', 'Die innere Knorpelwölbung leitet Töne gezielt in den Gehörgang.', 'Bündelt Schallwellen zusammen mit der Helix in die Ohrmuschelgrube.', 'Crura antihelicis & Fossa triangularis des elastischen Ohrknorpels.', { color: '#dfa987' }),
  'scapha-and-fossa': mk('Kahn- & Dreiecksgrube', 'Scapha & Fossa triangularis', 'Die feinen Mulden zwischen den Ohr-Leisten helfen beim Richtungshören.', 'Erzeugen charakteristische akustische Resonanzen für die Höhenortung.', 'Knorpelrelief zwischen Helix und Antihelix.', { color: '#d89f7c' }),
  concha: mk('Ohrmuschelgrube (Concha)', 'Concha auriculae', 'Der Trichter direkt vor dem Gehörgang verstärkt Sprachfrequenzen.', 'Leitet gesammelte Schallwellen gebündelt in den äußeren Gehörgang.', 'Cavitas conchae; akustische Resonanzverstärkung um ~4–5 kHz.', { color: '#d49572' }),
  tragus: mk('Ohrdeckel (Tragus)', 'Tragus', 'Der kleine Knorpelvorsprung schützt den Eingang des Gehörgangs.', 'Schützt vor Fremdkörpern und reflektiert Schall aus rückwärtigen Richtungen.', 'Elastischer Knorpelvorsprung ventral des Porus acusticus externus.', { color: '#e0ae8e' }),
  lobule: mk('Ohrläppchen', 'Lobulus auriculae', 'Der weiche, knorpelfreie untere Teil der Ohrmuschel.', 'Besteht aus gut durchblutetem Fett- und Bindegewebe ohne Knorpel.', 'Knorpelfreies Subkutangewebe; kapillarreich (häufig für Blutgasanalyse).', { color: '#eabfa0' }),
  'back-of-auricle': mk('Ohrmuschel-Rückseite', 'Facies posterior auriculae', 'Die geschwungene Rückseite verankert die Ohrmuschel am Kopf.', 'Mit feinen Bändern und Muskeln am Schläfenbein befestigt.', 'Eminentia conchae & Sulcus retroauricularis; Innervation N. auricularis magnus.', { color: '#d9a484' }),
  'tympanic-membrane': mk('Trommelfell', 'Membrana tympanica', 'Eine hauchdünne, leicht schräge Haut, die bei jedem Ton mitvibriert!', 'Trennt Außen- und Mittelohr; überträgt Luftschall auf den Hammerstiel.', 'Pars tensa (3-schichtig) & Pars flaccida mit Umbo membranae tympanicae.', { color: '#fbbf24', opacity: 0.85, clearcoat: 0.4 }),
  malleus: mk('Hammer', 'Malleus', 'Das erste der drei winzigen Gehörknöchelchen nimmt Schwingungen vom Trommelfell auf.', 'Sein Stiel (Manubrium) ist fest im Trommelfell eingewachsen.', 'Caput, Collum, Manubrium; Ansatz des M. tensor tympani (N. V3).', { color: '#f5f0e4' }),
  incus: mk('Amboss', 'Incus', 'Die kleine Hebel-Wippe zwischen Hammer und Steigbügel.', 'Überträgt die Schwingung mechanisch verstärkt auf das Steigbügelköpfchen.', 'Corpus, Crus breve & Crus longum mit Processus lenticularis.', { color: '#ebe2cf' }),
  stapes: mk('Steigbügel', 'Stapes', 'Der kleinste Knochen deines Körpers (~3 mm) – geformt wie ein echter Reit-Steigbügel!', 'Verstärkt mit Hammer & Amboss den Schalldruck ~20-fach aufs ovale Fenster.', 'Caput, 2 Crura & Basis stapedis im ovalen Fenster; M. stapedius (N. VII).', { color: '#e5dcc8' }),
  'auditory-tube': mk('Ohrtrompete (Eustachi-Röhre)', 'Tuba auditiva', 'Der Druckausgleichs-Gang zum Rachen – deshalb knackt es im Flugzeug!', 'Belüftet die Paukenhöhle und gleicht Luftdruckunterschiede aus.', 'Pars ossea & cartilaginea; Öffnung durch M. tensor/levator veli palatini.', { color: '#f472b6' }),
  'chorda-tympani': mk('Paukensaite (Geschmacksnerv)', 'Chorda tympani (N. VII)', 'Ein feiner Nervenzweig läuft quer durchs Mittelohr zur Zunge!', 'Leitet Geschmackssignale der vorderen zwei Zungendrittel weiter.', 'Ast des N. facialis (VII), zieht zwischen Hammer und Amboss hindurch.', { color: '#fde047' }),
  cochlea: mk('Hörschnecke', 'Cochlea', 'Sieht aus wie ein echtes Schneckenhaus und übersetzt Töne in Nervensignale!', '2,5 Windungen mit Tonotopie: hohe Töne am Eingang, tiefe an der Spitze.', 'Corti-Organ, Endolymphe (+80 mV), innere/äußere Haarzellen & Prestin.', { color: '#14b8a6', clearcoat: 0.42 }),
  vestibule: mk('Vorhof & 3 Bogengänge', 'Vestibulum & Canales semicirculares', 'Dein eingebauter 3D-Gleichgewichtssinn meldet jede Drehung und Neigung!', 'Drei senkrechte Bogengänge (Drehung) plus Utriculus/Sacculus (Lage).', 'Labyrinthus vestibularis mit Crista ampullaris und Maculae mit Otolithen.', { color: '#a855f7', clearcoat: 0.35 }),
  'vestibulocochlear-nerve': mk('Hör- & Gleichgewichtsnerv', 'Nervus vestibulocochlearis (VIII)', 'Leitet Musik, Sprache und Gleichgewicht direkt ins Gehirn.', 'Vereint Hörnerv (Cochlea) und Gleichgewichtsnerv (Bogengänge).', 'Verlauf im Meatus acusticus internus zu den Hirnstammkernen.', { color: '#facc15' }),

  // === EYE (eye.glb) ===
  cornea: mk('Hornhaut', 'Cornea', 'Das glasklare Fenster ganz vorne bündelt einfallendes Licht stark.', 'Leistet ~43 dpt (über zwei Drittel der gesamten Brechkraft des Auges).', '5-schichtiges avaskuläres Gewebe mit Endothelpumpe zur Transparenz.', { color: '#bae6fd', opacity: 0.56, clearcoat: 1.0 }),
  sclera: mk('Lederhaut (Weiße Augenhaut)', 'Sclera', 'Die feste, schützende weiße Außenhülle des Augapfels.', 'Straffes Bindegewebe, an dem alle 6 äußeren Augenmuskeln ansetzen.', 'Tunica fibrosa bulbi (Kollagen Typ I) mit Lamina cribrosa sclerae.', { color: '#f1f5f9', clearcoat: 0.35 }),
  choroid: mk('Aderhaut', 'Choroidea', 'Die blutreiche Mittelschicht ernährt die Netzhaut und schluckt Streulicht.', 'Dichtes Gefäßnetz versorgt die lichtempfindlichen Photorezeptoren.', 'Tunica vasculosa mit fenestrierter Choriokapillaris und Bruch-Membran.', { color: '#881337', clearcoat: 0.25 }),
  retina: mk('Netzhaut (Retina)', 'Retina & Fovea centralis', 'Die feine Leinwand hinten im Auge fängt Licht und Farben ein!', 'Stäbchen (Hell/Dunkel) und 3 Zapfentypen (Farbsehen) in der Makula.', '10-schichtige inverse Retina mit RPE, Bipolar- und Ganglienzellen.', { color: '#f97316', clearcoat: 0.2 }),
  iris: mk('Regenbogenhaut (Iris)', 'Iris & Pupilla', 'Die farbige Blende regelt über die Pupille, wie viel Licht ins Auge fällt.', 'M. sphincter (Verengung) und M. dilatator pupillae (Erweiterung).', 'Vordere Uvea mit doppeltem Pigmentepithel; N. III & Sympathikus.', { color: '#2563eb' }),
  'anterior-chamber': mk('Vorderkammer (Kammerwasser)', 'Camera anterior bulbi', 'Der klare Raum zwischen Hornhaut und Iris ernährt Hornhaut und Linse.', 'Mit ständig erneuertem Kammerwasser gefüllt; regelt den Augeninnendruck.', 'Abfluss über Trabekelwerk und Schlemm-Kanal (Normdruck 10–21 mmHg).', { color: '#38bdf8', opacity: 0.32, clearcoat: 0.9 }),
  lens: mk('Augenlinse', 'Lens crystallina', 'Stellt Bilder sekundenschnell für Nah und Fern scharf!', 'Elastische bikonvexe Linse (~19 dpt in Ruhe) für die Akkommodation.', 'Zellkernfreie Linsenfasern mit Kristallinen in elastischer Capsula lentis.', { color: '#e0f2fe', opacity: 0.82, clearcoat: 1.0 }),
  'suspensory-ligament': mk('Zonulafasern (Linsenaufhängung)', 'Fibrae zonulares', 'Feine Haltefäden spannen oder lockern die Linse beim Scharfstellen.', 'Verbinden den Ziliarkörper ringförmig mit dem Linsenäquator.', 'Zinn-Aufhängeapparat (Fibrillin); Erschlaffung bei Nahakkommodation.', { color: '#fde68a' }),
  'vitreous-body': mk('Glaskörper', 'Corpus vitreum', 'Das klare Gel im Inneren hält deinen Augapfel prall und rund.', 'Besteht zu ~98 % aus Wasser, Kollagenfibrillen und Hyaluronsäure.', 'Hält die Netzhaut stabil an der Aderhaut; grenzt an die Fossa hyaloidea.', { color: '#a5f3fc', opacity: 0.30, clearcoat: 0.8 }),
  'optic-nerve': mk('Sehnerv', 'Nervus opticus (II)', 'Trägt die fertigen Lichtsignale mit über 1 Million Leitungen ins Gehirn!', 'Axone der retinalen Ganglienzellen verlassen das Auge am Blinden Fleck.', 'ZNS-Fasertrakt mit Meningealscheiden zum Chiasma opticum.', { color: '#facc15' }),
  'eye-muscles-group': mk('6 Äußere Augenmuskeln', 'Mm. recti (4) & Mm. obliqui (2)', 'Sechs blitzschnelle Zug-Muskeln drehen dein Auge in jede Blickrichtung!', '4 gerade und 2 schräge Augenmuskeln koordinieren beide Augen synchron.', 'Innervation durch N. oculomotorius (III), N. trochlearis (IV) & N. abducens (VI).', { color: '#b91c1c' }),
  'superior-muscles': mk('Obere Augenmuskeln & Rolle', 'M. rectus superior, M. obliquus sup. & Trochlea', 'Drehen deinen Blick blitzschnell nach oben und innen!', 'Oberer gerader Muskel hebt das Auge; oberer schräger Muskel läuft über die knorpelige Trochlea.', 'M. rectus superior (N. III) & M. obliquus superior (N. trochlearis IV).', { color: '#dc2626' }),
  'inferior-muscles': mk('Untere Augenmuskeln', 'M. rectus inferior & M. obliquus inferior', 'Senken deinen Blick beim Lesen und gleichen Kopfneigungen aus.', 'Unterer gerader und schräger Muskel stabilisieren Blicksenkung und Auswärtsrollung.', 'Beide innerviert vom N. oculomotorius (III).', { color: '#b91c1c' }),
  'medial-rectus': mk('Innerer gerader Augenmuskel', 'M. rectus medialis', 'Zieht das Auge Richtung Nase – wichtig beim nahen Lesen!', 'Stärkster äußerer Augenmuskel für Adduktion und Konvergenz.', 'Innervation durch N. oculomotorius (III); Ansatz medial an der Sklera.', { color: '#ef4444' }),
  'lateral-rectus': mk('Äußerer gerader Augenmuskel', 'M. rectus lateralis', 'Dreht deinen Blick kraftvoll nach außen zur Seite!', 'Führt die reine Seitwärtsbewegung (Abduktion) des Augapfels aus.', 'Eigenständige Innervation durch N. abducens (VI).', { color: '#c92a2a' }),
  'lacrimal-adnexa': mk('Tränendrüse, Lidheber & Lidplatten', 'Gl. lacrimalis, M. levator & Tarsi', 'Halten deine Hornhaut mit Tränenfilm feucht, sauber und geschützt.', 'Produzieren Tränenflüssigkeit und öffnen/stabilisieren Ober- und Unterlid.', 'Glandula lacrimalis (N. VII), M. levator palpebrae sup. (N. III) & Tarsus.', { color: '#f4a28c' }),

  // === LUNGS (lungs.glb FMA groups) ===
  'lung-trachea': mk('Luftröhre & Teilung', 'Trachea & Bifurcatio tracheae', 'Die feste Luft-Röhre mit Knorpelspangen führt Luft in beide Lungenflügel.', 'Teilt sich an der Carina (Th4/5) in rechten und linken Hauptbronchus.', 'Hyaline C-Knorpelspangen, M. trachealis & respiratorisches Flimmerepithel.', { color: '#cbd5e1' }),
  'lung-r-upper': mk('Rechter Oberlappen (S1–S3)', 'Lobus superior pulmonis dextri', 'Oberer Lappen des dreilappigen rechten Lungenflügels.', 'Enthält 3 bronchopulmonale Segmente (apikal, posterior, anterior).', 'Durch Fissura horizontalis und obliqua von Mittel- und Unterlappen getrennt.', { color: '#e69498', clearcoat: 0.16 }),
  'lung-r-middle': mk('Rechter Mittellappen (S4–S5)', 'Lobus medius pulmonis dextri', 'Der mittlere Lappen – nur die rechte Lunge besitzt ihn!', 'Besteht aus lateralem und medialem Segment vorne rechts.', 'Liegt zwischen Fissura horizontalis und Fissura obliqua.', { color: '#d87e84', clearcoat: 0.16 }),
  'lung-r-lower': mk('Rechter Unterlappen (S6–S10)', 'Lobus inferior pulmonis dextri', 'Der große untere Lappen ruht direkt über dem Zwerchfell.', 'Umfasst 5 basale und apikale Segmente für maximale Atemreserve.', 'Große Facies diaphragmatica; höchste Perfusion im Stehen.', { color: '#c96c72', clearcoat: 0.16 }),
  'lung-l-upper': mk('Linker Oberlappen (S1–S5)', 'Lobus superior pulmonis sinistri', 'Etwas schlanker, damit dein Herz links bequem Platz findet!', 'Enthält die Lingula und die charakteristische Herzeinbuchtung.', 'Incisura cardiaca pulmonis sinistri; 4–5 Segmente.', { color: '#df888e', clearcoat: 0.16 }),
  'lung-l-lower': mk('Linker Unterlappen (S6–S10)', 'Lobus inferior pulmonis sinistri', 'Der kräftige untere Lappen des zweilappigen linken Lungenflügels.', 'Durch die schräge Fissura obliqua vom linken Oberlappen getrennt.', 'Basale Segmente mit ~150 Mio. Alveolen pro Lungenflügel.', { color: '#c4646c', clearcoat: 0.16 }),
  'lung-bronchi-r': mk('Rechter Bronchialbaum', 'Arbor bronchialis dexter', 'Verzweigt die eingeatmete Luft bis in alle 10 rechten Lungensegmente.', 'Steilerer und kürzerer Hauptbronchus verzweigt sich in 3 Lappenbronchien.', '23 Teilungsgenerationen von Hauptbronchus bis Bronchioli respiratorii.', { color: '#2dd4bf' }),
  'lung-bronchi-l': mk('Linker Bronchialbaum', 'Arbor bronchialis sinister', 'Leitet Luft über den linken Hauptbronchus bis in alle Alveolen.', 'Flacherer Winkel über dem Herzen mit 2 Lappenbronchien.', 'Glatte Bronchialmuskulatur (β₂-Dilatation / M₃-Konstriktion).', { color: '#14b8a6' }),

  // === LIVER & GALLBLADDER ===
  liver: mk('Leber', 'Hepar', 'Die größte Stoffwechsel-Fabrik und Entgiftungs-Zentrale deines Körpers (~1,5 kg)!', 'Bildet Galle, speichert Glykogen, entgiftet Blut und produziert Plasmaproteine.', '8 Couinaud-Segmente, Glisson-Trias, Sinusoide & hohe Regenerationskraft.', { color: '#7d2f20', clearcoat: 0.42 }),
  gallbladder: mk('Gallenblase', 'Vesica biliaris', 'Speichert grüne Galle wie Spülmittel zum Zerlegen von Nahrungsfetten!', 'Konzentriert Lebergalle bis 10-fach und entleert sich nach fettiger Mahlzeit.', 'Fundus/Corpus/Collum; Kontraktion durch Cholezystokinin (CCK).', { color: '#22c55e', clearcoat: 0.5 }),
  portal: mk('Pfortader', 'Vena portae hepatis', 'Bringt alle nährstoffreichen Säfte direkt vom Darm zur Prüfung in die Leber!', 'Liefert ~75 % des Leberbluts (nährstoffreich) aus Darm, Magen und Milz.', 'Funktionelles Gefäß der Leber für First-Pass-Metabolismus & Entgiftung.', { color: '#6366f1', clearcoat: 0.35 }),
  'portal-vein': mk('Pfortader', 'Vena portae hepatis', 'Bringt alle nährstoffreichen Säfte direkt vom Darm zur Prüfung in die Leber!', 'Liefert ~75 % des Leberbluts aus dem Verdauungstrakt.', 'V. portae aus V. mesenterica superior & V. splenica.', { color: '#6366f1', clearcoat: 0.35 }),
  'hepatic-veins': mk('Lebervenen', 'Venae hepaticae', 'Führen das frisch gereinigte Blut oben aus der Leber Richtung Herz.', 'Drei große Venen münden direkt unter dem Zwerchfell in die untere Hohlvene.', 'Vv. hepaticae dextra, intermedia & sinistra (intersegmentaler Verlauf).', { color: '#2563eb', clearcoat: 0.38 }),
  artery: mk('Leberarterie', 'Arteria hepatica propria', 'Versorgt die fleißigen Leberzellen mit frischem Sauerstoff.', 'Liefert ~25 % des Volumens, aber über 50 % des Sauerstoffs der Leber.', 'Ast des Truncus coeliacus im Lig. hepatoduodenale.', { color: '#ef4444', clearcoat: 0.45 }),
  biliary: mk('Gallengänge', 'Ductus hepaticus & choledochus', 'Leiten die Galle direkt von der Leber in den Zwölffingerdarm.', 'Sammeln Galle aus beiden Leberlappen zur Papilla Vateri.', 'Ductus hepaticus communis + Ductus cysticus → Ductus choledochus.', { color: '#16a34a', clearcoat: 0.4 }),
  cystic: mk('Gallenblasengang', 'Ductus cysticus', 'Die Verbindungs-Röhre zwischen Gallenblase und Hauptgallengang.', 'Ermöglicht Füllen und Entleeren der Gallenblase je nach Bedarf.', 'Besitzt spiralförmige Schleimhautfalte (Heister-Klappe); Calot-Dreieck.', { color: '#4ade80', clearcoat: 0.4 }),

  // === STOMACH, ESOPHAGUS, PANCREAS, INTESTINES ===
  stomach: mk('Magen', 'Gaster', 'Knetet dein Essen mit starker Magensäure und Enzymen zu feinem Brei!', 'Salzsäure (pH 1,5–2), Pepsin und 3 kräftige Muskelschichten.', 'Kardia, Fundus, Korpus, Antrum, Pylorus; H⁺/K⁺-ATPase & Intrinsic Factor.', { color: '#c96b4d', clearcoat: 0.32 }),
  esophagus: mk('Speiseröhre', 'Oesophagus', 'Befördert Bissen in wenigen Sekunden durch Muskelwellen in den Magen!', 'Ca. 25 cm langer Muskelschlauch mit oberem und unterem Schließmuskel.', 'Mehrschichtig unverhorntes Plattenepithel; propulsive Peristaltik & UÖS.', { color: '#d47c6a', clearcoat: 0.25 }),
  duodenum: mk('Zwölffingerdarm', 'Duodenum', 'Direkt nach dem Magen mischen sich hier Galle und Bauchspeichel unter den Brei!', 'C-förmiger erster Dünndarmabschnitt; neutralisiert sauren Magenbrei.', 'Retroperitoneales Duodenum (~25 cm) mit Papilla Vateri & Brunner-Drüsen.', { color: '#e39f79' }),
  jejunum: mk('Leerdarm', 'Jejunum', 'Hier nimmt dein Körper die meisten Zucker-, Eiweiß- und Fett-Bausteine auf!', 'Hohe Falten und Millionen Darmzotten vergrößern die Fläche gewaltig.', 'Hauptort der Nährstoffresorption (SGLT1/GLUT2, PEPT1, Chylomikronen).', { color: '#e6a685' }),
  ileum: mk('Krummdarm', 'Ileum', 'Holt Vitamin B12 und Gallensalze zurück und enthält viele Immunwächter.', 'Mündet über die Ileozökalklappe in den Dickdarm; reich an Peyer-Plaques.', 'Terminales Ileum mit ASBT-Transporter, Cubilin (B12) und GALT.', { color: '#d98e68' }),
  appendix: mk('Wurmfortsatz', 'Appendix vermiformis', 'Der kleine Anhang am Blinddarm dient als Schutzraum für gute Darmbakterien.', 'Lymphgewebereiches Anhängsel am Zäkum („Darmtonsille“).', 'GALT-reiches Kompartiment als Reservoir für kommensale Mikrobiota.', { color: '#b57450' }),
  'ascending-colon': mk('Aufsteigender Dickdarm', 'Colon ascendens', 'Beginnt rechts unten am Blinddarm und entzieht dem Brei viel Wasser.', 'Transportiert Darminhalt rechts aufwärts bis unter die Leber.', 'Sekundär retroperitoneal mit Haustren und Tänien; hohe Na⁺/H₂O-Resorption.', { color: '#c78358' }),
  'transverse-colon': mk('Querverlaufender Dickdarm', 'Colon transversum', 'Zieht quer unter Magen und Leber von rechts nach links.', 'Durchmischt und dickt den Darminhalt weiter ein; gute Bakterien arbeiten mit.', 'Intraperitonealer Abschnitt am Mesocolon transversum; SCFA-Fermentation.', { color: '#cf8c61' }),
  'descending-colon': mk('Absteigender Dickdarm & Sigma', 'Colon descendens & sigmoideum', 'Speichert eingedickte Reste links und schiebt sie Richtung Ausgang.', 'Verläuft links abwärts über das S-förmige Sigma zum Mastdarm.', 'Hohe Wassereinsparung (ENaC) und Ausformung des Stuhls.', { color: '#bc754a' }),
  rectum: mk('Mastdarm (Rektum)', 'Rectum', 'Meldet dem Gehirn über Dehnungsfühler, wenn es Zeit für die Toilette ist.', 'Letzter Darmabschnitt mit innerem und äußerem Schließmuskel.', 'Ampulla recti, Kohlrausch-Falten & Kontinenzorgan.', { color: '#a8623b' }),
  pancreas: mk('Bauchspeicheldrüse', 'Pancreas', 'Macht wichtige Verdauungssäfte und die Blutzucker-Hormone Insulin & Glukagon!', 'Exokrine Enzymproduktion (~1,5 L/Tag) plus endokrine Langerhans-Inseln.', 'Caput/Corpus/Cauda; Ductus Wirsungianus, β-/α-Zellen & HCO₃⁻.', { color: '#deb268' }),
  'pancreatic-head': mk('Pankreaskopf', 'Caput pancreatis', 'Schmiegt sich direkt in die C-Schlinge des Zwölffingerdarms.', 'Enthält den gemeinsamen Mündungsbereich von Pankreas- und Gallengang.', 'Caput & Processus uncinatus; durchzogen vom distalen Ductus choledochus.', { color: '#dcb065' }),
  'pancreatic-body-and-tail': mk('Pankreaskörper & -schwanz', 'Corpus & Cauda pancreatis', 'Liegt quer hinter dem Magen und reicht bis zur Milz hinüber.', 'Besonders reich an Insulin-produzierenden Langerhans-Inseln.', 'Retroperitoneales Corpus & intraperitoneale Cauda im Lig. splenorenale.', { color: '#e5be74' }),
  'pancreatic-duct': mk('Bauchspeicheldrüsengang', 'Ductus pancreaticus (Wirsung)', 'Sammelt den Verdauungssaft aus der gesamten Drüse.', 'Führt alkalischen Enzym-Saft (Lipase, Amylase, Proteasen) ins Duodenum.', 'Ductus pancreaticus major mit CFTR-abhängiger Bikarbonatsekretion.', { color: '#fef08a' }),

  // === KIDNEYS & BLADDER ===
  'right-kidney': mk('Rechte Niere', 'Ren dexter', 'Wäscht dein Blut sauber – liegt wegen der Leber etwas tiefer als links!', 'Rund 1 Million Nephrone filtern täglich ~180 Liter Primärharn.', 'Retroperitoneal (Th12–L3); Cortex, Markpyramiden, Kelche & RAAS/EPO.', { color: '#873328', clearcoat: 0.4 }),
  'left-kidney': mk('Linke Niere', 'Ren sinister', 'Die zweite Blut-Waschmaschine hält Wasser, Salze und Blutdruck stabil!', 'Filtert Abfallstoffe aus dem Blut und gewinnt ~99 % des Wassers zurück.', 'Liegt kranialer (Th11–L2); erhält ~10–12 % des Herzzeitvolumens.', { color: '#943a2e', clearcoat: 0.4 }),
  'right-ureter': mk('Rechter Harnleiter', 'Ureter dexter', 'Transportiert Urin in sanften Muskelwellen von der rechten Niere zur Blase.', 'Ca. 28 cm langer Muskelschlauch mit Urothel-Auskleidung.', 'Peristaltik ab Kelchschrittmacher; 3 physiologische Engstellen.', { color: '#e6cfa8' }),
  'left-ureter': mk('Linker Harnleiter', 'Ureter sinister', 'Leitet jeden Tropfen Urin von der linken Niere sicher zur Harnblase.', 'Mündet schräg in die Blasenwand als natürliches Rückfluss-Ventil.', 'Retroperitonealer Verlauf über M. psoas major und Iliakalgefäße.', { color: '#e6cfa8' }),
  'urinary-bladder': mk('Harnblase', 'Vesica urinaria', 'Der dehnbare Sammelbeutel speichert Urin bis zur Entleerung.', 'Fasst ~350–500 mL; M. detrusor zieht sich beim Wasserlassen zusammen.', 'Übergangsepithel (Urothel), Trigonum vesicae & parasympathische Miktion.', { color: '#d98f71', clearcoat: 0.28 }),
  urethra: mk('Harnröhre', 'Urethra', 'Führt den Urin sicher aus der Blase nach außen.', 'Von innerem und äußerem Schließmuskel zuverlässig abgedichtet.', 'M. sphincter urethrae internus (autonom) & externus (willkürlich, N. pudendus).', { color: '#38bdf8' }),

  // === REPRODUCTIVE (reproductive.glb & prostate.glb) ===
  prostate: mk('Prostata (Vorsteherdrüse)', 'Prostata', 'Kastanienförmige Drüse unterhalb der Blase bildet Schutz- und Nährflüssigkeit.', 'Umschließt die obere Harnröhre und liefert ~30 % der Samenflüssigkeit.', 'Fibromuskuläre Drüse mit peripherer, zentraler und Übergangszone (PSA).', { color: '#d16b85', clearcoat: 0.25 }),
  'seminal-vesicles': mk('Samenbläschen', 'Glandulae vesiculosae', 'Zwei kleine Energiespeicher hinter der Blase liefern Fruchtzucker als Treibstoff.', 'Produzieren ~60–70 % des Ejakulats (alkalisch & fruktosereich).', 'Paarige tubulöse Drüsen dorsal des Blasengrundes → Ductus ejaculatorius.', { color: '#f59e0b' }),
  testes: mk('Hoden', 'Testes', 'Bilden männliche Samenzellen und das Hormon Testosteron.', 'Liegen ~2 °C kühler als der Körperkern für optimale Spermienreifung.', 'Tubuli seminiferi (Sertoli-Zellen/Blut-Hoden-Schranke) & Leydig-Zellen.', { color: '#f4a5b5', clearcoat: 0.25 }),
  epididymides: mk('Nebenhoden', 'Epididymides', 'Sitzen kappenförmig am Hoden – hier reifen Samenzellen aus.', 'Enthalten je einen ~5–6 m langen aufgeknäuelten Reifungsgang.', 'Caput, Corpus, Cauda mit Stereozilien zur Ausreifung und Speicherung.', { color: '#d946ef' }),
  'deferent-ducts': mk('Samenleiter', 'Ductus deferentes', 'Transportieren reife Spermien im hohen Bogen vom Nebenhoden zur Prostata.', 'Kräftige dreischichtige Muskelwand für schnellen Transport.', 'Verlauf im Funiculus spermaticus durch den Leistenkanal zur Ampulle.', { color: '#facc15' }),
  'corpora-cavernosa': mk('Schwellkörper', 'Corpora cavernosa penis', 'Blutgefüllte Schwammkörper geben Stabilität durch verstärkten Bluteinstrom.', 'Paarige Schwellkörper mit glatten Muskelbälkchen und Arterien.', 'NO/cGMP-vermittelte Relaxation der Aa. helicinae & venöse Kompression.', { color: '#c94c6f' }),
  'corpus-spongiosum': mk('Harnröhrenschwellkörper', 'Corpus spongiosum', 'Schützt die Harnröhre weich auf ihrem Weg nach außen.', 'Umgibt die Harnröhre und geht vorne in die Glans über.', 'Bleibt weicher als Corpora cavernosa, sodass die Urethra offen bleibt.', { color: '#e07a96' }),
  'glans-penis': mk('Eichel', 'Glans penis', 'Empfindliches vorderes Ende mit zahlreichen feinen Nervenendigungen.', 'Gebildet vom erweiterten vorderen Ende des Harnröhrenschwellkörpers.', 'Hohe Dichte freier Nervenendigungen & Genitalkörperchen (N. dorsalis).', { color: '#d9718b' }),

  // === LYMPH NODE (lymph-node.glb) ===
  capsule: mk('Lymphknoten-Kapsel', 'Capsula fibrosa', 'Die schützende Außenhülle umgibt den ganzen Filter-Knoten.', 'Straffes Bindegewebe sendet Stützwände (Trabekel) ins Innere.', 'Darunter liegt der Subkapsulärsinus als erste Auffangzone für Lymphe.', { color: '#10b981', opacity: 0.62 }),
  follicles: mk('B-Zell-Follikel (Keimzentren)', 'Folliculi lymphoidei', 'Die Antikörper-Werkstätten: hier trainieren B-Zellen passgenaue Abwehr-Schlüssel!', 'Enthalten reifende B-Lymphozyten für die spezifische Antikörperabwehr.', 'Sekundärfollikel mit somatischer Hypermutation & Klassenwechsel.', { color: '#38bdf8', clearcoat: 0.3 }),
  paracortex: mk('T-Zell-Zone (Parakortex)', 'Paracortex', 'Treffpunkt der T-Helfer- und T-Killerzellen gegen Viren und Erreger!', 'Dendritische Zellen zeigen hier erbeutete Erreger-Bruchstücke vor.', 'MHC-I/II-Antigenpräsentation & Einwanderung über hochendotheliale Venolen (HEV).', { color: '#c084fc' }),
  'lymph-medulla': mk('Lymphknoten-Mark', 'Medulla nodi lymphoidei', 'Hier produzieren fertige Plasmazellen massenhaft Antikörper.', 'Markstränge und Marksinus leiten gefilterte Lymphe Richtung Ausgang.', 'Plasmazell-reiche Markstränge & Makrophagen entlang der Marksinus.', { color: '#fbbf24' }),
  'afferent-vessels': mk('Zuführende Lymphgefäße', 'Vasa lymphatica afferentia', 'Bringen Gewebsflüssigkeit und Eindringlinge über mehrere Eingänge in den Filter.', 'Besitzen Klappen, sodass Lymphe nur in Richtung Knoten fließt.', 'Münden konvexseitig in den Sinus subcapsularis.', { color: '#34d399' }),
  'efferent-vessel': mk('Abführendes Lymphgefäß', 'Vas lymphaticum efferens', 'Leitet die gereinigte Lymphe samt frischen Abwehrzellen wieder hinaus.', 'Verlässt den Lymphknoten an der Einbuchtung (Hilus).', 'Führt angereicherte Lymphozyten und Antikörper Richtung Ductus thoracicus.', { color: '#059669' }),
  'blood-vessels': mk('Blutgefäße (Hilus)', 'Vasa sanguinea', 'Versorgen den Lymphknoten und liefern ständig neue Immunzellen nach.', 'Über kleine Venolen wandern frische T- und B-Zellen aus dem Blut ein.', 'Arteriolen & HEVs (hochendotheliale Venolen) für Lymphozyten-Homing.', { color: '#ef4444' }),

  // === SKIN (skin.glb) ===
  epidermis: mk('Oberhaut (Epidermis)', 'Epidermis', 'Die wasserdichte Schutzschicht außen erneuert sich alle 4 Wochen komplett!', 'Mehrschichtig verhorntes Plattenepithel mit Pigmentzellen (Melanozyten).', 'Stratum basale bis corneum; Keratinozyten, Melanozyten & Langerhans-Zellen.', { color: '#e6b898' }),
  'papillary-dermis': mk('Papillarschicht (obere Lederhaut)', 'Stratum papillare dermidis', 'Verzahnt Oberhaut und Lederhaut fest miteinander – bildet deine Fingerabdrücke!', 'Lockeres Bindegewebe mit feinen Kapillarschlingen und Tastkörperchen.', 'Meissner-Tastkörperchen & subepidermale Kapillaren zur Ernährung der Epidermis.', { color: '#e28c8e' }),
  'reticular-dermis': mk('Geflechtschicht (tiefe Lederhaut)', 'Stratum reticulare dermidis', 'Reißfestes Leder-Netz aus Kollagen macht deine Haut elastisch und stark.', 'Dichtes Kollagen- und Elastinflechtwerk mit Haarfollikeln und Drüsen.', 'Spaltlinien (Langer-Linien), Ruffini-Körperchen & tiefe Hautgefäße.', { color: '#d16d72' }),
  hypodermis: mk('Unterhaut (Fettgewebe)', 'Tela subcutanea (Subcutis)', 'Die weiche Wärme-Decke aus Fettpolstern schützt vor Kälte und Stößen.', 'Energiespeicher, Wärmeisolation und Verschiebeschicht über Muskeln.', 'Adipozyten-Läppchen, Retinacula cutis & Vater-Pacini-Vibrationskörperchen.', { color: '#f59e0b' }),
  'hair-shaft': mk('Haarschaft', 'Scapus pili', 'Sichtbarer Teil des Haars aus festem Keratin schützt vor Sonne und Kälte.', 'Verhornte Keratinfasern wachsen aus der Haarwurzel nach außen.', 'Cuticula, Cortex & Medulla pili.', { color: '#3f3f46' }),
  'hair-follicle': mk('Haarfollikel (Haarwurzel)', 'Folliculus pili', 'Die kleine Wachstums-Tasche tief in der Lederhaut baut das Haar.', 'Umfasst Haarzwiebel mit gut durchbluteter Haarpapille.', 'Stammzellnische in der Wulstregion; Anagen-, Katagen-, Telogenzyklus.', { color: '#52525b' }),
  'sebaceous-gland': mk('Talgdrüse', 'Glandula sebacea', 'Produziert natürliches Hautfett (Talg), damit Haut und Haar geschmeidig bleiben!', 'Mündet direkt in den Haarkanal und bildet den Säureschutzmantel mit.', 'Holokrine Drüse; sebumreiche Lipide gegen Austrocknung und Keime.', { color: '#fde047' }),
  'arrector-pili': mk('Haaraufrichtemuskel', 'M. arrector pili', 'Zieht sich bei Kälte oder Schreck zusammen – dann bekommst du Gänsehaut!', 'Winziger glatter Muskel zwischen Lederhaut und Haarfollikel.', 'Sympathisch α₁-adrenerg gesteuerte Piloerektion.', { color: '#dc2626' }),
  'sweat-gland': mk('Schweißdrüse', 'Glandula sudorifera eccrina', 'Kühlt dich beim Sport und im Sommer blitzschnell durch Verdunstungskälte!', 'Aufgeknäuelte Drüse in der Tiefe mit Ausführungsgang zur Hautpore.', 'Sympathisch-cholinerg (M₃) innerviert; bis >1 L/h Thermoregulation.', { color: '#38bdf8' }),
  'lamellar-corpuscle': mk('Vater-Pacini-Körperchen', 'Corpusculum lamellosum', 'Ein winziger Zwiebel-Fühler tief in der Haut spürt selbst feinste Vibrationen!', 'Schnell adaptierender Druck- und Vibrationsrezeptor in der Unterhaut.', 'Zwiebelschalen-Lamellen um Aβ-Nervenfaser (Optimalfrequenz ~200–300 Hz).', { color: '#a855f7' }),

  // === TONGUE, PHARYNX, LARYNX, THYROID, SPLEEN, THYMUS, ADRENALS ===
  tongue: mk('Zunge (Zungenkörper)', 'Lingua', 'Ein super bewegliches Muskelpaket zum Schmecken, Kauen, Schlucken und Sprechen!', 'Trägt Geschmackspapillen und formt Speisebrei zum schluckfertigen Bolus.', 'Binnen- & Außenmuskulatur (N. XII); Geschmack über N. VII/IX/X.', { color: '#d45d6a', clearcoat: 0.3 }),
  epiglottis: mk('Kehldeckel', 'Epiglottis', 'Die schlaue Sicherheitsklappe schließt beim Schlucken blitzschnell die Luftröhre!', 'Elastischer Knorpeldeckel schützt die Atemwege zuverlässig vor Verschlucken.', 'Cartilago epiglottica (elastischer Knorpel, verknöchert nie).', { color: '#93c5fd' }),
  'hyoid-bone': mk('Zungenbein', 'Os hyoideum', 'Der einzige frei schwebende Knochen im Körper hält Zunge und Kehlkopf!', 'Hufeisenförmiger Knochen im Hals – Anker für Mundboden- und Schluckmuskeln.', 'Kein direkter Knochenkontakt; Aufhängung über Bänder und supra-/infrahyale Muskeln.', { color: '#ece3d0' }),
  'thyroid-cartilage': mk('Schildknorpel (Adamsapfel)', 'Cartilago thyroidea', 'Der schützende Schild vorne am Kehlkopf birgt dahinter die Stimmbänder.', 'Größter Kehlkopfknorpel; vorne spürbar als Prominentia laryngea.', 'Hyaliner Knorpel; Ansatz der Stimm- und Taschenbänder.', { color: '#93c5fd' }),
  'cricoid-cartilage': mk('Ringknorpel', 'Cartilago cricoidea', 'Der stabile Siegelring-Knorpel bildet das Fundament des Kehlkopfs.', 'Einziger vollständig geschlossener Knorpelring der Atemwege.', 'Trägt dorsal beide Stellknorpel (Articulationes cricoarytenoideae).', { color: '#bfdbfe' }),
  trachea: mk('Luftröhre', 'Trachea', 'Elastische Luft-Röhre mit festen Knorpelspangen führt Luft zur Lunge.', '16–20 hyaline C-Spangen halten die Atemwege beim Einatmen offen.', 'Respiratorisches Flimmerepithel mit mukoziliärer Clearance.', { color: '#cbd5e1' }),
  'thyroid-gland': mk('Schilddrüse', 'Glandula thyroidea', 'Schmetterlingsförmige Hormondrüse regelt Tempo und Energie deines Stoffwechsels.', 'Bildet jodhaltige Hormone T₃/T₄ sowie Calcitonin.', 'Follikel mit Kolloid (Thyreoglobulin) & parafollikuläre C-Zellen.', { color: '#c084fc' }),
  spleen: mk('Milz', 'Splen (Lien)', 'Filtert alte rote Blutzellen aus und ist ein großes Trainingslager für Immunzellen!', 'Rote Pulpa (Blutfilter) und weiße Pulpa (Abwehr gegen bekapselte Bakterien).', 'Größtes sekundäres lymphatisches Organ im linken Oberbauch (~150 g).', { color: '#6e2860', clearcoat: 0.3 }),
  'right-adrenal-gland': mk('Rechte Nebenniere', 'Glandula suprarenalis dextra', 'Sitzt wie eine kleine Mütze auf der rechten Niere und bildet Stresshormone.', 'Rinde produziert Cortisol & Aldosteron; Mark bildet Adrenalin.', 'Steroidzonen (Glomerulosa/Fasciculata/Reticularis) & chromaffines Mark.', { color: '#eab308' }),
  'left-adrenal-gland': mk('Linke Nebenniere', 'Glandula suprarenalis sinistra', 'Bildet lebenswichtige Hormone für Blutdruck, Salzhaushalt und Energie!', 'Halbmondförmige Hormondrüse oberhalb der linken Niere.', 'ACTH-regulierte Rinde & sympathisch innerviertes Nebennierenmark.', { color: '#f59e0b' })
};

/** Fallback prettifier + German anatomical keyword translator for any fine BodyParts3D / Z-Anatomy mesh name */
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

export function resolveMedicalPartMeta(
  partId: string,
  override?: Partial<MedicalPartMeta>
): MedicalPartMeta {
  const exact = PART_DICTIONARY[partId];
  if (exact) {
    return {
      label: override?.label ?? exact.label,
      latin: override?.latin ?? exact.latin,
      color: override?.color ?? exact.color,
      opacity: override?.opacity ?? exact.opacity,
      roughness: override?.roughness,
      clearcoat: override?.clearcoat ?? exact.clearcoat,
      desc: override?.desc ?? {
        grundschule: exact.einstieg,
        matura: exact.vertieft,
        uni: exact.fachwissen
      }
    };
  }

  // Clean human-readable translation for remaining fine BodyParts3D / Z-Anatomy nodes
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

  return {
    label: override?.label ?? german,
    latin: override?.latin ?? latin,
    color: override?.color,
    opacity: override?.opacity,
    roughness: override?.roughness,
    clearcoat: override?.clearcoat,
    desc: override?.desc ?? {
      grundschule: `Echtes 3D-Strukturteil (${override?.label ?? german}). Drehe das Modell oder isoliere das Bauteil für eine 360°-Ansicht!`,
      matura: `${override?.label ?? german} (${override?.latin ?? latin}) – segmentiertes anatomisches 3D-Strukturteil aus dem medizinischen Referenzscan.`,
      uni: `Segmentierte 3D-Originalstruktur: ${override?.latin ?? latin} (BodyParts3D / Z-Anatomy). Nutze „Teil isolieren“ zur Detailbegutachtung.`
    }
  };
}
