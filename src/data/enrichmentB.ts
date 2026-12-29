import type { OrganEnrichment } from './enrichmentA';

/**
 * Rich Feinbau & Struktur, Klinischer & Alltagsbezug, and sequential process steps
 * for Musculoskeletal, Endocrine, Immune, Skin & Reproductive organs.
 */
export const ENRICHMENT_B: Record<string, OrganEnrichment> = {
  // === MUSCULOSKELETAL ===
  schaedel: {
    structureDetail: {
      grundschule: '22 Knochen passen wie ein superstarkes 3D-Puzzle zusammen – nur dein Unterkiefer darf sich beim Kauen und Lachen frei bewegen!',
      matura: 'Sandwich-Aufbau der Schädeldecke: feste äußere und innere Kompaktplatte (Tabula externa/interna) mit leichter, blutgefäßreicher Schwammschicht (Diploe) dazwischen.',
      uni: 'Neurocranium (Os frontale, parietale, temporale, occipitale, sphenoidale, ethmoidale) und Viscerocranium (Maxilla, Mandibula, Os zygomaticum, nasale, palatinum, vomer, concha inf., lacrimale). Suturen und pneumatisierte Sinus.'
    },
    clinicalContext: {
      grundschule: 'Auf dem Fahrrad oder Roller schützt dich ein guter Helm zusätzlich zu deinem Schädelknochen vor harten Stößen!',
      matura: 'Kräftige Knochenpfeiler leiten hohe Kaukräfte ab; ein Schlag auf die dünne Schläfenregion ist besonders gefährlich.',
      uni: 'Am Pterion verläuft innen die A. meningea media — ihre Ruptur erzeugt ein arterielles Epiduralhämatom (CT: bikonvexe Linsenform, freies Intervall!).'
    }
  },
  wirbelsaeule: {
    structureDetail: {
      grundschule: '33–34 kleine Knochen-Ringe übereinander mit 23 elastischen Kissen (Bandscheiben) dazwischen – zusammen bilden sie eine federnde S-Form.',
      matura: 'Jeder typische Wirbel besitzt Körper (Corpus), Bogen (Arcus), Dorn- und Querfortsätze sowie Facettengelenke. Bandscheiben bestehen aus Faserring (Anulus fibrosus) und Gallertkern (Nucleus pulposus).',
      uni: 'Doppel-S-Kurve: Zervikallordose, Thorakalkyphose, Lumballordose, Sakralkyphose. Stabilisiert durch Ligg. longitudinale ant./post., Lig. flavum (elastisch), inter-/supraspinale Bänder.'
    },
    clinicalContext: {
      grundschule: 'Bewegung macht deine Bandscheiben fit! Beim Rennen und Hüpfen saugen sie frische Nährstoffe auf wie ein kleiner Schwamm.',
      matura: 'Langes Sitzen in gekrümmter Haltung belastet die Lendenbandscheiben (besonders L4/L5 und L5/S1) deutlich stärker als aufrechtes Stehen.',
      uni: 'Dorsolaterale Bandscheibenprolapse komprimieren typischerweise die nächsttiefere Nervenwurzel (z. B. L4/L5 → L5-Wurzel: Großzehenheber-Schwäche, Dermatom medialer Fußrücken).'
    }
  },
  brustkorb: {
    structureDetail: {
      grundschule: 'Hinten die Brustwirbel, rundherum 12 gebogene Rippenpaare und vorne das flache Brustbein – dazwischen sitzen Muskeln, die beim Atmen mitziehen.',
      matura: 'Rippen 1–7 (echte Rippen) setzen direkt über hyalinen Knorpel am Sternum an; 8–10 bilden den Rippenbogen; 11–12 enden frei in der Bauchwand.',
      uni: 'Apertura thoracis superior/inferior; Sulcus costae am Unterrand jeder Rippe führt das VAN-Bündel (Vene, Arterie, Nerv). Angulus sterni (Louis-Winkel) markiert exakt die 2. Rippe (Höhe Th4/Th5).'
    },
    clinicalContext: {
      grundschule: 'Die flexiblen Rippen schützen dein Herz und deine Lunge und machen sich bei jedem tiefen Atemzug ein Stückchen weiter!',
      matura: 'Rippenprellungen oder -brüche schmerzen besonders beim tiefen Einatmen, Husten oder Lachen, weil der Brustkorb sich ständig bewegt.',
      uni: 'Pleurapunktionen und Thoraxdrainagen erfolgen streng am Rippenoberrand (Safe Triangle, 4./5. ICR), um das VAN-Gefäß-Nerven-Bündel am Unterrand zu schonen.'
    }
  },
  'arme-haende': {
    structureDetail: {
      grundschule: 'Vom großen Oberarmknochen über Elle und Speiche bis zu den 27 kleinen Knochen in jeder Hand – verbunden mit vielen schlanken Sehnen.',
      matura: 'Schultergürtel (Clavicula, Scapula) + Oberarm (Humerus) + Unterarm (Radius daumenseitig, Ulna kleinfingerseitig) + 8 Handwurzel-, 5 Mittelhand- und 14 Fingerknochen.',
      uni: 'Kugelgelenk der Schulter (Labrum glenoidale + Rotatorenmanschette), Dreh-Scharnier-Ellbogen, Radiokarpalgelenk und Daumensattelgelenk (CMC I). Karpaltunnel leitet 9 Beugesehnen und den N. medianus.'
    },
    clinicalContext: {
      grundschule: 'Deine Hände können ganz fein schreiben, malen und sogar knoten – weil dein Daumen jedem anderen Finger entgegenstehen kann!',
      matura: 'Schlüsselbeinbrüche (Clavicula) und distale Speichenbrüche (Radiusfraktur) gehören zu den häufigsten Knochenbrüchen beim Abfangen eines Sturzes.',
      uni: 'Kahnbeinfrakturen (Os scaphoideum, Tabatière-Druckschmerz) heilen wegen retrograder Blutversorgung schlechter; distale Radiusfraktur loco typico (Colles vs. Smith).'
    }
  },
  becken: {
    structureDetail: {
      grundschule: 'Zwei stabile Hüftknochen-Schüsseln und hinten das dreieckige Kreuzbein – zusammen halten sie deinen ganzen Oberkörper sicher im Gleichgewicht.',
      matura: 'Das Hüftbein (Os coxae) verschmilzt aus Darmbein (Os ilium), Sitzbein (Os ischii) und Schambein (Os pubis) in der Hüftpfanne (Acetabulum). Unten schließt der Beckenboden muskulär ab.',
      uni: 'Beckenring (ISG + Symphysis pubica) überträgt Rumpflast auf die Femurköpfe. Weibliches Becken weist weiteren Beckeneingang und stumpfen Angulus subpubicus (> 90°) auf.'
    },
    clinicalContext: {
      grundschule: 'Auf deinen beiden kräftigen Sitzbeinhöckern balancierst du deinen Rücken ganz automatisch, wenn du auf einem Stuhl sitzt!',
      matura: 'Ein kräftiger Beckenboden stützt Blase, Darm und Gebärmutter und hält sie beim Lachen, Husten oder Springen sicher an ihrem Platz.',
      uni: 'Der Beckenkamm (Crista iliaca) dient als häufigster Punktionsort für Knochenmarkbiopsien und als Landmarke der Tuffier-Linie (L4) bei Lumbalpunktionen.'
    }
  },
  'beine-fuesse': {
    structureDetail: {
      grundschule: 'Oben der riesige Oberschenkelknochen, vorne die Kniescheibe, dann Schien- und Wadenbein und unten 26 kleine Fußknochen als federnde Brücke!',
      matura: 'Femur (längster Knochen), Patella (größtes Sesambein), Tibia (~90 % Lasttragung), Fibula (Außenknöchel), 7 Fußwurzel-, 5 Mittelfuß- und 14 Zehenknochen.',
      uni: 'Art. genus mit Menisken und Kreuzbändern; OSG (Malleolengabel: Art. talocruralis) und USG (Inversion/Eversion). Längs-/Quergewölbe passiv (Plantaraponeurose) und aktiv verspannt.'
    },
    clinicalContext: {
      grundschule: 'Barfuß laufen über Sand oder Wiese trainiert die kleinen Muskeln in deinem Fußgewölbe wunderbar!',
      matura: 'Umknicken am Sprunggelenk überdehnt oder reißt häufig das vordere Außenband; im Knie schmerzen Meniskus- oder Kreuzbandverletzungen bei Drehbewegungen.',
      uni: 'Die klassische „Unhappy Triad“ kombiniert Ruptur von vorderem Kreuzband (LCA), Innenband (MCL) und Innenmeniskus bei Valgus-Außenrotationstrauma.'
    }
  },
  gelenke: {
    structureDetail: {
      grundschule: 'Zwei glatte Knochenenden mit weißem Knorpel-Polster dazwischen – umschlossen von einer dichten Kapsel voller glitschiger Gelenkschmiere!',
      matura: 'Aufbau eines echten Gelenks (Diarthrose): Gelenkkopf/-pfanne mit hyalinem Knorpel, Gelenkspalt mit Synovialflüssigkeit, zweischichtige Kapsel (Membrana fibrosa & synovialis) und Bänder.',
      uni: 'Hyaliner Gelenkknorpel ist gefäß- und nervenfrei (Kollagen II, Aggrecan-Wasserbindung); Ernährung erfolgt per Diffusion durch Wechselbelastung. Synovialzellen produzieren Hyaluronsäure und Lubricin.'
    },
    clinicalContext: {
      grundschule: 'Bewegung schmiert deine Gelenke wie ein kleiner Tropfen Fahrradöl – so bleiben Knie, Hüfte und Schulter lange geschmeidig!',
      matura: 'Verschleißt der Knorpel über Jahre (Arthrose), reiben Knochenflächen aufeinander und schmerzen bei Belastung. Bewegungsmangel beschleunigt den Abbau.',
      uni: 'Abgrenzung: Arthrose (degenerativ, Belastungs-/Anlaufschmerz, Osteophyten) vs. rheumatoide Arthritis (autoimmun, symmetrische Morgensteifigkeit > 30 min, Pannus).'
    }
  },
  skelettmuskulatur: {
    structureDetail: {
      grundschule: 'Wie ein riesiges Bündel aus tausenden winzigen roten Fäden – wenn das Gehirn „Zieh!“ sagt, schieben sich die Fäden blitzschnell ineinander!',
      matura: 'Hierarchischer Bau: Muskel (Epimysium) → Faszikel (Perimysium) → Muskelfaser (Endomysium) → Myofibrille → Sarkomere aus Aktin und Myosin.',
      uni: 'Quergestreiftes Synzytium mit T-Tubuli, sarkoplasmatischem Retikulum (DHPR/RyR1), Titin und Querbrückenzyklus (ATP-abhängige Myosinköpfchen-Bindung nach Ca²⁺-Troponin-C-Interaktion).'
    },
    clinicalContext: {
      grundschule: 'Nach ungewohntem Rennen oder Klettern spürst du manchmal Muskelkater – danach baut sich der Muskel noch ein Stückchen stärker wieder auf!',
      matura: 'Typ-I-Fasern (langsam, rot, ausdauernd) dominieren in Haltemuskeln; Typ-II-Fasern (schnell, hell, kraftvoll) ermöglichen Sprints und Sprünge.',
      uni: 'Bei Muskelschaden steigt die Kreatinkinase (CK) im Serum stark an. Myasthenia gravis ist eine Autoimmunblockade der postsynaptischen nikotinischen ACh-Rezeptoren.'
    }
  },

  // === ENDOCRINE, IMMUNE, SKIN & REPRODUCTIVE ===
  'hypothalamus-hypophyse': {
    structureDetail: {
      grundschule: 'Zwei winzige Chef-Zentralen direkt mitten unter deinem Gehirn – kaum größer als eine kleine Erbse, aber sie steuern fast alle Hormondrüsen im Körper!',
      matura: 'Der Hypothalamus (Zwischenhirn) hängt über den Hypophysenstiel an der zweigeteilten Hypophyse (Vorderlappen = Adenohypophyse; Hinterlappen = Neurohypophyse).',
      uni: 'Hypothalamo-hypophysäres Portalsystem leitet Releasing-/Inhibiting-Hormone (TRH, CRH, GnRH, GHRH, Somatostatin, Dopamin) zur Adenohypophyse; Oxytocin/ADH gelangen axonal in die Neurohypophyse.'
    },
    clinicalContext: {
      grundschule: 'Die beiden sorgen auch dafür, dass du abends müde wirst, richtig wächst und durstig bist, wenn du zu wenig getrunken hast!',
      matura: 'Hormonachsen arbeiten wie ein Thermostat mit negativer Rückkopplung: Ist genug Hormon im Blut, bremsen Hypothalamus und Hypophyse automatisch ab.',
      uni: 'Hypophysenadenome können einerseits hormonaktiv sein (z. B. Prolaktinom → Galaktorrhö/Amenorrhö) und andererseits mechanisch das Chiasma opticum komprimieren.'
    }
  },
  schilddruese: {
    structureDetail: {
      grundschule: 'Zwei kleine weiche Flügel rechts und links neben der Luftröhre, in der Mitte durch eine schmale Brücke verbunden – wie ein kleiner Schmetterling!',
      matura: 'Besteht aus tausenden Follikeln (gefüllt mit Kolloid/Thyreoglobulin) für T₃ und T₄ sowie dazwischenliegenden C-Zellen für Calcitonin. Auf der Rückseite liegen die vier Nebenschilddrüsen (Parathormon).',
      uni: 'Jodid-Aufnahme über Na⁺/I⁻-Symporter (NIS), Oxidation & Kopplung durch Thyreoperoxidase (TPO). T₄ (Prohormon, längere HWZ) wird peripher durch Deiodasen zu aktivem T₃ umgewandelt.'
    },
    clinicalContext: {
      grundschule: 'Damit dein kleiner Schmetterling gut arbeiten kann, braucht er winzige Mengen Jod aus Fisch oder Jodsalz!',
      matura: 'Überfunktion (Hyperthyreose) beschleunigt Puls, Wärmegefühl und Stoffwechsel; Unterfunktion (Hypothyreose) macht müde, fröstelig und langsam.',
      uni: 'Morbus Basedow (TRAK-stimulierend) und Hashimoto-Thyreoiditis (TPO-AK) sind häufige Autoimmunthyreopathien; Verlaufskontrolle erfolgt primär über TSH.'
    }
  },
  nebennieren: {
    structureDetail: {
      grundschule: 'Zwei kleine gelbliche Hütchen oben auf den Nieren – außen liegt die Rinde für Alltags-Energie, innen der Kern für blitzschnelles Adrenalin!',
      matura: 'Drei Rindenzonen (GFR: Zona glomerulosa → Aldosteron, fasciculata → Cortisol, reticularis → Androgene) umschließen das rötliche Nebennierenmark (Adrenalin & Noradrenalin).',
      uni: 'Rinde mesodermalen Ursprungs (Steroidsynthese aus Cholesterin); Mark neuroektodermal (chromaffine Zellen als modifiziertes Sympathikusganglion). PNMT wird lokal durch Cortisol induziert.'
    },
    clinicalContext: {
      grundschule: 'Wenn du dich erschreckst oder vor Aufregung klopfst, spritzt das Nebennierenmark in einer Sekunde Adrenalin ins Blut!',
      matura: 'Cortisol folgt einem klaren Tagesrhythmus (morgens hoch zum Wachwerden, abends niedrig zum Einschlafen) und dämpft überschießende Entzündungen.',
      uni: 'Morbus Addison (Nebennierenrindeninsuffizienz) verursacht Schwäche, Hypotonie und Hyperpigmentierung (ACTH/MSH↑); ein Phäochromozytom führt zu anfallsartigen Blutdruckkrisen.'
    }
  },
  knochenmark: {
    structureDetail: {
      grundschule: 'Tief im schwammigen Inneren großer Knochen liegt das rote Knochenmark – deine fleißige Blutfabrik für rote, weiße und kleine Klebe-Zellen!',
      matura: 'Rotes Mark (hämatopoetisch aktiv, im Erwachsenenalter v. a. Becken, Brustbein, Rippen, Wirbel, proximale Femura/Humeri) vs. gelbes Fettmark in den Röhrenknochen-Schäften.',
      uni: 'CD34⁺-hämatopoetische Stammzellnische zwischen Sinusoiden mit Retikulumzellen, Osteoblasten und Wachstumsfaktoren (EPO, TPO, G-CSF). Megakaryozyten schnüren Thrombozyten in Sinusoide ab.'
    },
    clinicalContext: {
      grundschule: 'Jede einzelne Sekunde stellt dein Knochenmark Millionen frischer Blutzellen her, damit du nie ohne Sauerstoff oder Abwehr dastehst!',
      matura: 'Aus derselben Stammzell-Familie entstehen Erythrozyten, Thrombozyten, Granulozyten, Makrophagen sowie B- und T-Lymphozyten.',
      uni: 'Knochenmarkpunktionen (meist Crista iliaca posterior superior) sichern die Diagnostik bei Leukämien, aplastischer Anämie oder unklarer Zytopenie.'
    }
  },
  thymus: {
    structureDetail: {
      grundschule: 'Zwei weiche, rosa Läppchen direkt hinter dem oberen Brustbein – bei Kindern noch richtig groß, bei Erwachsenen ganz klein und unauffällig.',
      matura: 'Eingeteilt in viele Läppchen mit dichter Rinde (Corte: junge T-Zellen) und hellerem Mark (Medulla: reifere T-Zellen & Hassall-Körperchen).',
      uni: 'Blut-Thymus-Schranke in der Rinde verhindert vorzeitigen Antigenkontakt. Medulläre Thymusepithelzellen (mTECs) präsentieren über AIRE körpereigene Antigene zur negativen Selektion.'
    },
    clinicalContext: {
      grundschule: 'Hier prüfen kluge Helferzellen jede junge T-Zelle, damit sie später nur echte Eindringlinge und niemals deinen eigenen Körper angreift!',
      matura: 'Ab der Pubertät bildet sich der Thymus physiologisch zu Fettgewebe zurück (Involution) – dein aufgebautes T-Zell-Repertoire bleibt trotzdem lebenslang erhalten.',
      uni: 'Versagt die zentrale Toleranzselektion (z. B. AIRE-Defekt) drohen schwere Autoimmunsyndrome; Thymome sind häufig assoziiert mit Myasthenia gravis.'
    }
  },
  milz: {
    structureDetail: {
      grundschule: 'Ein dunkelrotes, weiches Kissen links oben unter den Rippen – innen wie ein feiner Schwamm voller Blut und vieler Abwehr-Zentren.',
      matura: 'Feste Bindegewebskapsel und zwei Gewebearten: rote Pulpa (~80 %, Blutfilterung & Abbau alter Erythrozyten) und weiße Pulpa (~20 %, T- & B-Zell-Immunzonen).',
      uni: 'Periarterioläre lymphatische Scheiden (PALS: T-Zellen) und Primär-/Sekundärfollikel (B-Zellen) umgeben die Zentralarterien. Offener/geschlossener Kreislauf in der roten Pulpa (Sinusstränge).'
    },
    clinicalContext: {
      grundschule: 'Weil die Milz so voll mit Blut ist, schützen deine linken Rippen sie ganz besonders sorgfältig!',
      matura: 'Nach einem Milzverlust (Splenektomie) übernehmen Leber und Lymphknoten viele Aufgaben – aber Impfungen gegen bekapselte Bakterien werden besonders wichtig.',
      uni: 'Erhöhtes Risiko für fulminante OPSI (overwhelming post-splenectomy infection) durch Pneumokokken, Meningokokken und H. influenzae; nach Sturz droht zweizeitige Milzruptur!'
    }
  },
  lymphknoten: {
    structureDetail: {
      grundschule: 'Kleine bohnenförmige Filterstationen entlang der Lymphbahnen – besonders viele sitzen am Hals, in den Achselhöhlen und in der Leiste!',
      matura: 'Mehrere zuführende Gefäße (Vasa afferentia) leiten Lymphe in den Randsinus → Rinde (B-Zell-Follikel) → Parakortex (T-Zellen) → Mark → ein abführendes Gefäß (Vas efferens).',
      uni: 'Subkapsuläre Makrophagen fangen Antigene rasch ab. Hochendotheliale Venolen (HEV) im Parakortex ermöglichen den Eintritt naiver Lymphozyten aus dem Blut via L-Selektin/CCR7.'
    },
    clinicalContext: {
      grundschule: 'Wenn du Halsschmerzen hast, kannst du manchmal kleine weiche Kügelchen unter dem Kiefer tasten – das sind deine fleißig arbeitenden Lymphknoten!',
      matura: 'Schmerzhafte, weiche Schwellungen sprechen meist für eine normale Infektabwehr; harte, schmerzlose, länger bestehende Knoten sollten ärztlich abgeklärt werden.',
      uni: 'Wächterlymphknoten (Sentinel Node) und regionäre Lymphabflusswege sind zentral für das Tumorstaging (TNM-Klassifikation).'
    }
  },
  haut: {
    structureDetail: {
      grundschule: 'Drei Stockwerke wie ein wetterfester Mantel: außen die feste Oberhaut, in der Mitte die gefäßreiche Lederhaut mit Fühlern, unten das weiche gelbe Fettpolster!',
      matura: 'Epidermis (verhorntes Plattenepithel, ~4 Wochen Erneuerung), Dermis (Kollagen/Elastin, Gefäße, Drüsen, Haarfollikel, Rezeptoren) und Subkutis (Fettläppchen, Isolierung).',
      uni: 'Epidermisschichten: Str. basale, spinosum, granulosum, (lucidum), corneum. Vier Mechanorezeptoren (Merkel SA-I, Meissner RA-I, Ruffini SA-II, Vater-Pacini RA-II) + AV-Anastomosen.'
    },
    clinicalContext: {
      grundschule: 'Sonnencreme und Schatten schützen deine Haut vor UV-Strahlen – trotzdem schenkt ihr sanftes Tageslicht wichtiges Vitamin D!',
      matura: 'Die Haut regelt deine Körpertemperatur präzise durch Schwitzen (Verdunstungskälte) und Weiten bzw. Verengen feiner Hautgefäße.',
      uni: 'Verbrennungstiefen reichen von Grad I (Erythem) über IIa/IIb (Blasenbildung) bis III (Nekrose, schmerzlos!). Die ABCDE-Regel dient der Melanom-Früherkennung.'
    }
  },
  'fortpflanzung-w': {
    structureDetail: {
      grundschule: 'Zwei kleine Eierstöcke, zwei zarte Eileiter wie feine Ärmchen und in der Mitte die starke, birnenförmige Gebärmutter.',
      matura: 'Ovarien (Eizellreifung & Hormone), Tubae uterinae (Infundibulum/Fimbrien, Ampulla, Isthmus), Uterus (Endometrium, dreischichtiges Myometrium, Cervix) und elastische Vagina.',
      uni: 'Follikulogenese in der Ovarialrinde; Zwei-Zell-Theorie (Theka interna LH → Androgene; Granulosa FSH/Aromatase → E₂). Endometrium gegliedert in Stratum basale und hormonabhängiges Stratum functionale.'
    },
    clinicalContext: {
      grundschule: 'Etwa einmal im Monat bereitet sich die Gebärmutter sanft darauf vor, ein kleines Baby zu beherbergen.',
      matura: 'Regelmäßige Zyklusbeobachtung und Vorsorgeuntersuchungen helfen, Hormonstörungen, Endometriose oder Veränderungen am Gebärmutterhals früh zu erkennen.',
      uni: 'HPV-Impfung & Pap-Screening schützen vor Zervixkarzinom an der Transformationszone. Eine Tubargravidität (Eileiterschwangerschaft) ist ein akut lebensbedrohlicher Notfall.'
    }
  },
  'fortpflanzung-m': {
    structureDetail: {
      grundschule: 'Zwei Hoden gut gekühlt außen im Hautsäckchen, darauf die Nebenhoden, zwei lange Samenleiter sowie Prostata und Bläschendrüse unter der Blase.',
      matura: 'Hoden (Samenkanälchen + Leydig-Zellen), Nebenhoden (Speicher/Reifung), Samenleiter (Ductus deferens), Bläschendrüse (~65 % Ejakulat), Prostata (~30 %) und gemeinsame Harnröhre.',
      uni: 'Tubuli seminiferi mit Sertoli-Zellen (Tight Junctions = Blut-Hoden-Schranke) und interstitiellen Leydig-Zellen. Plexus pampiniformis kühlt die A. testicularis im Gegenstrom auf ~34–35 °C.'
    },
    clinicalContext: {
      grundschule: 'Die Hoden liegen extra außerhalb des warmen Bauchraums, weil gesunde Samenzellen es etwa 2 Grad kühler mögen!',
      matura: 'Ab dem mittleren Erwachsenenalter vergrößert sich die Prostata häufig gutartig (BPH) und drückt auf die durchziehende Harnröhre.',
      uni: 'BPH betrifft meist die periurethrale Transitionszone, das Prostatakarzinom bevorzugt die periphere Zone (DRU/PSA-Vorsorge). Ein Hodenhochstand erhöht das Entartungsrisiko.'
    }
  },
  'immunsystem-abwehr': {
    structureDetail: {
      grundschule: 'Ein großes Team aus mobilen Fresszellen, klugen Helferzellen, zielgenauen Killerzellen und Millionen kleiner Y-förmiger Antikörper im ganzen Körper!',
      matura: 'Zwei verzahnte Ebenen: angeborene Sofortabwehr (Haut/Schleimhaut, Komplement, Neutrophile, Makrophagen, NK-Zellen, Interferone) und erworbene spezifische Abwehr (B- & T-Lymphozyten, Antikörper, Gedächtniszellen).',
      uni: 'Mustererkennung über Oberflächen-TLRs (TLR2/4/5 für bakterielle PAMPs) vs. endosomale/zytosolische Sensoren (TLR3/7/8/9, RIG-I, MDA5, cGAS-STING für virale Nukleinsäuren). MHC-I (intrazellulär → CD8⁺) vs. MHC-II (extrazellulär → CD4⁺).'
    },
    clinicalContext: {
      grundschule: 'Impfungen trainieren dein Immunsystem schon im Voraus wie ein sicheres Übungsspiel – dann besiegt es echte Erreger blitzschnell!',
      matura: 'Antibiotika bekämpfen gezielt Bakterien und wirken gegen Viren überhaupt nicht – deshalb ist die genaue Unterscheidung beider Infektionswege medizinisch entscheidend.',
      uni: 'Typisches Infektionslabor: bakteriell (CRP/Procalcitonin stark↑, Neutrophilie mit Linksverschiebung); viral (CRP moderat, Lymphozytose, Interferon-Signatur). Sepsis erfordert sofortige fokussierte Diagnostik und Therapie.'
    }
  }
};
