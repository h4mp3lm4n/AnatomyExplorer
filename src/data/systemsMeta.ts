import type { AnimationMeta, BodyRegion, BodySystemMeta, KnowledgeLevel, LayerKey } from '../types/anatomy';

export const LEVEL_LABELS: Record<KnowledgeLevel, { name: string; short: string; description: string }> = {
  grundschule: {
    name: 'Einstieg',
    short: 'Einstieg',
    description: 'Anschaulich, leicht verständlich & bildhaft erklärt'
  },
  matura: {
    name: 'Vertieft',
    short: 'Vertieft',
    description: 'Detaillierte Anatomie, Physiologie & Fachbegriffe'
  },
  uni: {
    name: 'Fachwissen',
    short: 'Fachwissen',
    description: 'Terminologia Anatomica, Histologie, Biochemie & Klinik'
  }
};

export const REGION_META: Record<BodyRegion, { name: string; viewBox: string }> = {
  ganzkoerper: { name: 'Ganzkörper', viewBox: '0 0 420 920' },
  'kopf-hals': { name: 'Kopf & Hals', viewBox: '105 8 210 215' },
  brustkorb: { name: 'Brustkorb', viewBox: '95 175 230 225' },
  'bauch-becken': { name: 'Bauch & Becken', viewBox: '95 315 230 245' },
  'arme-haende': { name: 'Arme & Hände', viewBox: '10 185 400 340' },
  'beine-fuesse': { name: 'Beine & Füße', viewBox: '85 480 250 435' }
};

export const LAYER_META: { key: LayerKey; label: string; color: string; depth: number; description?: string }[] = [
  { key: 'skin', label: 'Haut', color: '#e5b899', depth: 1, description: 'Inkl. Ohrmuscheln & Hautanhangsgebilde' },
  { key: 'fat', label: 'Fettgewebe', color: '#f59e0b', depth: 2, description: 'Subkutanes Fett- & Isolationsgewebe' },
  { key: 'musclesOuter', label: 'Äußere Muskulatur', color: '#dc2626', depth: 3, description: 'Oberflächliche Skelett- & Gesichtsmuskulatur' },
  { key: 'musclesDeep', label: 'Tiefe Muskulatur', color: '#991b1b', depth: 3, description: 'Zwerchfell, Interkostal-, Rotatoren- & Beckenmuskeln' },
  { key: 'skeleton', label: 'Skelett', color: '#e2e8f0', depth: 4, description: 'Knochen, Schädel, Wirbelsäule & Gelenke' },
  { key: 'organs', label: 'Innere Organe', color: '#ea580c', depth: 5, description: 'Brust-, Bauch- & Beckenorgane inkl. Innenohr' },
  { key: 'vessels', label: 'Blutkreislauf', color: '#ef4444', depth: 5, description: 'Arterien, Venen & feine Mikrogefäße' },
  { key: 'nerves', label: 'Nervensystem', color: '#facc15', depth: 5, description: 'Gehirn, Rückenmark & periphere Nerven' },
  { key: 'lymphEndocrine', label: 'Lymph & Hormone', color: '#a855f7', depth: 5, description: 'Lymphknoten, Thymus, Milz & Drüsen' }
];

export const CUTAWAY_DEPTH_LABELS = [
  'Alle aktiv',
  'Haut',
  'Fettgewebe',
  'Muskulatur',
  'Skelett',
  'Tiefe Organe'
];

export const BODY_SYSTEMS: BodySystemMeta[] = [
  {
    id: 'nervensystem',
    name: 'Nervensystem',
    latinName: 'Systema nervosum',
    color: '#facc15',
    colorLight: '#ca8a04',
    icon: 'Brain',
    defaultAnimationId: 'neuron',
    defaultPlateId: 'brain',
    layerKey: 'nerves',
    shortDescription: {
      grundschule: 'Die schnelle Steuerzentrale aus Gehirn, Rückenmark und Nervenkabeln.',
      matura: 'Zentrales und peripheres Netzwerk zur Reizaufnahme, Verarbeitung und motorischen Steuerung.',
      uni: 'ZNS (Encephalon, Medulla spinalis) und PNS (somatisch/vegetativ) mit elektrochemischer Signaltransduktion.'
    }
  },
  {
    id: 'sinnesorgane',
    name: 'Sinnesorgane',
    latinName: 'Organa sensuum',
    color: '#38bdf8',
    colorLight: '#0284c7',
    icon: 'Eye',
    defaultAnimationId: 'sensory',
    defaultPlateId: 'eye',
    layerKey: 'nerves',
    shortDescription: {
      grundschule: 'Auge, Ohr, Nase und Zunge verraten uns, was um uns herum passiert.',
      matura: 'Spezialisierte Rezeptororgane zur Umwandlung physikalischer und chemischer Reize in Aktionspotentiale.',
      uni: 'Sensorische Transduktionsorgane (Tele-, Chemo- und Mechanorezeptoren) mit primärer und sekundärer Sinneszellverschaltung.'
    }
  },
  {
    id: 'herz-kreislauf',
    name: 'Herz-Kreislauf-System',
    latinName: 'Systema cardiovasculare',
    color: '#ef4444',
    colorLight: '#dc2626',
    icon: 'Heart',
    defaultAnimationId: 'heart',
    defaultPlateId: 'heart',
    layerKey: 'vessels',
    shortDescription: {
      grundschule: 'Das Herz pumpt Blut durch riesige Straßen aus Adern in jeden Winkel.',
      matura: 'Geschlossener doppelter Blutkreislauf zum Transport von Sauerstoff, Nährstoffen, Hormonen und Abfallstoffen.',
      uni: 'Kardiovaskuläres Hoch- und Niederdrucksystem mit autoregulierter Perfusion, Hämodynamik und Endothelfunktion.'
    }
  },
  {
    id: 'atmung',
    name: 'Atmungssystem',
    latinName: 'Systema respiratorium',
    color: '#2dd4bf',
    colorLight: '#0d9488',
    icon: 'Wind',
    defaultAnimationId: 'lungs',
    defaultPlateId: 'lungs',
    layerKey: 'organs',
    shortDescription: {
      grundschule: 'Holt frischen Sauerstoff in den Körper und bläst verbrauchte Luft wieder hinaus.',
      matura: 'Ventilation, äußere Atmung und Gasaustausch zwischen Alveolen und Lungenkapillaren.',
      uni: 'Respirationstrakt (konduktive vs. respiratorische Zone), Ventilations-Perfusions-Verhältnis und Säure-Basen-Regulation.'
    }
  },
  {
    id: 'verdauung',
    name: 'Verdauungssystem',
    latinName: 'Systema digestorium',
    color: '#fb923c',
    colorLight: '#ea580c',
    icon: 'Apple',
    defaultAnimationId: 'digestion',
    defaultPlateId: 'digestion',
    layerKey: 'organs',
    shortDescription: {
      grundschule: 'Zerkleinert dein Essen und holt daraus die Energie zum Spielen und Wachsen.',
      matura: 'Mechanische und enzymatische Aufspaltung von Nahrung, Resorption der Nährstoffe und Ausscheidung.',
      uni: 'Gastrointestinaltrakt mit enterischem Nervensystem, exokrinen Verdauungsdrüsen, Resorptionsepithel und Mikrobiota.'
    }
  },
  {
    id: 'harnsystem',
    name: 'Harnsystem',
    latinName: 'Systema urinarium',
    color: '#60a5fa',
    colorLight: '#2563eb',
    icon: 'Droplets',
    defaultAnimationId: 'kidney',
    defaultPlateId: 'kidney',
    layerKey: 'organs',
    shortDescription: {
      grundschule: 'Die eingebauten Wasserfilter des Körpers, die das Blut sauber halten.',
      matura: 'Blutfiltration, Rückresorption und Ausscheidung von Stoffwechselendprodukten über den Harn.',
      uni: 'Renale Homöostase von Extrazellulärvolumen, Elektrolyten, Osmolarität, Blutdruck (RAAS) und Erythropoese.'
    }
  },
  {
    id: 'bewegungsapparat',
    name: 'Bewegungsapparat',
    latinName: 'Systema locomotorium',
    color: '#f43f5e',
    colorLight: '#e11d48',
    icon: 'Bone',
    defaultAnimationId: 'boneJoint',
    defaultPlateId: 'musculoskeletal',
    layerKey: 'musclesOuter',
    shortDescription: {
      grundschule: 'Knochen geben Halt, Gelenke machen beweglich und Muskeln ziehen kräftig.',
      matura: 'Stützgerüst aus Skelett, Knorpel, Bändern und Gelenken in Kombination mit aktiver Muskelkraft.',
      uni: 'Passiver (Osteologie, Arthrologie) und aktiver Bewegungsapparat (Myologie) nach biomechanischen Hebelprinzipien.'
    }
  },
  {
    id: 'endokrin',
    name: 'Hormonsystem',
    latinName: 'Systema endocrinium',
    color: '#c084fc',
    colorLight: '#9333ea',
    icon: 'Sparkles',
    defaultAnimationId: 'hormone',
    defaultPlateId: 'endocrine',
    layerKey: 'lymphEndocrine',
    shortDescription: {
      grundschule: 'Verschickt chemische Botenbriefe durch das Blut, die Wachstum und Stimmung steuern.',
      matura: 'Langfristige Regulation von Stoffwechsel, Wachstum, Stress und Fortpflanzung durch Hormondrüsen.',
      uni: 'Endokrine Regelkreise (Hypothalamus-Hypophysen-Achsen) mit negativer Rückkopplung und Rezeptor-Signalkaskaden.'
    }
  },
  {
    id: 'immun-lymph',
    name: 'Immun- & Lymphsystem',
    latinName: 'Systema lymphoideum',
    color: '#34d399',
    colorLight: '#059669',
    icon: 'Shield',
    defaultAnimationId: 'immune',
    defaultPlateId: 'endocrineImmune',
    layerKey: 'lymphEndocrine',
    shortDescription: {
      grundschule: 'Die mutige Körperpolizei, die uns vor Viren, Bakterien und Schmutz schützt.',
      matura: 'Angeborene und erworbene Immunabwehr sowie Rücktransport von Gewebsflüssigkeit.',
      uni: 'Primäre und sekundäre lymphatische Organe, humorale/zelluläre Immunität und Drainage des Interstitiums.'
    }
  },
  {
    id: 'haut',
    name: 'Haut & Thermoregulation',
    latinName: 'Integumentum commune',
    color: '#f59e0b',
    colorLight: '#d97706',
    icon: 'Layers',
    defaultAnimationId: 'skin',
    defaultPlateId: 'skin',
    layerKey: 'skin',
    shortDescription: {
      grundschule: 'Unser größter Schutzanzug, der Hitze, Kälte und jede Berührung spürt.',
      matura: 'Schutzbarriere, Sinnesorgan und aktives Zentrum der Temperaturregulation.',
      uni: 'Dreischichtiges Integument (Epidermis, Dermis, Subkutis) mit Barriere-, Immun-, endokriner und thermoregulatorischer Funktion.'
    }
  },
  {
    id: 'fortpflanzung',
    name: 'Fortpflanzungssystem',
    latinName: 'Systema genitale',
    color: '#f472b6',
    colorLight: '#db2777',
    icon: 'Dna',
    defaultAnimationId: 'reproCycle',
    defaultPlateId: 'endocrineImmune',
    layerKey: 'organs',
    shortDescription: {
      grundschule: 'Macht es möglich, dass neues Leben entstehen und heranwachsen kann.',
      matura: 'Bildung der Geschlechtszellen, Hormonproduktion und Entwicklung neuen Lebens.',
      uni: 'Weibliche und männliche Gonaden, Leitungswege, Gametogenese (Meiose) und hormonelle Zyklus-/Achsensteuerung.'
    }
  }
];

export const SYSTEM_MAP = Object.fromEntries(BODY_SYSTEMS.map((s) => [s.id, s])) as Record<
  BodySystemMeta['id'],
  BodySystemMeta
>;

export const ANIMATION_LIST: AnimationMeta[] = [
  {
    id: 'heart',
    title: 'Herzschlag & Kreislauf',
    systemId: 'herz-kreislauf',
    relatedOrganIds: ['herz'],
    subtitle: {
      grundschule: 'Sieh zu, wie die Pumpe das Blut durch den Körper schickt – mit 5 anwählbaren Phasen',
      matura: '5 Herzzyklus-Phasen, Klappenfunktion, EKG & Wiggers-Druckkurven',
      uni: 'Hämodynamik, Erregungsleitungssystem, Ableitung II & Ventrikeldruck'
    }
  },
  {
    id: 'vessels',
    title: 'Gefäße: Windkessel, Venen & Kapillaren',
    systemId: 'herz-kreislauf',
    relatedOrganIds: ['arterien', 'venen', 'kapillaren'],
    subtitle: {
      grundschule: 'Wie Adern federn, Venenklappen helfen und Nährstoffe ins Gewebe sickern',
      matura: 'Arterieller Windkessel, venöse Muskelpumpe & Starling-Filtration',
      uni: 'Pulswelle, Venenklappen-Hämodynamik & kapilläre Druckgradienten'
    }
  },
  {
    id: 'lungs',
    title: 'Atmung & Gasaustausch',
    systemId: 'atmung',
    relatedOrganIds: ['lunge', 'zwerchfell', 'luftroehre', 'rachen', 'kehlkopf'],
    subtitle: {
      grundschule: 'Wie das Zwerchfell die Luft in deine Lunge zieht',
      matura: 'Atemmechanik & O₂/CO₂-Diffusion in den Alveolen',
      uni: 'Ventilation, Partialdruckgradient & Blut-Luft-Schranke'
    }
  },
  {
    id: 'synapse',
    title: 'Chemische Synapse & Reflexbogen',
    systemId: 'nervensystem',
    relatedOrganIds: ['grosshirn', 'kleinhirn', 'hirnstamm', 'rueckenmark'],
    subtitle: {
      grundschule: 'Wie Nervenzellen per Botenstoff miteinander sprechen und Blitz-Reflexe starten',
      matura: 'Neurotransmitter-Ausschüttung, EPSP/IPSP & monosynaptischer Eigenreflex',
      uni: 'SNARE-Exozytose, Ca²⁺-Einstrom, postsynaptische Potenziale & Reflexverschaltung'
    }
  },
  {
    id: 'neuron',
    title: 'Nervenimpuls & Erregungsleitung',
    systemId: 'nervensystem',
    relatedOrganIds: ['periphere-nerven'],
    subtitle: {
      grundschule: 'Ein Blitzsignal saust blitzschnell durch die Nervenleitung',
      matura: 'Saltatorische Erregungsleitung entlang myelinisierter Axone',
      uni: 'Aktionspotential, spannungsabhängige Na⁺/K⁺-Kanäle & Ranvier-Schnürringe'
    }
  },
  {
    id: 'sensory',
    title: 'Auge: Akkommodation & Optik',
    systemId: 'sinnesorgane',
    relatedOrganIds: ['auge'],
    subtitle: {
      grundschule: 'Wie deine Augenlinse Bilder nah und fern gestochen scharf stellt',
      matura: 'Nah-/Fernakkommodation, Pupillenreflex & Netzhautabbildung',
      uni: 'Dioptrischer Apparat, Ziliarmuskel-Zonula-Mechanik & Phototransduktion'
    }
  },
  {
    id: 'hearing',
    title: 'Ohr: Schall, Tonotopie & Gleichgewicht',
    systemId: 'sinnesorgane',
    relatedOrganIds: ['ohr'],
    subtitle: {
      grundschule: 'Wie Töne durchs Ohr reisen und die Bogengänge Balance halten',
      matura: 'Schallleitung, cochleäre Wanderwelle (Tonotopie) & Bogengangs-Cupula',
      uni: 'Impedanzanpassung, Basilarmembran-Ortstheorie & Crista-ampullaris-Transduktion'
    }
  },
  {
    id: 'digestion',
    title: 'Verdauung & Organfunktionen',
    systemId: 'verdauung',
    relatedOrganIds: ['mundhoehle', 'zunge', 'speiseroehre', 'magen', 'duenndarm', 'dickdarm'],
    subtitle: {
      grundschule: 'Vom ersten Bissen bis zur fertigen Energie — jedes Organ direkt anwählbar',
      matura: 'Mechanische & enzymatische Verdauungsstationen im Detail',
      uni: 'Motilität, pH-Milieu, Sekretions- & Resorptionsabschnitte'
    }
  },
  {
    id: 'liver',
    title: 'Leberläppchen & Stoffwechsel',
    systemId: 'verdauung',
    relatedOrganIds: ['leber', 'gallenblase', 'bauchspeicheldruese'],
    subtitle: {
      grundschule: 'Wie die Leber Zucker speichert, putzt und Galle für Fett herstellt',
      matura: 'Hexagonales Leberläppchen, Glykogen-Wechsel & Gallenemulgierung',
      uni: 'Sinusoide, Zonierung (Glisson-Trias → Zentralvene) & enterohepatischer Kreislauf'
    }
  },
  {
    id: 'kidney',
    title: 'Nierenfiltration (Nephron)',
    systemId: 'harnsystem',
    relatedOrganIds: ['nieren', 'harnleiter', 'harnblase'],
    subtitle: {
      grundschule: 'So wäscht deine Niere das Blut blitzsauber',
      matura: 'Filtration, Rückresorption & ADH-Wasserregulation',
      uni: 'Glomeruläre Filtration, Tubulustransport & Gegenstromprinzip'
    }
  },
  {
    id: 'muscle',
    title: 'Muskel- & Gelenkmechanik',
    systemId: 'bewegungsapparat',
    relatedOrganIds: ['skelettmuskulatur'],
    subtitle: {
      grundschule: 'Warum Muskeln im Team ziehen, um den Arm zu beugen',
      matura: 'Antagonisten-Prinzip & Gleitfilamenttheorie',
      uni: 'Biomechanik, Sarkomerverkürzung & Querbrückenzyklus'
    }
  },
  {
    id: 'boneJoint',
    title: 'Gelenk, Knochenumbau & Blutbildung',
    systemId: 'bewegungsapparat',
    relatedOrganIds: ['schaedel', 'wirbelsaeule', 'brustkorb', 'arme-haende', 'becken', 'beine-fuesse', 'gelenke', 'knochenmark'],
    subtitle: {
      grundschule: 'Wie Gelenke gleiten, Knochen sich erneuern und im Mark Blut entsteht',
      matura: 'Synovialgelenk, Osteoklasten/Osteoblasten & Hämatopoese',
      uni: 'Knorpelernährung, Wolff-Remodeling (RANK/RANKL) & Stammzellnische'
    }
  },
  {
    id: 'hormone',
    title: 'Blutzucker-Hormonregelkreis',
    systemId: 'endokrin',
    relatedOrganIds: ['bauchspeicheldruese', 'hypothalamus-hypophyse', 'schilddruese', 'nebennieren'],
    subtitle: {
      grundschule: 'Insulin und Glukagon halten deinen Energiespiegel im Gleichgewicht',
      matura: 'Antagonistische Hormonsteuerung nach Essen & Bewegung',
      uni: 'Endokrine Homöostase: β-/α-Zellen, GLUT4 & negative Rückkopplung'
    }
  },
  {
    id: 'reproCycle',
    title: 'Hormonzyklus & Spermatogenese',
    systemId: 'fortpflanzung',
    relatedOrganIds: ['fortpflanzung-w', 'fortpflanzung-m'],
    subtitle: {
      grundschule: 'Wie der Körper monatliche Reifung und neues Leben vorbereitet',
      matura: 'Weiblicher 28-Tage-Zyklus (FSH/LH/Östrogen/Progesteron) & Spermatogenese',
      uni: 'HPG-Achse, Zwei-Zell-Theorie, Ovulation & Leydig/Sertoli-Regulation'
    }
  },
  {
    id: 'skin',
    title: 'Haut & Thermoregulation',
    systemId: 'haut',
    relatedOrganIds: ['haut'],
    subtitle: {
      grundschule: 'Schwitzen bei Hitze und Gänsehaut bei Kälte',
      matura: 'Vasodilatation, Vasokonstriktion & Schweißdrüsen',
      uni: 'Cutane Thermoregulation, AV-Anastomosen & M. arrector pili'
    }
  },
  {
    id: 'immune',
    title: 'Immunabwehr: Bakteriell vs. Viral',
    systemId: 'immun-lymph',
    relatedOrganIds: ['immunsystem-abwehr', 'thymus', 'milz', 'lymphknoten'],
    subtitle: {
      grundschule: 'Wie dein Körper Bakterien und Viren unterschiedlich besiegt',
      matura: 'Extrazelluläre (bakterielle) vs. intrazelluläre (virale) Abwehrwege',
      uni: 'Komplement/Opsonisierung/Ig vs. Interferon/NK/MHC-I/CD8⁺-T-Zellen'
    }
  },
  {
    id: 'bloodPressure',
    title: 'Blutdruck: Systole, Diastole & Widerstand',
    systemId: 'herz-kreislauf',
    relatedOrganIds: ['arterien', 'herz', 'kapillaren'],
    subtitle: {
      grundschule: 'Was die obere und untere Zahl beim Blutdruckmessen wirklich bedeuten',
      matura: 'Systolischer/diastolischer Druck, Herzleistung & Gefäßwiderstand',
      uni: 'Hämodynamik (RR = HZV × TPR), arterielle Steifigkeit & Pulswelle'
    }
  },
  {
    id: 'vocalCords',
    title: 'Kehlkopf & Stimmbänder in Aktion',
    systemId: 'atmung',
    relatedOrganIds: ['kehlkopf', 'rachen'],
    subtitle: {
      grundschule: 'Wie deine Stimmlippen beim Atmen, Sprechen, Flüstern und Schlucken arbeiten',
      matura: 'Stimmritze (Glottis), Tonhöhe (Spannung) & Schutzverschluss',
      uni: 'Phonation, Bernoulli-Effekt, Stellknorpel-Mechanik & N. laryngeus recurrens'
    }
  },
  {
    id: 'smellTaste',
    title: 'Riechen & Schmecken (Rezeptoren)',
    systemId: 'sinnesorgane',
    relatedOrganIds: ['nase', 'zunge'],
    subtitle: {
      grundschule: 'Wie Duft- und Geschmacksteilchen wie Schlüssel in Schlösser passen',
      matura: 'Riechschleimhaut → Riechkolben & die 5 Grundgeschmäcker der Zunge',
      uni: 'Olfaktorische cAMP-Kaskade (G_olf) & gustatorische GPCR-/Ionenkanal-Transduktion'
    }
  },
  {
    id: 'gasTransport',
    title: 'Hämoglobin, O₂-Kurve & Bohr-Effekt',
    systemId: 'atmung',
    relatedOrganIds: ['lunge', 'arterien', 'venen'],
    subtitle: {
      grundschule: 'Wie rote Blutkörperchen Sauerstoff in der Lunge aufladen und im Muskel abladen',
      matura: 'Sigmoidale O₂-Bindungskurve & pH-/CO₂-gesteuerte Freisetzung im Gewebe',
      uni: 'Kooperative Hämoglobin-Allosterie (R/T-Zustand), Bohr-Effekt & P₅₀-Verschiebung'
    }
  }
];
