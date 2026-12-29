import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'auricle',
    label: 'Ohrmuschel',
    latin: 'Auricula',
    color: '#fb923c',
    x: 15,
    y: 47,
    desc: {
      grundschule: 'Die Ohrmuschel fängt Schallwellen wie ein feiner Trichter auf und leitet sie gezielt in den Gehörgang weiter. Durch ihre geschwungenen Falten klingen Töne von vorne anders als von hinten oder oben. So hilft dir allein schon die Form deines äußeren Ohres, blitzschnell zu hören, woher ein Geräusch kommt.',
      matura: 'Die Ohrmuschel (Auricula) besteht aus elastischem Knorpel, der fest von Haut überzogen ist (nur das Ohrläppchen ist knorpelfrei). Ihre charakteristischen Erhebungen und Vertiefungen filtern Schallwellen richtungsabhängig und unterstützen so insbesondere die Unterscheidung von vorne und hinten sowie oben und unten. Anschließend bündelt sie die Luftschwingungen in den äußeren Gehörgang.',
      uni: 'Die Reliefstruktur umfasst Helix, Antihelix, Concha, Tragus, Antitragus und Lobulus auriculae. Die sensible Innervation erfolgt mosaikartig über N. auriculotemporalis (V3), N. auricularis magnus (Plexus cervicalis C2/C3), N. occipitalis minor sowie Äste von N. facialis (VII) und N. vagus (X, Ramus auricularis — Hustenreflex bei Gehörgangsreizung). Das eng anliegende Perichondrium erklärt die starke Schmerzhaftigkeit und Nekrosegefahr bei Hämatomen.'
    }
  },
  {
    id: 'canal',
    label: 'Äußerer Gehörgang',
    latin: 'Meatus acusticus externus',
    color: '#f59e0b',
    x: 38,
    y: 56,
    desc: {
      grundschule: 'Dieser leicht geschwungene Tunnel schützt das empfindliche Trommelfell tief im Kopf vor Zugluft, Staub und kleinen Stößen. Feine Härchen und Ohrenschmalz fangen Schmutzpartikel ab und transportieren sie ganz von selbst nach draußen. Gleichzeitig wirkt der kurze Tunnel wie ein Resonanzrohr und verstärkt genau die Frequenzen der menschlichen Sprache.',
      matura: 'Der rund 2,5–3 cm lange äußere Gehörgang besteht im äußeren Drittel aus elastischem Knorpel und in den inneren zwei Dritteln aus Knochen (Schläfenbein). Talg- und Ohrenschmalzdrüsen bilden das leicht saure Cerumen, das die Haut geschmeidig hält und das Wachstum von Bakterien bremst. Aufgrund seiner Eigenresonanz verstärkt er Töne im wichtigen Sprachbereich von etwa 2–4 kHz.',
      uni: 'Der leicht S-förmige Verlauf gliedert sich in Pars cartilaginea (mit Haarfollikeln, Talg- und modifizierten apokrinen Ceruminaldrüsen) und Pars ossea (dünne, direkt auf dem Periost liegende Haut). Die Selbstreinigung erfolgt durch laterale Epithelmigration ausgehend vom Trommelfell. Da die Gehörgangswand sensibel unter anderem vom Ramus auricularis n. vagi versorgt wird, kann eine mechanische Reizung reflektorisches Husten auslösen.'
    }
  },
  {
    id: 'eardrum',
    label: 'Trommelfell',
    latin: 'Membrana tympanica',
    color: '#a78bfa',
    x: 53,
    y: 55,
    desc: {
      grundschule: 'Das Trommelfell ist eine hauchdünne, leicht nach innen gespannte Haut, die das Außenohr vom Mittelohr trennt. Sobald ein Geräusch durch den Gehörgang ankommt, beginnt diese Membran im Takt der Schallwelle zu schwingen. Über den fest mit ihr verwachsenen Hammer gibt sie jede Schwingung sofort an die kleinen Knochen im Mittelohr weiter.',
      matura: 'Die dünne, schräg im Gehörgang liegende Membrana tympanica (~0,1 mm stark, ca. 85 mm² Gesamtfläche) wandelt Luftdruckschwankungen in mechanische Schwingungen um. Sie ist trichterförmig nach innen gezogen, wobei die zentrale Vertiefung (Umbo) mit dem Griff des Hammers verwachsen ist. Bei intaktem Trommelfell erscheint in der Ohrenspiegelung (Otoskopie) nach vorne unten ein typischer heller Lichtreflex.',
      uni: 'Man unterscheidet die straffe, dreischichtige Pars tensa (außen Plattenepithel, mittig radiäre und zirkuläre Kollagenfasern, innen Paukenhöhlenepithel) von der kleineren, faserarmen Pars flaccida (Shrapnell-Membran) kranial des Malleus. Durch die schräge Einspannung und die feste Verankerung des Manubrium mallei können selbst kleinste Druckänderungen verzerrungsarm auf die Ossikelkette übertragen werden.'
    }
  },
  {
    id: 'ossicles',
    label: 'Gehörknöchelchen (Hammer, Amboss, Steigbügel)',
    latin: 'Malleus, Incus & Stapes',
    color: '#e2e8f0',
    x: 57,
    y: 45,
    desc: {
      grundschule: 'Hammer, Amboss und Steigbügel sind die drei winzigsten Knochen im gesamten menschlichen Körper – zusammen passen sie locker auf einen Fingernagel. Sie bilden eine bewegliche Brücke zwischen dem Trommelfell und dem flüssigkeitsgefüllten Innenohr. Durch diese geschickte Hebelwirkung geben sie jeden leisen Ton kräftig genug weiter, damit er in der Hörschnecke gut ankommt.',
      matura: 'Die Gehörknöchelchenkette löst das physikalische Problem der Schallübertragung von Luft auf die viel trägere Flüssigkeit des Innenohrs (Impedanzanpassung). Da die Fläche des Trommelfells rund 17-mal größer ist als die Fußplatte des Steigbügels am ovalen Fenster und zusätzlich eine Hebelwirkung (~1,3-fach) greift, steigt der Schalldruck um mehr als das 20-Fache. Zwei winzige Schutzmuskeln können die Kette bei sehr lauten Geräuschen dämpfen.',
      uni: 'Die gelenkig verbundene Kette (Art. incudomallearis, Art. incudostapedialis) überträgt Schwingungen von der Membrana tympanica auf die Fenestra vestibuli (ovales Fenster). Ohne diese Drucktransformation gingen rund 98 % der Schallenergie durch Reflexion verloren (~26–30 dB). Schutzreflexe vermitteln der M. tensor tympani (N. mandibularis V3) und der M. stapedius (N. facialis VII, Stapediusreflex).'
    }
  },
  {
    id: 'vestibule',
    label: 'Bogengänge (Gleichgewicht)',
    latin: 'Canales semicirculares',
    color: '#c084fc',
    x: 70,
    y: 31,
    desc: {
      grundschule: 'Die drei schleifenförmigen Bogengänge stehen genau senkrecht aufeinander – wie die Wände einer Zimmerecke. Sie sind mit einer feinen Flüssigkeit gefüllt, die bei jeder Kopfdrehung kurz nachhinkt und zarte Sinneshärchen biegt. Dadurch merkt dein Gehirn sofort und ganz ohne hinzusehen, ob du nickst, den Kopf schüttelst oder dich im Kreis drehst.',
      matura: 'Das Gleichgewichtsorgan (Vestibularorgan) besteht aus den drei knöchernen Bogengängen für Drehbeschleunigungen in allen Raumachsen sowie den beiden Vorhofsäckchen (Utriculus und Sacculus) für geradlinige Beschleunigungen und die Schwerkraft. Bei einer Drehung bleibt die Flüssigkeit (Endolymphe) wegen ihrer Trägheit kurz zurück und lenkt eine gallertige Kappe (Cupula) samt Sinneshärchen aus. Zusammen mit Augen und Muskelspindeln stabilisiert es Haltung und Blick.',
      uni: 'Jeder Bogengang mündet in eine Ampulle mit Crista ampullaris, deren gallertige Cupula die Stereozilien der Haarzellen einbettet; Auslenkung Richtung Kinozilium öffnet K⁺-Kanäle (Depolarisation), Gegenrichtung hyperpolarisiert. Utriculus (horizontal) und Sacculus (vertikal) tragen Maculae mit CaCO₃-Otolithen (Statokonien) zur Detektion von Linearbeschleunigung und Kopflage. Über den vestibulookulären Reflex (VOR) wird der Blick bei schnellen Kopfbewegungen punktgenau stabilisiert.'
    }
  },
  {
    id: 'cochlea',
    label: 'Hörschnecke',
    latin: 'Cochlea',
    color: '#2dd4bf',
    x: 78,
    y: 57,
    desc: {
      grundschule: 'Die Hörschnecke sieht tatsächlich aus wie ein winziges Schneckenhaus und liegt gut geschützt tief im Schädelknochen. In ihrem Inneren laufen flüssige Wellen über ein feines Band voller tausender winziger Sinneshärchen. Hohe Töne bringen den Anfang der Schnecke zum Mitschwingen, tiefe Töne wandern bis ganz zur Spitze – so erkennt dein Gehirn jede einzelne Note.',
      matura: 'Die flüssigkeitsgefüllte Cochlea windet sich 2,5-mal um ihre knöcherne Achse und beherbergt auf der Basilarmembran das eigentliche Hörorgan (Corti-Organ). Der Steigbügel stößt am ovalen Fenster eine Wanderwelle an, die je nach Tonhöhe an einer bestimmten Stelle ihr Maximum erreicht (Tonotopie: hohe Frequenzen am Eingang, tiefe an der Spitze). Dort biegen sich feine Haarzellen und erzeugen elektrische Signale für das Gehirn.',
      uni: 'Die Cochlea gliedert sich in Scala vestibuli und Scala tympani (Perilymphe, Na⁺-reich) sowie den dazwischen liegenden Ductus cochlearis (Endolymphe, K⁺-reich, +80 mV endocochleäres Potenzial durch Stria vascularis). Auf der Basilarmembran sitzen eine Reihe innerer Haarzellen (eigentliche Afferenz-Transduktion via mechanosensitiver MET-Kanäle und K⁺-Einstrom) und drei Reihen äußerer Haarzellen (cochleärer Verstärker über Prestin-Elektromotilität). Das runde Fenster dient dem Druckausgleich der inkompressiblen Flüssigkeit.'
    }
  },
  {
    id: 'nerve',
    label: 'Hör- & Gleichgewichtsnerv',
    latin: 'N. vestibulocochlearis (VIII)',
    color: '#facc15',
    x: 88,
    y: 37,
    desc: {
      grundschule: 'Dieser starke Nervenstrang vereint zwei getrennte Leitungen aus deinem Innenohr: eine für alle Geräusche und Musik, und eine zweite für dein Gleichgewicht. Er trägt diese Nachrichten in Sekundenbruchteilen direkt in den Hirnstamm. Dort werden sie sofort für Sprache, räumliches Hören und sicheres Stehen weiterverarbeitet.',
      matura: 'Der VIII. Hirnnerv (N. vestibulocochlearis) besteht aus zwei funktionell getrennten Anteilen: der Pars cochlearis aus der Hörschnecke und der Pars vestibularis aus den Bogengängen und Vorhofsäckchen. Beide ziehen gemeinsam durch den inneren Gehörgang in Richtung Hirnstamm. Eine Reizung oder Schädigung zeigt sich typischerweise durch Hörverlust, Ohrgeräusche (Tinnitus) oder Drehschwindel.',
      uni: 'Die bipolaren Neurone des Ganglion spirale (Hören) und Ganglion vestibulare (Gleichgewicht) ziehen gemeinsam mit N. facialis (VII) und A. labyrinthi durch den Meatus acusticus internus zum Kleinhirnbrückenwinkel. Die Hörbahn verschaltet sich über Nuclei cochleares, Oliva superior (Laufzeit- und Pegeldifferenzen für Richtungshören), Colliculus inferior und Corpus geniculatum mediale zur primären Hörrinde (Heschl-Querwindungen, Temporalregion).'
    }
  },
  {
    id: 'eustachian',
    label: 'Eustachische Röhre',
    latin: 'Tuba auditiva',
    color: '#f472b6',
    x: 72,
    y: 74,
    desc: {
      grundschule: 'Die Eustachische Röhre ist ein schmaler Verbindungsgang zwischen deinem Mittelohr und dem hinteren Nasenrachenraum. Beim Schlucken oder Gähnen öffnet sie sich kurz und lässt frische Luft hinein, damit vor und hinter dem Trommelfell genau derselbe Luftdruck herrscht. Deshalb spürst du beim Fliegen oder in einer Bergbahn das befreiende kleine „Plopp“, wenn der Druck wieder stimmt.',
      matura: 'Die rund 3,5 cm lange Ohrtrompete (Tuba auditiva) belüftet die Paukenhöhle und sorgt für den Druckausgleich beidseits des Trommelfells. In Ruhe ist ihr knorpeliger Abschnitt verschlossen, damit keine Keime oder die eigene Stimme direkt ins Mittelohr dringen; beim Schlucken und Gähnen öffnet sie sich kurzfristig. Bei einer Erkältung kann die Schleimhaut anschwellen und ein unangenehmes Druckgefühl verursachen.',
      uni: 'Die Tuba auditiva gliedert sich in einen lateralen knöchernen und einen medialen knorpeligen Abschnitt mit respiratorischem Flimmerepithel zum Sekretabfluss. Die aktive Öffnung des Ostium pharyngeum erfolgt beim Schluckakt vor allem durch den M. tensor veli palatini (N. mandibularis V3), unterstützt vom M. levator veli palatini. Chronische Tubenfunktionsstörungen begünstigen Unterdruck in der Paukenhöhle, Paukenergüsse und Mittelohrentzündungen.'
    }
  }
];

export const EarPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Ohr — Koronarschnitt (Tafel)"
      subtitle={{
        grundschule: 'Ohrmuschel, Trommelfell, Gehörknöchelchen und Hörschnecke im Überblick.',
        matura: 'Außen-, Mittel- und Innenohr, Schallleitung & Gleichgewichtsorgan',
        uni: 'Auris externa, media & interna im Felsenbein (Pars petrosa)'
      }}
      imageFile="ear.jpg"
      imageAlt="Medizinische Lehrbuchtafel des menschlichen Ohres im Koronarschnitt"
      level={level}
      pins={PINS}
    />
  );
};
