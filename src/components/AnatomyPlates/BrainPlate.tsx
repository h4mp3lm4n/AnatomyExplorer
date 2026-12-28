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
      grundschule: 'Hier planst du deine Ideen, bewegst deine Muskeln und überlegst, was du sagen willst!',
      matura: 'Steuert Willkürmotorik (Gyrus praecentralis), Planung, Impulskontrolle und Sprache (Broca-Areal).',
      uni: 'Präfrontaler Cortex (Exekutivfunktionen), prämotorisches Areal, M1 (Betz-Zellen Lamina V) und Broca (BA 44/45).'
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
      grundschule: 'Merkt jede Berührung, Wärme, Kälte und sagt dir, wo deine Hände und Füße gerade sind.',
      matura: 'Primär somatosensorischer Cortex (Gyrus postcentralis) für Tastsinn, Schmerz, Temperatur und Raumorientierung.',
      uni: 'S1 (BA 3,1,2) mit somatotopem Homunkulus, posteriorer Parietalcortex (visuell-motorische Koordination).'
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
      grundschule: 'Das Kino in deinem Kopf! Hier werden die Bilder aus deinen Augen zusammengesetzt.',
      matura: 'Primäre und sekundäre Sehrinde (V1/V2) zur Verarbeitung von Farben, Formen und Bewegung.',
      uni: 'Cortex striatus (BA 17, Gennari-Streifen) um den Sulcus calcarinus; Projektion über Radiatio optica.'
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
      grundschule: 'Hört Musik und Stimmen und hilft dir, Wörter und Gesichter gut zu merken.',
      matura: 'Enthält Hörrinde, Sprachverständnis (Wernicke-Areal) und den Hippocampus für das Gedächtnis.',
      uni: 'Heschl-Querwindung (A1), Wernicke (BA 22), Hippocampusformation (LTP) und Amygdala im medialen Temporallappen.'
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
      grundschule: 'Die große Datenbrücke zwischen deiner linken und rechten Gehirnhälfte.',
      matura: 'Faserbrücke aus ~200 Mio. Axonen verbindet beide Großhirnhemisphären.',
      uni: 'Kommissurenfaserbündel (Rostrum, Genu, Truncus, Splenium) zur interhemisphärischen Synchronisation.'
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
      grundschule: 'Das schlaue Postamt im Gehirn – sortiert fast alle Sinnesmeldungen, bevor sie weitergehen!',
      matura: 'Zentraler Filter und Umschaltstation („Tor zum Bewusstsein“) für fast alle aufsteigenden Sinnesbahnen.',
      uni: 'Spezifische und unspezifische Thalamuskerne (VPL, VPM, CGL, CGM, VL) mit kortikothalamischen Rückkopplungsschleifen.'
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
      grundschule: 'Die winzige Hormon-Chefin unter deinem Gehirn – steuert Wachstum, Hunger und Durst.',
      matura: 'Verbindet Nervensystem und Hormonsystem; steuert Schilddrüse, Nebennieren, Wachstum und Fortpflanzung.',
      uni: 'Adeno- und Neurohypophyse; Portalgefäße für Releasing-Hormone, Oxytocin-/ADH-Axone aus Nucl. supraopticus/paraventricularis.'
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
      grundschule: 'Sorgt für super Gleichgewicht beim Balancieren und geschmeidige Bewegungen.',
      matura: 'Koordiniert Feinmotorik, Muskeltonus und Gleichgewicht; im Schnitt erkennt man den „Lebensbaum“ (Arbor vitae).',
      uni: 'Dreischichtige Rinde (Purkinje-Zellen, GABAerg), tiefe Kerne und zerebelläre LTD für motorisches Lernen.'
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
      grundschule: 'Dein automatischer Lebenswächter für Atmung, Herzschlag und Schutzreflexe.',
      matura: 'Mittelhirn, Brücke (Pons) und verlängertes Mark (Medulla oblongata) mit Atem- & Kreislaufzentren.',
      uni: 'Hirnnervenkerne III–XII, Prä-Bötzinger-Komplex, NTS, ARAS und Decussatio pyramidum.'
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
