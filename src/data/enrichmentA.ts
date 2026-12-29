import type { KeyProcess, KnowledgeLevel } from '../types/anatomy';

export interface OrganEnrichment {
  structureDetail: Record<KnowledgeLevel, string>;
  clinicalContext: Record<KnowledgeLevel, string>;
  extraProcesses?: Partial<Record<KnowledgeLevel, KeyProcess[]>>;
}

/**
 * Rich Feinbau & Struktur, Klinischer & Alltagsbezug, and sequential process steps
 * for Nervous, Sensory, Cardiovascular, Respiratory, Digestive & Urinary organs.
 */
export const ENRICHMENT_A: Record<string, OrganEnrichment> = {
  // === NERVOUS & SENSORY ===
  grosshirn: {
    structureDetail: {
      grundschule: 'Außen liegt eine faltige, graue Denkschicht mit vielen Rillen – genau dadurch passt ganz viel Wissen in deinen Kopf! Innen verbinden weiße Datenkabel beide Hälften.',
      matura: 'Graue Substanz (Cortex, ~2–4 mm dick) mit Windungen (Gyri) und Furchen (Sulci) umschließt die weiße Substanz (Marklager). Vier Hauptlappen (Frontal-, Parietal-, Temporal-, Occipitallappen) arbeiten über Assoziations- und Kommissurenfasern zusammen.',
      uni: 'Sechsschichtiger Isocortex (Lamina I–VI: Molekular-, äußere Körner-, Pyramiden-, innere Körner-, Ganglien- und multiforme Schicht). Projektionsfasern (Capsula interna), Assoziationsfasern (Fasciculus arcuatus) und Kommissurenfasern (Corpus callosum) koordinieren modulare Netzwerke.'
    },
    clinicalContext: {
      grundschule: 'Ausreichend Schlaf, Trinken und Bewegung halten dein Großhirn fit – und ein Fahrradhelm schützt es zuverlässig bei jedem Sturz!',
      matura: 'Schlaganfälle (Durchblutungsstörung eines Hirnarterien-Versorgungsgebiets) führen je nach betroffenem Lappen zu halbseitigen Lähmungen, Sprachstörungen (Aphasie) oder Gesichtsfeldausfällen.',
      uni: 'Ischämien der A. cerebri media verursachen kontralaterale brachiofaziale Hemiparese, Hemihypästhesie und (dominant) Broca-/Wernicke-Aphasie. Temporallappen-Läsionen begünstigen fokale epileptische Anfälle.'
    },
    extraProcesses: {
      matura: [
        { title: 'Hemisphärendominanz', description: 'Bei ~90 % der Menschen verarbeitet die linke Hemisphäre Sprache (Broca/Wernicke), die rechte Raumwahrnehmung, Musik und Mimik.' },
        { title: 'Neuroplastizität', description: 'Durch Lernen und Wiederholung werden Synapsen gestärkt (LTP) und neue Verbindungen geknüpft.' }
      ],
      uni: [
        { title: 'Blut-Hirn-Schranke', description: 'Tight Junctions der Kapillarendothelien + Astrozyten-Endfüßchen schützen das Parenchym selektiv.' },
        { title: 'Glymphatischer Abfluss', description: 'Im Tiefschlaf steigert sich die perivaskuläre Liquor-Clearance von Stoffwechselprodukten (z. B. β-Amyloid).' }
      ]
    }
  },
  kleinhirn: {
    structureDetail: {
      grundschule: 'Sieht aufgeschnitten aus wie ein fein verzweigter weißer Baum („Lebensbaum“) mit vielen schmalen Rillen außenherum.',
      matura: 'Besteht aus zwei Hemisphären und dem zentralen Wurm (Vermis). Im Schnitt zeigt sich weiße Substanz baumartig verzweigt (Arbor vitae) unter der dicht gefalteten Kleinhirnrinde.',
      uni: 'Dreischichtige Rinde (Stratum moleculare, gangliosum mit Purkinje-Zellen, granulosum) und vier tiefe Kernpaare (Fastigii, Globosus, Emboliformis, Dentatus). Drei Kleinhirnstiele verbinden mit Mittelhirn, Pons und Medulla.'
    },
    clinicalContext: {
      grundschule: 'Dank dem Kleinhirn musst du beim Radfahren oder Gehen nicht bei jedem Schritt neu nachdenken – es speichert Bewegungen automatisch ab.',
      matura: 'Alkohol bremst das Kleinhirn sofort aus – deshalb wackeln Betrunkene beim Gehen und treffen die Nasenspitze nicht mehr sicher.',
      uni: 'Zerebelläre Läsionen verursachen die Charcot-Trias/Ataxie-Zeichen: Dysmetrie, Intentionstremor, Dysdiadochokinese, skandierende Sprache und Rumpf-/Standataxie (ipsilateral!).'
    }
  },
  hirnstamm: {
    structureDetail: {
      grundschule: 'Wie ein dicker Kabelstamm verbindet er dein großes Gehirn nach unten mit dem Rückenmark und hält dort wichtige Lebens-Schalter versteckt.',
      matura: 'Gliedert sich von oben nach unten in Mittelhirn (Mesencephalon), Brücke (Pons) und verlängertes Mark (Medulla oblongata). Hier entspringen 10 der 12 Hirnnervenpaare (III–XII).',
      uni: 'Basis- und Haubenregion (Tegmentum) enthalten Hirnnervenkerne, die Formatio reticularis (ARAS), Substantia nigra, Nucleus ruber sowie auf- und absteigende Bahnen inkl. Pyramidenbahnkreuzung.'
    },
    clinicalContext: {
      grundschule: 'Weil er Atmung und Herzschlag im Schlaf automatisch weitersteuert, wachst du morgens immer zuverlässig auf!',
      matura: 'Lebenswichtige Reflexe wie Husten, Niesen, Schlucken und der Pupillenreflex werden im Hirnstamm koordiniert – Ärzte prüfen diese bei Bewusstlosigkeit.',
      uni: 'Hirnstamminfarkte (z. B. Wallenberg-Syndrom bei PICA-Verschluss) verursachen charakteristische gekreuzte Ausfälle (ipsilaterale Hirnnervenzeichen + kontralaterale Körperbahnen).'
    }
  },
  rueckenmark: {
    structureDetail: {
      grundschule: 'Ein fingerdicker, weicher Nervenstrang sicher im Tunnel deiner Wirbelsäule – mit kleinen Nervenwurzeln links und rechts wie ein Tannenbaum.',
      matura: 'Im Querschnitt liegt innen die schmetterlingsförmige graue Substanz (Nervenzellkörper: Vorderhorn motorisch, Hinterhorn sensibel), außen die weiße Substanz (auf- und absteigende Leitungsbahnen).',
      uni: '31 Segmente (C1–C8, Th1–12, L1–5, S1–5, Co1) mit Vorder-/Hinterwurzel, Spinalganglion und Cauda equina ab L1/L2 (Ascensus medullae). Umgeben von Pia, Arachnoidea (Liquor) und Dura mater.'
    },
    clinicalContext: {
      grundschule: 'Darum hat deine Wirbelsäule feste Knochenringe: Sie schützen dein empfindliches Rückenmark vor Verletzungen!',
      matura: 'Ein Bandscheibenvorfall drückt meist seitlich auf eine Nervenwurzel und verursacht ziehende Schmerzen oder Kribbeln genau in dem Arm-/Beinbereich dieser Wurzel.',
      uni: 'Lumbalpunktion erfolgt sicher auf Höhe L3/L4 oder L4/L5 (unterhalb des Conus medullaris). Ein Brown-Séquard-Syndrom (Halbseitenläsion) erzeugt ipsilaterale Parese/Tiefensensibilitätsverlust und kontralaterale Schmerz-/Temperaturstörung.'
    }
  },
  'periphere-nerven': {
    structureDetail: {
      grundschule: 'Wie gut isolierte Stromkabel laufen deine Nerven in dicken Bündeln dicht neben den Blutadern bis in jeden Finger und jede Zehe.',
      matura: 'Jedes Axon wird von Schwann-Zellen (Myelinscheide) isoliert; Bindegewebshüllen (Endo-, Peri-, Epineurium) schützen Faserbündel gegen Zug und Druck.',
      uni: 'Erlanger-Gasser-Klassifikation (Aα–C) unterscheidet Leitungsgeschwindigkeiten (bis ~120 m/s bei Aα). Drei Gefäße-Nerven-Straßen mit Vasa nervorum sichern die Ernährung.'
    },
    clinicalContext: {
      grundschule: 'Wenn dir ein Bein „einschläft“, war kurz ein Nerv leicht gedrückt – sobald du aufstehst, kribbelt er sich wieder wach!',
      matura: 'Beim Karpaltunnelsyndrom wird der N. medianus im Handgelenk eingeengt (nächtliches Taubheitsgefühl an Daumen bis Ringfinger).',
      uni: 'Diabetische Polyneuropathie beginnt typisch strumpfförmig-symmetrisch distal („length-dependent“). Neurapraxie, Axonotmesis und Neurotmesis definieren Schweregrade nach Seddon.'
    }
  },
  auge: {
    structureDetail: {
      grundschule: 'Drei Schalen formen deinen Augapfel: außen die weiße Schutzhaut, in der Mitte die blutreiche Versorgungshaut und ganz innen die dünne Netzhaut als Lichtleinwand.',
      matura: 'Vorderer Abschnitt (Cornea, vordere Kammer, Iris, Linse, Ziliarkörper) bildet den dioptrischen Apparat; hinterer Abschnitt enthält Glaskörper, 10-schichtige Netzhaut, Fovea centralis und Sehnervenpapille.',
      uni: 'Tunica fibrosa (Sclera/Cornea), vasculosa (Choroidea/Corpus ciliare/Iris) und interna (inverse Retina mit RPE). Kammerwasserabfluss über Trabekelwerk/Schlemm-Kanal im Kammerwinkel.'
    },
    clinicalContext: {
      grundschule: 'Bei Kurzsichtigkeit ist der Augapfel oft minimal zu lang – eine Brille rückt das Bild wieder exakt scharf auf die Netzhaut!',
      matura: 'Grüner Star (Glaukom) entsteht meist durch erhöhten Augeninnendruck, Grauer Star (Katarakt) durch Eintrübung der Augenlinse.',
      uni: 'Makuladegeneration betrifft die Fovea (zentraler Visusverlust); ein bitemporaler Gesichtsfeldausfall deutet klassisch auf eine Kompression des Chiasma opticum (z. B. Hypophysenadenom).'
    },
    extraProcesses: {
      matura: [
        { title: 'Pupillenreflex', description: 'Helles Licht verengt beide Pupillen reflektorisch (Miosis) zum Schutz der Netzhaut.' },
        { title: 'Sehen im Gehirn', description: 'Das umgekehrte Netzhautbild wird über den Sehnerv zur Sehrinde geleitet und dort aufrecht interpretiert.' }
      ]
    }
  },
  ohr: {
    structureDetail: {
      grundschule: 'Außen die Ohrmuschel und der Gehörgang, in der Mitte die drei winzigen Gehörknöchelchen hinter dem Trommelfell, ganz innen die Hörschnecke und drei Gleichgewichts-Ringe.',
      matura: 'Dreigliedriger Bau tief im Felsenbein: Außenohr (Auricula, Meatus), luftgefülltes Mittelohr (Paukenhöhle, Malleus/Incus/Stapes, Tuba auditiva) und flüssigkeitsgefülltes Innenohr (Cochlea, Vestibularorgan).',
      uni: 'Knöchernes vs. häutiges Labyrinth (Perilymphe Na⁺-reich vs. Endolymphe K⁺-reich durch Stria vascularis). Corti-Organ auf der Basilarmembran mit inneren (sensorischen) und äußeren (Prestin-verstärkenden) Haarzellen.'
    },
    clinicalContext: {
      grundschule: 'Sehr laute Musik kann die winzigen Härchen in der Hörschnecke für immer umknicken – darum schützen wir unsere Ohren vor zu lautem Lärm!',
      matura: 'Druckausgleich beim Fliegen oder Tauchen öffnet die Eustachische Röhre (Schlucken/Gähnen). Mittelohrentzündungen steigen oft aus dem Nasenrachen auf.',
      uni: 'Schallleitungs- (Außen-/Mittelohr) vs. Schallempfindungsschwerhörigkeit (Cochlea/N. VIII) lassen sich klinisch mit Weber- und Rinne-Versuch differenzieren.'
    }
  },
  nase: {
    structureDetail: {
      grundschule: 'Drei geschwungene „Wärme-Rippen“ links und rechts in der Nase vergrößern die Fläche, damit kalte Winterluft rasch warm und feucht wird.',
      matura: 'Durch das Nasenseptum getrennte Nasenhöhle mit oberer, mittlerer und unterer Nasenmuschel (Conchae nasales) sowie vier paarigen Nasennebenhöhlen (Stirn-, Kiefer-, Keilbein-, Siebbeinhöhle).',
      uni: 'Respiratorisches mehrreihiges Flimmerepithel mit Becherzellen und Plexus cavernosi concharum; im Dach liegt die gelbliche Regio olfactoria (Bowman-Drüsen, bipolare Riechsinneszellen, Lamina cribrosa).'
    },
    clinicalContext: {
      grundschule: 'Durch die Nase atmen schützt deine Lunge vor Staub, Kälte und trockener Luft – viel besser als durch den Mund!',
      matura: 'Bei Erkältungen schwellen die Nasenmuscheln an; Nebenhöhlenentzündungen (Sinusitis) verursachen typischen Druckschmerz beim Vornüberbeugen.',
      uni: 'Über ~90 % des Nasenblutens (Epistaxis) stammt aus dem Locus Kiesselbachi am vorderen knorpeligen Septum. Eine länger anhaltende Anosmie nach Infekt oder Trauma bedarf HNO-/neurologischer Abklärung.'
    }
  },
  zunge: {
    structureDetail: {
      grundschule: 'Aus vielen kreuz und quer verflochtenen Muskelfasern gebaut – oben voller kleiner Hubbel (Papillen), in denen die Geschmacksknospen geschützt wohnen.',
      matura: 'Besteht aus intrinsischer (Formänderung) und extrinsischer (Lageänderung) quergestreifter Muskulatur, verankert am Zungenbein (Os hyoideum). Vier Papillentypen bedecken den Zungenrücken.',
      uni: 'Faden-, Pilz-, Blätter- und Wallpapillen (letztere mit serösen von-Ebner-Spüldrüsen). Komplexe Innervation: Motorik (N. XII), vordere 2/3 (V3 sensibel + VII/Chorda tympani gustatorisch), hinteres 1/3 (IX), Grund (X).'
    },
    clinicalContext: {
      grundschule: 'Weil die Zunge so blitzschnell heilt und durchblutet ist, vergeht ein kleiner Biss beim Essen meistens schon nach wenigen Tagen!',
      matura: 'Eine belegte Zunge entsteht oft bei Infekten oder trockener Mundatmung; Geschmackstests prüfen neben der Zunge auch die feine Funktion der beteiligten Hirnnerven.',
      uni: 'Bei einseitiger Hypoglossusparese weicht die herausgestreckte Zunge zur gelähmten Seite ab; ein Verlust des Geschmacks der vorderen 2/3 weist auf eine Läsion der Chorda tympani / N. facialis hin.'
    }
  },

  // === CARDIOVASCULAR & RESPIRATORY ===
  herz: {
    structureDetail: {
      grundschule: 'Vier Räume (zwei kleine Vorhöfe oben, zwei kräftige Kammern unten), vier Einbahn-Klappen und eine feste Trennwand in der Mitte – umgeben von einer dünnen Schutzhaut.',
      matura: 'Dreischichtige Wand: Endokard (innen), kräftiges Myokard (links ~3× dicker als rechts) und Epikard/Perikard. Das bindegewebige Herzskelett verankert alle vier Klappen und isoliert Vorhöfe elektrisch von Kammern.',
      uni: 'Quergestreiftes Herzmuskelgewebe mit Glanzstreifen (Gap Junctions/Connexin 43, Desmosomen) als funktionelles Synzytium. Koronare Eigenversorgung (LCA: LAD/RCX; RCA) erfolgt überwiegend in der Diastole.'
    },
    clinicalContext: {
      grundschule: 'Regelmäßiges Toben, Laufen und Spielen trainiert deinen Herzmuskel – dann schlägt er in Ruhe schön ruhig und kräftig!',
      matura: 'Ein Herzinfarkt entsteht, wenn ein Herzkranzgefäß verstopft und dahinterliegendes Myokard keinen Sauerstoff mehr erhält. Im EKG zeigen sich ST-Strecken-Veränderungen.',
      uni: 'Leitsymptom akutes Koronarsyndrom (ACS): retrosternaler Druckschmerz mit Ausstrahlung in linken Arm/Kiefer; Diagnostik via 12-Kanal-EKG und hochsensitivem Troponin.'
    }
  },
  arterien: {
    structureDetail: {
      grundschule: 'Dicke, elastische Schläuche wie ein stabiler Gartenschlauch – sie dehnen sich bei jedem Herzschlag kurz aus und federn das Blut weiter!',
      matura: 'Dreischichtige Gefäßwand: Tunica intima (Endothel), dicke Tunica media (glatte Muskulatur & elastische Fasern) und Tunica externa (Adventitia). Große Arterien sind elastisch, kleinere muskulär.',
      uni: 'Aorta & herznahe Arterien (elastischer Typ: Windkesseleffekt) wandeln diskontinuierlichen Auswurf in kontinuierlichen Fluss um. Arteriolen (muskulärer Typ) steuern maßgeblich den totalen peripheren Widerstand (TPR).'
    },
    clinicalContext: {
      grundschule: 'Am Handgelenk oder Hals kannst du mit zwei Fingern den sanften Herz-Takt als Puls in einer Arterie spüren!',
      matura: 'Dauerhaft hoher Blutdruck (Hypertonie) und Fett-/Kalkablagerungen (Arteriosklerose) machen Arterien steif und eng.',
      uni: 'Endotheliale NO-Freisetzung reguliert vasodilatorisch den Tonus (Schubspannung). Aneurysmen der Bauchaorta (> 5–5,5 cm) bergen ein hohes Rupturrisiko.'
    }
  },
  venen: {
    structureDetail: {
      grundschule: 'Dünnere, biegsame Rückleitungen mit kleinen Klappen-Türchen innen drin, damit das Blut aus den Beinen nicht wieder nach unten fällt!',
      matura: 'Weite Gefäße mit dünnerer Tunica media als Arterien und Taschenklappen (Valvulae venosae) in Extremitäten. Als Kapazitätsgefäße fassen sie ~70 % des gesamten Blutvolumens.',
      uni: 'Niederdrucksystem mit tiefen (Begleitvenen der Arterien → Muskel-Arterien-Pumpe) und oberflächlichen Venen (V. saphena magna/parva), verbunden über Perforansvenen.'
    },
    clinicalContext: {
      grundschule: 'Beim Sitzen hilft kurzes Fuß-Wippen sofort: Deine Wadenmuskeln pumpen das Blut wie eine kleine Handpumpe nach oben zum Herzen!',
      matura: 'Schließen Venenklappen nicht mehr dicht, entstehen Krampfadern (Varizen). Langes unbewegtes Sitzen erhöht das Risiko für tiefe Beinvenenthrombosen (TVT).',
      uni: 'Virchow-Trias der Thrombose: Stase, Endothelschaden, Hyperkoagulabilität. Eine abgelöste TVT kann eine lebensbedrohliche Lungenembolie auslösen.'
    }
  },
  kapillaren: {
    structureDetail: {
      grundschule: 'So hauchdünn, dass die roten Blutkörperchen nur noch einzeln hintereinander durchpassen – ideal zum Abgeben von Sauerstoff und Futter!',
      matura: 'Bestehen nur aus einer einzigen Endothelzellschicht und einer dünnen Basalmembran (Durchmesser ~5–10 µm). Drei Bautypen: kontinuierlich (Muskel/Hirn), fenestriert (Niere/Darm), sinusoid (Leber/Milz).',
      uni: 'Flüssigkeitsaustausch folgt der Starling-Gleichung: Netto-Filtration = Kf · [(Pc − Pi) − σ(πc − πi)]. Arteriolarer Schenkel filtriert meist, venöser Schenkel + Lymphgefäße resorbieren.'
    },
    clinicalContext: {
      grundschule: 'Wenn dir beim Rennen warm wird, öffnen sich tausende winzige Haut-Kapillaren – deine Wangen werden rosig und geben Hitze ab!',
      matura: 'Ein zu niedriger Eiweißgehalt im Blut oder hoher Venendruck presst mehr Wasser aus den Kapillaren ins Gewebe → es entstehen Schwellungen (Ödeme).',
      uni: 'Klinische Rekapillarisierungszeit (Nagelbett < 2 s) bewertet die Mikrozirkulation bei Schockzuständen und Kreislaufzentralisation.'
    }
  },
  rachen: {
    structureDetail: {
      grundschule: 'Ein weicher Muskelschlauch hinten im Hals, der wie eine kleine Verkehrs-Kreuzung Nase, Mund, Luft- und Speiseröhre verbindet.',
      matura: 'Drei Etagen: Nasopharynx (Luft, Tubenmündung), Oropharynx (Luft & Nahrung) und Hypopharynx (Übergang in Larynx/Ösophagus). Umgeben vom schützenden Waldeyerschen Rachenring (Mandeln).',
      uni: 'Dachziegelartig angeordnete Mm. constrictores pharyngis (sup., med., inf.) und Levatores; Plexus pharyngeus (IX, X). Epithelwechsel von Flimmerepithel (Epipharynx) zu Plattenepithel (Meso-/Hypopharynx).'
    },
    clinicalContext: {
      grundschule: 'Wenn dein Hals beim Erkälten kratzt, arbeiten die Mandeln im Rachen gerade auf Hochtouren gegen Erreger!',
      matura: 'Ruhiges Kauen ohne Gleichzeitig-Lachen schützt vor dem Verschlucken, weil der Schluckreflex Atmung und Essen sauber trennt.',
      uni: 'Das Killian-Dreieck an der dorsalen Hypopharynxwand ist Prädilektionsstelle für Zenker-Divertikel. Bei vergrößerter Tonsilla pharyngea (Adenoide) droht chronische Mundatmung & Paukenerguss.'
    }
  },
  kehlkopf: {
    structureDetail: {
      grundschule: 'Ein kleiner Knorpel-Kasten vorne am Hals mit zwei feinen Stimmbändern, die wie Gitarrensaiten schwingen, wenn Luft vorbeizieht.',
      matura: 'Knorpelgerüst aus Schildknorpel (Adamsapfel), Ringknorpel, Stellknorpeln (Aryknorpel) und elastischem Kehldeckel (Epiglottis). Dazwischen spannen sich die Stimmlippen (Plicae vocales).',
      uni: 'Stimmritze (Glottis) mit mehrschichtig unverhorntem Plattenepithel; fast alle inneren Kehlkopfmuskeln werden vom N. laryngeus recurrens (X) innerviert (Ausnahme: M. cricothyroideus ← R. externus n. laryngei sup.).'
    },
    clinicalContext: {
      grundschule: 'Wenn du heiser bist, sind die Stimmlippen leicht geschwollen – dann hilft viel trinken und leise sprechen (nicht flüstern!).',
      matura: 'In der Pubertät wächst der Kehlkopf besonders bei Jungen deutlich, die Stimmlippen werden länger und die Stimme tiefer (Stimmbruch).',
      uni: 'Bei Schilddrüsen-OPs ist der N. laryngeus recurrens gefährdet (einseitige Parese → Heiserkeit, beidseitige → akute Inspirationsnot durch Paramedianstellung).'
    }
  },
  luftroehre: {
    structureDetail: {
      grundschule: 'Ein biegsames Rohr mit kleinen C-förmigen Knorpel-Spangen wie ein Staubsaugerschlauch – damit es beim Bücken nicht zuknickt!',
      matura: 'Ca. 10–12 cm lang mit 16–20 hyalinen Knorpelspangen vorne/seitlich und einer muskulären Hinterwand (Paries membranaceus). Innen kleidet sie Flimmerepithel mit Becherzellen aus.',
      uni: 'Bifurcatio tracheae (Carina) auf Höhe Th4/Th5. Mukoziliäre Clearance befördert Schleim mit ~1 cm/min nach oral. Der rechte Hauptbronchus ist weiter, kürzer und steiler als der linke.'
    },
    clinicalContext: {
      grundschule: 'Staub und Rauch verkleben die feinen Flimmerhärchen – saubere Luft hilft ihnen, die Lunge jeden Tag sauber zu fegen!',
      matura: 'Weil der rechte Hauptbronchus steiler abfällt, landen versehentlich eingeatmete Fremdkörper (Aspiration) viel häufiger im rechten Lungenflügel.',
      uni: 'Die Trachea dient bei Notfällen (Tracheotomie/Koniotomie) als chirurgischer Atemweg. Chronisches Rauchen führt zur plattenepithelialen Metaplasie mit Verlust der Kinozilien.'
    }
  },
  lunge: {
    structureDetail: {
      grundschule: 'Rechts drei weiche Lappen, links zwei (damit dein Herz gemütlich Platz hat!). Innen hängen Millionen winziger Luftbläschen wie Trauben an Ästen.',
      matura: 'Umgeben von zwei dünnen Pleurablättern (Lungen- & Rippenfell) mit gleitendem Unterdruck-Spalt. Konduktive Zone (Bronchien) geht in die respiratorische Zone (300–500 Mio. Alveolen, ~100 m²) über.',
      uni: 'Pulmo dexter (10 Segmente) & sinister (8–9 Segmente). Blut-Luft-Schranke (~0,5 µm): Surfactant → Typ-I-Pneumozyt → gemeinsame Basalmembran → Kapillarendothel. Typ-II-Pneumozyten bilden Surfactant.'
    },
    clinicalContext: {
      grundschule: 'Tief durch die Nase einatmen und langsam ausatmen füllt deine ganze Lunge mit frischem Sauerstoff und beruhigt sofort!',
      matura: 'Beim Pneumothorax dringt Luft in den Pleuraspalt ein – der Unterdruck geht verloren und der Lungenflügel fällt zusammen.',
      uni: 'Euler-Liljestrand-Reflex (hypoxische Vasokonstriktion) drosselt die Perfusion schlecht ventilierter Areale. Bei COPD/Emphysem schwindet die Alveolarfläche und die elastische Rückstellkraft.'
    }
  },
  zwerchfell: {
    structureDetail: {
      grundschule: 'Eine breite, dünne Muskel-Kuppel wie ein umgedrehter Teller zwischen Brustkorb und Bauchraum!',
      matura: 'Zentrale Sehnenplatte (Centrum tendineum) umgeben von Muskelfasern, die an Rippen, Brustbein und Lendenwirbelsäule ansetzen. Drei große Durchtritte lassen Aorta, Speiseröhre und Hohlvene passieren.',
      uni: 'Doppelkuppel (rechts höher wegen Leber!). Innervation über N. phrenicus (C3–C5: „C3, 4, 5 keeps the diaphragm alive“). Öffnungen: Foramen v. cavae (Th8), Hiatus oesophageus (Th10), Hiatus aorticus (Th12).'
    },
    clinicalContext: {
      grundschule: 'Wenn dein Zwerchfell plötzlich kurz zuckt, entsteht ein lustiger Schluckauf – dabei klappt die Stimmritze hörbar zu!',
      matura: 'Die Bauchatmung über das Zwerchfell leistet rund 75 % der ruhigen Atemarbeit und ist besonders energiesparend.',
      uni: 'Einseitige Phrenikusparese zeigt im Röntgenbild einen Zwerchfellhochstand und paradoxe Atembewegung (Kienböck-Phänomen). Hiatushernien verlagern Magenanteile durch Th10.'
    }
  },

  // === DIGESTIVE & URINARY ===
  mundhoehle: {
    structureDetail: {
      grundschule: 'Eingang mit 20 Milchzähnen (Kind) oder bis zu 32 bleibenden Zähnen, weichem Gaumen hinten, Zunge unten und drei großen Speichel-Fabriken!',
      matura: 'Begrenzt von Lippen, Wangen, hartem/weichem Gaumen und Mundboden. Drei paarige große Speicheldrüsen (Parotis, Submandibularis, Sublingualis) produzieren täglich ~1–1,5 Liter Speichel.',
      uni: 'Mehrschichtig unverhorntes Plattenepithel; Parotis rein serös (α-Amylase, Lysozym, sIgA), Submandibularis seromukös (~70 % Ruhesekretion), Sublingualis mukoserös.'
    },
    clinicalContext: {
      grundschule: 'Zweimal täglich gründlich Zähneputzen schützt den harten Zahnschmelz vor Bakterien-Säure und Karies!',
      matura: 'Der Zahnschmelz ist die härteste Substanz des menschlichen Körpers – einmal zerstört, wächst er aber nicht mehr nach.',
      uni: 'Der Ductus parotideus (Stenon-Gang) mündet gegenüber dem oberen 2. Molaren. Mumps (Parotitis) schwillt schmerzhaft vor/unter dem Ohrläppchen an.'
    }
  },
  speiseroehre: {
    structureDetail: {
      grundschule: 'Ein etwa 25 cm langer, geschmeidiger Schlauch mit starker Muskelschicht außen und einer glitschigen Schutzhaut innen.',
      matura: 'Typischer 4-Schichten-Wandbau des GI-Traktes (Mukosa, Submukosa, Muskularis aus Ring-/Längsschicht, Adventitia). Oben quergestreifte, in der Mitte gemischte, unten glatte Muskulatur.',
      uni: 'Unverhorntes Plattenepithel trifft an der Z-Linie (Ora serrata) auf Magen-Zylinderepithel. Drei physiologische Engstellen (Ringknorpel, Aortenbogen/linker Hauptbronchus, Zwerchfell-Hiatus).'
    },
    clinicalContext: {
      grundschule: 'Langsam kauen und in Ruhe schlucken hilft der Speiseröhre, jeden Bissen angenehm und leicht nach unten zu schieben!',
      matura: 'Schließt der untere Muskelring nicht richtig, steigt saurer Magensaft hoch – das spürt man als brennendes Sodbrennen (Reflux).',
      uni: 'Chronische Refluxösophagitis birgt das Risiko eines Barrett-Ösophagus (intestinale Metaplasie → Adenokarzinom-Risiko). Ösophagusvarizen sind klassische portokavale Umgehungskreisläufe bei Zirrhose.'
    }
  },
  magen: {
    structureDetail: {
      grundschule: 'Ein kräftiger, J-förmiger Muskelsack mit tiefen Falten innen – die dehnen sich nach einer großen Mahlzeit einfach glatt auseinander!',
      matura: 'Abschnitte: Kardia (Eingang), Fundus (Kuppel), Korpus (Hauptteil), Antrum und Pylorus (Pförtner). Drei Muskelschichten (längs, ring, schräg) durchkneten den Brei besonders gründlich.',
      uni: 'Einschichtig hochprismatisches Epithel mit Magengrübchen (Foveolae gastricae). Drüsenzellen: Nebenzellen (Schleim/HCO₃⁻), Beleg-/Parietalzellen (HCl, Intrinsic Factor), Hauptzellen (Pepsinogen), G-/ECL-/D-Zellen.'
    },
    clinicalContext: {
      grundschule: 'Gut gekaut ist halb verdaut! Je kleiner das Essen im Mund wird, desto weniger anstrengend hat es dein Magen.',
      matura: 'Stress, manche Schmerzmittel (z. B. Ibuprofen) und das Bakterium Helicobacter pylori können die Schutzschleimhaut schwächen und Magengeschwüre auslösen.',
      uni: 'Protonenpumpenhemmer (PPI) blockieren kovalent die H⁺/K⁺-ATPase der Parietalzellen. Bei Typ-A-Autoimmungastritis droht Vitamin-B₁₂-Mangel (perniziöse Anämie).'
    }
  },
  leber: {
    structureDetail: {
      grundschule: 'Sieht aus wie ein großes glattes Keil-Kissen rechts oben unter den Rippen. Innen stecken Millionen winziger Sechseck-Räume („Läppchen“), die alles Blut sauber machen.',
      matura: 'Rechter und linker Hauptlappen (getrennt durch Lig. falciforme) und 8 funktionelle Segmente. Doppelte Blutversorgung: ~75 % nährstoffreich über die Pfortader, ~25 % sauerstoffreich über die Leberarterie.',
      uni: 'Sechseckige Leberläppchen (Glisson-Trias außen → Sinusoide → V. centralis innen) mit Disse-Raum, Kupffer-Makrophagen und Vitamin-A-speichernden Ito-Zellen. Zone 1–3 zeigen metabolische Zonierung.'
    },
    clinicalContext: {
      grundschule: 'Die Leber wächst sogar wieder nach, wenn ein Stück fehlt – trotzdem schützen wir sie vor Giftstoffen und Alkohol!',
      matura: 'Bei gestörtem Bilirubin-Abbau oder Gallenstau färben sich Augenweiß und Haut gelblich (Gelbsucht / Ikterus).',
      uni: 'Leberwerte spiegeln Zellschaden (ALT/AST), Cholestase (GGT/AP/Bilirubin) und Synthese (Albumin, Quick/INR). Portale Hypertension erzeugt Umgehungskreisläufe (Ösophagusvarizen, Aszites).'
    }
  },
  gallenblase: {
    structureDetail: {
      grundschule: 'Ein kleiner birnenförmiger grüner Beutel, der gemütlich direkt unter der großen Leber sitzt und dort die Galle aufhebt.',
      matura: 'Speichert bis zu ~50 ml Galle und dickt sie durch Wasserentzug auf das 5- bis 10-Fache ein. Der Ductus cysticus verbindet sie mit dem Hauptgallengang (Ductus choledochus).',
      uni: 'Faltenreiche Mukosa mit einschichtig hochprismatischem Epithel (ohne Muscularis mucosae), dünne glatte Muskelschicht. Topografische Orientierung im Calot-Dreieck (A. cystica!).'
    },
    clinicalContext: {
      grundschule: 'Wenn du etwas Fettiges isst, drückt die Gallenblase blitzschnell etwas Galle in den Darm – genau wie Spülmittel auf einer fettigen Pfanne!',
      matura: 'Kristallisiert Cholesterin oder Bilirubin in der eingedickten Galle aus, entstehen Gallensteine, die schmerzhafte Koliken auslösen können.',
      uni: 'Cholezystitis zeigt typisch ein positives Murphy-Zeichen (schmerzhafter Atemstopp bei Palpation unter dem rechten Rippenbogen). Nach Cholezystektomie übernimmt der Gallengang kontinuierliche Abgabe.'
    }
  },
  bauchspeicheldruese: {
    structureDetail: {
      grundschule: 'Eine flache, längliche Drüse quer hinter dem Magen – halb Verdauungshelfer-Fabrik und halb Blutzucker-Chef!',
      matura: 'Gliedert sich in Kopf (Caput), Körper (Corpus) und Schwanz (Cauda). Über 98 % bildet exokrines Drüsengewebe (Enzyme/Bikarbonat), ca. 1–2 % die endokrinen Langerhans-Inseln.',
      uni: 'Rein seröse Azini (Zymogene: Trypsinogen, Chymotrypsinogen, Lipase, α-Amylase), zentroazinäre Zellen (HCO₃⁻). Langerhans-Inseln: β-Zellen (Insulin), α-Zellen (Glukagon), δ-Zellen (Somatostatin).'
    },
    clinicalContext: {
      grundschule: 'Ohne das Hormon Insulin aus der Bauchspeicheldrüse kann der Zucker aus dem Essen nicht als Energie in deine Muskeln hinein!',
      matura: 'Bei Typ-1-Diabetes werden die insulinbildenden β-Zellen zerstört; bei Typ-2-Diabetes reagieren die Körperzellen unempfindlicher auf Insulin.',
      uni: 'Bei akuter Pankreatitis (häufig biliär oder alkoholisch) führt vorzeitige Trypsin-Aktivierung zur Selbstverdauung des Organs (Diagnostik: Lipase > 3× ULN, gürtelförmiger Oberbauchschmerz).'
    }
  },
  duenndarm: {
    structureDetail: {
      grundschule: 'Ein etwa 4–5 Meter langer gewundener Schlauch – innen bedeckt mit Millionen winziger Finger (Zotten), die wie ein flauschiger Teppich aussehen!',
      matura: 'Drei Abschnitte: Zwölffingerdarm (Duodenum), Leerdarm (Jejunum) und Krummdarm (Ileum). Dreifache Oberflächenvergrößerung (Kerckring-Falten × Zotten × Mikrovilli = ~30–40 m²).',
      uni: 'Enterozyten mit Bürstensaumenzymen, Becherzellen, Paneth-Zellen (Defensine). Brunner-Drüsen (HCO₃⁻/Schleim) im Duodenum; dichte Peyer-Plaques (MALT) im terminalen Ileum.'
    },
    clinicalContext: {
      grundschule: 'Fast alle guten Vitamine und die ganze Energie aus deinem Essen wandern genau hier im Dünndarm in deinen Körper!',
      matura: 'Bei Zöliakie schädigt Gluten die empfindlichen Darmzotten – die Aufnahmefläche schrumpft und es drohen Bauchschmerzen und Nährstoffmangel.',
      uni: 'Resektionen des terminalen Ileums unterbrechen den enterohepatischen Kreislauf der Gallensäuren (chologene Diarrhö) und die Intrinsic-Factor-abhängige Vitamin-B₁₂-Aufnahme.'
    }
  },
  dickdarm: {
    structureDetail: {
      grundschule: 'Umrahmt deinen Dünndarm wie ein dickes umgedrehtes U – mit weichen Ausbuchtungen und ganz vielen fleißigen Darmbakterien innen drin!',
      matura: 'Gliedert sich in Blinddarm (Caecum mit Appendix), aufsteigenden/queren/absteigenden Grimmdarm (Colon), Sigma und Mastdarm (Rektum). Drei Längsmuskelbänder (Tänien) formen die Haustren.',
      uni: 'Zottenfreies Epithel mit tiefen Krypten voller schleimbildender Becherzellen. Mikrobiom (~10¹³–10¹⁴ Keime) produziert kurzkettige Fettsäuren (Butyrat, Propionat, Acetat) und Vitamin K.'
    },
    clinicalContext: {
      grundschule: 'Vollkornbrot, Obst und Gemüse füttern deine lieben Darmbakterien und sorgen dafür, dass dein Bauch sich pudelwohl fühlt!',
      matura: 'Bei einer „Blinddarmentzündung“ (Appendizitis) entzündet sich der kleine Wurmfortsatz (Appendix vermiformis) rechts unten im Bauch.',
      uni: 'Kolonkarzinome entstehen meist über die Adenom-Karzinom-Sequenz – Vorsorge-Koloskopien entfernen Polypen frühzeitig. Chronisch-entzündliche Darmerkrankungen (Colitis ulcerosa vs. Morbus Crohn) betreffen häufig Colon/terminales Ileum.'
    }
  },
  nieren: {
    structureDetail: {
      grundschule: 'Zwei bohnenförmige Organe hinten im Rücken: außen die Rinde mit winzigen Sieben, innen kleine Pyramiden und ein Trichter für den Urin.',
      matura: 'Ca. 1 Mio. Nephrone pro Niere (Glomerulus + Bowman-Kapsel + proximaler Tubulus + Henle-Schleife + distaler Tubulus + Sammelrohr). Eingebettet in Schutzfett (Capsula adiposa).',
      uni: 'Blut-Harn-Schranke: fenestriertes Endothel → negativ geladene glomeruläre Basalmembran → Podozyten-Schlitzmembran (Nephrin). Juxtaglomerulärer Apparat (Macula densa + Renin-Zellen) regelt GFR & Blutdruck.'
    },
    clinicalContext: {
      grundschule: 'Genügend Wasser trinken macht deinen Nieren die Arbeit leicht – heller Urin zeigt dir, dass dein Körper gut versorgt ist!',
      matura: 'Nierensteine entstehen aus auskristallisierten Salzen im Nierenbecken und verursachen sehr starke kolikartige Flankenschmerzen beim Wandern durch den Harnleiter.',
      uni: 'eGFR (Kreatinin/Cystatin C) und Albuminurie dienen zur Stadieneinteilung chronischer Nierenerkrankungen (CKD). Renaler EPO-Mangel verursacht normozytäre Anämie.'
    }
  },
  harnleiter: {
    structureDetail: {
      grundschule: 'Zwei schmale, biegsame Muskel-Röhrchen, die den fertigen Urin sanft von den Nieren hinab in die Blase schicken.',
      matura: 'Ca. 25–30 cm lange retroperitoneale Muskelschläuche mit Urothel-Auskleidung und drei physiologischen Engstellen (Nierenbeckenabgang, Gefäßkreuzung, Blaseneintritt).',
      uni: 'Schräger intramuraler Durchtritt durch die Blasenwand bildet einen passiven Ventilmechanismus gegen vesikoureteralen Reflux. Peristaltische Wellen (~3–5/min) befördern Harn unabhängig von der Schwerkraft.'
    },
    clinicalContext: {
      grundschule: 'Die kleinen Wellen in den Harnleitern sorgen dafür, dass Urin sogar im Liegen beim Schlafen sicher in der Blase landet!',
      matura: 'Nierensteine bleiben bevorzugt an einer der drei natürlichen Engstellen des Harnleiters stecken.',
      uni: 'Intraoperative Vorsicht: Der Ureter kreuzt im kleinen Becken unter der A. uterina („water under the bridge“) bzw. unter dem Ductus deferens.'
    }
  },
  harnblase: {
    structureDetail: {
      grundschule: 'Ein elastischer, dehnbarer Muskel-Ballon tief vorne im Becken – mit einer cleveren faltigen Innenschicht zum Mitwachsen.',
      matura: 'Urothel (Übergangsepithel mit Deckzellen/Umbrella cells gegen Harnrückdiffusion) und kräftige glatte Muskulatur (M. detrusor vesicae). Am Blasenboden liegt das glatte Trigonum vesicae.',
      uni: 'Parasympathikus (S2–S4, M₃) kontrahiert den Detrusor zur Miktion; Sympathikus (Th11–L2, β₃/α₁) unterstützt die Füllung. Willkürliche Kontrolle über M. sphincter urethrae externus (N. pudendus).'
    },
    clinicalContext: {
      grundschule: 'Ab etwa einem Glas Urin meldet sich deine Blase freundlich beim Gehirn – dann hast du noch genug Zeit für die Toilette!',
      matura: 'Blasenentzündungen (Zystitis) treten bei Frauen häufiger auf, weil die weibliche Harnröhre mit ca. 3–4 cm deutlich kürzer ist als die männliche (~20 cm).',
      uni: 'Benigne Prostatahyperplasie (BPH) führt beim Mann zur subvesikalen Obstruktion mit Restharnbildung, Nykturie und erhöhter Infektneigung.'
    }
  }
};
