import type { OrganData } from '../../types/anatomy';

export const DIGESTIVE_AND_URINARY_ORGANS: OrganData[] = [
  {
    id: 'mundhoehle',
    name: 'Mundhöhle, Zähne & Speichel',
    latinName: 'Cavitas oris & Glandulae salivariae',
    everydayName: 'Erste Essens-Werkstatt',
    systemId: 'verdauung',
    region: 'kopf-hals',
    hotspot: { x: 164, y: 97 },
    animationId: 'digestion',
    metrics: [
      { label: 'Zähne (Erwachs.)', value: '32 Stück' },
      { label: 'Speichel/Tag', value: '1 – 1,5 Liter' },
      { label: 'Härteste Substanz', value: 'Zahnschmelz' }
    ],
    relatedIds: ['zunge', 'speiseroehre', 'rachen', 'magen'],
    levels: {
      grundschule: {
        tagline: 'Zerkleinert dein Essen und macht es mit Speichel schön rutschig.',
        summary:
          'Deine Verdauung startet schon beim allerersten Bissen im Mund! Die Zähne schneiden und mahlen das Essen klein, und der Speichel weicht alles ein, damit du es leicht schlucken kannst.',
        howItWorks:
          'Vorne schneiden die Schneidezähne ein Stück Apfel ab, die Eckzähne halten fest und die dicken Backenzähne mahlen es zu feinem Brei. Drei große Paare von Speicheldrüsen liefern dabei fleißig Flüssigkeit.',
        keyProcesses: [
          { title: 'Kauen', description: 'Die Zähne machen aus großen Stücken winzige Krümel.' },
          { title: 'Einspeicheln', description: 'Speichel macht alles weich und beginnt sogar schon, Brot süß zu machen!' },
          { title: 'Zähne schützen', description: 'Zweimal am Tag putzen hält deinen superharten Zahnschmelz gesund.' }
        ],
        facts: [
          'Zahnschmelz ist der härteste Stoff in deinem ganzen Körper – sogar härter als deine Knochen!',
          'Kau mal ganz lange ein Stück trockenes Brot: Nach einer Weile schmeckt es plötzlich ein bisschen süß!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Du produzierst jeden Tag so viel Speichel, dass man damit eine große Wasserflasche füllen könnte!',
        vocabulary: [
          { term: 'Zahnschmelz', explanation: 'Die steinharte weiße Schutzschicht außen um jeden Zahn.' },
          { term: 'Speicheldrüsen', explanation: 'Kleine Fabriken in Wangen und unter der Zunge, die Spucke herstellen.' }
        ],
        quiz: {
          question: 'Welche Zähne mahlen dein Essen ganz klein wie Mühlsteine?',
          options: ['Schneidezähne', 'Backenzähne', 'Eckzähne', 'Es gibt keine Mahlzähne'],
          correctIndex: 1,
          explanation: 'Die breiten Backenzähne haben Höcker, mit denen sie Nahrung kräftig zermahlen.'
        }
      },
      matura: {
        tagline: 'Mechanische Zerkleinerung und Beginn der enzymatischen Kohlenhydratverdauung.',
        summary:
          'Im Mund wird die Nahrung durch das Gebiss (20 Milchzähne / 32 bleibende Zähne) mechanisch zerkleinert und durch drei paarige Speicheldrüsen (Ohr-, Unterkiefer- und Unterzungenspeicheldrüse) angefeuchtet.',
        howItWorks:
          'Der Speichel enthält das Enzym α-Amylase (Ptyalin), das Stärke bereits im Mund zu Maltose und Dextrinen spaltet. Zusätzlich wirken Lysozym und IgA antibakteriell, während Muzine den Bolus gleitfähig machen.',
        keyProcesses: [
          { title: 'Enzymatischer Start', description: 'α-Amylase arbeitet optimal bei pH ~6,8–7,0 und baut langkettige Stärke ab.' },
          { title: 'Schutzfunktion', description: 'Pufferung von Säuren, Remineralisation des Schmelzes und Abwehr durch Lysozym.' },
          { title: 'Schluckvorbereitung', description: 'Formung eines homogenen, feuchten Bolus durch Zunge und Wangenmuskulatur.' }
        ],
        facts: [
          'Zahnkaries entsteht, wenn Bakterien (z. B. Streptococcus mutans) Zucker zu Säuren vergären, die den Zahnschmelz entkalken.',
          'Der Mensch hat ein heterodontes Gebiss mit Schneide-, Eck-, Vormahl- und Mahlzähnen.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Zahnformel eines Erwachsenen pro Quadrant: 2 Schneidezähne – 1 Eckzahn – 2 Prämolaren – 3 Molaren (2-1-2-3 × 4 = 32).',
        vocabulary: [
          { term: 'α-Amylase (Ptyalin)', explanation: 'Verdauungsenzym im Speichel zur Spaltung von Stärke in Maltose.' },
          { term: 'Dentin / Zahnschmelz', explanation: 'Zahnbein innen und extrem mineralisiertes Schmelzgewebe außen.' }
        ],
        quiz: {
          question: 'Welcher Nährstoff wird bereits in der Mundhöhle enzymatisch verdaut?',
          options: ['Proteine', 'Stärke (Kohlenhydrate)', 'Fette', 'Vitamine'],
          correctIndex: 1,
          explanation: 'Die α-Amylase (Ptyalin) im Speichel spaltet Stärke bereits beim Kauen in kürzere Zuckerketten (Maltose).'
        }
      },
      uni: {
        tagline: 'Cavitas oris, Parodontium und seromuköse Speicheldrüsen mit autonomer Sekretionskontrolle.',
        summary:
          'Die großen Speicheldrüsen gliedern sich histologisch in rein seröse Gl. parotidea (Stensen-Gang), seromuköse Gl. submandibularis (Wharton-Gang) und mukoseröse Gl. sublingualis. Die Mundschleimhaut trägt mehrschichtiges Plattenepithel (je nach Zone verhornt/unverhornt).',
        howItWorks:
          'Primärspeichel wird isoton in den Azini sezerniert. Im Streifenstück (Ductus striatus) resorbieren Epithelzellen aktiv Na⁺ und Cl⁻ und sezernieren K⁺ und HCO₃⁻, sodass der Endspeichel hypoton wird. Parasympathikus (VII, IX) fördert wässrig-serösen Speichel; Sympathikus viskös-mukösen.',
        keyProcesses: [
          { title: 'Salivationsreflex', description: 'Gl. parotidea via N. IX (Ggl. oticum); Gl. submandibularis/sublingualis via N. VII (Ggl. submandibulare).' },
          { title: 'Zahnhalteapparat', description: 'Gingiva, Desmodont (Sharpey-Fasern), Wurzelzement und Alveolarknochen verankern den Zahn federnd.' },
          { title: 'Schmelzbildung', description: 'Ameloblasten bilden Hydroxylapatit (~96 % anorganisch); kein Regenerationspotential nach Durchbruch.' }
        ],
        facts: [
          'Die Speichelsekretion steigt bei hoher Flussrate auf bis zu ~4 ml/min, wobei HCO₃⁻ als Puffer deutlich zunimmt.',
          'Der Ductus parotideus mündet auf der Papilla parotidea gegenüber dem 2. oberen Molaren.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Bei Sialolithiasis (Speichelstein) ist in ~80 % die Gl. submandibularis betroffen (langer ansteigender Wharton-Gang, muköses Sekret).',
        vocabulary: [
          { term: 'Ductus striatus', explanation: 'Streifenstück der Speicheldrüsen mit basaler Einfaltung zur Elektrolytmodifikation.' },
          { term: 'Desmodont', explanation: 'Wurzelhaut aus kollagenen Fasern zur federnden Aufhängung im Zahnfach.' },
          { term: 'Hydroxylapatit', explanation: 'Calciumphosphat-Mineral des Zahnschmelzes und Knochens.' }
        ],
        quiz: {
          question: 'Welche große Speicheldrüse ist histologisch rein serös aufgebaut?',
          options: ['Glandula sublingualis', 'Glandula submandibularis', 'Glandula parotidea', 'Alle drei gleich'],
          correctIndex: 2,
          explanation: 'Die Ohrspeicheldrüse (Gl. parotidea) ist rein serös und bildet den dünnflüssigen, enzymreichen Speichel.'
        }
      }
    }
  },
  {
    id: 'speiseroehre',
    name: 'Speiseröhre',
    latinName: 'Oesophagus',
    everydayName: 'Die Essen-Rutsche mit Wellenantrieb',
    systemId: 'verdauung',
    region: 'brustkorb',
    hotspot: { x: 180, y: 192 },
    animationId: 'digestion',
    metrics: [
      { label: 'Länge', value: 'ca. 25 cm' },
      { label: 'Transportzeit', value: '4 – 8 Sekunden' },
      { label: 'Engstellen', value: '3 Stück' }
    ],
    relatedIds: ['rachen', 'magen', 'zwerchfell', 'luftroehre'],
    levels: {
      grundschule: {
        tagline: 'Schiebt dein Essen mit kleinen Muskelwellen sicher in den Magen – sogar im Handstand!',
        summary:
          'Die Speiseröhre ist ein weicher Muskelschlauch vom Hals bis in den Bauch. Sie ist keine einfache Rutsche, sondern knetet jeden Bissen mit kräftigen Wellen weiter.',
        howItWorks:
          'Hinter dem Essen zieht sich der Schlauch eng zusammen, davor macht er Platz. So wandert dein Apfelstück immer genau nach unten in den Magen – egal ob du sitzt, liegst oder einen Kopfstand machst!',
        keyProcesses: [
          { title: 'Wellenbewegung', description: 'Die Muskeln drücken den Bissen Schritt für Schritt vorwärts.' },
          { title: 'Schleim-Hilfe', description: 'Eine glitschige Innenschicht verhindert, dass etwas stecken bleibt.' },
          { title: 'Mageneingang', description: 'Ein Ringmuskel macht kurz auf und danach sofort wieder dicht zu.' }
        ],
        facts: [
          'Astronauten im Weltall können dank der Speiseröhren-Wellen problemlos ohne Schwerkraft essen!',
          'Ein Schluck Wasser saust in nur 1 bis 2 Sekunden bis in den Magen.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Selbst kopfüber würdest du einen Bissen Brot sicher bis in den Magen hinunterschlucken!',
        vocabulary: [
          { term: 'Peristaltik', explanation: 'Die wellenartige Quetschbewegung der Muskeln im Verdauungsrohr.' },
          { term: 'Ringmuskel', explanation: 'Ein Muskel wie ein Gummiband, der den Eingang zum Magen schließt.' }
        ],
        quiz: {
          question: 'Warum gelangt Essen in der Speiseröhre auch ohne Schwerkraft in den Magen?',
          options: ['Wegen der Luft im Bauch', 'Durch aktive Muskelwellen (Peristaltik)', 'Weil das Essen magnetisch ist', 'Nur durch Trinken'],
          correctIndex: 1,
          explanation: 'Die Muskelwand schiebt den Bissen aktiv durch wellenförmiges Zusammenziehen weiter.'
        }
      },
      matura: {
        tagline: 'Muskelschlauch mit Peristaltik und unterem Verschlussmechanismus gegen Magensäure.',
        summary:
          'Der ca. 25 cm lange Ösophagus verläuft hinter der Trachea durch das Mediastinum und durchtritt das Zwerchfell am Hiatus oesophageus. Sein oberes Drittel besteht aus quergestreifter, das untere Drittel aus glatter Muskulatur.',
        howItWorks:
          'Hinter dem Bolus kontrahiert die Ringmuskulatur, während sich die Längsmuskulatur vor dem Bolus zusammenzieht und den Weg weitet (Peristaltik). Der untere Ösophagussphinkter schützt vor aggressivem Magensaft-Reflux.',
        keyProcesses: [
          { title: '1. Orale Phase (willkürlich)', description: 'Die Zunge presst den geformten Bolus gegen den harten Gaumen und schiebt ihn nach hinten in den Rachen.' },
          { title: '2. Pharyngeale Phase (Reflex)', description: 'Gaumensegel schließt den Nasenrachen, Kehldeckel (Epiglottis) kippt über den Kehlkopf – die Atmung pausiert kurz.' },
          { title: '3. Ösophageale Phase (Peristaltik)', description: 'Primäre Kontraktionswelle (Ring- & Längsmuskulatur) schiebt den Bolus in 4–8 s durch den UÖS in den Magen.' }
        ],
        facts: [
          'Die Innenschicht besitzt ein robustes mehrschichtiges unverhorntes Plattenepithel zum Schutz vor mechanischer Reibung.',
          'Steigt Magensäure zurück nach oben, entsteht das typische brennende Gefühl von Sodbrennen.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Wandschichten des gesamten Verdauungstraktes (von innen nach außen): Mukosa → Submukosa → Muskularis (Ring-/Längs-) → Adventitia/Serosa.',
        vocabulary: [
          { term: 'Peristaltik', explanation: 'Propulsive Kontraktionswellen der Wandmuskulatur.' },
          { term: 'Reflux', explanation: 'Zurückfließen von saurem Mageninhalt in die Speiseröhre.' }
        ],
        quiz: {
          question: 'Welche Muskelart bildet das untere Drittel der menschlichen Speiseröhre?',
          options: ['Ausschließlich Skelettmuskulatur', 'Ausschließlich Herzmuskulatur', 'Glatte Muskulatur', 'Keine Muskulatur'],
          correctIndex: 2,
          explanation: 'Oben liegt quergestreifte Muskulatur, in der Mitte eine Mischung, und im unteren Drittel reine glatte Muskulatur.'
        }
      },
      uni: {
        tagline: 'Ösophageale Wandschichten, primäre/sekundäre Peristaltik und His-Winkel als Antirefluxbarriere.',
        summary:
          'Der Ösophagus besitzt statt einer Serosa größtenteils eine Adventitia (Ausnahme kurzer intraabdomineller Abschnitt). Das mehrschichtig unverhornte Plattenepithel geht an der Z-Linie (Ora serrata) abrupt in das einschichtig hochprismatische Epithel des Magens über.',
        howItWorks:
          'Die Koordination erfolgt im oberen Abschnitt vagal-somatisch (Nucl. ambiguus), distal über den Plexus myentericus (Auerbach) mit ACh (Kontraktion) und NO/VIP (rezeptive Relaxation des UÖS).',
        keyProcesses: [
          { title: 'Antireflux-Komplex', description: 'Tonus des unteren Ösophagussphinkters (UÖS), Crus dextrum des Diaphragmas, spitzer His-Winkel und Gubernakulum.' },
          { title: 'Submuköse Plexus', description: 'Drüsen der Submukosa (Gll. oesophageae) produzieren schützenden Schleim; Venenplexus bilden portokavale Anastomosen.' },
          { title: 'Lymphabfluss', description: 'Dreigeteilt Richtung zervikale, mediastinale und zöliakale Lymphknoten (relevant bei Karzinom).' }
        ],
        facts: [
          'Chronischer Reflux kann eine intestinale Metaplasie (Barrett-Ösophagus) mit erhöhtem Adenokarzinom-Risiko auslösen.',
          'Bei Achalasie fehlt die NO-vermittelte Relaxation des UÖS („Sektglasform“ im Breischluck).'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Bei portaler Hypertension (z. B. Leberzirrhose) erweitern sich die submukösen Venen zu lebensgefährlich blutenden Ösophagusvarizen.',
        vocabulary: [
          { term: 'Z-Linie', explanation: 'Scharfer Epithelübergang vom Plattenepithel des Ösophagus zum Zylinderepithel des Magens.' },
          { term: 'Plexus myentericus (Auerbach)', explanation: 'Zwischen Ring- und Längsmuskulatur gelegener Plexus zur Steuerung der Peristaltik.' },
          { term: 'Achalasie', explanation: 'Motilitätsstörung mit gestörter UÖS-Erschlaffung und fehlender propulsiver Peristaltik.' }
        ],
        quiz: {
          question: 'Welche Neurotransmitter vermitteln die physiologische Relaxation des unteren Ösophagussphinkters?',
          options: ['Noradrenalin und Histamin', 'NO (Stickstoffmonoxid) und VIP', 'Glutamat und Aspartat', 'Insulin und Glukagon'],
          correctIndex: 1,
          explanation: 'Inhibitorische Neurone des Plexus myentericus setzen NO und VIP frei, um den UÖS während des Schluckens zu öffnen.'
        }
      }
    }
  },
  {
    id: 'magen',
    name: 'Magen',
    latinName: 'Gaster (Ventriculus)',
    everydayName: 'Säure-Mischer & Essensspeicher',
    systemId: 'verdauung',
    region: 'bauch-becken',
    hotspot: { x: 196, y: 295 },
    animationId: 'digestion',
    metrics: [
      { label: 'Fassungsvermögen', value: 'ca. 1,2 – 1,5 L' },
      { label: 'pH-Wert', value: '1,5 – 2,0 (sauer!)' },
      { label: 'Verweildauer', value: '2 – 6 Stunden' }
    ],
    relatedIds: ['speiseroehre', 'leber', 'bauchspeicheldruese', 'duenndarm'],
    levels: {
      grundschule: {
        tagline: 'Der kräftige Muskelsack, der dein Essen zu Suppe rührt und Keime wegputzt.',
        summary:
          'Dein Magen sieht aus wie eine dicke Bohne oder ein J. Wenn das Essen ankommt, knetet er es stundenlang kräftig durch und mischt einen richtig sauren Magensaft dazu.',
        howItWorks:
          'Der saure Saft macht Bakterien aus dem Essen unschädlich und beginnt, wichtige Baustoffe (wie Eiweiß) klein zu schneiden. Wenn alles wie ein feiner Brei aussieht, lässt der Magen immer ein kleines Portiönchen weiter in den Dünndarm.',
        keyProcesses: [
          { title: 'Kneten & Mischen', description: 'Starke Muskeln im Magen drehen und drücken dein Essen hin und her.' },
          { title: 'Magensäure', description: 'Hilft beim Zerkleinern und hält ungebetene Bazillen fern.' },
          { title: 'Schutzschleim', description: 'Eine dicke Schleimdecke schützt den Magen davor, sich selbst wehzutun.' }
        ],
        facts: [
          'Wenn dein Magen knurrt, putzt er sich gerade selbst und schiebt Luft und Saft herum!',
          'Deine Magenwand baut alle paar Tage eine komplett frische Schleimschicht auf.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Ein ganz leichter Salat rutscht schon nach 2 Stunden durch den Magen – ein schweres Mittagessen bleibt bis zu 5 Stunden dort!',
        vocabulary: [
          { term: 'Magensäure', explanation: 'Sehr saure Flüssigkeit im Magen, die Essen auflöst und Keime tötet.' },
          { term: 'Magenpförtner', explanation: 'Der Muskelwächter am Ausgang, der den Brei nur löffelweise weiterlässt.' }
        ],
        quiz: {
          question: 'Warum greift die starke Magensäure deinen eigenen Magen nicht an?',
          options: ['Weil der Magen aus Knochen besteht', 'Weil ihn eine dicke Schleimschicht schützt', 'Weil die Säure gar nicht sauer ist', 'Weil sie sofort wegläuft'],
          correctIndex: 1,
          explanation: 'Eine spezielle, alkalische Schleimhautschicht legt sich wie ein Schutzschild über die Magenwand.'
        }
      },
      matura: {
        tagline: 'Zwischenspeicher, chemische Desinfektion und Start der Proteinverdauung.',
        summary:
          'Der J-förmige Magen gliedert sich in Kardia, Fundus, Corpus und Antrum mit Pylorus (Magenpförtner). Drei Muskelschichten durchmischen die Nahrung zum Chymus, während die Magenschleimhaut täglich 2–3 Liter Magensaft bildet.',
        howItWorks:
          'Belegzellen sezernieren Salzsäure (HCl, pH 1–2) und den Intrinsic Factor (wichtig für Vitamin-B12-Aufnahme). Hauptzellen produzieren das Enzymvorläuferprotein Pepsinogen, das durch HCl zu aktivem Pepsin umgewandelt wird und Proteine spaltet.',
        keyProcesses: [
          { title: 'Proteinspaltung', description: 'Pepsin spaltet langkettige Proteine in kürzere Polypeptide.' },
          { title: 'Denaturierung & Keimabwehr', description: 'HCl entfaltet Eiweiße und tötet die meisten verschluckten Mikroorganismen ab.' },
          { title: 'Portionierte Entleerung', description: 'Der Pylorus gibt den sauren Chymus schubweise ins Duodenum ab.' }
        ],
        facts: [
          'Das Bakterium Helicobacter pylori überlebt die Magensäure dank des Enzyms Urease und kann Magengeschwüre verursachen.',
          'Der Magen selbst resorbiert kaum Nährstoffe (Ausnahmen: wenig Wasser, Alkohol).'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Merke die 3 Zelltypen der Magendrüse: Nebenzellen (Schleim/HCO₃⁻), Hauptzellen (Pepsinogen), Belegzellen (HCl & Intrinsic Factor).',
        vocabulary: [
          { term: 'Chymus', explanation: 'Saurer, fein durchmischter Speisebrei am Magenausgang.' },
          { term: 'Intrinsic Factor', explanation: 'Glykoprotein der Belegzellen, unverzichtbar für Vitamin-B₁₂-Resorption.' }
        ],
        quiz: {
          question: 'Welche Zellen der Magenschleimhaut produzieren Salzsäure (HCl)?',
          options: ['Hauptzellen', 'Belegzellen (Parietalzellen)', 'Nebenzellen', 'Becherzellen'],
          correctIndex: 1,
          explanation: 'Belegzellen geben sowohl HCl (pH 1–2) als auch den Intrinsic Factor für Vitamin B12 ab.'
        }
      },
      uni: {
        tagline: 'Foveolae gastricae, H⁺/K⁺-ATPase der Parietalzellen und Gastrin/Histamin-Regulation.',
        summary:
          'Die Magenwand besitzt drei Muskelschichten (Fibrae obliquae, Stratum circulare, longitudinale). In den Drüsen der Regio fundica/corporis sitzen Mukushalszellen, Parietalzellen (intrazelluläre Canaliculi), Hauptzellen (Zymogengranula) und enterochromaffin-ähnliche (ECL) Zellen; im Antrum dominieren G-Zellen (Gastrin) und D-Zellen (Somatostatin).',
        howItWorks:
          'Die H⁺-Sekretion läuft über die apikale H⁺/K⁺-ATPase (Ziel von Protonenpumpenhemmern wie Omeprazol). Stimuliert wird sie durch Gastrin (CCK-B), Acetylcholin (M₃) und Histamin (H₂ → cAMP↑). Prostaglandine (E₂/I₂) schützen die Schleimhaut (Durchblutung↑, HCO₃⁻/Schleim↑).',
        keyProcesses: [
          { title: '3 Sekretionsphasen', description: 'Kephalische Phase (Vagus), gastrische Phase (Dehnung/Peptide → Gastrin), intestinale Phase (CCK/Sekretin hemmen).' },
          { title: 'Schleimhautbarriere', description: 'Unstirrable Schleim-HCO₃⁻-Schicht, schnelle Epithelerneuerung, Tight Junctions und hohe Mukosadurchblutung.' },
          { title: 'Rezeptive Relaxation', description: 'Der Fundus erschlafft vagal (NO/VIP) bei Nahrungsaufnahme ohne relevanten Druckanstieg.' }
        ],
        facts: [
          'NSAR (z. B. Ibuprofen, ASS) hemmen COX-1 und senken die schützenden Prostaglandine – Risiko für Ulcus ventriculi.',
          'Die Magenstraße (Curvatura minor) leitet Flüssigkeiten schnell Richtung Pylorus.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein chronischer Ausfall der Belegzellen (Autoimmungastritis Typ A) führt mangels Intrinsic Factor zur perniziösen Anämie (Vitamin-B₁₂-Mangel).',
        vocabulary: [
          { term: 'H⁺/K⁺-ATPase', explanation: 'Protonenpumpe in den Canaliculi der Parietalzellen.' },
          { term: 'ECL-Zellen', explanation: 'Schütten parakrin Histamin auf Gastrin-/ACh-Reiz aus.' },
          { term: 'Truncus coeliacus', explanation: 'Arterielle Hauptversorgung des Magens über Aa. gastricae, gastroomentales und breves.' }
        ],
        quiz: {
          question: 'Über welchen Rezeptor steigert Histamin die Salzsäuresekretion in den Parietalzellen?',
          options: ['H₁-Rezeptor (IP₃)', 'H₂-Rezeptor (cAMP↑)', 'M₁-Rezeptor', 'β₂-Rezeptor'],
          correctIndex: 1,
          explanation: 'ECL-Zellen setzen Histamin frei, das an H₂-Rezeptoren der Parietalzelle bindet und über G_s/cAMP die H⁺/K⁺-ATPase aktiviert.'
        }
      }
    }
  },
  {
    id: 'leber',
    name: 'Leber',
    latinName: 'Hepar',
    everydayName: 'Die riesige Chemie- & Entgiftungsfabrik',
    systemId: 'verdauung',
    region: 'bauch-becken',
    hotspot: { x: 158, y: 287 },
    animationId: 'digestion',
    metrics: [
      { label: 'Gewicht', value: 'ca. 1,5 kg' },
      { label: 'Galle/Tag', value: '0,6 – 1 Liter' },
      { label: 'Blutfluss', value: '~1,5 L / min' }
    ],
    relatedIds: ['gallenblase', 'bauchspeicheldruese', 'magen', 'duenndarm', 'zwerchfell'],
    levels: {
      grundschule: {
        tagline: 'Die fleißige Fabrik rechts im Bauch, die putzt, speichert und Galle baut.',
        summary:
          'Die Leber ist das größte innere Organ deines Körpers. Sie liegt rechts oben im Bauch direkt unter den Rippen und macht über 500 verschiedene Aufgaben jeden einzelnen Tag!',
        howItWorks:
          'Alles, was dein Darm aus dem Essen aufnimmt, fließt zuerst zur Leber zur Kontrolle. Sie filtert schädliche Stoffe heraus, speichert Zucker als Energie-Schatz und baut den gelb-grünen Gallensaft für die Fettverdauung.',
        keyProcesses: [
          { title: 'Putzen & Entgiften', description: 'Die Leber fängt Giftstoffe ab und macht sie harmlos.' },
          { title: 'Energie bunkern', description: 'Ist zu viel Zucker im Blut, hebt die Leber ihn für später auf.' },
          { title: 'Galle herstellen', description: 'Galle hilft im Darm, Butter und Öl in winzige Tröpfchen zu zerlegen.' }
        ],
        facts: [
          'Die Leber hat eine Superkraft: Fehlt ein Stück, kann sie wieder nachwachsen!',
          'Sie erzeugt dabei so viel Wärme, dass sie mithilft, deinen Körper schön warm zu halten.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Deine Leber ist fast so schwer wie anderthalb große Milchpackungen und das zweitgrößte Organ nach der Haut!',
        vocabulary: [
          { term: 'Galle', explanation: 'Eine gelb-grüne Flüssigkeit aus der Leber, die Fette wie Spülmittel löst.' },
          { term: 'Entgiften', explanation: 'Schädliche Stoffe so umbauen, dass der Körper sie loswerden kann.' }
        ],
        quiz: {
          question: 'Welche besondere Fähigkeit hat die Leber?',
          options: ['Sie pumpt Luft', 'Sie kann verlorenes Gewebe wieder nachwachsen lassen', 'Sie bildet Zähne', 'Sie steuert die Finger'],
          correctIndex: 1,
          explanation: 'Die Leber besitzt eine beeindruckende Regenerationskraft – selbst große Teilverluste können nachwachsen.'
        }
      },
      matura: {
        tagline: 'Zentrales Stoffwechsel-, Synthese-, Speicher- und Entgiftungsorgan.',
        summary:
          'Die dunkelbraune Leber (ca. 1,5 kg) liegt im rechten Oberbauch und wird doppelt mit Blut versorgt: sauerstoffreich durch die Leberarterie und nährstoffreich aus dem Darm durch die Pfortader (Vena portae).',
        howItWorks:
          'In den sechseckigen Leberläppchen verarbeiten Hepatozyten Nährstoffe: Sie regulieren den Blutzucker (Glykogenaufbau/-abbau), bauen Proteine (Albumin, Gerinnungsfaktoren), produzieren Galle zur Fettemulgierung und entgiften Ammoniak im Harnstoffzyklus.',
        keyProcesses: [
          { title: 'Läppchen-Architektur', description: 'Sechseckige Leberläppchen filtern Blut von außen (Glisson-Trias: Pfortader + Leberarterie) nach innen zur Zentralvene.' },
          { title: 'Stoffwechsel & Synthese', description: 'Glykogenese, Glykogenolyse, Glukoneogenese, Plasmaprotein- (Albumin, Gerinnung) und Harnstoffsynthese.' },
          { title: 'Gallenbildung & Entgiftung', description: 'Gallensäuren emulgieren Fette zu Mizellen; CYP450-Enzyme bauen Alkohol, Medikamente und Bilirubin ab.' }
        ],
        facts: [
          'Rund 75 % des Blutes in der Leber stammen aus der nährstoffreichen Pfortader, ~25 % aus der A. hepatica.',
          'Die Leber speichert Eisen, Kupfer, Vitamin A, D, E, K und Vitamin B₁₂.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Funktionskette: Hämoglobin-Abbau → Bilirubin → Konjugation in der Leber → Ausscheidung über Galle in den Darm (braune Stuhlfarbe).',
        vocabulary: [
          { term: 'Vena portae', explanation: 'Pfortader, die nährstoffreiches Venenblut aus dem Verdauungstrakt zur Leber bringt.' },
          { term: 'Glykogen', explanation: 'Speicherform von Glukose in Leber und Skelettmuskulatur.' }
        ],
        quiz: {
          question: 'Über welches Gefäß gelangt nährstoffreiches Blut direkt vom Darm in die Leber?',
          options: ['Aorta', 'Lungenarterie', 'Pfortader (Vena portae)', 'Untere Hohlvene'],
          correctIndex: 2,
          explanation: 'Die Vena portae sammelt das venöse Blut von Darm, Magen und Milz und führt es zur Filterung direkt in die Leber.'
        }
      },
      uni: {
        tagline: 'Leberläppchen/Azini, Sinusoide, Kupffer- & Ito-Zellen, Phase-I/II-Biotransformation.',
        summary:
          'Das Hepar gliedert sich funktionell in 8 Couinaud-Segmente. Die histologische Einheit ist das sechseckige Leberläppchen (V. centralis + Glisson-Trias) bzw. der metabolische Leberazinus (Zone 1–3). Die Sinusoide besitzen fenestriertes Endothel ohne Basalmembran und den Disse-Raum.',
        howItWorks:
          'Hepatozyten leisten Gluconeogenese, Harnstoffzyklus (NH₄⁺ → Harnstoff), Ketogenese, Plasmaproteinsynthese und CYP450-abhängige Phase-I- (Oxidation/Hydroxylierung) sowie Phase-II-Reaktionen (Glukuronidierung). Gallensäuren unterliegen dem enterohepatischen Kreislauf (~95 % Rückresorption im terminalen Ileum).',
        keyProcesses: [
          { title: 'Nicht-parenchymale Zellen', description: 'Kupffer-Zellen (Makrophagen), Ito-Zellen (Vitamin-A-Speicher, Kollagen bei Fibrose), Sinusoid-Endothel.' },
          { title: 'Glisson-Trias', description: 'Ast der A. hepatica propria, Ast der V. portae und Ductus bilifer interlobularis.' },
          { title: 'Metabolische Zonierung', description: 'Zone 1 (periportal, O₂-reich): Gluconeogenese, Harnstoffzyklus. Zone 3 (perizentral): Glykolyse, CYP450-Entgiftung.' }
        ],
        facts: [
          'First-Pass-Effekt: Oral aufgenommene Pharmaka passieren vor dem großen Kreislauf zunächst die Leber.',
          'Prothrombinzeit/INR und Albumin sind zentrale Parameter der Lebersyntheseleistung.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Bei chronischer Schädigung (Alkohol, Virushepatitis) wandeln sich Ito-Zellen in Myofibroblasten um → Leberzirrhose mit portaler Hypertension und Ikterus.',
        vocabulary: [
          { term: 'Disse-Raum', explanation: 'Spaltraum zwischen fenestriertem Sinusoidendothel und Hepatozyten-Mikrovilli.' },
          { term: 'Ito-Zellen', explanation: 'Perisinusoidale Sternzellen; speichern Vitamin A, treiben Fibrose an.' },
          { term: 'Glisson-Trias', explanation: 'Portalfeld mit Pfortaderast, Arterienast und Gallengang.' }
        ],
        quiz: {
          question: 'Welche Zellen der Leber sind hauptverantwortlich für die überschießende Kollagenproduktion bei Leberfibrose und -zirrhose?',
          options: ['Kupffer-Zellen', 'Hepatozyten', 'Ito-Zellen (hepatische Sternzellen)', 'Cholangiozyten'],
          correctIndex: 2,
          explanation: 'Bei Entzündung werden Ito-Zellen (Sternzellen im Disse-Raum) aktiviert und differenzieren zu kollagenproduzierenden Myofibroblasten.'
        }
      }
    }
  },
  {
    id: 'gallenblase',
    name: 'Gallenblase',
    latinName: 'Vesica biliaris',
    everydayName: 'Kleiner Fett-Löser-Speicher',
    systemId: 'verdauung',
    region: 'bauch-becken',
    hotspot: { x: 162, y: 311 },
    animationId: 'digestion',
    metrics: [
      { label: 'Volumen', value: 'ca. 30 – 50 ml' },
      { label: 'Länge', value: 'ca. 8 – 10 cm' },
      { label: 'Eindickung', value: 'bis 10-fach' }
    ],
    relatedIds: ['leber', 'bauchspeicheldruese', 'duenndarm'],
    levels: {
      grundschule: {
        tagline: 'Das kleine grüne Beutelchen unter der Leber, das den Gallensaft aufbewahrt.',
        summary:
          'Wenn du gerade nichts Fettiges isst, hebt die kleine birnenförmige Gallenblase die Galle aus der Leber sicher auf. Sobald Pommes, Butterbrot oder Eis kommen, spritzt sie den Saft in den Darm.',
        howItWorks:
          'Die Galle wirkt genau wie ein paar Tropfen Spülmittel im fettigen Geschirrwasser: Sie teilt große Fettkleckse in ganz winzige Tröpfchen auf, damit dein Darm sie aufnehmen kann.',
        keyProcesses: [
          { title: 'Galle sammeln', description: 'Die Leber macht die Galle – die Gallenblase lagert sie ein.' },
          { title: 'Dicker machen', description: 'Sie entzieht Wasser, damit der Saft extra stark ist.' },
          { title: 'Bei Bedarf spritzen', description: 'Bei fettem Essen zieht sie sich zusammen und hilft dem Darm.' }
        ],
        facts: [
          'Man kann zur Not auch ohne Gallenblase leben – dann tröpfelt die Galle direkt aus der Leber in den Darm.',
          'Die Galle ist eigentlich gelb-grün und schmeckt extrem bitter!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Galle wirkt bei der Fettverdauung fast genauso wie Spülmittel bei einem fettigen Pfannenboden!',
        vocabulary: [
          { term: 'Gallenblase', explanation: 'Ein kleiner Sammelbeutel direkt unter der Leber.' },
          { term: 'Fett-Tröpfchen', explanation: 'Kleine Kügelchen, die der Körper gut weiterverarbeiten kann.' }
        ],
        quiz: {
          question: 'Welches Organ stellt die Galle eigentlich her?',
          options: ['Der Magen', 'Die Leber', 'Die Gallenblase selbst', 'Die Lunge'],
          correctIndex: 1,
          explanation: 'Die Leber produziert die Galle; die Gallenblase speichert und dickt sie lediglich ein!'
        }
      },
      matura: {
        tagline: 'Speicher- und Eindickungsorgan für die in der Leber gebildete Galle.',
        summary:
          'Die Gallenblase sitzt an der Unterseite der Leber. Zwischen den Mahlzeiten speichert sie die Galle und konzentriert sie durch Wasserentzug auf das 5- bis 10-Fache. Bei fettreichem Chymus gibt sie die Galle über den Gallengang ins Duodenum ab.',
        howItWorks:
          'Gelangen Fette in den Zwölffingerdarm, schütten Darmzellen das Hormon Cholezystokinin (CCK) aus. CCK bewirkt eine Kontraktion der Gallenblase und eine Entspannung des Schließmuskels (Sphincter Oddi).',
        keyProcesses: [
          { title: 'Konzentration', description: 'Aktive Na⁺/H₂O-Resorption durch das Gallenblasenepithel.' },
          { title: 'Hormonelle Entleerung', description: 'CCK aus I-Zellen des Duodenums startet die Kontraktion.' },
          { title: 'Emulgierung', description: 'Gallensäuren enthalten wasser- und fettlösliche Enden und bilden Mizellen.' }
        ],
        facts: [
          'Ungleichgewichte zwischen Cholesterin und Gallensäuren können zur Bildung von Gallensteinen (Cholelithiasis) führen.',
          'Galle enthält keine Verdauungsenzyme, sondern Gallensäuren, Phospholipide, Cholesterin und Bilirubin.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Wichtig: Galle enthält KEINE Enzyme! Ihre Wirkung ist rein physikalisch (Oberflächenvergrößerung durch Emulgierung).',
        vocabulary: [
          { term: 'Cholezystokinin (CCK)', explanation: 'Gewebshormon, das Gallenblasenkontraktion und Pankreasenzymabgabe auslöst.' },
          { term: 'Mizellen', explanation: 'Winzige Transportkugeln aus Gallensäuren und gespaltenen Fetten.' }
        ],
        quiz: {
          question: 'Welches Hormon löst die Kontraktion der Gallenblase nach einer fettreichen Mahlzeit aus?',
          options: ['Insulin', 'Adrenalin', 'Cholezystokinin (CCK)', 'Calcitonin'],
          correctIndex: 2,
          explanation: 'Fette im Duodenum stimulieren die CCK-Freisetzung, worauf sich die Gallenblase entleert.'
        }
      },
      uni: {
        tagline: 'Vesica biliaris, Ductus choledochus, Papilla Vateri und Konkrement-Pathophysiologie.',
        summary:
          'Die Gallenblase gliedert sich in Fundus, Corpus und Collum und mündet über den Ductus cysticus (Plica spiralis) in den Ductus choledochus. Dieser vereint sich meist mit dem Ductus pancreaticus zur Ampulla hepatopancreatica (Papilla duodeni major / Vateri).',
        howItWorks:
          'Das einschichtig hochprismatische Epithel mit Mikrovilli konzentriert die Lebergalle via Na⁺/K⁺-ATPase und Aquaporinen. Eine Muscularis mucosae fehlt; die Tunica muscularis besteht aus scherengitterartig verflochtener glatter Muskulatur. Versorgt wird sie über die A. cystica (Calot-Dreieck).',
        keyProcesses: [
          { title: 'Calot-Dreieck', description: 'Begrenzt von Ductus hepaticus communis, Ductus cysticus und Leberunterrand (enthält A. cystica).' },
          { title: 'Gallensäure-Pool', description: 'Etwa 2–4 g Gallensäuren zirkulieren 6–10× täglich im enterohepatischen Kreislauf.' },
          { title: 'Steinarten', description: 'Cholesterinsteine (~80 %), schwarze Pigmentsteine (Hämolyse) und braune Pigmentsteine (Infekt).' }
        ],
        facts: [
          'Die 6-F-Regel beschreibt klassische Risikofaktoren für Cholesterinsteine (female, forty, fat, fertile, fair, family).',
          'Die Gallenblase projiziert sich an die Kreuzung von rechtem Rippenbogen und Medioklavikularlinie (Murphy-Zeichen).'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Ein eingeklemmter Stein an der Papilla Vateri kann einen Verschlussikterus und eine akute biliäre Pankreatitis verursachen.',
        vocabulary: [
          { term: 'Calot-Dreieck', explanation: 'Zentrale chirurgische Orientierungsregion bei der Cholezystektomie.' },
          { term: 'Papilla duodeni major', explanation: 'Vatersche Papille im Duodenum mit Sphincter Oddi.' },
          { term: 'Murphy-Zeichen', explanation: 'Schmerzbedingter Atemstopp bei Palpation der entzündeten Gallenblase.' }
        ],
        quiz: {
          question: 'Welche Arterie zieht typischerweise durch das Calot-Dreieck zur Versorgung der Gallenblase?',
          options: ['A. gastrica sinistra', 'A. cystica', 'A. lienalis', 'A. mesenterica inferior'],
          correctIndex: 1,
          explanation: 'Die A. cystica (meist Ast des R. dexter der A. hepatica propria) verläuft typischerweise im Calot-Dreieck.'
        }
      }
    }
  },
  {
    id: 'bauchspeicheldruese',
    name: 'Bauchspeicheldrüse',
    latinName: 'Pancreas',
    everydayName: 'Enzym- & Zucker-Steuerwerk',
    systemId: 'verdauung',
    region: 'bauch-becken',
    hotspot: { x: 185, y: 317 },
    animationId: 'endocrine',
    metrics: [
      { label: 'Länge', value: 'ca. 15 – 20 cm' },
      { label: 'Saft/Tag', value: '1,5 – 2 Liter' },
      { label: 'Inselzellen', value: '~1 – 2 Mio.' }
    ],
    relatedIds: ['leber', 'magen', 'duenndarm', 'hypothalamus-hypophyse'],
    levels: {
      grundschule: {
        tagline: 'Eine Doppel-Superkraft: hilft beim Essen-Zerlegen UND regelt den Zucker im Blut.',
        summary:
          'Hinter deinem Magen liegt eine kleine, längliche Drüse wie ein schmales Blatt. Sie macht zwei richtig wichtige Jobs auf einmal!',
        howItWorks:
          'Job 1: Sie schickt starke Verdauungs-Helfer in den Darm, die Zucker, Eiweiß und Fett klein schneiden. Job 2: Sie verschickt die Botenstoffe Insulin und Glukagon ins Blut, damit du immer genau genug Energie hast.',
        keyProcesses: [
          { title: 'Verdauungssaft', description: 'Zerlegt fast alles aus deinem Mittagessen in winzige Stücke.' },
          { title: 'Insulin (Zucker rein)', description: 'Sperrt nach dem Essen die Zellen auf, damit Zucker hineindarf.' },
          { title: 'Glukagon (Zucker raus)', description: 'Holt bei Hunger Zucker-Energie aus der Leber zurück ins Blut.' }
        ],
        facts: [
          'Wenn die Bauchspeicheldrüse zu wenig Insulin macht, nennt man das Diabetes (Zuckerkrankheit).',
          'Die kleinen Inseln in der Drüse sehen unter dem Mikroskop wirklich wie kleine Inselchen aus!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Insulin wirkt genau wie ein kleiner Haustürschlüssel für deine Körperzellen!',
        vocabulary: [
          { term: 'Insulin', explanation: 'Ein Botenstoff, der Zucker aus dem Blut in die Zellen lässt.' },
          { term: 'Glukagon', explanation: 'Der Gegenspieler von Insulin – er holt Energie bei Hunger wieder hervor.' }
        ],
        quiz: {
          question: 'Was macht der Botenstoff Insulin nach einer süßen Mahlzeit?',
          options: ['Es senkt den Blutzucker, indem es Zucker in die Zellen lässt', 'Es macht das Blut blau', 'Es schickt Luft in die Lunge', 'Es baut Knochen ab'],
          correctIndex: 0,
          explanation: 'Insulin öffnet den Zellen die „Türen“ für Glukose, damit der Blutzuckerspiegel wieder normal sinkt.'
        }
      },
      matura: {
        tagline: 'Gemischte Drüse mit exokriner Verdauungs- und endokriner Blutzuckerfunktion.',
        summary:
          'Das Pankreas liegt retroperitoneal hinter dem Magen. Der große exokrine Anteil (98 %) bildet täglich bis zu 2 L enzym- und bikarbonatreiches Sekret. Die Langerhans-Inseln (endokrin, 2 %) steuern über Insulin und Glukagon den Blutzuckerspiegel.',
        howItWorks:
          'Exokrin: Bikarbonat neutralisiert den sauren Magenbrei; Lipasen, Amylasen und Proteasen (Trypsinogen) spalten alle drei Hauptnährstoffe. Endokrin: β-Zellen sezernieren Insulin (Blutzucker↓), α-Zellen Glukagon (Blutzucker↑) nach dem Prinzip der negativen Rückkopplung.',
        keyProcesses: [
          { title: 'Exokrine Neutralisation', description: 'HCO₃⁻ hebt den pH im Duodenum von ~2 auf ~7–8 für optimale Enzymaktivität.' },
          { title: 'Insulin (anabol)', description: 'Fördert Glukoseaufnahme (Muskel/Fett), Glykogen- und Fettspeicherung.' },
          { title: 'Glukagon (katabol)', description: 'Aktiviert Glykogenabbau und Glukoneogenese in der Leber bei Fasten oder Sport.' }
        ],
        facts: [
          'Proteasen werden als inaktive Vorstufen (Zymogene) produziert, damit sich das Pankreas nicht selbst verdaut!',
          'Typ-1-Diabetes ist eine Autoimmunerkrankung gegen die insulinproduzierenden β-Zellen.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Antagonismus: Insulin senkt den Blutzucker (Normalbereich nüchtern ~70–100 mg/dL); Glukagon, Adrenalin und Cortisol erhöhen ihn.',
        vocabulary: [
          { term: 'Langerhans-Inseln', explanation: 'Endokrine Zellhaufen für Insulin (β-Zellen) und Glukagon (α-Zellen).' },
          { term: 'Zymogene', explanation: 'Inaktive Enzymvorstufen, die erst im Dünndarm aktiviert werden.' }
        ],
        quiz: {
          question: 'Warum produziert das Pankreas eiweißspaltende Enzyme zunächst als inaktive Vorstufen (z. B. Trypsinogen)?',
          options: ['Um Platz zu sparen', 'Zum Schutz vor Selbstverdauung der Drüse', 'Weil sie nur im Magen wirken', 'Weil sie sonst zu süß wären'],
          correctIndex: 1,
          explanation: 'Erst im Duodenum aktiviert Enterokinase Trypsinogen zu Trypsin – so bleibt das Pankreasgewebe geschützt.'
        }
      },
      uni: {
        tagline: 'Sekundär retroperitoneales Organ mit rein serösen Azini und endokrinem Inselapparat.',
        summary:
          'Das Pankreas (Caput, Corpus, Cauda) besitzt zentroazinäre Zellen (HCO₃⁻-Sekretion via CFTR/Cl⁻-HCO₃⁻-Austauscher) und seröse Azini (Zymogene). Die Langerhans-Inseln enthalten β-Zellen (~60–70 %, Insulin), α-Zellen (~20 %, Glukagon), δ-Zellen (Somatostatin) und PP-Zellen.',
        howItWorks:
          'Glukose tritt über GLUT2 in β-Zellen ein → Glykolyse/ATP↑ → K_ATP-Kanäle schließen → Depolarisation → Ca²⁺-Einstrom → Insulin-Exozytose. Insulin bindet an eine Rezeptortyrosinkinase (PI3K/Akt → GLUT4-Translokation in Muskel & Fettgewebe). Exokrin steuern Sekretin (HCO₃⁻) und CCK (Enzyme).',
        keyProcesses: [
          { title: 'Insulin-Signalkaskade', description: 'RTK-Autophosphorylierung → IRS → PI3K → Akt → GLUT4-Einbau & Glykogensynthase-Aktivierung.' },
          { title: 'Enzymaktivierung', description: 'Bürstensaum-Enteropeptidase spaltet Trypsinogen → Trypsin aktiviert weitere Proenzyme.' },
          { title: 'Somatostatin', description: 'δ-Zellen hemmen parakrin sowohl Insulin- als auch Glukagonausschüttung.' }
        ],
        facts: [
          'C-Peptid wird äquimolar mit Insulin freigesetzt und misst die endogene β-Zell-Funktion.',
          'Sekundäre Retroperitoneallage erklärt die dumpf in den Rücken (gürtelförmig) ausstrahlenden Schmerzen bei Pankreatitis.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine vorzeitige intrazelluläre Trypsin-Aktivierung (z. B. durch Gallenstein oder Alkohol) führt zur akuten Pankreatitis mit lebensgefährlicher Autodigestion.',
        vocabulary: [
          { term: 'K_ATP-Kanal', explanation: 'ATP-sensitiver K⁺-Kanal der β-Zelle; Angriffspunkt von Sulfonylharnstoffen.' },
          { term: 'Zentroazinäre Zellen', explanation: 'Charakteristisches histologisches Merkmal des exokrinen Pankreas (HCO₃⁻-Bildung).' },
          { term: 'GLUT4', explanation: 'Insulinabhängiger Glukosetransporter in Skelettmuskel- und Fettzellen.' }
        ],
        quiz: {
          question: 'Welches Enzym der Dünndarmbürstensaummembran aktiviert Trypsinogen zu Trypsin?',
          options: ['Pepsin', 'Enteropeptidase (Enterokinase)', 'Lipase', 'Maltase'],
          correctIndex: 1,
          explanation: 'Enteropeptidase im Duodenum spaltet Trypsinogen zu aktivem Trypsin, das wiederum kaskadenartig alle weiteren Zymogene aktiviert.'
        }
      }
    }
  },
  {
    id: 'duenndarm',
    name: 'Dünndarm',
    latinName: 'Intestinum tenue',
    everydayName: 'Die lange Nährstoff-Sammelbahn',
    systemId: 'verdauung',
    region: 'bauch-becken',
    hotspot: { x: 180, y: 363 },
    animationId: 'digestion',
    metrics: [
      { label: 'Länge', value: 'ca. 4 – 5 Meter' },
      { label: 'Fläche (Zotten)', value: 'ca. 30 – 40 m²' },
      { label: 'Aufnahmeanteil', value: '~90 % der Nährstoffe' }
    ],
    relatedIds: ['magen', 'leber', 'bauchspeicheldruese', 'dickdarm'],
    levels: {
      grundschule: {
        tagline: 'Ein langer, gewundener Schlauch voller winziger Finger, die deine Energie einsammeln.',
        summary:
          'Obwohl er „Dünndarm“ heißt, ist er viel länger als du groß bist! Er liegt ordentlich zusammengefaltet in deinem Bauch. Hier holt sich dein Körper fast alle guten Stoffe aus deinem Essen.',
        howItWorks:
          'Innen sieht die Darmwand aus wie ein kuscheliger Teppich mit Millionen winziger Finger (Darmzotten). Sie saugen Zucker, Eiweiß, Fett und Vitamine auf und geben sie direkt ans Blut weiter.',
        keyProcesses: [
          { title: 'Fertig zerlegen', description: 'Säfte aus Leber und Bauchspeicheldrüse machen alles superwinzig.' },
          { title: 'Aufsaugen', description: 'Die weichen Darmzotten fangen alle Nährstoffe blitzschnell auf.' },
          { title: 'Weiterschieben', description: 'Alles, was übrig bleibt, wandert gemütlich weiter in den Dickdarm.' }
        ],
        facts: [
          'Wäre der Dünndarm ganz glatt, wäre er nur so groß wie ein Handtuch – durch seine Falten und Zotten wird er riesig wie eine kleine Wohnung!',
          'Dein Dünndarm ist etwa drei- bis viermal so lang wie du selbst.'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Das leise Gluckern in deinem Bauch zeigt, dass dein Dünndarm fleißig arbeitet!',
        vocabulary: [
          { term: 'Darmzotten', explanation: 'Millionen winziger Finger im Darm, die Nährstoffe ins Blut holen.' },
          { term: 'Nährstoffe', explanation: 'Energie- und Baustoffe aus dem Essen (Zucker, Fett, Eiweiß, Vitamine).' }
        ],
        quiz: {
          question: 'Warum hat der Dünndarm innen so viele winzige Finger (Zotten)?',
          options: ['Um Essen zu kauen', 'Um die Oberfläche riesig groß zu machen und viel aufzunehmen', 'Damit er leiser gluckert', 'Um Luft zu atmen'],
          correctIndex: 1,
          explanation: 'Durch Falten, Zotten und Mikrovilli entsteht eine gewaltige Fläche, damit kaum ein Nährstoff verloren geht.'
        }
      },
      matura: {
        tagline: 'Hauptort der enzymatischen Endverdauung und aktiven Nährstoffresorption.',
        summary:
          'Der Dünndarm gliedert sich in Zwölffingerdarm (Duodenum), Leerdarm (Jejunum) und Krummdarm (Ileum). Durch Kerckring-Falten, Darmzotten und den Bürstensaum (Mikrovilli) wird die innere Resorptionsfläche um das ~600-Fache vergrößert.',
        howItWorks:
          'Monosaccharide und Aminosäuren gelangen per sekundär-aktivem Na⁺-Symport in die Darmzellen und weiter ins Pfortaderblut. Langkettige Fettsäuren werden nach der Emulgierung in den Enterozyten wieder verestert und als Chylomikronen über die Lymphe abtransportiert.',
        keyProcesses: [
          { title: 'Dreifache Oberflächenvergrößerung', description: 'Ringfalten (×3) → Zotten (×10) → Mikrovilli/Bürstensaum (×20).' },
          { title: 'Segmentationsbewegungen', description: 'Durchmischen den Chymus intensiv mit Enzymen und pressen ihn an die Zotten.' },
          { title: 'Spezialisierte Resorption', description: 'Eisen/Calcium vor allem im Duodenum; Vitamin B₁₂ und Gallensäuren gezielt im terminalen Ileum.' }
        ],
        facts: [
          'Rund 8–9 Liter Flüssigkeit (Trinkwasser + Verdauungssäfte) passieren pro Tag den Dünndarm; ~80 % werden schon hier rückresorbiert.',
          'Die Epithelzellen der Darmschleimhaut erneuern sich komplett alle 3–5 Tage.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Wichtig: Zucker & Aminosäuren → Pfortaderblut; langkettige Fette → Lymphe (Chylomikronen über Ductus thoracicus ins Venenblut).',
        vocabulary: [
          { term: 'Mikrovilli', explanation: 'Winzige Membranausstülpungen (Bürstensaum) auf jeder Enterozyten-Zelle.' },
          { term: 'Chylomikronen', explanation: 'Fetttransportkugeln, die aus den Darmzellen in die Lymphgefäße gelangen.' }
        ],
        quiz: {
          question: 'Über welchen Weg werden langkettige Nahrungsfette aus den Dünndarmzellen abtransportiert?',
          options: ['Direkt über die Lunge', 'Als Chylomikronen über die Lymphgefäße', 'Über die Gallenblase', 'Durch die Haut'],
          correctIndex: 1,
          explanation: 'Langkettige Fette werden in den Enterozyten zu Triglyceriden verestert, in Chylomikronen verpackt und über die Zottenlymphe abgeleitet.'
        }
      },
      uni: {
        tagline: 'Duodenum, Jejunum, Ileum mit Enterozyten-Transportern, Paneth-Zellen und Peyer-Plaques.',
        summary:
          'Histologisch differenzierbar durch Brunner-Drüsen (Duodenum, Submukosa), hohe Kerckring-Falten (Jejunum) und Peyer-Plaques (terminales Ileum). In den Lieberkühn-Krypten sitzen Stammzellen (Lgr5⁺) und Paneth-Zellen (Defensine, Lysozym).',
        howItWorks:
          'Glukose/Galaktose: apikaler SGLT1 (2 Na⁺-Symport), basolateraler GLUT2. Fruktose: GLUT5. Di-/Tripeptide: PEPT1 (H⁺-Symport). Lipide: Diffusion aus Mizellen → Re-Veresterung im glatten ER → ApoB-48-Chylomikronen. Die basolaterale Na⁺/K⁺-ATPase treibt alle sekundär-aktiven Transporte.',
        keyProcesses: [
          { title: 'Histologische Trias', description: 'Duodenum = Brunner-Drüsen; Jejunum = ausgeprägte Plicae circulares; Ileum = Peyer-Plaques (M-Zellen).' },
          { title: 'Bürstensaumenzyme', description: 'Laktase, Maltase, Saccharase, Enteropeptidase und Peptidasen direkt in der Glykokalyx.' },
          { title: 'Enterisches Nervensystem', description: 'Meissner-Plexus (Submukosa: Sekretion) und Auerbach-Plexus (Muskularis: Motilität).' }
        ],
        facts: [
          'Bei Laktoseintoleranz fehlt im Erwachsenenalter die Laktase – ungespaltene Laktose wirkt osmotisch und wird bakteriell vergoren.',
          'Die arterielle Versorgung erfolgt über A. mesenterica superior (Ausnahme proximal: Truncus coeliacus).'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Bei Zöliakie führt eine glutengetriggerte Immunreaktion zur Zottenatrophie und Kryptenhyperplasie mit schwerem Malabsorptionssyndrom.',
        vocabulary: [
          { term: 'SGLT1', explanation: 'Apikaler Na⁺-Glukose-Cotransporter (Grundlage der WHO-oralen Rehydratationslösung!).' },
          { term: 'Paneth-Körnerzellen', explanation: 'Sekretorische Abwehrzellen am Grund der Lieberkühn-Krypten.' },
          { term: 'Peyer-Plaques', explanation: 'Sekundär lymphatische Follikel im terminalen Ileum mit M-Zellen.' }
        ],
        quiz: {
          question: 'Welches histologische Merkmal ist pathognomonisch für das Duodenum?',
          options: ['Peyer-Plaques', 'Brunner-Drüsen in der Submukosa', 'Tänien und Haustren', 'Belegzellen'],
          correctIndex: 1,
          explanation: 'Nur im Duodenum liegen die mukösen, bikarbonatreichen Brunner-Drüsen (Gll. duodenales) in der Tela submucosa.'
        }
      }
    }
  },
  {
    id: 'dickdarm',
    name: 'Dickdarm & Mikrobiom',
    latinName: 'Intestinum crassum (Colon)',
    everydayName: 'Wasser-Sparer & Bakterien-WG',
    systemId: 'verdauung',
    region: 'bauch-becken',
    hotspot: { x: 150, y: 374 },
    animationId: 'digestion',
    metrics: [
      { label: 'Länge', value: 'ca. 1,5 Meter' },
      { label: 'Bakterien', value: '~38 Billionen!' },
      { label: 'Verweildauer', value: '12 – 48 Stunden' }
    ],
    relatedIds: ['duenndarm', 'harnblase', 'lymphknoten'],
    levels: {
      grundschule: {
        tagline: 'Hol dir das Wasser zurück und beherbergt Milliarden liebe Helfer-Bakterien!',
        summary:
          'Der Dickdarm legt sich wie ein großer Bilderrahmen um den Dünndarm herum. Alles, was der Körper nicht mehr braucht, kommt hier an. Der Dickdarm saugt das restliche Wasser heraus und macht den Rest bereit für die Toilette.',
        howItWorks:
          'In deinem Dickdarm wohnt eine riesige, freundliche Bakterien-WG (das Mikrobiom). Sie knabbern Ballaststoffe aus Äpfeln oder Vollkornbrot, stellen Vitamine her und helfen deiner Körperpolizei.',
        keyProcesses: [
          { title: 'Wasser sparen', description: 'Damit du nicht austrocknest, wird fast alles Wasser zurück in den Körper geholt.' },
          { title: 'Gute Bakterien füttern', description: 'Gemüse und Obst sind das Lieblingsfutter deiner Darm-Helfer.' },
          { title: 'Ausscheiden', description: 'Der Enddarm sammelt die Reste, bis du auf die Toilette gehst.' }
        ],
        facts: [
          'In deinem Dickdarm leben mehr Bakterien als du eigene Körperzellen hast – die meisten sind super nützlich!',
          'Am Anfang des Dickdarms hängt ein kleiner Zipfel: der Wurmfortsatz (oft einfach „Blinddarm“ genannt).'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Alle deine Darmbakterien zusammen wiegen ungefähr so viel wie eine große Tafel bis eineinhalb Tafeln Schokolade – oder sogar bis zu 200 Gramm bis 1 Kilogramm!',
        vocabulary: [
          { term: 'Mikrobiom', explanation: 'Die riesige Gemeinschaft aus nützlichen Bakterien in deinem Darm.' },
          { term: 'Ballaststoffe', explanation: 'Gesunde Pflanzenfasern, die deine guten Darmbakterien füttern.' }
        ],
        quiz: {
          question: 'Was macht der Dickdarm mit dem wässrigen Brei aus dem Dünndarm?',
          options: ['Er gibt noch viel mehr Wasser dazu', 'Er entzieht Wasser und dickt den Rest ein', 'Er schickt ihn zurück in den Mund', 'Er verwandelt ihn in Luft'],
          correctIndex: 1,
          explanation: 'Durch Wasserentzug spart dein Körper wertvolle Flüssigkeit und formt den Stuhl.'
        }
      },
      matura: {
        tagline: 'Wasser- und Elektrolytrückresorption, Eindickung und Symbiose mit dem Mikrobiom.',
        summary:
          'Das Intestinum crassum besteht aus Blinddarm (Caecum mit Appendix), Grimm- oder Dickdarm (Colon ascendens, transversum, descendens, sigmoideum) und Mastdarm (Rectum). Es besitzt keine Zotten, dafür tiefe Krypten mit vielen Becherzellen.',
        howItWorks:
          'Pro Tag entzieht der Dickdarm dem Darminhalt rund 1–1,5 Liter Wasser und Elektrolyte. Bakterien fermentieren unverdauliche Ballaststoffe zu kurzkettigen Fettsäuren und produzieren Vitamin K und B-Vitamine.',
        keyProcesses: [
          { title: 'Eindickung', description: 'Aktive Na⁺-Resorption zieht Wasser osmotisch nach.' },
          { title: 'Mikrobiom-Symbiose', description: 'Fermentation von Ballaststoffen zu Butyrat, Propionat und Acetat sowie Verdrängung von Krankheitserregern.' },
          { title: 'Appendix vermiformis', description: 'Lymphatisches Organ, das als „Rückzugsort“ (Safe House) für die Darmflora dienen kann.' }
        ],
        facts: [
          'Typische äußere Merkmale des Colons sind drei Längsmuskelstreifen (Tänien), Ausbuchtungen (Haustren) und Fettanhängsel.',
          'Die Appendix vermiformis liegt meist am McBurney-Punkt im rechten Unterbauch.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Strukturvergleich: Dünndarm = Zotten + Krypten; Dickdarm = KEINE Zotten, dafür tiefe, becherzellreiche Krypten!',
        vocabulary: [
          { term: 'Mikrobiom', explanation: 'Gesamtheit der Mikroorganismen im Darm (v. a. Firmicutes & Bacteroidetes).' },
          { term: 'Haustren / Tänien', explanation: 'Typische Ausbuchtungen und drei Längsmuskelbänder des Dickdarms.' }
        ],
        quiz: {
          question: 'Welches Vitamin wird maßgeblich von Bakterien im Dickdarm mitproduziert?',
          options: ['Vitamin C', 'Vitamin K', 'Vitamin D', 'Vitamin A'],
          correctIndex: 1,
          explanation: 'Darmbakterien synthetisieren Vitamin K (wichtig für die Blutgerinnung) sowie einige B-Vitamine.'
        }
      },
      uni: {
        tagline: 'Zottenfreies Kolonepithel, ENaC/Aldosteron-Resorption, kurzkettige Fettsäuren und Darm-Hirn-Achse.',
        summary:
          'Das Colon (einschichtig hochprismatisches Epithel mit ausgeprägten Krypten und Becherzellen) unterscheidet sich durch Tänien, Haustren, Plicae semilunares und Appendices epiploicae. Die vaskuläre Wasserscheide liegt am Cannon-Böhm-Punkt (Übergang A. mesenterica superior / inferior).',
        howItWorks:
          'Na⁺ wird apikal über ENaC (aldosteroninduziert) resorbiert; Cl⁻ im Austausch gegen HCO₃⁻. Kurzkettige Fettsäuren (v. a. Butyrat) sind Hauptenergiequelle der Kolonozyten und wirken antiinflammatorisch sowie epigenetisch (HDAC-Inhibition).',
        keyProcesses: [
          { title: 'Cannon-Böhm-Punkt', description: 'Linke Colonflexur: Übergang von Vagus- auf sakrale parasympathische Innervation (S2–S4) sowie SMA zu IMA.' },
          { title: 'Defäkationsreflex', description: 'Dehnung der Rektumwand relaxiert den inneren Sphinkter (glatt, autonom); äußerer Sphinkter (N. pudendus) willkürlich steuerbar.' },
          { title: 'Rektale Venenabflüsse', description: 'Proximal über V. portae; distal über V. cava inferior (Umgehung des First-Pass-Effekts bei Suppositorien).' }
        ],
        facts: [
          'Der menschliche Darm enthält rund 100–200 Millionen Neurone im ENS („Bauchhirn“).',
          'Die Darm-Hirn-Achse kommuniziert bidirektional über Vagus, Metaboliten (SCFAs), Tryptophan/Serotonin und Immunmediatoren.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine akute Ischämie manifestiert sich bevorzugt im Bereich des Griffiths-Punkts (linke Flexur) als kritische Wasserscheide.',
        vocabulary: [
          { term: 'Cannon-Böhm-Punkt', explanation: 'Versorgungsgrenze zwischen N. vagus/SMA und Plexus hypogastricus/IMA.' },
          { term: 'Butyrat', explanation: 'Kurzkettige Fettsäure; primäres Energiesubstrat der Kolonozyten.' },
          { term: 'ENaC', explanation: 'Aldosteronsensitiver epithelialer Natriumkanal im distalen Colon.' }
        ],
        quiz: {
          question: 'Welche kurzkettige Fettsäure dient den Kolonozyten als bevorzugte Energiequelle?',
          options: ['Laktat', 'Butyrat (Buttersäure)', 'Oxalat', 'Harnsäure'],
          correctIndex: 1,
          explanation: 'Butyrat entsteht durch bakterielle Fermentation von Ballaststoffen und versorgt das Kolonepithel direkt mit ATP.'
        }
      }
    }
  },
  {
    id: 'nieren',
    name: 'Nieren & Nephrone',
    latinName: 'Renes',
    everydayName: 'Die beiden Blut-Waschmaschinen',
    systemId: 'harnsystem',
    region: 'bauch-becken',
    hotspot: { x: 205, y: 332 },
    animationId: 'kidney',
    metrics: [
      { label: 'Nephrone/Niere', value: '~1 Million' },
      { label: 'Primärharn/Tag', value: 'ca. 180 Liter!' },
      { label: 'Endharn/Tag', value: 'ca. 1,5 Liter' }
    ],
    relatedIds: ['harnleiter', 'harnblase', 'arterien', 'nebennieren'],
    levels: {
      grundschule: {
        tagline: 'Zwei bohnenförmige Filter im unteren Rücken, die dein Blut rund um die Uhr waschen.',
        summary:
          'Du hast zwei Nieren – eine links und eine rechts in deinem Rücken, gut geschützt von den unteren Rippen. Jede ist ungefähr so groß wie eine große Bohne oder deine Faust.',
        howItWorks:
          'Jeden Tag fließt dein gesamtes Blut hunderte Male durch die Nieren! Sie sieben Schmutz, überflüssiges Salz und überschüssiges Wasser heraus. Alles Gute behalten sie im Körper, der Rest wird zu Pipi (Urin).',
        keyProcesses: [
          { title: 'Durchsieben', description: 'Millionen winziger Filter halten Blutzellen fest und lassen Abfall durch.' },
          { title: 'Gutes zurückholen', description: 'Wasser und wichtige Salze, die du noch brauchst, schicken sie ins Blut zurück.' },
          { title: 'Pipi machen', description: 'Der Rest tropft in die Harnblase.' }
        ],
        facts: [
          'Deine Nieren filtern an einem einzigen Tag so viel Flüssigkeit wie eine randvolle Badewanne!',
          'Wenn du wenig trinkst, wird dein Urin ganz dunkelgelb – ein Zeichen: Trink ein Glas Wasser!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Ein Mensch kann auch mit nur einer einzigen gesunden Niere völlig normal leben!',
        vocabulary: [
          { term: 'Nephron', explanation: 'Eines von rund einer Million mini-kleiner Filtereinheiten in jeder Niere.' },
          { term: 'Urin', explanation: 'Flüssiger Abfall aus Wasser und Stoffen, die der Körper nicht mehr braucht.' }
        ],
        quiz: {
          question: 'Was solltest du tun, wenn dein Urin sehr dunkelgelb aussieht?',
          options: ['Gar nichts mehr trinken', 'Mehr Wasser trinken', 'Die Luft anhalten', 'Ganz schnell rennen'],
          correctIndex: 1,
          explanation: 'Dunkler Urin bedeutet, dass deine Nieren Wasser sparen – ein gutes Zeichen, um etwas zu trinken!'
        }
      },
      matura: {
        tagline: 'Filter-, Osmoregulations- und Hormonorgan mit jeweils rund einer Million Nephronen.',
        summary:
          'Die paarigen Nieren liegen retroperitoneal an der hinteren Bauchwand. Ihre kleinste funktionelle Einheit ist das Nephron aus Nierenkörperchen (Glomerulus + Bowman-Kapsel) und Tubulussystem.',
        howItWorks:
          'Im Glomerulus werden täglich rund 180 Liter Primärharn ultrafiltriert (proteinfrei!). In den Tubuli und Sammelrohren werden etwa 99 % des Wassers, sowie Glukose und Salze gezielt zurückresorbiert, sodass ~1,5 L Endharn übrig bleiben.',
        keyProcesses: [
          { title: 'Filtration', description: 'Blutdruck presst Wasser und kleine Moleküle aus den Kapillaren in die Bowman-Kapsel.' },
          { title: 'Rückresorption & Sekretion', description: 'Nützliche Stoffe (100 % der Glukose) zurück ins Blut; Schadstoffe aktiv in den Harn.' },
          { title: 'Hormonsteuerung', description: 'ADH steuert den Wasserrückhalt; Renin regelt den Blutdruck; EPO fördert die Blutbildung.' }
        ],
        facts: [
          'Rund 20–25 % des gesamten Herzzeitvolumens fließen durch die kleinen Nieren (nur ~300 g Gesamtgewicht).',
          'Die rechte Niere steht wegen der Leber etwa 1–2 cm tiefer als die linke.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Drei zentrale Nierenhormone: Renin (Blutdruck↑ über RAAS), Erythropoetin/EPO (Erythrozyten↑) und Calcitriol (aktives Vitamin D).',
        vocabulary: [
          { term: 'Primärharn', explanation: 'Zell- und proteinfreies Filtrat im Glomerulus (~180 L/Tag).' },
          { term: 'ADH (Vasopressin)', explanation: 'Hormon aus der Hypophyse, das Wasserkanäle im Sammelrohr einbaut.' }
        ],
        quiz: {
          question: 'Wie viel Primärharn filtern beide Nieren gemeinsam ungefähr pro Tag?',
          options: ['ca. 1,5 Liter', 'ca. 10 Liter', 'ca. 180 Liter', 'ca. 1.000 Liter'],
          correctIndex: 2,
          explanation: 'Etwa 180 Liter Primärharn werden täglich gebildet – rund 99 % davon werden wieder rückresorbiert.'
        }
      },
      uni: {
        tagline: 'Glomeruläre Filtrationsbarriere, Gegenstrommultiplikator, RAAS und Säure-Basen-Regulation.',
        summary:
          'Die Blut-Harn-Schranke umfasst fenestriertes Endothel, negativ geladene Basalmembran (Heparansulfat) und Podozyten-Schlitzmembran (Nephrin/Podocin). Das Nephron gliedert sich in proximalen Tubulus, Henle-Schleife, distalen Tubulus und Sammelrohr.',
        howItWorks:
          'GFR (~125 ml/min) wird über den Bayliss-Effekt (myogen) und das tubuloglomeruläre Feedback (Macula densa) zwischen 80 und 180 mmHg konstant gehalten. Die Henle-Schleife erzeugt als Gegenstrommultiplikator den osmotischen Markgradienten (bis 1200 mosmol/kg); ADH baut Aquaporin-2 ins Sammelrohr ein.',
        keyProcesses: [
          { title: 'Proximaler Tubulus', description: 'Isotone Massenresorption: ~65 % Na⁺/H₂O, 100 % Glukose (SGLT2/1), Aminosäuren und ~85 % HCO₃⁻.' },
          { title: 'RAAS-Kaskade', description: 'Juxtaglomerulärer Apparat → Renin → Angiotensinogen → Ang I → (ACE) Ang II → Vasokonstriktion & Aldosteron↑.' },
          { title: 'Säure-Basen-Bilanz', description: 'Regeneration von HCO₃⁻ und Ausscheidung von H⁺ als NH₄⁺ und titrierbare Säure (Phosphatpuffer).' }
        ],
        facts: [
          'Der Tubulus ist Angriffspunkt wichtiger Diuretika: Schleifendiuretika (NKCC2), Thiazide (NCC), K⁺-sparend (ENaC/MR).',
          'Die Kreatinin-Clearance dient klinisch als Schätzparameter der GFR.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Bei chronischer Niereninsuffizienz entstehen renale Anämie (EPO↓), renale Osteopathie (Calcitriol↓/Phosphat↑) und arterielle Hypertonie.',
        vocabulary: [
          { term: 'Aquaporin-2', explanation: 'ADH-regulierte Wasserkanäle in den Hauptzellen des Sammelrohrs.' },
          { term: 'Tubuloglomeruläres Feedback', explanation: 'Die Macula densa misst die NaCl-Konzentration und reguliert das Vas afferens.' },
          { term: 'SGLT2-Inhibitoren', explanation: 'Blockieren die Glukoserückresorption im proximalen Tubulus (Diabetes & Herzinsuffizienz).' }
        ],
        quiz: {
          question: 'Welcher Transporter in der dicken aufsteigenden Henle-Schleife wird durch Schleifendiuretika (z. B. Furosemid) gehemmt?',
          options: ['SGLT2', 'NKCC2 (Na⁺/K⁺/2Cl⁻-Cotransporter)', 'ENaC', 'Aquaporin-2'],
          correctIndex: 1,
          explanation: 'Furosemid hemmt den apikalen NKCC2-Symporter in der dicken aufsteigenden Henle-Schleife und reduziert dadurch den Markgradienten.'
        }
      }
    }
  },
  {
    id: 'harnleiter',
    name: 'Harnleiter',
    latinName: 'Ureteres',
    everydayName: 'Die beiden Pipi-Transportröhren',
    systemId: 'harnsystem',
    region: 'bauch-becken',
    hotspot: { x: 162, y: 388 },
    animationId: 'kidney',
    metrics: [
      { label: 'Länge', value: 'ca. 25 – 30 cm' },
      { label: 'Durchmesser', value: 'ca. 3 – 5 mm' },
      { label: 'Engstellen', value: '3 Stück' }
    ],
    relatedIds: ['nieren', 'harnblase'],
    levels: {
      grundschule: {
        tagline: 'Zwei dünne Schläuche, die jeden fertigen Tropfen sicher zur Blase leiten.',
        summary:
          'Links und rechts führt ein ganz feiner Schlauch von jeder Niere hinunter bis zu deiner Harnblase. Sie sorgen dafür, dass kein einziger Tropfen wieder zurückläuft.',
        howItWorks:
          'Genau wie die Speiseröhre bewegen sich auch die Harnleiter in kleinen Wellen und schieben den Urin Tröpfchen für Tröpfchen nach unten.',
        keyProcesses: [
          { title: 'Verbindung', description: 'Jede Niere hat ihren eigenen Harnleiter zur Blase.' },
          { title: 'Schub-Wellen', description: 'Feine Muskeln drücken den Urin sanft vorwärts.' },
          { title: 'Ventil am Ende', description: 'Der schräge Eingang in die Blase verhindert das Zurückfließen.' }
        ],
        facts: [
          'Jede Minute laufen einige winzige Wellen durch deine Harnleiter – ganz ohne dass du es merkst!'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Auch die Harnleiter arbeiten gegen die Schwerkraft – sie funktionieren sogar im Liegen im Bett!',
        vocabulary: [
          { term: 'Harnleiter', explanation: 'Der dünne Verbindungsschlauch von einer Niere zur Harnblase.' }
        ],
        quiz: {
          question: 'Wohin transportieren die Harnleiter den Urin?',
          options: ['Direkt nach draußen', 'Von den Nieren in die Harnblase', 'In den Magen', 'In die Lunge'],
          correctIndex: 1,
          explanation: 'Die beiden Ureteren leiten den Endharn von jedem Nierenbecken hinunter in die Harnblase.'
        }
      },
      matura: {
        tagline: 'Retroperitoneale Muskelschläuche mit Peristaltik und Refluxschutz.',
        summary:
          'Die beiden 25–30 cm langen Ureteren verbinden Nierenbecken und Harnblase. Sie sind von speziellem Übergangsepithel (Urothel) ausgekleidet, das dehnbar und urindicht ist.',
        howItWorks:
          'Autonome Schrittmacherzellen im Nierenbecken lösen peristaltische Wellen aus, die den Harn kontinuierlich in die Blase befördern. Durch den schrägen Durchtritt durch die Blasenwand entsteht ein passiver Ventilmechanismus.',
        keyProcesses: [
          { title: '3 physiologische Engstellen', description: 'Nierenbeckenabgang, Kreuzung der Iliakalgefäße und Durchtritt durch die Blasenwand.' },
          { title: 'Urothel-Schutz', description: 'Spezialepithel schützt das umliegende Gewebe vor dem hyperosmolaren Harn.' },
          { title: 'Antireflux-Schutz', description: 'Steigender Blasendruck drückt den schräg verlaufenden Harnleiter automatisch zu.' }
        ],
        facts: [
          'Nierensteine bleiben typischerweise an einer der drei engen Stellen stecken und lösen starke Kolikschmerzen aus.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Nicht verwechseln: Ureter = Harnleiter (Niere → Blase, paarig); Urethra = Harnröhre (Blase → außen, unpaar)!',
        vocabulary: [
          { term: 'Urothel', explanation: 'Dehnbare, wasserdichte Übergangsschleimhaut der ableitenden Harnwege.' },
          { term: 'Vesikoureteraler Reflux', explanation: 'Krankhaftes Zurückfließen von Harn Richtung Niere.' }
        ],
        quiz: {
          question: 'Was bedeutet der Begriff „Ureter“?',
          options: ['Harnröhre', 'Harnleiter', 'Nierenkörperchen', 'Gallengang'],
          correctIndex: 1,
          explanation: 'Der paarige Ureter (Harnleiter) verbindet Niere und Harnblase; die Urethra ist die unpaare Harnröhre.'
        }
      },
      uni: {
        tagline: 'Retroperitonealer Muskelschlauch mit Urothel, Kreuzungsbeziehungen und intramuralem Verlauf.',
        summary:
          'Der Ureter weist innen Urothel (Deckzellen mit Uroplakin-Plaques), eine zweischichtige glatte Muskularis (innen längs, außen ringförmig – umgekehrt zum Darm!) und eine Adventitia auf. Er unterkreuzt die A. uterina (Frau) bzw. den Ductus deferens (Mann): „Water under the bridge“.',
        howItWorks:
          'Interstitielle Cajal-ähnliche Schrittmacherzellen im Nierenkelchsystem steuern die Peristaltik. Bei Füllung der Blase komprimiert der Detrusortonus die Pars intramuralis des Ureters.',
        keyProcesses: [
          { title: 'Topografie', description: 'Verläuft auf dem M. psoas major, unterkreuzt die Vasa testicularia/ovarica und überkreuzt die Vasa iliaca.' },
          { title: 'Uroplakin-Barriere', description: 'Starre apikale Membranplaques der Umbrella-Zellen gewährleisten totale Impermeabilität.' },
          { title: 'Trigonum vesicae', description: 'Die beiden Ostia ureterum bilden zusammen mit dem Ostium urethrae internum das glatte Blasendreieck.' }
        ],
        facts: [
          'Distale Steine verursachen typischerweise in die Leiste oder Genitalregion ausstrahlende Schmerzen.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Bei Hysterektomien ist der Ureter unmittelbar an seiner Unterkreuzung der A. uterina gefährdet.',
        vocabulary: [
          { term: 'Umbrella-Zellen', explanation: 'Große, teils mehrkernige Deckzellen des Urothels mit Uroplakin-Plaques.' },
          { term: 'Pars intramuralis', explanation: 'Schräger Wanddurchtritt durch den M. detrusor vesicae als Refluxventil.' }
        ],
        quiz: {
          question: 'Welche Aussage zur Topografie des Ureters ist korrekt?',
          options: ['Er überkreuzt die A. uterina', 'Er unterkreuzt die A. uterina („Water under the bridge“)', 'Er verläuft intraperitoneal', 'Er mündet in das Duodenum'],
          correctIndex: 1,
          explanation: 'Der Ureter verläuft dorsal/inferior der A. uterina (und beim Mann unter dem Ductus deferens) Richtung Trigonum vesicae.'
        }
      }
    }
  },
  {
    id: 'harnblase',
    name: 'Harnblase & Harnröhre',
    latinName: 'Vesica urinaria & Urethra',
    everydayName: 'Der dehnbare Pipi-Speicher',
    systemId: 'harnsystem',
    region: 'bauch-becken',
    hotspot: { x: 180, y: 423 },
    animationId: 'kidney',
    metrics: [
      { label: 'Kapazität', value: 'ca. 400 – 600 ml' },
      { label: 'Harndrang ab', value: '~250 – 350 ml' },
      { label: 'Entleerung', value: '4 – 6× / Tag' }
    ],
    relatedIds: ['nieren', 'harnleiter', 'rueckenmark'],
    levels: {
      grundschule: {
        tagline: 'Ein dehnbarer Muskelballon, der dir Bescheid sagt, wann es Zeit fürs Klo ist.',
        summary:
          'Die Harnblase sitzt ganz unten in deinem Becken. Sie sammelt den Urin aus den Nieren, bis du eine Toilette findest – und wächst dabei wie ein kleiner Wasserballon.',
        howItWorks:
          'Ist die Blase halb voll, schicken kleine Dehnungsmelder eine Nachricht ans Gehirn: „Hallo, bald mal aufs Klo!“ Zwei Muskelringe halten alles sicher dicht, bis du es selbst erlaubst.',
        keyProcesses: [
          { title: 'Sammeln & dehnen', description: 'Die gefaltete Innenwand streckt sich ganz glatt, wenn mehr Urin ankommt.' },
          { title: 'Bescheid sagen', description: 'Fühler in der Wand melden dem Kopf, wenn es voll wird.' },
          { title: 'Loslassen', description: 'Der Schließmuskel öffnet sich und die Blase drückt den Urin über die Harnröhre raus.' }
        ],
        facts: [
          'Kleine Babys können ihren äußeren Schließmuskel noch gar nicht selbst steuern – das lernen wir erst mit 2 bis 3 Jahren!',
          'In eine Erwachsenen-Blase passt etwa so viel hinein wie in eine kleine Trinkflasche (etwa ein halber Liter).'
        ],
        highlightLabel: 'Wusstest du schon?',
        highlightText: 'Wenn du lange lachst oder aufgeregt bist, spannt sich deine Blase manchmal extra schnell an!',
        vocabulary: [
          { term: 'Harnblase', explanation: 'Der dehnbare Muskelsack, der deinen Urin sicher sammelt.' },
          { term: 'Schließmuskel', explanation: 'Der Muskelring, der die Blase zuhält, bis du auf der Toilette bist.' }
        ],
        quiz: {
          question: 'Was meldet dir, dass deine Harnblase voll ist?',
          options: ['Dehnungsmelder in der Blasenwand', 'Deine Ohren', 'Deine Nase', 'Die Zunge'],
          correctIndex: 0,
          explanation: 'Dehnungsrezeptoren schicken über Nerven ein Signal ans Gehirn, das wir als Harndrang spüren.'
        }
      },
      matura: {
        tagline: 'Dehnbares muskuläres Speicherorgan mit autonomer und willkürlicher Kontrolle.',
        summary:
          'Die Harnblase (Vesica urinaria) liegt subperitoneal hinter dem Schambein. Ihre starke Muskelwand (M. detrusor vesicae) erlaubt sowohl druckarmes Speichern als auch kraftvolle Entleerung über die Harnröhre (Urethra).',
        howItWorks:
          'Während der Füllphase hemmt der Sympathikus den Blasenmuskel und spannt den inneren Schließmuskel an. Zur Entleerung (Miktion) aktiviert der Parasympathikus den Detrusor und entspannt den inneren Sphinkter, während der äußere willkürlich geöffnet wird.',
        keyProcesses: [
          { title: 'Speicherphase', description: 'Dehnbares Urothel vergrößert das Volumen bei nahezu gleichbleibend niedrigem Druck.' },
          { title: 'Miktionsreflex', description: 'Sakrales Miktionszentrum (S2–S4) koordiniert mit dem pontinen Zentrum im Hirnstamm.' },
          { title: 'Geschlechtsunterschied', description: 'Die weibliche Urethra ist deutlich kürzer (~3–4 cm) als die männliche (~20 cm).' }
        ],
        facts: [
          'Die kürzere Harnröhre erklärt, warum Frauen statistisch häufiger an Harnwegsinfekten (Zystitis) erkranken.',
          'Bei vollständiger Füllung steigt die Blase über den Schambeinrand nach oben.'
        ],
        highlightLabel: 'Vertiefender Zusammenhang',
        highlightText: 'Autonome Steuerung: Sympathikus = Speichern; Parasympathikus = Entleeren (Miktion). Äußerer Sphinkter = somatisch/willkürlich!',
        vocabulary: [
          { term: 'M. detrusor vesicae', explanation: 'Dreischichtiger, netzförmiger Blasenaustreibemuskel.' },
          { term: 'Miktion', explanation: 'Fachbegriff für die kontrollierte Entleerung der Harnblase.' }
        ],
        quiz: {
          question: 'Welcher Teil des vegetativen Nervensystems löst die Entleerung der Harnblase aus?',
          options: ['Sympathikus', 'Parasympathikus', 'Kleinhirn', 'Hypophyse'],
          correctIndex: 1,
          explanation: 'Der Parasympathikus (S2–S4) kontrahiert den M. detrusor und relaxiert den inneren Schließmuskel.'
        }
      },
      uni: {
        tagline: 'Subperitoneales Speicherorgan mit M. detrusor, β₃/M₃-Steuerung und pontinem Miktionszentrum.',
        summary:
          'Die Blase besitzt das faltenfreie Trigonum vesicae (mesodermaler Ursprung) und den faltenreichen Körper mit Urothel (endodermal). Die Innervation vereint Sympathikus (Th11–L2, N. hypogastricus: β₃-Relaxation Detrusor, α₁-Kontraktion M. sphincter internus), Parasympathikus (S2–S4, Nn. splanchnici pelvici: M₃-Kontraktion) und Somatik (N. pudendus: M. sphincter externus).',
        howItWorks:
          'Über Dehnungsafferenzen (Aδ-Fasern) erhält das periaquäduktale Grau (PAG) Füllungsinformationen. Gibt der präfrontale Cortex die Miktion frei, aktiviert das pontine Miktionszentrum (Barrington-Kern) die sakralen Parasympathikuskerne und hemmt gleichzeitig den Onuf-Kern (N. pudendus).',
        keyProcesses: [
          { title: 'Rezeptorverteilung', description: 'Detrusor: β₃ (Relaxation) & M₃ (Kontraktion). Blasenhals/Sphinkter internus: α₁-Adrenozeptoren.' },
          { title: 'Männliche Urethra', description: 'Gliedert sich in Pars intramuralis, prostatica, membranacea und spongiosa.' },
          { title: 'Compliance', description: 'Fassungsfähigkeit bei < 10–15 cmH₂O Druck bis ~400 ml dank plastischer Adaptation und Urothel.' }
        ],
        facts: [
          'Pharmakologisch werden β₃-Agonisten (Mirabegron) und M₃-Antagonisten bei überaktiver Blase eingesetzt.',
          'α₁-Blocker erleichtern bei benigner Prostatahyperplasie den Harnabfluss.'
        ],
        highlightLabel: 'Klinische Korrelation',
        highlightText: 'Eine suprasakrale Rückenmarksläsion unterbricht die pontine Hemmung und führt zur neurogenen Reflexblase (Detrusor-Sphinkter-Dyssynergie).',
        vocabulary: [
          { term: 'Onuf-Kern', explanation: 'Somatischer Motoneuronenkern im Sakralmark (S2–S4) für den M. sphincter urethrae externus.' },
          { term: 'M. sphincter internus', explanation: 'Glatter, α₁-adrenerg innervierter Verschlussmuskel am Blasenhals.' },
          { term: 'Trigonum vesicae', explanation: 'Stets glattes Dreieck zwischen Ureterenostien und innerem Harnröhrenmund.' }
        ],
        quiz: {
          question: 'Über welchen Rezeptor entspannt der Sympathikus den M. detrusor während der Füllungsphase?',
          options: ['M₃-Rezeptor', 'α₁-Adrenozeptor', 'β₃-Adrenozeptor', 'H₂-Rezeptor'],
          correctIndex: 2,
          explanation: 'Noradrenalin wirkt am Detrusor über β₃-Adrenozeptoren (cAMP↑ → Relaxation) und am inneren Sphinkter über α₁-Rezeptoren (Kontraktion).'
        }
      }
    }
  }
];
