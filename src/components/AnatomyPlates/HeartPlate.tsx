import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'aorta',
    label: 'Aortenbogen',
    latin: 'Arcus aortae',
    color: '#ef4444',
    x: 50,
    y: 18,
    desc: {
      grundschule: 'Die große rote Hauptschlagader, die oben wie ein Bogen aus deinem Herzen kommt. Durch ihre drei oberen Äste schickt sie sofort frisches Blut zu deinem Kopf und deinen Armen, während der Hauptbogen weiter nach unten in den ganzen Körper zieht.',
      matura: 'Stark elastischer Gefäßbogen direkt hinter dem Ursprung aus der linken Herzkammer. Durch den sogenannten Windkesseleffekt dehnt sich seine Wand bei jedem Herzschlag aus und gibt das Blut während der Ruhephase gleichmäßig weiter an Kopf, Arme und Rumpf.',
      uni: 'Elastische Arterie mit hohem Elastinanteil in der Tunica media zur Dämpfung der Druckamplitude (Windkesseleffekt). Aus dem Bogen entspringen von rechts nach links Truncus brachiocephalicus, A. carotis communis sinistra und A. subclavia sinistra.'
    }
  },
  {
    id: 'svc',
    label: 'Obere Hohlvene',
    latin: 'Vena cava superior',
    color: '#60a5fa',
    x: 34,
    y: 32,
    desc: {
      grundschule: 'Die dicke blaue Rückleitung von oben! Sie sammelt das verbrauchte, sauerstoffarme Blut aus deinem Kopf, deinem Hals und beiden Armen und leitet es zurück in den rechten Vorhof des Herzens.',
      matura: 'Großes Sammelgefäß des Niederdrucksystems, das das venöse Blut der oberen Körperhälfte druckarm in den rechten Vorhof zurückführt. Zusammen mit der unteren Hohlvene versorgt sie den rechten Vorhof konstant mit Nachschub.',
      uni: 'Entsteht aus dem Zusammenfluss der Vv. brachiocephalicae dextra et sinistra auf Höhe des 1. Rippenknorpels rechts und mündet klappenlos in den Sinus venarum cavarum des rechten Vorhofs; dient als Bezugspunkt für den zentralen Venendruck (ZVD).'
    }
  },
  {
    id: 'pulmonary',
    label: 'Lungenarterie (Stamm)',
    latin: 'Truncus pulmonalis',
    color: '#3b82f6',
    x: 57,
    y: 31,
    desc: {
      grundschule: 'Ein besonderes Gefäß: Obwohl sie „Arterie“ heißt (weil sie vom Herzen wegführt), transportiert sie verbrauchtes Blut! Sie bringt es den kurzen Weg direkt in beide Lungenflügel, damit es dort frischen Sauerstoff tanken kann.',
      matura: 'Entspringt der rechten Herzkammer und teilt sich unter dem Aortenbogen in die linke und rechte Lungenarterie. Sie leitet sauerstoffarmes Blut in den Lungenkreislauf, wo es an den Lungenbläschen wieder CO₂ abgibt und O₂ aufnimmt.',
      uni: 'Wichtige Ausnahme der Gefäßfarbe: führt desoxygeniertes Blut im Niederdrucksystem (mittlerer Druck ~14 mmHg). Verzweigungsstelle (Bifurcatio trunci pulmonalis) liegt geschützt unter dem Arcus aortae.'
    }
  },
  {
    id: 'ra',
    label: 'Rechter Vorhof',
    latin: 'Atrium dextrum',
    color: '#38bdf8',
    x: 35,
    y: 47,
    desc: {
      grundschule: 'Der erste Warteraum deines Herzens auf der rechten Seite! Hier fließt das verbrauchte Blut aus dem ganzen Körper zusammen. Oben in seiner Wand sitzt außerdem der kleine „Taktgeber“ (Sinusknoten), der jeden einzelnen Herzschlag startet.',
      matura: 'Dünnwandige obere Kammer, die Blut aus oberer und unterer Hohlvene sowie den Herzkranzvenen aufnimmt. In ihrer Wand liegt der Sinusknoten – der natürliche elektrische Schrittmacher, der den Herzrhythmus vorgibt.',
      uni: 'Innen durch die Crista terminalis in den glatten Sinus venarum cavarum und den trabekulierten Teil (Mm. pectinati) gegliedert; beherbergt die Fossa ovalis (Rest des fetalen Foramen ovale) und sezerniert bei Dehnung ANP (natriuretisches Peptid).'
    }
  },
  {
    id: 'la',
    label: 'Linker Vorhof',
    latin: 'Atrium sinistrum',
    color: '#fb7185',
    x: 61,
    y: 45,
    desc: {
      grundschule: 'Der obere Empfangsraum für frisch aufgetanktes Blut! Vier kurze Venen bringen es direkt aus der Lunge hierher. Kurz bevor die große linke Kammer pumpt, gibt ihr der Vorhof noch einen sanften Extra-Schub Blut mit.',
      matura: 'Sammelt das sauerstoffreiche Blut aus allen vier Lungenvenen (Vv. pulmonales) und leitet es über die Mitralklappe in den linken Ventrikel. Durch seine Kontraktion (Vorhofsystole) steuert er rund 20 % der Kammerfüllung bei.',
      uni: 'Bildet den größten Teil der dorsalen Herzbasis (direkte Nachbarschaft zum Ösophagus → Grundlage für die transösophageale Echokardiografie). Das linke Herzohr (Auricula sinistra) ist ein typischer Entstehungsort von Thromben bei Vorhofflimmern.'
    }
  },
  {
    id: 'tricuspid',
    label: 'Trikuspidalklappe (3 Segel)',
    latin: 'Valva atrioventricularis dextra',
    color: '#facc15',
    x: 40,
    y: 62,
    desc: {
      grundschule: 'Eine clevere Einbahn-Tür mit drei zarten Segeln zwischen dem rechten Vorhof und der rechten Kammer. Sie öffnet sich, damit Blut hineinfließen kann, und klappt beim Pumpen blitzschnell zu, damit nichts rückwärts läuft!',
      matura: 'Dreisegelige Herzklappe (daher „Tri-kuspidal“), deren dünne Segel über feine Sehnenfäden an kleinen Papillarmuskeln verankert sind. Diese Fäden verhindern, dass die Klappe bei hohem Kammerdruck nach oben umschlägt.',
      uni: 'Besteht aus Cuspis anterior, posterior und septalis, befestigt am kollagenen Anulus fibrosus des Herzskeletts. Ihr Schluss trägt gemeinsam mit der Mitralklappe zum 1. Herzton (S1, Anspannungston) bei.'
    }
  },
  {
    id: 'pulm-valve',
    label: 'Pulmonalklappe',
    latin: 'Valva trunci pulmonalis',
    color: '#eab308',
    x: 48,
    y: 43,
    desc: {
      grundschule: 'Die kleine Tür mit drei Taschen direkt am Ausgang zur Lunge. Sobald die rechte Kammer kräftig drückt, springt sie auf – und danach fällt sie sofort zu, damit das Blut nicht zurückschwappt.',
      matura: 'Eine der beiden Taschenklappen (Semilunarklappen) mit drei halbmondförmigen Taschen. Sie öffnet sich erst, wenn der Druck in der rechten Kammer den Druck in der Lungenarterie übersteigt.',
      uni: 'Ohne Sehnenfäden, passiv druckgesteuert durch drei Taschen (Valvula semilunaris ant., dextra, sinistra). Ihr Schluss erzeugt zusammen mit der Aortenklappe den 2. Herzton (S2, „Dub“).'
    }
  },
  {
    id: 'mitral',
    label: 'Mitralklappe (2 Segel)',
    latin: 'Valva atrioventricularis sinistra',
    color: '#fde047',
    x: 62,
    y: 57,
    desc: {
      grundschule: 'Die besonders starke Einbahn-Tür auf der linken Herzseite! Sie hat zwei kräftige Segel und hält bei jedem einzelnen Herzschlag einem viel größeren Druck stand als die rechte Klappe.',
      matura: 'Zweisegelige Klappe (Bikuspidalklappe) zwischen linkem Vorhof und linker Kammer. Stabile Sehnenfäden (Chordae tendineae) und Papillarmuskeln verankern sie sicher gegen die hohen Drücke bis 120 mmHg.',
      uni: 'Aus Cuspis anterior und posterior aufgebaut; da auf der linken Herzseite der höchste Schlussdruck herrscht, ist die Mitralklappe die klinisch häufigst betroffene Klappe bei Verkalkung oder Undichtigkeit (Insuffizienz).'
    }
  },
  {
    id: 'rv',
    label: 'Rechte Kammer (RV)',
    latin: 'Ventriculus dexter',
    color: '#2563eb',
    x: 44,
    y: 72,
    desc: {
      grundschule: 'Die Pumpe für die Lunge! Sie schickt das verbrauchte blaue Blut in den kurzen Lungenkreislauf. Weil die Lunge direkt neben dem Herzen liegt, muss diese Kammer nicht ganz so dick bemuskelt sein wie die linke.',
      matura: 'Sichelförmige vordere Herzkammer mit rund 3–4 mm dünnerer Muskelwand. Sie erzeugt in der Austreibungsphase rund 25 mmHg Druck – völlig ausreichend für den geringen Widerstand des Lungenkreislaufs.',
      uni: 'Innen durch Trabeculae carneae aufgeraut; die Trabecula septomarginalis (Moderatorband) führt den rechten Tawara-Schenkel direkt zum vorderen Papillarmuskel. Geht über das glatte Infundibulum in die Pulmonalklappe über.'
    }
  },
  {
    id: 'lv',
    label: 'Linke Kammer (LV)',
    latin: 'Ventriculus sinister',
    color: '#dc2626',
    x: 66,
    y: 70,
    desc: {
      grundschule: 'Der stärkste Muskel im ganzen Herzen! Ihre extra dicke Wand drückt das sauerstoffreiche rote Blut mit voller Kraft durch deinen ganzen Körper – vom Kopf bis in jede einzelne Zehenspitze.',
      matura: 'Dickwandigste Herzkammer (~10–12 mm, etwa 3× dicker als rechts), weil sie den hohen Widerstand im gesamten Körperkreislauf überwinden muss (~120 mmHg Spitzendruck). Wirft pro Schlag etwa 70 ml Blut (Schlagvolumen) aus.',
      uni: 'Zylindrisch-konische Geometrie; die Ejektionsfraktion (EF = Schlagvolumen / enddiastolisches Volumen) beträgt normalerweise 55–70 %. Die Versorgung des eigenen Myokards über die Koronararterien erfolgt überwiegend während der Diastole.'
    }
  },
  {
    id: 'septum',
    label: 'Herzscheidewand',
    latin: 'Septum interventriculare',
    color: '#be123c',
    x: 55,
    y: 76,
    desc: {
      grundschule: 'Die dicke, feste Trennwand mitten zwischen der rechten und der linken Herzkammer! Sie sorgt dafür, dass sich das verbrauchte blaue und das frische rote Blut niemals vermischen.',
      matura: 'Muskuläre (und ganz oben dünnhäutige) Scheidewand zwischen beiden Ventrikeln. Durch sie hindurch verlaufen auch die schnellen elektrischen Leitungsbahnen (Tawara-Schenkel), damit beide Kammern perfekt im Takt schlagen.',
      uni: 'Besteht aus der dicken Pars muscularis (bewegt sich bei Kontraktion synchron mit dem LV) und einer schmalen Pars membranacea unterhalb der Aortenklappe (häufigster Sitz angeborener Ventrikelseptumdefekte, VSD).'
    }
  }
];

export const HeartPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Herz — Frontalschnitt (Tafel)"
      subtitle={{
        grundschule: 'Alle 4 Kammern, 4 Klappen und die großen Gefäße im Überblick!',
        matura: 'Vorhöfe, Ventrikel, Segel-/Taschenklappen, Septum & Myokardstärken',
        uni: 'Cor: Endokard, Myokardstärken, Herzskelett & Ausstrombahnen'
      }}
      imageFile="heart.jpg"
      imageAlt="Medizinische Lehrbuchtafel des menschlichen Herzens im Frontalschnitt"
      level={level}
      pins={PINS}
    />
  );
};
