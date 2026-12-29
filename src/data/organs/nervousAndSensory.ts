import type { OrganData } from '../../types/anatomy';

export const NERVOUS_AND_SENSORY_ORGANS: OrganData[] = [
  {
    id: 'grosshirn',
    name: 'Großhirn',
    latinName: 'Cerebrum (Telencephalon)',
    everydayName: 'Denk- & Schaltzentrale',
    systemId: 'nervensystem',
    region: 'kopf-hals',
    hotspot: { x: 180, y: 42 },
    animationId: 'synapse',
    metrics: [
      { label: 'Masse', value: 'ca. 1.200 g' },
      { label: 'Neuronen', value: '~16 Mrd. (Rinde)' },
      { label: 'Energieanteil', value: '~20 % des O₂' }
    ],
    relatedIds: ['kleinhirn', 'hirnstamm', 'rueckenmark', 'auge', 'ohr'],
    levels: {
      grundschule: {
        tagline: 'Der Chef deines Körpers fürs Denken, Fühlen, Sprechen und Erinnern.',
        summary:
          'Das Großhirn ist der größte Teil deines Gehirns. Es sieht ein bisschen aus wie eine große Walnuss mit vielen Falten. Damit kannst du rechnen, lachen, Musik mögen, Geschichten erfinden und deinen Freunden zuwinken.',
        howItWorks:
          'Deine Sinne schicken dem Großhirn ständig Nachrichten. Dort werden sie blitzschnell geprüft und das Großhirn entscheidet, was du tun möchtest – zum Beispiel nach einem Ball greifen oder laut „Hallo!“ rufen.',
        keyProcesses: [
          { title: 'Nachrichten sortieren', description: 'Bilder, Töne und Gerüche kommen in eigenen Zimmern im Großhirn an.' },
          { title: 'Bewegung planen', description: 'Wenn du laufen oder malen willst, startet der Befehl ganz oben im Kopf.' },
          { title: 'Erinnern & Lernen', description: 'Alles, was du übst, baut kleine Trampelpfade zwischen den Gehirnzellen.' }
        ],
        facts: [
          'Deine rechte Gehirnhälfte steuert die linke Hand – und die linke steuert die rechte!',
          'Durch die vielen Falten passt eine riesige Fläche in deinen kleinen Schädel.',
          'Im Schlaf räumt dein Großhirn auf und merkt sich, was du tagsüber gelernt hast.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Obwohl dein Gehirn nur so schwer ist wie eine große Tüte Milch, braucht es fast ein Fünftel deiner gesamten Energie!',
        vocabulary: [
          { term: 'Gehirnhälfte', explanation: 'Das Großhirn besteht aus einer linken und einer rechten Seite.' },
          { term: 'Falten', explanation: 'Schaffen ganz viel Platz für kluge Gehirnzellen.' }
        ],
        quiz: {
          question: 'Welche Gehirnhälfte steuert deine linke Hand?',
          options: ['Die linke Hälfte', 'Die rechte Hälfte', 'Beide nur im Schlaf', 'Keine von beiden'],
          correctIndex: 1,
          explanation: 'Die Nervenbahnen kreuzen sich unterwegs – deshalb steuert die rechte Großhirnhälfte deine linke Körperseite!'
        }
      },
      matura: {
        tagline: 'Zentrum für Bewusstsein, Kognition, Sprache, Gedächtnis und bewusste Motorik.',
        summary:
          'Das Großhirn besteht aus zwei Hemisphären, die über den Balken (Corpus callosum) verbunden sind. Die gefaltete Großhirnrinde (Cortex cerebri) gliedert sich in Stirn-, Scheitel-, Schläfen- und Hinterhauptslappen mit jeweils spezialisierten Rindenfeldern.',
        howItWorks:
          'Sensorische Areale empfangen Reize von Sinnesorganen, Assoziationsfelder verknüpfen sie mit Erinnerungen und Emotionen, und der motorische Cortex sendet Willkürbefehle über die Pyramidenbahn an die Skelettmuskulatur.',
        keyProcesses: [
          { title: 'Lappengliederung', description: 'Frontallappen (Planung/Motorik), Parietallappen (Tasten), Temporallappen (Hören/Sprache), Okzipitallappen (Sehen).' },
          { title: 'Synaptische Plastizität', description: 'Durch wiederholte Aktivierung verstärken sich Synapsen – Grundlage von Lernen und Langzeitgedächtnis.' },
          { title: 'Lateralisierung', description: 'Sprachzentren (Broca/Wernicke) liegen meist in der linken Hemisphäre, räumliche Verarbeitung oft rechts.' }
        ],
        facts: [
          'Ausgebreitet hätte die Großhirnrinde eine Fläche von rund 0,24 m² – etwa so groß wie ein kleines Tischset.',
          'Die graue Substanz außen enthält die Zellkörper, die weiße Substanz innen die myelinisierten Nervenfasern.',
          'Der Hippocampus im Schläfenlappen überträgt Inhalte vom Kurz- ins Langzeitgedächtnis.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Merke die funktionelle Trennung: Gyrus praecentralis = primär motorischer Cortex; Gyrus postcentralis = primär somatosensorischer Cortex.',
        vocabulary: [
          { term: 'Corpus callosum', explanation: 'Der Balken aus Nervenfasern, der beide Hemisphären verbindet.' },
          { term: 'Gyrus / Sulcus', explanation: 'Hirnwindungen und Furchen zur Oberflächenvergrößerung.' },
          { term: 'Broca-Areal', explanation: 'Motorisches Sprachzentrum im Frontallappen.' }
        ],
        quiz: {
          question: 'Welcher Lappen der Großhirnrinde verarbeitet primär die visuellen Signale des Auges?',
          options: ['Frontallappen (Stirnlappen)', 'Parietallappen (Scheitellappen)', 'Temporallappen (Schläfenlappen)', 'Okzipitallappen (Hinterhauptslappen)'],
          correctIndex: 3,
          explanation: 'Die primäre Sehrinde liegt im Okzipitallappen am hinteren Pol des Großhirns.'
        }
      },
      uni: {
        tagline: 'Telencephalon mit sechsschichtigem Isocortex, subkortikalen Basalganglien und limbischem System.',
        summary:
          'Das Telencephalon bildet die phylogenetisch jüngste Struktur des ZNS. Der Neocortex (Isocortex) gliedert sich cytoarchitektonisch in sechs Laminae (I–VI) nach Brodmann-Arealen. Projektions-, Assoziations- und Kommissurenfasern bilden die Capsula interna und das Corpus callosum.',
        howItWorks:
          'Die pyramidale Ausgangsschicht (Lamina V) projiziert über den Tractus corticospinalis zu α-Motoneuronen. Thalamokortikale Afferenzen terminieren primär in Lamina IV. Exekutive Schleifen laufen über Basalganglien (Striatum, Pallidum) und Thalamus zurück zum präfrontalen Cortex.',
        keyProcesses: [
          { title: 'Kortikale Schichtung', description: 'Lamina I (Molekularschicht), II/III (Assoziation), IV (thalamischer Eingang), V (Betz-Riesenpyramidenzellen), VI (kortikothalamisch).' },
          { title: 'Langzeitpotenzierung (LTP)', description: 'Glutamaterge NMDA-Rezeptor-Aktivierung induziert Ca²⁺-Einstrom und AMPA-Rezeptor-Einbau im Hippocampus.' },
          { title: 'Limbische Verschaltung', description: 'Amygdala, Hippocampus, Gyrus cinguli und Corpus mamillare steuern Affekt, Gedächtniskonsolidierung und Homöostase.' }
        ],
        facts: [
          'Zirka 80 % der kortikalen Neuronen sind exzitatorische Pyramidenzellen (Glutamat), ~20 % inhibitorische Interneuronen (GABA).',
          'Die Blutversorgung erfolgt über die Aa. cerebri anterior, media und posterior (Circulus arteriosus cerebri / Willisii).',
          'Die Blut-Hirn-Schranke wird durch Endothel-Tight-Junctions, Basalmembran und Astrozytenendfüße gebildet.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein Infarkt der A. cerebri media führt typischerweise zu kontralateraler brachiofazial betonter Hemiparese und (linksseitig) zu Broca- oder Wernicke-Aphasie.',
        vocabulary: [
          { term: 'Isocortex / Allocortex', explanation: 'Sechsschichtiger Neocortex vs. phylogenetisch ältere drei- bis vierschichtige Rinde.' },
          { term: 'Capsula interna', explanation: 'Weißer Fasertrakt zwischen Thalamus und Linsenkern mit hoher Dichte motorischer/sensibler Bahnen.' },
          { term: 'Tractus corticospinalis', explanation: 'Wichtigste Willkürmotorik-Bahn; 80–85 % kreuzen in der Decussatio pyramidum.' }
        ],
        quiz: {
          question: 'Aus welcher Schicht des Isocortex entspringen die Fasern des Tractus corticospinalis?',
          options: ['Lamina II (äußere Körnerschicht)', 'Lamina IV (innere Körnerschicht)', 'Lamina V (innere Pyramidenschicht)', 'Lamina VI (multiforme Schicht)'],
          correctIndex: 2,
          explanation: 'In Lamina V sitzen die großen Pyramidenzellen (im M1-Cortex die Betz-Riesenpyramidenzellen), deren Axone in den Hirnstamm und das Rückenmark projizieren.'
        }
      }
    }
  },
  {
    id: 'kleinhirn',
    name: 'Kleinhirn',
    latinName: 'Cerebellum',
    everydayName: 'Gleichgewichts- & Bewegungsprofi',
    systemId: 'nervensystem',
    region: 'kopf-hals',
    hotspot: { x: 196, y: 69 },
    animationId: 'synapse',
    metrics: [
      { label: 'Masse', value: 'ca. 135 g' },
      { label: 'Neuronen', value: '~69 Mrd.!' },
      { label: 'Aufgabe', value: 'Feinmotorik' }
    ],
    relatedIds: ['grosshirn', 'hirnstamm', 'ohr', 'skelettmuskulatur'],
    levels: {
      grundschule: {
        tagline: 'Sorgt dafür, dass du nicht stolperst und Bewegungen ganz geschmeidig klappen.',
        summary:
          'Das Kleinhirn sitzt ganz hinten unten im Kopf. Wenn du Fahrrad fährst, balancierst oder eine Tasse zum Mund führst, passt dein Kleinhirn auf, dass nichts wackelt oder umkippt.',
        howItWorks:
          'Es schaut gleichzeitig, was das Großhirn vorhat und was deine Muskeln und Ohren melden. Wenn etwas ein bisschen schiefgeht, korrigiert es blitzschnell.',
        keyProcesses: [
          { title: 'Gleichgewicht halten', description: 'Es arbeitet eng mit dem Gleichgewichtsorgan im Ohr zusammen.' },
          { title: 'Übung macht Meister', description: 'Schnürsenkel binden oder Jonglieren speichert das Kleinhirn als Routine ab.' },
          { title: 'Weiche Bewegungen', description: 'Es bremst Bewegungen genau im richtigen Moment ab.' }
        ],
        facts: [
          'Obwohl das Kleinhirn viel kleiner ist als das Großhirn, stecken darin die meisten Nervenzellen deines ganzen Körpers!',
          'Auf Englisch nennt man den Schnitt durch das Kleinhirn „Lebensbaum“, weil er aussieht wie feine Äste.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Wenn du ein Instrument lernst oder Dribbeln übst, trainierst du vor allem dein Kleinhirn!',
        vocabulary: [
          { term: 'Gleichgewicht', explanation: 'Dass du gerade stehen, gehen und springen kannst.' },
          { term: 'Koordination', explanation: 'Alle Muskeln arbeiten genau im richtigen Takt zusammen.' }
        ],
        quiz: {
          question: 'Wofür ist das Kleinhirn besonders wichtig?',
          options: ['Essen verdauen', 'Gleichgewicht und geschmeidige Bewegungen', 'Blut pumpen', 'Zähne bilden'],
          correctIndex: 1,
          explanation: 'Ohne Kleinhirn wären Bewegungen wackelig und du könntest kaum balancieren.'
        }
      },
      matura: {
        tagline: 'Koordinationszentrum für Gleichgewicht, Muskeltonus und motorisches Lernen.',
        summary:
          'Das Kleinhirn liegt in der hinteren Schädelgrube unterhalb des Hinterhauptslappens. Es vergleicht Bewegungspläne aus dem Großhirn ständig mit sensorischen Ist-Werten aus Muskeln, Gelenken und dem Vestibularorgan.',
        howItWorks:
          'Über die drei Kleinhirnstiele tauscht es Signale mit Großhirn, Hirnstamm und Rückenmark aus. Bei Abweichungen zwischen Soll- und Ist-Bewegung sendet es sofort Korrektursignale.',
        keyProcesses: [
          { title: 'Soll-Ist-Abgleich', description: 'Minimiert Fehler bei Geschwindigkeit, Kraft und Zielgenauigkeit.' },
          { title: 'Motorisches Lernen', description: 'Automatisiert komplexe Bewegungsabläufe wie Tippen, Spielen oder Schwimmen.' },
          { title: 'Haltungs- & Tonusregulation', description: 'Stabilisiert den Rumpf und verhindert Überschießen von Bewegungen.' }
        ],
        facts: [
          'Alkohol beeinträchtigt das Kleinhirn sehr schnell – daher die unsichere Sprache und der schwankende Gang.',
          'Das Kleinhirn arbeitet im Gegensatz zum Großhirn ipsilateral (gleiche Körperseite).'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Das Kleinhirn löst keine bewussten Bewegungen selbst aus, sondern moduliert und verfeinert Bewegungsbefehle des motorischen Cortex.',
        vocabulary: [
          { term: 'Ipsilateral', explanation: 'Auf derselben Körperseite wirksam (rechts steuert rechts).' },
          { term: 'Arbor vitae', explanation: 'Typische baumartige Markstruktur im Längsschnitt des Kleinhirns.' }
        ],
        quiz: {
          question: 'Welche Aussage über das Kleinhirn stimmt?',
          options: ['Es steuert ausschließlich die Atmung', 'Es enthält die wenigsten Neuronen des ZNS', 'Es vergleicht Bewegungsplan und tatsächliche Ausführung', 'Es pumpt Liquor ins Blut'],
          correctIndex: 2,
          explanation: 'Durch diesen ständigen Soll-Ist-Vergleich korrigiert das Kleinhirn Bewegungen in Echtzeit.'
        }
      },
      uni: {
        tagline: 'Metencephale Integrationsstruktur aus Archi-, Paleo- und Neocerebellum mit Purkinje-Zell-Ausgang.',
        summary:
          'Das Cerebellum gliedert sich funktionell in Vestibulocerebellum (Gleichgewicht, Blickstabilisation), Spinocerebellum (Tonus, Rumpf-/Stützmotorik) und Pontocerebellum (Bewegungsplanung, Feinmotorik). Der Cortex cerebelli ist streng dreischichtig (Stratum moleculare, gangliosum, granulosum).',
        howItWorks:
          'Moosfasern aktivieren Körnerzellen → Parallelfasern erregen Purkinje-Zellen; Kletterfasern aus der unteren Olive liefern Fehlersignale und induzieren LTD an Parallelfaser-Purkinje-Synapsen. Purkinje-Zellen wirken über GABA inhibitorisch auf die tiefen Kleinhirnkerne (Nucl. dentatus, interpositus, fastigii).',
        keyProcesses: [
          { title: 'Dreischichtige Rinde', description: 'Stratum moleculare (Korb-/Sternzellen), Purkinje-Zellschicht (einziger kortikaler Ausgang), Körnerschicht (Körner-/Golgi-Zellen).' },
          { title: 'Kleinhirnstiele', description: 'Pedunculus cerebellaris superior (Efferenz), medius (pontine Afferenz), inferior (spino-/vestibulocerebelläre Afferenz).' },
          { title: 'Zerebelläre LTD', description: 'Gleichzeitige Aktivierung durch Parallel- und Kletterfasern schwächt die Synapsenstärke als Mechanismus motorischen Lernens.' }
        ],
        facts: [
          'Rund 70–80 % aller Neuronen des menschlichen Gehirns sind die winzigen Körnerzellen des Kleinhirns.',
          'Die Gefäßversorgung übernehmen SCA, AICA und PICA.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine Kleinhirnläsion führt zur ipsilateralen Ataxie, Intentionstremor, Dysdiadochokinese, skandierender Sprache und Nystagmus.',
        vocabulary: [
          { term: 'Purkinje-Zellen', explanation: 'Große GABAerge Neurone mit fächerförmigem Dendritenbaum; einziger Efferenzausgang der Rinde.' },
          { term: 'Ataxie', explanation: 'Störung der Bewegungskoordination bei intakter Muskelkraft.' },
          { term: 'Intentionstremor', explanation: 'Zunehmendes Zittern kurz vor Erreichen eines Bewegungsziels.' }
        ],
        quiz: {
          question: 'Welcher Neurotransmitter wird von Purkinje-Zellen auf die tiefen Kleinhirnkerne ausgeschüttet?',
          options: ['Glutamat (exzitatorisch)', 'GABA (inhibitorisch)', 'Acetylcholin (exzitatorisch)', 'Dopamin (modulatorisch)'],
          correctIndex: 1,
          explanation: 'Purkinje-Zellen sind inhibitorische GABAerge Neurone, die den Ausgang der tiefen Kleinhirnkerne präzise modulieren.'
        }
      }
    }
  },
  {
    id: 'hirnstamm',
    name: 'Hirnstamm',
    latinName: 'Truncus encephali',
    everydayName: 'Lebenswichtige Automatik-Zentrale',
    systemId: 'nervensystem',
    region: 'kopf-hals',
    hotspot: { x: 175, y: 78 },
    animationId: 'synapse',
    metrics: [
      { label: 'Abschnitte', value: '3 Teile' },
      { label: 'Hirnnerven', value: 'Kerne III–XII' },
      { label: 'Aktivität', value: '24/7 nonstop' }
    ],
    relatedIds: ['grosshirn', 'kleinhirn', 'rueckenmark', 'herz', 'lunge'],
    levels: {
      grundschule: {
        tagline: 'Der verlässliche Autopilot, der dich atmen und dein Herz schlagen lässt.',
        summary:
          'Der Hirnstamm verbindet das Gehirn mit dem Rückenmark. Er kümmert sich um Dinge, die du gar nicht selbst überlegen musst: atmen, schlucken, niesen und den Herzschlag.',
        howItWorks:
          'Auch wenn du tief schläfst, arbeitet der Hirnstamm ruhig weiter und passt auf, dass dein Körper alles bekommt, was er zum Leben braucht.',
        keyProcesses: [
          { title: 'Atmung steuern', description: 'Er sagt dem Zwerchfell jede Sekunde: „Jetzt einatmen, jetzt ausatmen!“' },
          { title: 'Schutzreflexe', description: 'Husten, Niesen und Blinzeln werden hier ganz schnell gestartet.' },
          { title: 'Brücke zum Körper', description: 'Alle Nervenkabel vom Gehirn nach unten müssen durch den Hirnstamm.' }
        ],
        facts: [
          'Du kannst nicht ewig die Luft anhalten – dein Hirnstamm zwingt dich irgendwann automatisch wieder zum Atmen!',
          'Auch Gähnen und Schluckauf werden im Hirnstamm mitgesteuert.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Während das Großhirn im Schlaf träumt, hält der Hirnstamm die ganze Nacht über Wache!',
        vocabulary: [
          { term: 'Autopilot', explanation: 'Funktionen, die völlig automatisch laufen, ohne dass du daran denkst.' },
          { term: 'Schutzreflex', explanation: 'Eine blitzschnelle Reaktion, die dich vor Staub oder Gefahren schützt.' }
        ],
        quiz: {
          question: 'Welche Aufgabe übernimmt der Hirnstamm rund um die Uhr?',
          options: ['Hausaufgaben lösen', 'Atmung und Herzschlag regeln', 'Haare färben', 'Muskeln im Bein dehnen'],
          correctIndex: 1,
          explanation: 'Der Hirnstamm steuert lebenswichtige Grundfunktionen wie Atmung, Kreislauf und Reflexe ganz automatisch.'
        }
      },
      matura: {
        tagline: 'Verbindung von Gehirn und Rückenmark mit den Zentren für Atmung, Kreislauf und Wachheit.',
        summary:
          'Der Hirnstamm besteht aus Mittelhirn (Mesencephalon), Brücke (Pons) und verlängertem Mark (Medulla oblongata). Hier liegen die vegetativen Steuerzentren sowie die Ursprungskerne der meisten Hirnnerven.',
        howItWorks:
          'Chemorezeptoren melden den CO₂-Gehalt des Blutes an das Atemzentrum der Medulla oblongata; Barorezeptoren liefern Blutdruckdaten an das Kreislaufzentrum. Zusätzlich durchziehen alle auf- und absteigenden Bahnen diesen Engpass.',
        keyProcesses: [
          { title: 'Atem- & Kreislaufzentrum', description: 'Kontrollieren Atemfrequenz, Herzfrequenz und Gefäßtonus in der Medulla oblongata.' },
          { title: 'Formatio reticularis', description: 'Ein neuronales Netzwerk zur Steuerung des Schlaf-Wach-Rhythmus und der Aufmerksamkeit.' },
          { title: 'Bahnkreuzung', description: 'In der Pyramidenkreuzung wechseln die meisten motorischen Fasern auf die Gegenseite.' }
        ],
        facts: [
          'Zehn der zwölf Hirnnervenpaare (III bis XII) entspringen direkt aus dem Hirnstamm.',
          'Bereits ein kleiner Schaden im Hirnstamm kann lebensgefährlich sein, da so viele Kerngebiete eng beieinanderliegen.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Der wichtigste Atemantrieb beim Gesunden ist der Anstieg des CO₂-Partialdrucks (und das Absinken des pH-Wertes) im Blut und Liquor.',
        vocabulary: [
          { term: 'Medulla oblongata', explanation: 'Verlängertes Mark; Sitz des Atem- und Kreislaufzentrums.' },
          { term: 'Formatio reticularis', explanation: 'Diffuses Neuronennetzwerk für Wachheit (ARAS) und Muskeltonus.' }
        ],
        quiz: {
          question: 'Welcher Teil des Hirnstamms liegt direkt über dem Rückenmark?',
          options: ['Mesencephalon (Mittelhirn)', 'Pons (Brücke)', 'Medulla oblongata (verlängertes Mark)', 'Hippocampus'],
          correctIndex: 2,
          explanation: 'Die Medulla oblongata bildet den kaudalsten Abschnitt des Hirnstamms und geht direkt ins Rückenmark über.'
        }
      },
      uni: {
        tagline: 'Mesencephalon, Pons und Medulla oblongata mit Hirnnervenkernen, ARAS und vitalen Regelzentren.',
        summary:
          'Der Truncus encephali beherbergt die somato- und viszeromotorischen sowie sensiblen Hirnnervenkerne (III–XII), das aufsteigende retikuläre Aktivierungssystem (ARAS), die Prä-Bötzinger-Komplex-Schrittmacherneuronen der Atmung sowie den Nucleus tractus solitarii (NTS) als primäre viszerosensible Umschaltstation.',
        howItWorks:
          'Im Mesencephalon liegen Substantia nigra (dopaminerge Projektion ins Striatum), Nucleus ruber und die Colliculi (Blick-/Hörreflexe). Im Pons erfolgt die kortikopontocerebelläre Umschaltung. Die Medulla integriert Barorezeptor-Reflexbögen (A. carotis sinus / IX & Aortenbogen / X → NTS → Nucleus ambiguus / RVLM).',
        keyProcesses: [
          { title: 'Prä-Bötzinger-Komplex', description: 'Inspiratorischer Rhythmusgenerator in der ventrolateralen Medulla, moduliert durch zentrale und periphere Chemorezeptoren.' },
          { title: 'Kreislaufregulation', description: 'RVLM steigert Sympathikotonus; Nucleus ambiguus liefert parasympathische Vagus-Efferenzen zum Herzen.' },
          { title: 'Lange Bahnen', description: 'Lemniscus medialis, Tractus spinothalamicus und Tractus corticospinalis verlaufen räumlich streng gegliedert.' }
        ],
        facts: [
          'Die Decussatio pyramidum liegt an der Grenze zwischen Medulla oblongata und Zervikalmark.',
          'Verletzungen führen häufig zu gekreuzten Hirnstammsyndromen (ipsilaterale Hirnnervenausfälle, kontralaterale Bahnläsion).'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein Ausfall der Substantia nigra pars compacta im Mesencephalon führt zum Dopaminmangel bei Morbus Parkinson (Rigor, Tremor, Akinese).',
        vocabulary: [
          { term: 'Nucleus tractus solitarii', explanation: 'Zentrale Schaltstelle für Baro-, Chemo- und Geschmacksafferenzen.' },
          { term: 'ARAS', explanation: 'Aufsteigendes retikuläres Aktivierungssystem; essentiell für Bewusstsein und Vigilanz.' },
          { term: 'Alternans-Syndrome', explanation: 'Klassische Hirnstamm-Syndrome mit ipsilateralem Hirnnerven- und kontralateralem Bahn-Ausfall.' }
        ],
        quiz: {
          question: 'Welcher Kern ist die zentrale Umschaltstation für Barorezeptor-Afferenzen aus dem Sinus caroticus?',
          options: ['Nucleus dentatus', 'Nucleus tractus solitarii', 'Nucleus ruber', 'Nucleus caudatus'],
          correctIndex: 1,
          explanation: 'Barorezeptor-Signale ziehen über N. glossopharyngeus (IX) und N. vagus (X) direkt zum Nucleus tractus solitarii (NTS) in der Medulla.'
        }
      }
    }
  },
  {
    id: 'rueckenmark',
    name: 'Rückenmark',
    latinName: 'Medulla spinalis',
    everydayName: 'Datenautobahn im Rücken',
    systemId: 'nervensystem',
    region: 'brustkorb',
    hotspot: { x: 180, y: 205 },
    animationId: 'synapse',
    metrics: [
      { label: 'Länge', value: 'ca. 45 cm' },
      { label: 'Dicke', value: '~1 cm (Finger)' },
      { label: 'Nervenpaare', value: '31 Paare' }
    ],
    relatedIds: ['grosshirn', 'hirnstamm', 'periphere-nerven', 'wirbelsaeule'],
    levels: {
      grundschule: {
        tagline: 'Das dicke Nervenkabel in deiner Wirbelsäule für schnelle Befehle und Reflexe.',
        summary:
          'Das Rückenmark ist ein weiches, geschütztes Kabel aus vielen Nerven. Es läuft mitten durch die Knochen deiner Wirbelsäule und verbindet dein Gehirn mit deinen Armen, Beinen und deinem Bauch.',
        howItWorks:
          'Manchmal reagiert es sogar noch schneller als dein Gehirn! Wenn du etwas Heißes berührst, zieht dein Rückenmark die Hand sofort weg, bevor das Gehirn „Aua!“ merkt.',
        keyProcesses: [
          { title: 'Nachrichten-Autobahn', description: 'Meldungen von den Füßen rasen über das Rückenmark rauf zum Gehirn.' },
          { title: 'Blitz-Reflexe', description: 'Bei Gefahr schickt es einen Notfall-Befehl direkt zurück zum Muskel.' },
          { title: 'Gut verpackt', description: 'Die harten Wirbelknochen und etwas Wasser schützen es wie ein Ritterpanzer.' }
        ],
        facts: [
          'Das Rückenmark hört schon auf Höhe der oberen Lendenwirbel auf – es reicht gar nicht bis ganz nach unten zum Po!',
          'Dein Knie-Reflex beim Arzt prüft, ob das Rückenmark blitzschnell arbeitet.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Ein Reflex braucht keinen Umweg über das Gehirn – das spart wertvolle Zeit und schützt dich vor Verletzungen!',
        vocabulary: [
          { term: 'Reflex', explanation: 'Eine blitzschnelle Bewegung, die ganz ohne Nachdenken passiert.' },
          { term: 'Wirbelkanal', explanation: 'Der schützende Tunnel mitten in der Wirbelsäule.' }
        ],
        quiz: {
          question: 'Wo ist das Rückenmark sicher geschützt?',
          options: ['Im Brustkorb', 'Im Inneren der Wirbelsäule', 'Im Oberschenkelknochen', 'Im Bauch'],
          correctIndex: 1,
          explanation: 'Die knöcherne Wirbelsäule bildet den schützenden Wirbelkanal für das empfindliche Rückenmark.'
        }
      },
      matura: {
        tagline: 'Leitungsbahn zwischen Gehirn und Peripherie sowie Eigenapparat für spinale Reflexe.',
        summary:
          'Im Querschnitt zeigt das Rückenmark innen eine schmetterlingsförmige graue Substanz (Zellkörper) und außen die weiße Substanz (auf- und absteigende Faserbahnen). Es endet beim Erwachsenen auf Höhe L1/L2 (Conus medullaris).',
        howItWorks:
          'Sensible Informationen treten über die Hinterwurzel (Dorsalwurzel) ein, motorische Befehle verlassen das Rückenmark über die Vorderwurzel (Ventralwurzel). Bei Eigenreflexen (z. B. Patellarsehnenreflex) wird direkt auf den eigenen Muskel umgeschaltet.',
        keyProcesses: [
          { title: 'Sensibler Eingang', description: 'Über das Spinalganglion und das Hinterhorn gelangen Reize wie Schmerz, Druck und Temperatur ins ZNS.' },
          { title: 'Motorischer Ausgang', description: 'Im Vorderhorn liegen die Motoneurone, deren Axone die Skelettmuskeln innervieren.' },
          { title: 'Monosynaptischer Reflexbogen', description: 'Rezeptor → afferentes Neuron → 1 Synapse im Rückenmark → efferentes Neuron → Muskel.' }
        ],
        facts: [
          'Zwischen den Wirbeln treten 31 Paar Spinalnerven aus (8 Hals-, 12 Brust-, 5 Lenden-, 5 Kreuzbein-, 1 Steißbeinpaar).',
          'Die Lumbalpunktion zur Gewinnung von Nervenwasser (Liquor) erfolgt sicher unterhalb von L2/L3.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Bell-Magendie-Regel: Hinterwurzel = sensibel (afferent), Vorderwurzel = motorisch (efferent).',
        vocabulary: [
          { term: 'Spinalnerv', explanation: 'Gemischter Nerv aus vereinigter Vorder- und Hinterwurzel.' },
          { term: 'Cauda equina', explanation: '„Pferdeschweif“ aus Nervenwurzeln unterhalb des Rückenmarksendes.' }
        ],
        quiz: {
          question: 'Über welche Struktur verlassen motorische Nervenfasern das Rückenmark?',
          options: ['Hinterwurzel (Radix posterior)', 'Vorderwurzel (Radix anterior)', 'Zentralkanal', 'Spinalganglion'],
          correctIndex: 1,
          explanation: 'Nach der Bell-Magendie-Regel verlaufen die efferenten motorischen Fasern durch die Vorderwurzel.'
        }
      },
      uni: {
        tagline: 'Segmentales ZNS-Organ mit Rexed-Laminae, Tractus-Gliederung und spinaler Reflexintegration.',
        summary:
          'Das Rückenmark zeigt eine somatotope Organisation in den Vorderhörnern (medial: Rumpf, lateral: Extremitäten) und Hinterhörnern (Rexed-Laminae I–X). Wichtige Tractus sind Hinterstrangbahn (Epikritik/Propriozeption), Vorderseitenstrang (Protopathik/Schmerz/Temperatur) sowie Pyramidenbahn.',
        howItWorks:
          'Muskelspindeln (Ia-Afferenzen) vermitteln den monosynaptischen Eigenreflex inkl. reziproker Hemmung der Antagonisten über Glyzin-Interneuronen. Schmerzreize (Aδ/C-Fasern) lösen polysynaptische Flexor- und gekreuzte Extensorreflexe aus.',
        keyProcesses: [
          { title: 'Hinterstrangbahn (Lemniscus)', description: 'Ipsilateraler Aufstieg, Kreuzung erst in der Medulla (Decussatio lemniscorum) für Vibration & feine Berührung.' },
          { title: 'Tractus spinothalamicus', description: 'Kreuzung innerhalb weniger Segmente in der Commissura alba anterior (Schmerz & Temperatur kontralateral).' },
          { title: 'Gate-Control-Mechanismen', description: 'Hemmende Interneuronen im Hinterhorn (Substantia gelatinosa) modulieren nozizeptive Transmission.' }
        ],
        facts: [
          'Zervikale und lumbale Intumeszenzen markieren die vermehrten Motoneuronen für Arme und Beine.',
          'Die Gefäßversorgung basiert auf einer unpaaren A. spinalis anterior und zwei Aa. spinales posteriores (inkl. A. radicularis magna / Adamkiewicz).'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein Brown-Séquard-Syndrom (Halbseitenläsion) erzeugt ipsilateral schlaffe/spastische Lähmung & Verlust der Tiefensensibilität, kontralateral ab 1–2 Segmenten darunter Verlust von Schmerz- und Temperaturgefühl.',
        vocabulary: [
          { term: 'Intumescentia', explanation: 'Spindelförmige Verdickung im Hals- und Lendenmark für Extremitäteninnervation.' },
          { term: 'Renshaw-Hemmung', explanation: 'Rekurrente negative Rückkopplung über Glyzin-Interneuronen an α-Motoneuronen.' },
          { term: 'Dermatom', explanation: 'Von einem einzelnen Spinalnerv sensibel innerviertes Hautareal.' }
        ],
        quiz: {
          question: 'Wo kreuzen die Fasern der Schmerz- und Temperaturempfindung (Tractus spinothalamicus)?',
          options: ['In der Decussatio pyramidum', 'Direkt im Rückenmark in der Commissura alba anterior', 'Erst im Thalamus', 'Gar nicht (ipsilateral)'],
          correctIndex: 1,
          explanation: 'Schmerz- und Temperaturfasern werden im Hinterhorn umgeschaltet und kreuzen bereits 1–2 Segmente darüber in der Commissura alba anterior.'
        }
      }
    }
  },
  {
    id: 'periphere-nerven',
    name: 'Periphere Nerven',
    latinName: 'Systema nervosum periphericum',
    everydayName: 'Feine Nervenkabel bis in die Zehen',
    systemId: 'nervensystem',
    region: 'arme-haende',
    hotspot: { x: 64, y: 318 },
    animationId: 'neuron',
    metrics: [
      { label: 'Spitzentempo', value: 'bis 120 m/s' },
      { label: 'Gesamtlänge', value: '~75 km Fasern' },
      { label: 'Dicke (Ischias)', value: 'bis 1,5 cm' }
    ],
    relatedIds: ['rueckenmark', 'skelettmuskulatur', 'haut', 'beine-fuesse'],
    levels: {
      grundschule: {
        tagline: 'Tausende dünne Stromkabel, die vom Rücken bis in die Fingerspitzen und Zehen reichen.',
        summary:
          'Vom Rückenmark aus verzweigen sich unzählige Nerven durch deinen ganzen Körper – fast wie Äste an einem Baum. So spürst du weiches Fell, warmes Wasser oder ein kleines Kitzeln am Fuß.',
        howItWorks:
          'Nerven schicken winzige elektrische Blitze hin und her. Einige tragen Befehle zu den Muskeln, andere melden Gefühle zurück ins Gehirn.',
        keyProcesses: [
          { title: 'Fühlen', description: 'Kitzeln, Wärme, Kälte und Schmerz werden über Nerven nach oben gemeldet.' },
          { title: 'Bewegen', description: 'Vom Kopf aus saust ein Startsignal durch den Arm bis in den Finger.' },
          { title: 'Schutz durch Pause', description: 'Wenn dein Fuß „einschläft“, war ein Nerv kurz eingeklemmt.' }
        ],
        facts: [
          'Der längste und dickste Nerv deines Körpers heißt Ischiasnerv – er reicht vom Po bis hinunter zum Fuß!',
          'Wenn du dich am Ellbogen stößt und es bis in den kleinen Finger kribbelt, hast du den „Musikantenknochen“-Nerv getroffen.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Deine schnellsten Nerven leiten Signale schneller als ein Rennauto auf der Autobahn – über 400 km/h!',
        vocabulary: [
          { term: 'Nervenimpuls', explanation: 'Ein winziges elektrisches Signal, das blitzschnell durch die Nervenzelle reist.' },
          { term: 'Kribbeln', explanation: 'Das lustige Gefühl, wenn ein kurz gequetschter Nerv wieder aufwacht.' }
        ],
        quiz: {
          question: 'Was passiert, wenn dein Bein beim Sitzen „einschläft“?',
          options: ['Der Knochen schrumpft', 'Ein Nerv wurde kurz zusammengedrückt', 'Die Muskeln lösen sich auf', 'Das Blut gefriert'],
          correctIndex: 1,
          explanation: 'Durch Druck werden Nervenfasern kurzzeitig gestört – sobald du aufstehst, starten sie wieder und es kribbelt.'
        }
      },
      matura: {
        tagline: 'Somatische und vegetative Leitungsbahnen außerhalb von Gehirn und Rückenmark.',
        summary:
          'Das periphere Nervensystem (PNS) umfasst alle Nerven außerhalb des ZNS, darunter die 12 Hirnnerven und 31 Spinalnerven. Funktionell unterscheidet man das willkürliche somatische System vom unwillkürlichen vegetativen System (Sympathikus & Parasympathikus).',
        howItWorks:
          'Reize werden in Form von Aktionspotentialen entlang von Axonen geleitet. Eine isolierende Myelinscheide (durch Schwann-Zellen) ermöglicht die schnelle saltatorische Erregungsleitung von Schnürring zu Schnürring.',
        keyProcesses: [
          { title: 'Saltatorische Leitung', description: 'Der Impuls „springt“ zwischen den Ranvier-Schnürringen und erreicht bis zu 120 m/s.' },
          { title: 'Sympathikus (Fight or Flight)', description: 'Steigert Herzschlag, Atmung und Muskel-Durchblutung bei Stress.' },
          { title: 'Parasympathikus (Rest and Digest)', description: 'Fördert Erholung, Verdauung und Energiespeicherung.' }
        ],
        facts: [
          'Anders als im ZNS können sich durchtrennte periphere Nerven unter günstigen Bedingungen langsam regenerieren (ca. 1 mm pro Tag).',
          'Die wichtigsten Armnerven (N. medianus, ulnaris, radialis) bilden ein Geflecht im Bereich der Achsel (Plexus brachialis).'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Myelinscheiden im PNS stammen von Schwann-Zellen (eine Zelle umwickelt 1 Axonabschnitt), im ZNS von Oligodendrozyten.',
        vocabulary: [
          { term: 'Myelinscheide', explanation: 'Fettreiche Isolationsschicht für hohe Leitungsgeschwindigkeit.' },
          { term: 'Ranvier-Schnürring', explanation: 'Unterbrechung der Myelinscheide mit hoher Dichte an Na⁺-Kanälen.' }
        ],
        quiz: {
          question: 'Welche Zellen bilden die Myelinscheide im peripheren Nervensystem?',
          options: ['Astrozyten', 'Oligodendrozyten', 'Schwann-Zellen', 'Mikroglia'],
          correctIndex: 2,
          explanation: 'Im PNS übernehmen Schwann-Zellen die Myelinisierung; Oligodendrozyten tun dies im ZNS.'
        }
      },
      uni: {
        tagline: 'Periphere Faserqualitäten (Aα–C), Plexusbildung und autonomes Nervensystem (Sympathikus/Parasympathikus/ENS).',
        summary:
          'Periphere Nerven sind von Endoneurium, Perineurium (Blut-Nerv-Schranke) und Epineurium umgeben. Die Fasereinteilung nach Erlanger/Gasser klassifiziert Dicke und Myelinisierung (Aα bis marklose C-Fasern). Das vegetative System wirkt antagonistisch und wird durch das enterische Nervensystem (ENS) ergänzt.',
        howItWorks:
          'An der motorischen Endplatte triggert Ca²⁺-Einstrom die Acetylcholin-Exozytose an nikotinischen ACh-Rezeptoren. Autonom nutzen präganglionäre Fasern ACh, postganglionäre Sympathikusfasern überwiegend Noradrenalin (Ausnahme: Schweißdrüsen cholinerg), Parasympathikusfasern ACh (muskarinisch).',
        keyProcesses: [
          { title: 'Faserklassifikation', description: 'Aα (70–120 m/s, Motorik/Ia), Aβ (Berührung), Aδ (schneller Schmerz), B (präganglionär), C (0,5–2 m/s, dumpfer Schmerz).' },
          { title: 'Waller-Degeneration & Regeneration', description: 'Nach Axotmese baut der distale Stumpf ab; Schwann-Zellen bilden Büngner-Bänder als Leitschiene.' },
          { title: 'Bindegewebshüllen', description: 'Endoneurium (Einzelfaser), Perineurium (Faszikel, Diffusionbarriere), Epineurium (Gesamtnerv).' }
        ],
        facts: [
          'Die Nervenleitgeschwindigkeit (NLG) unterscheidet demyelinisierende (verlangsamte NLG) von axonalen Neuropathien (reduzierte Amplitude).',
          'Die häufigste Engpassneuropathie ist das Karpaltunnelsyndrom (Kompression des N. medianus).'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine Schädigung des N. radialis in der Oberarmschaftspirale verursacht eine typische „Fallhand“ (Ausfall der Hand- und Fingerextensoren).',
        vocabulary: [
          { term: 'Perineurium', explanation: 'Faszikelhülle mit Tight Junctions als Blut-Nerv-Schranke.' },
          { term: 'Büngner-Bänder', explanation: 'Proliferierende Schwann-Zellen, die regenerierenden Axonen den Weg weisen.' },
          { term: 'Neuropraxie / Axonotmese', explanation: 'Schweregrade peripherer Nervenläsionen nach Seddon.' }
        ],
        quiz: {
          question: 'Welcher Neurotransmitter wird von den meisten postganglionären Sympathikusfasern an den Zielorganen ausgeschüttet?',
          options: ['Dopamin', 'Acetylcholin', 'Noradrenalin', 'Serotonin'],
          correctIndex: 2,
          explanation: 'Postganglionäre sympathische Fasern sind überwiegend adrenerg (Noradrenalin); eine Ausnahme bilden u. a. die ekkrinen Schweißdrüsen (ACh).'
        }
      }
    }
  },
  {
    id: 'auge',
    name: 'Auge',
    latinName: 'Oculus',
    everydayName: 'Kamera unseres Körpers',
    systemId: 'sinnesorgane',
    region: 'kopf-hals',
    hotspot: { x: 165, y: 61 },
    animationId: 'sensory',
    metrics: [
      { label: 'Durchmesser', value: 'ca. 2,4 cm' },
      { label: 'Stäbchen', value: '~120 Mio.' },
      { label: 'Zapfen', value: '~6 Mio.' }
    ],
    relatedIds: ['grosshirn', 'periphere-nerven', 'schaedel'],
    levels: {
      grundschule: {
        tagline: 'Fängt Licht ein und schickt bunte Bilder direkt in dein Gehirn.',
        summary:
          'Dein Auge funktioniert ein bisschen wie eine kluge Kamera. Vorne lässt ein kleines schwarzes Loch (die Pupille) genau die richtige Menge Licht hinein. Hinten entsteht ein Bild, das der Sehnerv sofort ans Gehirn funkt.',
        howItWorks:
          'Ist es sehr hell, zieht sich deine Pupille ganz klein zusammen. Im Dunkeln wird sie groß, um mehr Licht zu sammeln. Die Augenlinse stellt das Bild immer scharf – egal ob du ein Buch liest oder in den Himmel schaust.',
        keyProcesses: [
          { title: 'Licht reinlassen', description: 'Die bunte Regenbogenhaut (Iris) steuert, wie groß die Pupille ist.' },
          { title: 'Scharf stellen', description: 'Die Linse wird dicker für nahe Sachen und flacher für ferne Berge.' },
          { title: 'Farben sehen', description: 'Hinten im Auge sitzen Millionen winzige Lichtfänger für Hell, Dunkel und Farben.' }
        ],
        facts: [
          'Du blinzelst ungefähr 15-mal pro Minute, damit deine Augen nicht austrocknen.',
          'Eigentlich sieht dein Auge alles auf dem Kopf – erst dein Gehirn dreht die Welt wieder richtig herum!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Deine Augen können Millionen verschiedene Farbtöne unterscheiden – und trotzdem gibt es nur drei Arten von Farb-Fühlern (Rot, Grün, Blau)!',
        vocabulary: [
          { term: 'Pupille', explanation: 'Die dunkle Öffnung in der Mitte des Auges, durch die Licht fällt.' },
          { term: 'Iris', explanation: 'Die farbige Regenbogenhaut (braun, blau, grün oder grau).' }
        ],
        quiz: {
          question: 'Was passiert mit deiner Pupille, wenn du aus dem Dunklen in die helle Sonne gehst?',
          options: ['Sie wird viel größer', 'Sie wird kleiner', 'Sie verschwindet ganz', 'Sie ändert ihre Farbe zu Rot'],
          correctIndex: 1,
          explanation: 'Bei starkem Licht verkleinert die Iris die Pupille, damit deine empfindliche Netzhaut nicht geblendet wird.'
        }
      },
      matura: {
        tagline: 'Optisches Sinnesorgan mit verstellbarer Linse und Photorezeptoren in der Netzhaut.',
        summary:
          'Hornhaut, Kammerwasser, Linse und Glaskörper bündeln einfallende Lichtstrahlen auf der Netzhaut (Retina). Dort liegen Stäbchen für das Dämmerungssehen und drei Zapfentypen (Rot, Grün, Blau) für das Farbsehen.',
        howItWorks:
          'Die Naheinstellung (Akkommodation) erfolgt durch den Ziliarmuskel: Zieht er sich zusammen, entspannen sich die Zonulafasern und die elastische Linse kugelt sich ab (höhere Brechkraft).',
        keyProcesses: [
          { title: 'Akkommodation', description: 'Nahsicht: Ziliarmuskel kontrahiert → Linse stark gekrümmt. Fernsicht: Muskel entspannt → Linse flach.' },
          { title: 'Phototransduktion', description: 'Licht spaltet Rhodopsin/Opsin → Hyperpolarisation der Sinneszellen → Weiterleitung über Bipolar- und Ganglienzellen.' },
          { title: 'Fovea & Blinder Fleck', description: 'Fovea centralis = höchstes Auflösungsvermögen (nur Zapfen); Blinder Fleck = Austritt des Sehnervs (rezeptorfrei).' }
        ],
        facts: [
          'Rund zwei Drittel der gesamten Lichtbrechung leistet nicht die Linse, sondern die gewölbte Hornhaut (Cornea).',
          'Bei Kurzsichtigkeit (Myopie) ist der Augapfel oft zu lang – das Bild entsteht vor der Netzhaut.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Korrektur: Kurzsichtigkeit (Myopie) → Zerstreuungslinse (konkav, Minus-Dioptrien). Weitsichtigkeit (Hyperopie) → Sammellinse (konvex, Plus-Dioptrien).',
        vocabulary: [
          { term: 'Akkommodation', explanation: 'Anpassung der Linsenkrümmung an unterschiedliche Objektentfernungen.' },
          { term: 'Fovea centralis', explanation: 'Stelle des schärfsten Sehens im gelben Fleck (Macula lutea).' }
        ],
        quiz: {
          question: 'Welche Rezeptoren dominieren in der Fovea centralis für das schärfste Sehen?',
          options: ['Ausschließlich Stäbchen', 'Ausschließlich Zapfen', 'Hörsinneszellen', 'Thermorezeptoren'],
          correctIndex: 1,
          explanation: 'In der Fovea centralis sitzen dicht gepackt fast nur Zapfen, oft in 1:1-Verschaltung zu Ganglienzellen.'
        }
      },
      uni: {
        tagline: 'Dioptrischer Apparat (~59 dpt) und invers aufgebaute zehn-schichtige Retina mit cGMP-Kaskade.',
        summary:
          'Die Bulbuswand besteht aus Tunica fibrosa (Sclera/Cornea), Tunica vasculosa (Uvea: Iris, Corpus ciliare, Choroidea) und Tunica interna (Retina). Die inverse Retina zwingt Licht durch innere Schichten bis zu den äußeren Photorezeptor-Außensegmenten.',
        howItWorks:
          'Bei Dunkelheit hält hohes cGMP Na⁺/Ca²⁺-Kanäle offen (Dunkelstrom, Depolarisation, tonische Glutamatfreisetzung). Licht isomerisiert 11-cis-Retinal zu all-trans-Retinal → Transducin → PDE aktiviert → cGMP sinkt → Kanäle schließen → Hyperpolarisation.',
        keyProcesses: [
          { title: 'Brechkraftverteilung', description: 'Cornea ~43 dpt (Luft-Tränenfilm-Grenzfläche); Linse in Ruhe ~16–19 dpt (Akkommodationsbreite altersabhängig).' },
          { title: 'Laterale Inhibition', description: 'Horizontalzellen und Amakrinzellen verschärfen Kontraste (On-Center/Off-Center-Ganglienzellen).' },
          { title: 'Sehbahn', description: 'N. opticus → Chiasma opticum (nasale Fasern kreuzen) → Tractus opticus → CGL (Thalamus) → Radiatio optica → V1.' }
        ],
        facts: [
          'Das Kammerwasser wird vom Ziliarepithel produziert und fließt über das Trabekelwerk in den Schlemm-Kanal ab.',
          'Altersweitsichtigkeit (Presbyopie) entsteht durch Elastizitätsverlust des Linsenkerns.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein gestörter Kammerwasserabfluss erhöht den Augeninnendruck (Glaukom) und schädigt langfristig die Ganglienzellaxone am N. opticus.',
        vocabulary: [
          { term: 'Chiasma opticum', explanation: 'Sehnervenkreuzung; nasale Retinahälften (= temporales Gesichtsfeld) kreuzen.' },
          { term: 'Transducin', explanation: 'G-Protein der Photorezeptoren, das die cGMP-Phosphodiesterase aktiviert.' },
          { term: 'Bitemporale Hemianopsie', explanation: '„Scheuklappenblindheit“ bei Hypophysentumor mit Druck auf das Chiasma.' }
        ],
        quiz: {
          question: 'Was passiert im Photorezeptor unmittelbar nach Absorption eines Photons?',
          options: ['Der cGMP-Spiegel steigt und depolarisiert die Zelle', '11-cis-Retinal isomerisiert, cGMP sinkt, die Zelle hyperpolarisiert', 'Spannungsgesteuerte Na⁺-Kanäle lösen ein Aktionspotential aus', 'Acetylcholin wird aus dem Stäbchen freigesetzt'],
          correctIndex: 1,
          explanation: 'Licht aktiviert über Rhodopsin und Transducin die PDE, senkt cGMP, schließt CNG-Kanäle und hyperpolarisiert den Rezeptor.'
        }
      }
    }
  },
  {
    id: 'ohr',
    name: 'Ohr & Gleichgewicht',
    latinName: 'Auris',
    everydayName: 'Hör- & Balance-Organ',
    systemId: 'sinnesorgane',
    region: 'kopf-hals',
    hotspot: { x: 204, y: 61 },
    animationId: 'hearing',
    metrics: [
      { label: 'Hörbereich', value: '20 – 20.000 Hz' },
      { label: 'Kleinster Knochen', value: 'Steigbügel (3 mm)' },
      { label: 'Bogengänge', value: '3 Achsen' }
    ],
    relatedIds: ['kleinhirn', 'grosshirn', 'schaedel'],
    levels: {
      grundschule: {
        tagline: 'Fängt Geräusche auf und hilft dir außerdem, beim Hüpfen im Gleichgewicht zu bleiben.',
        summary:
          'Dein Ohr besteht nicht nur aus der Ohrmuschel, die du siehst! Tief drinnen im Kopf liegen winzige Knochen, eine echte Schnecke aus Flüssigkeit und ein schlauer Balance-Messer.',
        howItWorks:
          'Töne bringen die Luft zum Wackeln. Diese Wellen treffen auf dein Trommelfell, dann klopfen drei mini-kleine Gehörknöchelchen (Hammer, Amboss, Steigbügel) an die Hörschnecke – und schon hörst du Musik!',
        keyProcesses: [
          { title: 'Schall einfangen', description: 'Die Ohrmuschel wirkt wie ein kleiner Trichter.' },
          { title: 'Trommelfell schwingt', description: 'Wie bei einer Trommel wackelt die dünne Haut bei jedem Geräusch.' },
          { title: 'Balance spüren', description: 'Drei kleine Ringe mit Flüssigkeit merken sofort, wenn du dich drehst oder schief stehst.' }
        ],
        facts: [
          'Der Steigbügel im Mittelohr ist der kleinste Knochen deines ganzen Körpers – kleiner als ein Reiskorn!',
          'Wenn dir nach dem Karussellfahren schwindelig ist, schwappt die Flüssigkeit im Gleichgewichtsorgan noch kurz nach.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Deine Ohren hören selbst im Schlaf weiter – deshalb wacht man vom Wecker auf!',
        vocabulary: [
          { term: 'Trommelfell', explanation: 'Eine hauchdünne Haut, die bei Tönen leicht vibriert.' },
          { term: 'Hörschnecke', explanation: 'Sieht aus wie ein Schneckenhaus und wandelt Töne in Nervensignale um.' }
        ],
        quiz: {
          question: 'Welcher winzige Knochen liegt im Mittelohr?',
          options: ['Oberschenkelknochen', 'Steigbügel', 'Schlüsselbein', 'Kniescheibe'],
          correctIndex: 1,
          explanation: 'Hammer, Amboss und Steigbügel sind die drei winzigen Gehörknöchelchen im Mittelohr.'
        }
      },
      matura: {
        tagline: 'Akustischer Schallwandler und dreidimensionales Vestibularorgan im Felsenbein.',
        summary:
          'Äußeres Ohr und Mittelohr leiten Schallwellen mechanisch und verstärkt über das Trommelfell und die Gehörknöchelchenkette zum ovalen Fenster weiter. Im Innenohr sitzen die Cochlea (Hören) und das Vestibularorgan (Dreh- und Linearbeschleunigung).',
        howItWorks:
          'Die Wanderwelle in der flüssigkeitsgefüllten Hörschnecke versetzt die Basilarmembran in Schwingung. Hohe Töne haben ihr Maximum nahe dem ovalen Fenster, tiefe Töne nahe der Schneckenspitze (Tonotopie).',
        keyProcesses: [
          { title: 'Impedanzanpassung', description: 'Das Flächenverhältnis (Trommelfell vs. ovales Fenster) plus Hebelwirkung verstärkt den Schalldruck um ca. das 20-Fache.' },
          { title: 'Druckausgleich', description: 'Die Eustachische Röhre verbindet das Mittelohr mit dem Nasen-Rachen-Raum.' },
          { title: 'Vestibularorgan', description: '3 Bogengänge erfassen Drehbeschleunigungen; Utriculus und Sacculus erkennen lineare Beschleunigung und Schwerkraft.' }
        ],
        facts: [
          'Zerstörte Haarsinneszellen im Innenohr wachsen beim Menschen nicht wieder nach – zu laute Musik schädigt dauerhaft.',
          'Die räumliche Schallortung nutzt winzige Zeit- und Lautstärkeunterschiede zwischen linkem und rechtem Ohr.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Bei der Tonotopie in der Cochlea werden hohe Frequenzen basal (breit/steif? Nein: schmal & steif!) und tiefe Frequenzen apikal (breit & nachgiebig) abgebildet.',
        vocabulary: [
          { term: 'Tonotopie', explanation: 'Räumliche Zuordnung verschiedener Frequenzen entlang der Hörschnecke.' },
          { term: 'Tuba auditiva', explanation: 'Eustachische Röhre zum Druckausgleich beim Fliegen oder Tauchen.' }
        ],
        quiz: {
          question: 'Wo werden hohe Töne in der Hörschnecke (Cochlea) vor allem wahrgenommen?',
          options: ['An der Schneckenspitze (Helikotrema)', 'Nahe am ovalen Fenster (Basis)', 'Im äußeren Gehörgang', 'In den Bogengängen'],
          correctIndex: 1,
          explanation: 'An der Basis ist die Basilarmembran schmal und steif – dort liegt die Resonanz für hohe Frequenzen.'
        }
      },
      uni: {
        tagline: 'Schallleitung (Mittelohr), Corti-Organ mit mechanoelektrischer Transduktion und Vestibularapparat.',
        summary:
          'Im Felsenbein (Pars petrosa ossis temporalis) liegen das pneumatisierte Mittelohr und das membranöse Labyrinth. Das Corti-Organ sitzt auf der Basilarmembran zwischen Scala media (K⁺-reiche Endolymphe, +80 mV endocochleäres Potential) und Scala tympani (Perilymphe).',
        howItWorks:
          'Scherkräfte lenken Stereozilien der inneren Haarzellen aus → Tip-Links öffnen mechanosensitive MET-Kanäle → K⁺-Einstrom aus der Endolymphe → Depolarisation → Ca²⁺-abhängige Glutamatausschüttung an N.-cochlearis-Afferenzen. Äußere Haarzellen wirken als aktiver cochleärer Verstärker (Prestin).',
        keyProcesses: [
          { title: 'Cochleärer Verstärker', description: 'Elektromotilität der äußeren Haarzellen (Prestin) schärft die Frequenzselektivität und steigert die Empfindlichkeit um ~40–50 dB.' },
          { title: 'Zentrale Hörbahn', description: 'Nucl. cochlearis → Nucl. olivaris superior (Schallortung) → Colliculus inferior → CGM → A1 (Heschl-Querwindung).' },
          { title: 'Vestibulookulärer Reflex', description: 'Stabilisiert das Netzhautbild bei schnellen Kopfdrehungen über N. vestibularis und Augenmuskelkerne (III, IV, VI).' }
        ],
        facts: [
          'Otoakustische Emissionen (OAE) messen die Funktion der äußeren Haarzellen beim Neugeborenen-Hörscreening.',
          'Die Stria vascularis produziert aktiv die K⁺-reiche Endolymphe.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Weber- und Rinne-Versuch differenzieren Schallleitungsschwerhörigkeit (Weber lateralisiert ins kranke Ohr, Rinne negativ) von Schallempfindungsschwerhörigkeit.',
        vocabulary: [
          { term: 'Prestin', explanation: 'Spannungsgesteuertes Motorprotein in den Membranen äußerer Haarzellen.' },
          { term: 'Endocochleäres Potential', explanation: 'Hohes positives Potential (+80 mV) der Endolymphe als Triebkraft für K⁺-Einstrom.' },
          { term: 'Otolithenorgane', explanation: 'Utriculus (horizontal) und Sacculus (vertikal) mit CaCO₃-Statokonien.' }
        ],
        quiz: {
          question: 'Welches Ion strömt bei Öffnung der Stereozilien-Kanäle zur Depolarisation in die innere Haarzelle ein?',
          options: ['Na⁺ aus der Perilymphe', 'Ca²⁺ aus dem Blutplasma', 'K⁺ aus der Endolymphe', 'Cl⁻ aus der Scala tympani'],
          correctIndex: 2,
          explanation: 'Aufgrund der extrem hohen K⁺-Konzentration und des +80 mV Potentials der Endolymphe strömt Kalium passiv ein und depolarisiert die Haarzelle.'
        }
      }
    }
  },
  {
    id: 'nase',
    name: 'Nase & Riechorgan',
    latinName: 'Nasus & Regio olfactoria',
    everydayName: 'Duft-Detektor & Luftfilter',
    systemId: 'sinnesorgane',
    region: 'kopf-hals',
    hotspot: { x: 180, y: 74 },
    animationId: 'smellTaste',
    metrics: [
      { label: 'Riechzellen', value: '~10–30 Mio.' },
      { label: 'Rezeptortypen', value: 'ca. 400' },
      { label: 'Luft/Tag', value: '~10.000 L' }
    ],
    relatedIds: ['lunge', 'grosshirn', 'zunge', 'mundhoehle'],
    levels: {
      grundschule: {
        tagline: 'Schnuppert leckeres Essen, warnt vor Rauch und macht die Atemluft sauber.',
        summary:
          'Deine Nase kann gleichzeitig riechen und deine Lunge beschützen! Wenn du einatmest, fangen feine Härchen Staub auf, und die Nasenhaut wärmt und befeuchtet kalte Luft.',
        howItWorks:
          'Ganz oben in der Nase sitzen winzige Duft-Detektive. Wenn der Geruch von warmen Keksen vorbeischwebt, schicken sie sofort eine Nachricht ans Gehirn.',
        keyProcesses: [
          { title: 'Luft reinigen', description: 'Nasenhaare und Schleim halten Staub und Keime fest.' },
          { title: 'Luft aufwärmen', description: 'Selbst im Winter kommt die Luft schön warm in deiner Lunge an.' },
          { title: 'Gerüche erkennen', description: 'Duftteilchen passen auf kleine Fühler wie Schlüssel in Schlösser.' }
        ],
        facts: [
          'Wenn du Schnupfen hast, schmeckt Essen langweilig – weil „Schmecken“ zum großen Teil eigentlich Riechen ist!',
          'Deine Nase merkt sich Gerüche oft besser als ein Foto – zum Beispiel den Duft von Sommerregen.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Hunde haben rund 200 Millionen Riechzellen – wir Menschen trotzdem über 10 Millionen!',
        vocabulary: [
          { term: 'Riechschleimhaut', explanation: 'Ein kleines feuchtes Feld ganz oben in der Nase mit Duftfühlern.' },
          { term: 'Flimmerhärchen', explanation: 'Winzige Besen, die Schmutz aus der Nase fegen.' }
        ],
        quiz: {
          question: 'Warum schmeckt Essen bei starkem Schnupfen oft nach fast nichts?',
          options: ['Weil die Zähne wehtun', 'Weil verstopfte Nasen kaum Duftmoleküle ans Riechorgan lassen', 'Weil der Magen schläft', 'Weil die Ohren zu sind'],
          correctIndex: 1,
          explanation: 'Beim Kauen steigen Aromen hinten in die Nase (retronasales Riechen) – das sorgt für den feinen Geschmack!'
        }
      },
      matura: {
        tagline: 'Chemosensorisches Organ für Gerüche und Klimaanlage der oberen Atemwege.',
        summary:
          'Die Nasenhöhle ist von respiratorischem Flimmerepithel ausgekleidet, das Atemluft erwärmt, anfeuchtet und filtert. Im oberen Nasendach liegt die Regio olfactoria mit primären Sinneszellen für flüchtige Duftstoffe.',
        howItWorks:
          'Flüchtige Duftmoleküle lösen sich im Schleim der Riechschleimhaut, binden an spezifische G-Protein-gekoppelte Rezeptoren und lösen Aktionspotentiale aus, die direkt über die Siebbeinplatte zum Riechkolben ziehen.',
        keyProcesses: [
          { title: 'Nasenmuscheln & Klimatisierung', description: 'Obere, mittlere und untere Nasenmuschel verwirbeln die Atemluft – sie wird erwärmt, angefeuchtet und gefiltert.' },
          { title: 'Nasennebenhöhlen (Sinus)', description: 'Stirn-, Kiefer-, Keilbeinhöhle und Siebbeinzellen senken das Schädelgewicht und bilden einen Klangkörper.' },
          { title: 'Riechkolben & Geruch', description: 'Duftstoffe binden in der Regio olfactoria an ~400 Rezeptortypen; Axone ziehen direkt durch die Siebbeinplatte zum Riechkolben.' }
        ],
        facts: [
          'Der Geruchssinn ist der einzige Sinn, dessen Signale ohne Umweg über den Thalamus direkt das limbische System erreichen.',
          'Deshalb können Gerüche blitzartig starke Erinnerungen oder Gefühle wecken.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Riechsinneszellen sind primäre Sinneszellen (echte Neuronen mit eigenem Axon) und erneuern sich regelmäßig aus Basalzellen.',
        vocabulary: [
          { term: 'Regio olfactoria', explanation: 'Riechschleimhaut im oberen Bereich der Nasenhöhle.' },
          { term: 'Retronasales Riechen', explanation: 'Aufsteigen von Essensaromen aus dem Rachen in die Nasenhöhle.' }
        ],
        quiz: {
          question: 'Welche Besonderheit hat die olfaktorische Bahn im Vergleich zu anderen Sinnen?',
          options: ['Sie nutzt keine Rezeptoren', 'Sie umgeht den Thalamus auf dem Weg zum limbischen System', 'Sie verläuft über das Rückenmark', 'Sie arbeitet nur im Dunkeln'],
          correctIndex: 1,
          explanation: 'Signale aus dem Bulbus olfactorius projizieren direkt zum piriformen Cortex, zur Amygdala und zum Hippocampus.'
        }
      },
      uni: {
        tagline: 'Cavitas nasi mit respiratorischem Epithel, Conchae nasales und olfaktorischer cAMP-Signalkaskade.',
        summary:
          'Die Regio olfactoria (2–5 cm² pro Seite) besteht aus bipolaren Riechsinneszellen, Stützzellen und Basalzellen sowie Bowman-Drüsen (seröser Schleim). Ihre marklosen Axone bilden als Fila olfactoria den N. olfactorius (I) durch die Lamina cribrosa.',
        howItWorks:
          'Ligandenbindung an OR-GPCR aktiviert G_olf → Adenylylcyclase III → cAMP↑ → Öffnung von CNG-Kationenkanälen (Na⁺/Ca²⁺-Einstrom) → Ca²⁺-aktivierte Cl⁻-Kanäle (Cl⁻-Ausstrom aufgrund hoher intrazellulärer Cl⁻-Konzentration) → starke Depolarisation.',
        keyProcesses: [
          { title: 'Glomeruläre Kartierung', description: 'Alle Rezeptorzellen mit demselben OR-Typ konvergieren im Bulbus olfactorius auf denselben Glomerulus.' },
          { title: 'Mukoziliäre Clearance', description: 'Kinozilien des respiratorischen Epithels befördern Schleim und Partikel nach dorsal Richtung Pharynx.' },
          { title: 'Vaskuläre Schwellkörper', description: 'Plexus cavernosi concharum regulieren den Atemwegswiderstand (physiologischer Nasenzyklus).' }
        ],
        facts: [
          'Der Plexus Kiesselbachi am vorderen Nasenseptum ist die häufigste Ursache für Nasenbluten (Epistaxis).',
          'Die Nebenhöhlen (Sinus paranasales) verringern das Schädelgewicht und dienen als Resonanzraum.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine Anosmie (Geruchsverlust) kann nach Schädel-Hirn-Trauma (Abscheren der Fila olfactoria an der Lamina cribrosa), Virusinfekten oder als Frühsymptom von Morbus Parkinson auftreten.',
        vocabulary: [
          { term: 'Lamina cribrosa', explanation: 'Durchlöcherte Knochenplatte des Os ethmoidale für die Fila olfactoria.' },
          { term: 'G_olf', explanation: 'Spezifisches G-Protein der Riechzilien, gekoppelt an AC III.' },
          { term: 'Plexus Kiesselbachi', explanation: 'Gefäßanastomose am Locus Kiesselbachi (häufigste Blutungsquelle bei Epistaxis).' }
        ],
        quiz: {
          question: 'Welcher intrazelluläre Mechanismus verstärkt die Depolarisation der Riechsinneszelle nach dem Ca²⁺-Einstrom?',
          options: ['K⁺-Ausstrom über spannungsabhängige Kanäle', 'Cl⁻-Ausstrom über Ca²⁺-aktivierte Chloridkanäle', 'Na⁺/K⁺-ATPase-Aktivierung', 'cGMP-Hydrolyse'],
          correctIndex: 1,
          explanation: 'Olfaktorische Neuronen akkumulieren intrazellulär Cl⁻; die Öffnung Ca²⁺-aktivierter Cl⁻-Kanäle führt daher zum Ausstrom negativer Ladungen und verstärkt die Depolarisation.'
        }
      }
    }
  },
  {
    id: 'zunge',
    name: 'Zunge & Geschmack',
    latinName: 'Lingua',
    everydayName: 'Sprech- & Schmeck-Muskel',
    systemId: 'sinnesorgane',
    region: 'kopf-hals',
    hotspot: { x: 180, y: 92 },
    animationId: 'smellTaste',
    metrics: [
      { label: 'Geschmacksrichtungen', value: '5 Grundarten' },
      { label: 'Knospen', value: 'ca. 2.000–5.000' },
      { label: 'Zellwechsel', value: 'alle ~10 Tage' }
    ],
    relatedIds: ['mundhoehle', 'nase', 'kehlkopf'],
    levels: {
      grundschule: {
        tagline: 'Ein super beweglicher Muskel fürs Schmecken, Kauen, Schlucken und Sprechen.',
        summary:
          'Deine Zunge ist ein echtes Muskel-Wunder! Sie hilft dir, Buchstaben klar auszusprechen, schiebt das Essen zwischen die Zähne und verrät dir, ob etwas süß, sauer, salzig oder bitter ist.',
        howItWorks:
          'Die kleinen Hubbel auf deiner Zunge verstecken winzige Geschmacksknospen. Sobald Saft oder Essen darauf liegt, melden sie deinem Gehirn: „Mmmh, Erdbeere!“',
        keyProcesses: [
          { title: '5 Geschmäcker prüfen', description: 'Süß (Energie), salzig (Salze), sauer (unreif/Zitrone), bitter (Warnung!), umami (herzhaft).' },
          { title: 'Essen mischen', description: 'Die Zunge dreht das Essen mit Speichel zu einer weichen Kugel.' },
          { title: 'Sprechen helfen', description: 'Für Laute wie L, T, R und S tippt deine Zunge blitzschnell an Zähne und Gaumen.' }
        ],
        facts: [
          'Jeder Mensch hat einen einzigartigen Zungenabdruck – genau wie bei den Fingern!',
          'Die Zunge ist nicht „ein“ Muskel, sondern ein ganzes Team aus vielen Muskeln.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Der Geschmack „Bitter“ war früher eine wichtige Warnung vor giftigen Pflanzen oder verdorbenem Essen.',
        vocabulary: [
          { term: 'Geschmacksknospen', explanation: 'Winzige Sinnes-Teams auf der Zunge, die Essen schmecken.' },
          { term: 'Umami', explanation: 'Ein japanisches Wort für „herzhaft“ – so schmeckt etwa Käse oder Suppe.' }
        ],
        quiz: {
          question: 'Welche Aufgabe erledigt deine Zunge NICHT?',
          options: ['Sprechen unterstützen', 'Essen beim Kauen mischen', 'Blut filtern', 'Süß und sauer schmecken'],
          correctIndex: 2,
          explanation: 'Blut filtern ist Aufgabe der Nieren – die Zunge kümmert sich ums Schmecken, Kauen, Schlucken und Sprechen.'
        }
      },
      matura: {
        tagline: 'Muskuläres Sinnesorgan mit Geschmacksknospen für die fünf Grundqualitäten.',
        summary:
          'Die Zunge besteht aus verflochtener quergestreifter Muskulatur und ist von spezialisierter Schleimhaut mit Papillen bedeckt. In den Papillen sitzen Geschmacksknospen für süß, sauer, salzig, bitter und umami.',
        howItWorks:
          'Salzig und sauer wirken direkt über Ionenkanäle (Na⁺ bzw. H⁺), während süß, bitter und umami über spezifische Membranrezeptoren (G-Proteine) wahrgenommen werden. Der veraltete „Zungenkarten-Mythos“ stimmt nicht – alle Regionen schmecken alle Qualitäten.',
        keyProcesses: [
          { title: 'Geschmacksknospen & Transduktion', description: 'In Pilz-, Blätter- und Wallpapillen sitzen Knospen für süß, sauer, salzig, bitter & umami (Ionenkanäle & GPCRs).' },
          { title: 'Bolusformung & Schluckakt', description: 'Intrinsische & extrinsische Muskeln durchmischen Speise mit Speichel zum Bolus und lösen die orale Schluckphase aus.' },
          { title: 'Artikulation & Sensorik', description: 'Hochpräzise Zungenbewegungen formen Konsonanten/Vokale; neben Geschmack tastet sie Temperatur, Schärfe und Konsistenz.' }
        ],
        facts: [
          '„Scharf“ ist kein Geschmack, sondern ein Schmerz- und Wärmereiz (Capsaicin aktiviert TRPV1-Rezeptoren des N. trigeminus).',
          'Geschmackszellen haben eine sehr kurze Lebensdauer und erneuern sich etwa alle 10–14 Tage.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Alle 5 Geschmacksqualitäten können grundsätzlich überall auf der Zunge wahrgenommen werden – die alte „Zungenkarte“ ist widerlegt!',
        vocabulary: [
          { term: 'Papillen', explanation: 'Faden-, Pilz-, Blätter- und Wallpapillen als Träger der Geschmacksknospen.' },
          { term: 'Bolus', explanation: 'Mit Speichel vermischter, schluckfertiger Nahrungsbissen.' }
        ],
        quiz: {
          question: 'Warum zählt „scharf“ (z. B. Chili) nicht zu den fünf Geschmacksqualitäten?',
          options: ['Weil es nur in der Nase wirkt', 'Weil Capsaicin Schmerz- und Wärmerezeptoren reizt', 'Weil es aus Zucker besteht', 'Weil es zu schwach ist'],
          correctIndex: 1,
          explanation: 'Schärfe aktiviert Nozizeptoren (TRPV1) des N. trigeminus – das Gehirn interpretiert dies als Hitze/Schmerz.'
        }
      },
      uni: {
        tagline: 'Skelettmuskelkomplex mit dreifacher Hirnnerveninnervation (V, VII, IX, X, XII) und GPCR/ENaC-Transduktion.',
        summary:
          'Intrinsische und extrinsische Zungenmuskeln (Mm. genioglossus, hyoglossus, styloglossus) werden motorisch vom N. hypoglossus (XII) innerviert. Sensorisch ist die Zunge komplex geteilt: vordere 2/3 (allgemein V3, Geschmack VII/Chorda tympani), hinteres 1/3 (beides IX), Zungengrund (X).',
        howItWorks:
          'Salzig: ENaC-Na⁺-Einstrom. Sauer: OTOP1-Protonenkanal (H⁺-Einstrom). Süß (T1R2/T1R3), umami (T1R1/T1R3) und bitter (T2R): Gustducin → PLCβ2 → IP₃ → Ca²⁺↑ → TRPM5-Aktivierung → ATP-Freisetzung über CALHM1/3.',
        keyProcesses: [
          { title: 'Innervationstrennung', description: 'Vordere 2/3: N. lingualis (V3) + Chorda tympani (VII). Hinteres 1/3: N. glossopharyngeus (IX). Motorik: XII.' },
          { title: 'Geschmacksbahn', description: 'VII, IX, X → Nucleus tractus solitarii (rostral) → VPM (Thalamus) → insulärer/operkulärer Cortex.' },
          { title: 'Zungenpapillen', description: 'Papillae filiformes (mechanisch, keine Knospen), fungiformes, foliatae, vallatae (von-Ebner-Spüldrüsen).' }
        ],
        facts: [
          'Die rund 25–30 Bitterrezeptortypen (T2R) sichern breite Toxin-Erkennung.',
          'Der M. genioglossus ist der wichtigste Muskel zum Herausstrecken der Zunge und verhindert im Schlaf das Zurückfallen.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Bei einer einseitigen Hypoglossus-Parese weicht die herausgestreckte Zunge zur gelähmten (ipsilateralen) Seite ab („die Zunge leckt die Läsion“).',
        vocabulary: [
          { term: 'Chorda tympani', explanation: 'Ast des N. facialis (VII) für die Geschmackswahrnehmung der vorderen zwei Zungendrittel.' },
          { term: 'Gustducin', explanation: 'Geschmacksspezifisches G-Protein für süß, bitter und umami.' },
          { term: 'Von-Ebner-Drüsen', explanation: 'Seröse Spüldrüsen in den Gräben der Wallpapillen.' }
        ],
        quiz: {
          question: 'Welcher Hirnnerv leitet die Geschmacksempfindung der vorderen zwei Zungendrittel?',
          options: ['N. hypoglossus (XII)', 'N. facialis (VII, Chorda tympani)', 'N. trigeminus (V1)', 'N. accessorius (XI)'],
          correctIndex: 1,
          explanation: 'Die Chorda tympani (N. VII) leitet den Geschmack der vorderen 2/3; der N. lingualis (V3) liefert dort nur die allgemeine Sensibilität.'
        }
      }
    }
  }
];
