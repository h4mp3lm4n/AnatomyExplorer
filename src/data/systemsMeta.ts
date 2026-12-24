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

export const LAYER_META: { key: LayerKey; label: string; color: string; depth: number }[] = [
  { key: 'skin', label: 'Haut', color: '#e5b899', depth: 1 },
  { key: 'fat', label: 'Fettgewebe', color: '#f59e0b', depth: 2 },
  { key: 'muscles', label: 'Muskulatur', color: '#dc2626', depth: 3 },
  { key: 'skeleton', label: 'Skelett', color: '#e2e8f0', depth: 4 },
  { key: 'organs', label: 'Innere Organe', color: '#ea580c', depth: 5 },
  { key: 'vessels', label: 'Blutkreislauf', color: '#ef4444', depth: 5 },
  { key: 'nerves', label: 'Nervensystem', color: '#facc15', depth: 5 },
  { key: 'lymphEndocrine', label: 'Lymph & Hormone', color: '#a855f7', depth: 5 }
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
    defaultAnimationId: 'muscle',
    defaultPlateId: 'musculoskeletal',
    layerKey: 'muscles',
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
    defaultAnimationId: 'endocrine',
    defaultPlateId: 'endocrineImmune',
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
    defaultAnimationId: 'endocrine',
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
    relatedOrganIds: ['herz', 'arterien', 'venen', 'kapillaren'],
    subtitle: {
      grundschule: 'Sieh zu, wie die Pumpe das Blut durch den Körper schickt',
      matura: 'Systole, Diastole, Klappenfunktion & EKG-Kurve',
      uni: 'Herzzyklus, Hämodynamik & Erregungsleitungssystem'
    }
  },
  {
    id: 'lungs',
    title: 'Atmung & Gasaustausch',
    systemId: 'atmung',
    relatedOrganIds: ['lunge', 'zwerchfell', 'luftroehre'],
    subtitle: {
      grundschule: 'Wie das Zwerchfell die Luft in deine Lunge zieht',
      matura: 'Atemmechanik & O₂/CO₂-Diffusion in den Alveolen',
      uni: 'Ventilation, Partialdruckgradient & Blut-Luft-Schranke'
    }
  },
  {
    id: 'neuron',
    title: 'Nervenimpuls & Synapse',
    systemId: 'nervensystem',
    relatedOrganIds: ['grosshirn', 'rueckenmark', 'periphere-nerven'],
    subtitle: {
      grundschule: 'Ein Blitzsignal saust durch die Nervenleitung',
      matura: 'Saltatorische Erregungsleitung & Neurotransmitter',
      uni: 'Aktionspotential, Ranvier-Schnürringe & Exozytose'
    }
  },
  {
    id: 'digestion',
    title: 'Verdauung & Organfunktionen',
    systemId: 'verdauung',
    relatedOrganIds: ['mundhoehle', 'zunge', 'speiseroehre', 'magen', 'leber', 'gallenblase', 'bauchspeicheldruese', 'duenndarm', 'dickdarm'],
    subtitle: {
      grundschule: 'Vom ersten Bissen bis zur fertigen Energie — wähle jedes Organ direkt aus',
      matura: 'Mechanische & enzymatische Verdauungsstationen im Detail',
      uni: 'Motilität, pH-Milieu, Sekretions- & Resorptionsabschnitte'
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
    relatedOrganIds: ['skelettmuskulatur', 'gelenke', 'arme-haende'],
    subtitle: {
      grundschule: 'Warum Muskeln im Team ziehen, um den Arm zu beugen',
      matura: 'Antagonisten-Prinzip & Gleitfilamenttheorie',
      uni: 'Biomechanik, Sarkomerverkürzung & Querbrückenzyklus'
    }
  },
  {
    id: 'sensory',
    title: 'Auge (Linse) & Ohr (Schall)',
    systemId: 'sinnesorgane',
    relatedOrganIds: ['auge', 'ohr'],
    subtitle: {
      grundschule: 'Wie du scharf siehst und Musik hörst',
      matura: 'Akkommodation der Linse & Schallweiterleitung im Ohr',
      uni: 'Dioptrischer Apparat & cochleäre Frequenzortsabbildung'
    }
  },
  {
    id: 'endocrine',
    title: 'Blutzucker-Hormonregelkreis',
    systemId: 'endokrin',
    relatedOrganIds: ['bauchspeicheldruese', 'leber', 'hypothalamus-hypophyse'],
    subtitle: {
      grundschule: 'Insulin und Glukagon halten deinen Energiespiegel im Gleichgewicht',
      matura: 'Antagonistische Hormonsteuerung nach Essen & Sport',
      uni: 'Endokrine Homöostase: β-/α-Zellen, GLUT4 & Glykogenstoffwechsel'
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
    relatedOrganIds: ['immunsystem-abwehr', 'knochenmark', 'thymus', 'milz', 'lymphknoten'],
    subtitle: {
      grundschule: 'Wie dein Körper Bakterien und Viren unterschiedlich besiegt',
      matura: 'Extrazelluläre (bakterielle) vs. intrazelluläre (virale) Abwehrwege',
      uni: 'Komplement/Opsonisierung/Ig vs. Interferon/NK/MHC-I/CD8⁺-T-Zellen'
    }
  }
];
