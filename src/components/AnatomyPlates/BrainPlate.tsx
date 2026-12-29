import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'frontal',
    label: 'Stirnlappen',
    latin: 'Lobus frontalis',
    color: '#ef4444',
    x: 24,
    y: 38,
    desc: {
      grundschule: 'Der vorderste Teil deines Gehirns direkt hinter deiner Stirn! Hier schmiedest du Pläne, entscheidest, was du als Nächstes tust, formst deine Wörter und gibst deinen Muskeln Startbefehle zum Winken, Laufen oder Schreiben.',
      matura: 'Größter Hirnlappen für Planung, Entscheidungsfindung, Impulskontrolle (präfrontaler Cortex) und bewusste Bewegungen (primärer Motorcortex). Auf der meist linken Seite sitzt hier zusätzlich das Broca-Areal, das die Sprache motorisch formt.',
      uni: 'Gliedert sich in den präfrontalen Cortex (Exekutivfunktionen, Arbeitsgedächtnis), prämotorische/supplementärmotorische Areale, den Gyrus praecentralis (M1 mit Betz-Riesenpyramidenzellen) und das Broca-Sprachzentrum (Brodmann-Areale 44/45).'
    }
  },
  {
    id: 'parietal',
    label: 'Scheitellappen',
    latin: 'Lobus parietalis',
    color: '#f59e0b',
    x: 60,
    y: 23,
    desc: {
      grundschule: 'Sitzt oben unter dem Scheitel deines Kopfes! Er spürt jede zarte Berührung, ob Wasser warm oder eiskalt ist, und sagt dir jederzeit, wo sich deine Hände und Füße im Raum befinden – selbst mit geschlossenen Augen.',
      matura: 'Verarbeitet alle körperlichen Empfindungen (Tastsinn, Druck, Schmerz, Temperatur) im primären somatosensorischen Cortex. Darüber hinaus hilft er dir, räumliche Abstände beim Greifen oder Rechnen richtig einzuschätzen.',
      uni: 'Der Gyrus postcentralis (S1, Brodmann-Areale 3, 1, 2) bildet den Körper somatotop als sensiblen Homunkulus ab; der posteriore Parietalcortex integriert somatosensorische, visuelle und propriozeptive Informationen für zielgerichtete Greifbewegungen.'
    }
  },
  {
    id: 'occipital',
    label: 'Hinterhauptslappen',
    latin: 'Lobus occipitalis',
    color: '#38bdf8',
    x: 82,
    y: 42,
    desc: {
      grundschule: 'Das bunte Kino ganz hinten in deinem Kopf! Deine Augen schicken nur Lichtmeldungen los – erst hier im Hinterhauptslappen werden daraus scharfe Bilder voller Farben, Formen und Bewegungen zusammengesetzt.',
      matura: 'Beherbergt die primäre und sekundäre Sehrinde (V1/V2). Hier werden Helligkeitskanten, Farben, Tiefenschärfe und Bewegungsrichtungen ausgewertet und an andere Hirnregionen zur Objekterkennung weitergegeben.',
      uni: 'Die primäre Sehrinde (Cortex striatus, Brodmann-Areal 17 mit charakteristischem Gennari-Streifen) flankiert den Sulcus calcarinus und empfängt Signale über die Radiatio optica aus dem Corpus geniculatum laterale des Thalamus.'
    }
  },
  {
    id: 'temporal',
    label: 'Schläfenlappen',
    latin: 'Lobus temporalis',
    color: '#22c55e',
    x: 37,
    y: 65,
    desc: {
      grundschule: 'Liegt seitlich hinter deinen Ohren! Er hilft dir, Musik und Stimmen zu verstehen, und bewahrt tief im Inneren wichtige Erinnerungen auf – etwa den Namen deines besten Freundes oder ein schönes Erlebnis.',
      matura: 'Zentrum für Hören (primäre Hörrinde), Sprachverständnis (Wernicke-Areal) und Gedächtnisbildung (Hippocampus tief im Inneren). Auch das Erkennen vertrauter Gesichter wird hier wesentlich verarbeitet.',
      uni: 'Enthält die Heschl-Querwindungen (A1), das Wernicke-Areal (BA 22), die Hippocampusformation (Konsolidierung deklarativer Gedächtnisinhalte via Langzeitpotenzierung) sowie die Amygdala zur emotionalen Bewertung von Reizen.'
    }
  },
  {
    id: 'corpus-callosum',
    label: 'Balken',
    latin: 'Corpus callosum',
    color: '#a855f7',
    x: 46,
    y: 34,
    desc: {
      grundschule: 'Die riesige helle Brücke mitten zwischen deiner linken und rechten Gehirnhälfte! Sie trägt Millionen von Datenkabeln hin und her, damit beide Hälften immer genau wissen, was die andere gerade sieht, fühlt und plant.',
      matura: 'Dichtes Faserbündel aus rund 200 Millionen Nervenfasern, das die Großhirnrinde beider Hemisphären verbindet. Erst dadurch arbeiten Motorik, Sprache, Bildverarbeitung und Koordination als einheitliches Ganzes zusammen.',
      uni: 'Größte Kommissurenbahn des Telencephalons, gegliedert in Rostrum, Genu, Truncus und Splenium. Verbindet vor allem homotope Rindenareale und ermöglicht den blitzschnellen interhemisphärischen Informationstransfer.'
    }
  },
  {
    id: 'thalamus',
    label: 'Thalamus',
    latin: 'Thalamus (Diencephalon)',
    color: '#c084fc',
    x: 48,
    y: 47,
    desc: {
      grundschule: 'Das schlaue Postamt tief in der Mitte des Kopfes! Fast alles, was du siehst, hörst oder spürst, kommt zuerst hier vorbei. Der Thalamus sortiert aus, was wirklich wichtig ist, damit dein Gehirn nicht von zu vielen Reizen überfordert wird.',
      matura: 'Großer eiförmiger Kernkomplex im Zwischenhirn („Tor zum Bewusstsein“). Fast alle aufsteigenden Sinnesbahnen – außer dem Geruchssinn – werden hier gefiltert, vorverarbeitet und gezielt an die zuständige Hirnrinde weitergeleitet.',
      uni: 'Paarige dienzephale Kerngruppe mit spezifischen Relaiskernen (VPL/VPM für Somatosensorik, CGL für Sehen, CGM für Hören, VL/VA für Basalganglien-/Kleinhirn-Rückkopplung) und unspezifischen intralaminären Kernen zur Wachheitssteuerung.'
    }
  },
  {
    id: 'pituitary',
    label: 'Hypothalamus & Hypophyse',
    latin: 'Hypothalamus & Glandula pituitaria',
    color: '#f472b6',
    x: 41,
    y: 60,
    desc: {
      grundschule: 'Ein superwichtiges Chef-Duo an der Unterseite des Gehirns! Der Hypothalamus merkt, ob dir warm, kalt oder durstig ist, und die winzige Hypophyse darunter schickt passende Botenstoffe (Hormone) ins Blut.',
      matura: 'Brücke zwischen Nervensystem und Hormonsystem: Der Hypothalamus regelt Körpertemperatur, Schlaf, Hunger und Wasserhaushalt und steuert über Steuerhormone die Hypophyse, die wiederum Schilddrüse, Nebennieren und Gonaden dirigiert.',
      uni: 'Über das hypophysäre Pfortadersystem steuert der Hypothalamus die Adenohypophyse (Vorderlappen: TSH, ACTH, FSH/LH, GH, PRL); über den Tractus hypothalamohypophysialis gelangen ADH und Oxytocin direkt in die Neurohypophyse (Hinterlappen).'
    }
  },
  {
    id: 'cerebellum',
    label: 'Kleinhirn (Arbor vitae)',
    latin: 'Cerebellum',
    color: '#fb923c',
    x: 69,
    y: 66,
    desc: {
      grundschule: 'Sieht im Schnitt aus wie ein hübscher kleiner Lebensbaum! Es sorgt dafür, dass du sicher balancieren, einen Ball fangen und ganz weich und geschickt schreiben kannst, ohne dass deine Hände zittern.',
      matura: 'Koordiniert Feinmotorik, Gleichgewicht und Muskelspannung, indem es die geplante Bewegung mit den tatsächlichen Rückmeldungen aus Muskeln und Ohren abgleicht. Gelernte Bewegungsabläufe (z. B. Radfahren) werden hier automatisiert.',
      uni: 'Dreischichtige Rinde mit inhibitorischen Purkinje-Zellen (GABAerg) und vier tiefen Kernpaaren; die weiße Substanz bildet den verzweigten Arbor vitae. Störungen verursachen ipsilaterale Ataxie, Intentionstremor und Dysdiadochokinese.'
    }
  },
  {
    id: 'brainstem',
    label: 'Hirnstamm (Pons & Medulla)',
    latin: 'Truncus encephali',
    color: '#94a3b8',
    x: 52,
    y: 73,
    desc: {
      grundschule: 'Dein automatischer Lebenswächter unten am Gehirn! Selbst wenn du tief und fest schläfst, passt der Hirnstamm zuverlässig darauf auf, dass dein Herz im Takt schlägt und deine Lunge ruhig weiteratmet.',
      matura: 'Verbindet Groß- und Kleinhirn mit dem Rückenmark und gliedert sich in Mittelhirn, Brücke (Pons) und verlängertes Mark (Medulla oblongata). Steuert unbewusste Grundfunktionen wie Atmung, Blutdruck, Schlucken, Husten und Wachheit.',
      uni: 'Beherbergt die meisten Hirnnervenkerne (III–XII), das aufsteigende retikuläre Aktivierungssystem (ARAS), den Prä-Bötzinger-Komplex (Atemrhythmus), den Nucleus tractus solitarii (Kreislauf) sowie die Pyramidenbahnkreuzung.'
    }
  }
];

export const BrainPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Gehirn — Mediansagittalschnitt (Tafel)"
      subtitle={{
        grundschule: 'Entdecke Großhirn, Kleinhirn mit „Lebensbaum“ und Hirnstamm!',
        matura: 'Lappen, Balken, Thalamus, Hypophyse, Kleinhirn & Hirnstamm',
        uni: 'Encephalon: Telencephalon, Diencephalon, Metencephalon & Myelencephalon'
      }}
      imageFile="brain.jpg"
      imageAlt="Medizinische Lehrbuchtafel des menschlichen Gehirns im Sagittalschnitt"
      level={level}
      pins={PINS}
    />
  );
};
