import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'cornea',
    label: 'Hornhaut',
    latin: 'Cornea',
    color: '#38bdf8',
    x: 17,
    y: 50,
    desc: {
      grundschule: 'Die Hornhaut bildet das glasklare Fenster ganz vorne am Auge und schützt die dahinter liegenden Strukturen vor Staub und Keimen. Weil sie stark gewölbt ist, übernimmt sie den größten Teil der Lichtbündelung, noch bevor der Strahl die Linse erreicht. Sie enthält keine Blutgefäße, um völlig durchsichtig zu bleiben, und wird stattdessen vom Tränenfilm und vom Kammerwasser ernährt.',
      matura: 'Die gefäßfreie, gleichmäßig gewölbte Hornhaut (Cornea) leistet mit rund 43 Dioptrien etwa zwei Drittel der gesamten Lichtbrechung des Auges. Da sie dicht von schmerzempfindlichen Nervenfasern des N. trigeminus (V1) durchzogen ist, löst schon ein kleinstes Staubkorn sofort den schützenden Lidschlussreflex aus. Ihre Transparenz entsteht durch die extrem geordnete Ausrichtung feiner Kollagenfasern im Stroma.',
      uni: 'Die Cornea ist fünfschichtig aufgebaut: mehrschichtig unverhorntes Epithel, Bowman-Lamelle, kollagenes Stroma (ca. 90 % der Dicke), Descemet-Membran und einschichtiges Endothel. Die Na⁺/K⁺-ATPasen des Endothels entwässern das Stroma aktiv (Deturgeszenz), wodurch der gleichmäßige Fibrillenabstand und damit die optische Klarheit erhalten bleiben. Nährstoffe diffundieren über Kammerwasser, Tränenfilm und den Randschlingenplexus am Limbus.'
    }
  },
  {
    id: 'iris',
    label: 'Iris & Pupille',
    latin: 'Iris & Pupilla',
    color: '#60a5fa',
    x: 23,
    y: 36,
    desc: {
      grundschule: 'Die Iris ist der farbige Ring im Auge – sie wirkt wie die verstellbare Blende einer Kamera. In der Mitte lässt sie eine runde Öffnung frei, die Pupille, durch die das Licht ins Augeninnere fällt. Bei hellem Sonnenschein zieht sie die Pupille eng zusammen, im Dunkeln öffnet sie sie weit, damit möglichst viel Licht ankommt.',
      matura: 'Die Regenbogenhaut (Iris) trennt vordere und hintere Augenkammer und steuert über zwei entgegengesetzt arbeitende glatte Muskeln die Pupillenweite. Der ringförmige Schließmuskel (M. sphincter pupillae) verengt die Pupille bei Lichteinfall über den Parasympathikus, während der strahlenförmige Öffner (M. dilatator pupillae) sie bei Dunkelheit oder Aufregung sympathisch erweitert. Die individuelle Augenfarbe hängt vor allem von der Pigmentmenge im Irisstroma ab.',
      uni: 'Als vorderer Abschnitt der mittleren Augenhaut (Uvea) steuert die Iris die optische Blendenfunktion und Tiefenschärfe. Die Miosis (Pupillenverengung) wird parasympathisch über den Edinger-Westphal-Kern, N. oculomotorius (III) und das Ganglion ciliare vermittelt; die Mydriasis (Erweiterung) erfolgt sympathisch über das Centrum ciliospinale (C8–Th2) und das Ganglion cervicale superius. Einseitige Ausfälle erlauben gezielte Rückschlüsse auf Hirnstamm- oder Nervenläsionen.'
    }
  },
  {
    id: 'lens',
    label: 'Linse',
    latin: 'Lens cristallina',
    color: '#7dd3fc',
    x: 30,
    y: 50,
    desc: {
      grundschule: 'Die glasklare Augenlinse sitzt direkt hinter der Pupille und stellt die einfallenden Lichtstrahlen fein scharf. Beim Lesen eines Buches rundet sie sich stärker ab, beim Blick in die Ferne flacht sie wieder ab. So entsteht hinten auf der Netzhaut jederzeit ein gestochen scharfes Bild.',
      matura: 'Die elastische, bikonvex geformte Augenlinse ist rundum über feine Aufhängebänder (Zonulafasern) am Ziliarkörper befestigt. Durch ihre Formänderung (Akkommodation) passt sie die Gesamtbrechkraft um etwa 10–14 Dioptrien an den Abstand des betrachteten Objekts an. Mit zunehmendem Alter verliert sie an Elastizität, sodass das Nahsehen schwerer fällt (Alterssichtigkeit / Presbyopie).',
      uni: 'Die avaskuläre Lens cristallina besteht aus hexagonal gepackten Linsenfasern mit hoher Konzentration an Kristallinproteinen, die einen kontinuierlich zur Mitte ansteigenden Brechungsindex erzeugen. Sie wird ausschließlich durch das umgebende Kammerwasser ernährt und bezieht ihre Energie überwiegend aus anaerober Glykolyse. Oxidativer Stress und Quervernetzung der Kristalline führen im höheren Lebensalter zur Linsentrübung (Katarakt).'
    }
  },
  {
    id: 'ciliary',
    label: 'Ziliarkörper & Zonulafasern',
    latin: 'Corpus ciliare & Fibrae zonulares',
    color: '#f59e0b',
    x: 28,
    y: 28,
    desc: {
      grundschule: 'Der Ziliarkörper ist ein Muskelring, von dem winzige Haltefäden (Zonulafasern) zur Linse ziehen. Spannt sich der Muskel beim Nahsehen an, lassen die Fäden locker und die Linse wölbt sich elastisch rund. Außerdem stellt der Ziliarkörper ständig klare Flüssigkeit her, die Hornhaut und Linse mit Nahrung versorgt.',
      matura: 'Das Corpus ciliare erfüllt zwei zentrale Aufgaben: Erstens steuert der ringförmige Ziliarmuskel über die Spannung der Zonulafasern die Nah- und Ferneinstellung der Linse (Akkommodation). Zweitens produzieren seine Fortsätze das Kammerwasser, das durch die Pupille in die vordere Augenkammer strömt und den Augeninnendruck konstant hält. Ein gestörter Abfluss erhöht den Druck im Auge und kann langfristig den Sehnerv schädigen (Glaukom).',
      uni: 'Das doppelschichtige Ziliarepithel (inneres nicht-pigmentiertes Epithel als Hauptsekretionsschicht) sezerniert das Kammerwasser aktiv über Na⁺/K⁺-ATPase und Carboanhydrase in die Hinterkammer. Der Hauptabfluss erfolgt trabekulär über den Schlemm-Kanal im iridokornealen Kammerwinkel in episklerale Venen (ca. 85 %), der Rest uveoskleral. Die parasympathische Aktivierung des M. ciliaris (N. III) entspannt die Fibrae zonulares und ermöglicht die Nahakkommodation.'
    }
  },
  {
    id: 'vitreous',
    label: 'Glaskörper',
    latin: 'Corpus vitreum',
    color: '#2dd4bf',
    x: 47,
    y: 50,
    desc: {
      grundschule: 'Der Glaskörper füllt den größten Teil des Augapfels mit einer durchsichtigen, geleeartigen Masse aus. Er hält das Auge prall und rund, damit das Licht ungestört bis zur Netzhaut durchlaufen kann. Gleichzeitig drückt er die empfindliche Netzhaut sanft an die Rückwand des Auges an.',
      matura: 'Der Glaskörper (Corpus vitreum) nimmt etwa zwei Drittel des gesamten Augenvolumens ein und besteht zu rund 98 % aus Wasser, gebunden an ein feines Netz aus Kollagenfasern und Hyaluronsäure. Durch diese Gelstruktur verleiht er dem Bulbus Stabilität, federt Stöße ab und hält die Netzhaut mechanisch in Position. Verflüssigungen oder Fasereinlagerungen im Alter zeigen sich oft als harmlose tanzende Schatten („Mouches volantes“).',
      uni: 'Die azelluläre, gefäßfreie extrazelluläre Matrix aus Kollagen Typ II/IX und Hyaluronsäure ist von wenigen peripheren Hyalozyten durchsetzt und durch die Membrana vitrea begrenzt. Besonders fest haftet der Glaskörper an der Glaskörperbasis (Ora serrata), an der Papille und entlang großer Netzhautgefäße. Eine akute hintere Glaskörperabhebung kann durch Traktion an der Retina Netzhautrisse auslösen.'
    }
  },
  {
    id: 'retina',
    label: 'Netzhaut & Fovea centralis',
    latin: 'Retina & Macula lutea',
    color: '#f43f5e',
    x: 59,
    y: 53,
    desc: {
      grundschule: 'Die Netzhaut kleidet die Rückwand des Auges wie eine lichtempfindliche Leinwand aus und wandelt Licht in elektrische Signale um. Millionen feiner Sinneszellen unterscheiden dort Helligkeit und Farben. In der winzigen Sehgrube (Fovea) stehen die Farbsinneszellen so dicht, dass du dort beim Lesen und Erkennen von Gesichtern am schärfsten siehst.',
      matura: 'Die Netzhaut (Retina) besitzt zwei Arten von Lichtsinneszellen: Rund 120 Mio. lichtempfindliche Stäbchen für das Dämmerungssehen und etwa 6 Mio. Zapfen (Rot-, Grün- und Blausensitivität) für das Farb- und Scharfsehen. Die Fovea centralis im Zentrum des Gelben Flecks (Macula lutea) besteht nahezu ausschließlich aus Zapfen und bildet die Stelle des schärfsten Sehens. Innere Nervenzellen verarbeiten Kontraste und Bewegung bereits im Auge vor, bevor die Signale zum Gehirn ziehen.',
      uni: 'Die 10-schichtige inverse Retina lässt das Licht zuerst die inneren Zellschichten passieren, bevor es die Photorezeptoren vor dem retinalen Pigmentepithel (RPE) trifft. Im Dunkeln hält hohes cGMP die Kationenkanäle offen (Dunkelstrom, Glutamat-Ausschüttung); Licht aktiviert über Rhodopsin/Opsin und Transducin die Phosphodiesterase, senkt cGMP und hyperpolarisiert den Rezeptor. In der Foveola sind die inneren Schichten zur Seite verlagert, sodass die Zapfen direkt beleuchtet werden.'
    }
  },
  {
    id: 'optic-disc',
    label: 'Sehnervenpapille (Blinder Fleck)',
    latin: 'Discus nervi optici',
    color: '#facc15',
    x: 72,
    y: 59,
    desc: {
      grundschule: 'An dieser hellen Stelle an der Rückwand verlassen alle Nervenfäden gemeinsam das Auge in Richtung Gehirn. Weil hier genau Platz für den Sehnerv und die kleinen Blutgefäße gebraucht wird, sitzen dort keine Lichtsinneszellen. Unser Gehirn füllt diese kleine Lücke aber automatisch mit der Umgebung auf, sodass wir im Alltag keinen schwarzen Punkt bemerken.',
      matura: 'Die Sehnervenpapille (Discus nervi optici) ist die Austrittsstelle von rund einer Million gebündelter Nervenfasern aus der Netzhaut sowie die Ein- und Austrittsstelle der zentralen Netzhautgefäße (A. und V. centralis retinae). Da hier weder Stäbchen noch Zapfen vorkommen, entsteht im Gesichtsfeld etwa 15° schläfenwärts ein rezeptorfreier „Blinder Fleck“. Im Alltag gleicht sowohl das jeweils andere Auge als auch die visuelle Ergänzung durch die Großhirnrinde diesen Bereich vollständig aus.',
      uni: 'An der Papilla nervi optici durchtreten die unmyelinisierten Ganglienzellaxone die siebartige Lamina cribrosa sclerae und erhalten erst dahinter ihre Oligodendrozyten-Myelinscheide. Da die Hirnhäute samt Subarachnoidalraum den Sehnerv bis an den Bulbus begleiten, überträgt sich ein erhöhter intrakranieller Druck direkt auf die Papille und zeigt sich ophthalmoskopisch als Stauungspapille (randunscharfe, prominente Papille). Der schräge Gefäßverlauf und die Exkavation dienen zudem der Glaukomdiagnostik.'
    }
  },
  {
    id: 'sclera',
    label: 'Leder- & Aderhaut',
    latin: 'Sclera & Choroidea',
    color: '#cbd5e1',
    x: 55,
    y: 19,
    desc: {
      grundschule: 'Die weiße Lederhaut umschließt das Auge wie eine stabile Schutzhülle und dient den Augenmuskeln als fester Halt. Direkt darunter liegt die dunkelrot durchblutete Aderhaut, die die äußeren Schichten der Netzhaut mit Sauerstoff und Nährstoffen versorgt. Zusammen sorgen beide Schichten dafür, dass das Auge seine runde Form behält und gut ernährt bleibt.',
      matura: 'Die feste Lederhaut (Sklera) bildet zusammen mit der Hornhaut die äußere Augenhaut (Tunica fibrosa) und widersteht dem inneren Augendruck zuverlässig. Darunter liegt die sehr gefäßreiche Aderhaut (Choroidea), die rund zwei Drittel der gesamten Augendurchblutung führt und vor allem die Photorezeptoren der Netzhaut ernährt. Durch ihren dunklen Pigmentgehalt schluckt sie außerdem störendes Streulicht im Augeninneren.',
      uni: 'Die Sclera besteht aus unregelmäßig verflochtenen Kollagen-I-Bündeln mit wenigen Fibroblasten und geht am Limbus in die regelmäßig lamellierte Cornea über. Die Choroidea umfasst die äußeren Gefäßschichten (Haller- und Sattler-Schicht) sowie die innen liegende, fenestrierte Choriokapillaris. Dazwischen bildet die Bruch-Membran die Diffusionsbarriere zum retinalen Pigmentepithel, deren altersbedingte Verdickung und Drusenbildung bei der Makuladegeneration eine Schlüsselrolle spielt.'
    }
  },
  {
    id: 'muscle',
    label: 'Äußerer Augenmuskel',
    latin: 'Musculus rectus superior',
    color: '#fb7185',
    x: 46,
    y: 10,
    desc: {
      grundschule: 'An jedem Augapfel greifen sechs kleine, sehr präzise Muskeln an, die das Auge blitzschnell nach links, rechts, oben und unten drehen können. Der hier oben dargestellte Muskel hebt deinen Blick an, wenn du zum Himmel schaust. Beide Augen arbeiten dabei exakt abgestimmt zusammen, damit du immer ein einziges klares Bild statt Doppelbildern siehst.',
      matura: 'Die vier geraden (Mm. recti) und zwei schrägen (Mm. obliqui) äußeren Augenmuskeln ermöglichen feinste Blick-, Folge- und Ausgleichsbewegungen in allen Raumachsen. Der M. rectus superior dreht den Augapfel vorwiegend nach oben (Elevation) sowie leicht nach innen. Damit beide Netzhautbilder exakt auf einander entsprechenden Stellen landen, koordiniert der Hirnstamm sämtliche sechs Muskeln beider Seiten im Millisekundentakt.',
      uni: 'Die äußeren Augenmuskeln setzen an der Sclera an und entspringen größtenteils vom Anulus tendineus communis (Zinn-Sehnenring) an der Orbitaspitze. Die motorische Innervation folgt der Regel „LR6 SO4 Rest 3“: M. rectus lateralis durch N. abducens (VI), M. obliquus superior durch N. trochlearis (IV) und alle übrigen — einschließlich M. rectus superior — durch N. oculomotorius (III). Sie besitzen besonders kleine motorische Einheiten für hochpräzise Sakkaden.'
    }
  },
  {
    id: 'optic-nerve',
    label: 'Sehnerv',
    latin: 'Nervus opticus (II)',
    color: '#eab308',
    x: 86,
    y: 61,
    desc: {
      grundschule: 'Der Sehnerv ist das dicke Datenkabel an der Rückseite jedes Auges. Er leitet alle elektrischen Signale der Netzhaut blitzschnell in die Sehrinde ganz hinten im Gehirn. Erst dort setzt dein Gehirn aus Farben, Formen und Tiefe das Bild zusammen, das du tatsächlich wahrnimmst.',
      matura: 'Der Sehnerv (Nervus opticus, II. Hirnnerv) bündelt rund eine Million Nervenfasern aus der Netzhaut und führt sie durch den knöchernen Canalis opticus ins Schädelinnere. An der Sehnervenkreuzung (Chiasma opticum) wechseln die nasalen Fasern beider Augen auf die Gegenseite, sodass die linke Hirnhälfte das rechte Gesichtsfeld verarbeitet und umgekehrt. So entsteht im Gehirn eine präzise dreidimensionale Raumwahrnehmung.',
      uni: 'Entwicklungsgeschichtlich ist der N. opticus kein echter peripherer Nerv, sondern eine vorgeschobene Bahn des Zwischenhirns (Diencephalon). Daher wird er von Oligodendrozyten myelinisiert (nicht von Schwann-Zellen) und von allen drei Hirnhäuten inklusive liquorgefülltem Subarachnoidalraum umhüllt. Zentral verlaufen in seinem vorderen Abschnitt die A. und V. centralis retinae; entzündliche Demyelinisierungen (z. B. Neuritis nervi optici) betreffen ihn daher analog zu zentralen Bahnen.'
    }
  }
];

export const EyePlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Auge — Sagittalschnitt (Tafel)"
      subtitle={{
        grundschule: 'Entdecke Hornhaut, Linse, Glaskörper, Netzhaut und Sehnerv im Querschnitt.',
        matura: 'Dioptrischer Apparat, Retina, Fovea, Uvea & Sehnerv',
        uni: 'Bulbus oculi: Tunica fibrosa, vasculosa & interna (inverse Retina)'
      }}
      imageFile="eye.jpg"
      imageAlt="Medizinische Lehrbuchtafel des menschlichen Auges im Sagittalschnitt"
      level={level}
      pins={PINS}
    />
  );
};
