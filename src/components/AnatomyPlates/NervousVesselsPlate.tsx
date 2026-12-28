import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'brain-ns',
    label: 'Gehirn & Hirnnerven',
    latin: 'Encephalon & Nn. craniales',
    color: '#facc15',
    x: 50,
    y: 10,
    desc: {
      grundschule: 'Die Steuerzentrale sendet blitzschnelle Befehle durch deinen ganzen Körper!',
      matura: 'ZNS mit 12 Hirnnervenpaaren zur Steuerung von Sinnen, Mimik und vegetativen Funktionen.',
      uni: 'Z-Anatomy-Scan: Großhirn, Kleinhirn, Hirnstamm & Circulus arteriosus Willisii.'
    }
  },
  {
    id: 'heart-nv',
    label: 'Herz & große Gefäßstämme',
    latin: 'Cor, Aorta & V. cava',
    color: '#ef4444',
    x: 51,
    y: 26,
    desc: {
      grundschule: 'Von hier verzweigen sich die roten und blauen Blut-Straßen in jede Ecke!',
      matura: 'Zentraler Motor des doppelten Kreislaufs mit Aortenbogen, Hohlvenen & Lungengefäßen.',
      uni: 'Hochdruck- und Niederdrucksystem mit symmetrischer arterieller & venöser Versorgung.'
    }
  },
  {
    id: 'arm-nv',
    label: 'Armgefäße & Plexus brachialis',
    latin: 'A./V. brachialis & Plexus brachialis',
    color: '#38bdf8',
    x: 41,
    y: 37,
    desc: {
      grundschule: 'Nerven und Adern laufen gemeinsam Seite an Seite bis in alle zehn Finger!',
      matura: 'Beidseitig symmetrische Arterien, Venen und Armnerven (N. medianus, ulnaris, radialis).',
      uni: 'Begleitendes Gefäß-Nerven-Bündel entlang von Oberarm, Unterarm und Arcus palmaris.'
    }
  },
  {
    id: 'abdomen-nv',
    label: 'Bauchaorta & untere Hohlvene',
    latin: 'Aorta abdominalis & V. cava inferior',
    color: '#dc2626',
    x: 50,
    y: 42,
    desc: {
      grundschule: 'Die zwei dicksten Blutrohre in deinem Bauch versorgen alle Organe und die Beine.',
      matura: 'Teilen sich im Becken in die linken und rechten Iliakalgefäße auf.',
      uni: 'Retroperitonealer Verlauf; unpaare Eingeweideäste (Truncus coeliacus, AMS, AMI).'
    }
  },
  {
    id: 'leg-nv',
    label: 'Beinarterien, -venen & Ischiasnerv',
    latin: 'A./V. femoralis & N. ischiadicus',
    color: '#eab308',
    x: 47,
    y: 66,
    desc: {
      grundschule: 'Starke Adern und lange Nervenkabel laufen links und rechts bis hinab in die Zehen.',
      matura: 'Beidseitig symmetrische Versorgung der unteren Extremität mit Venenklappen für den Rückfluss.',
      uni: 'A. femoralis/poplitea/tibialis sowie N. femoralis, N. ischiadicus, N. tibialis & N. fibularis.'
    }
  }
];

export const NervousVesselsPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Nerven- & Gefäßsystem — Gesamtübersicht (Tafel)"
      subtitle={{
        grundschule: 'Alle roten Arterien, blauen Venen und gelben Nerven im ganzen Körper!',
        matura: 'Symmetrische Gefäß- und Nervenbahnen (Z-Anatomy Real-Scan-Tafel)',
        uni: 'Systema cardiovasculare & nervosum periphericum (bilaterale Darstellung)'
      }}
      imageFile="nervous-vessels.jpg"
      imageAlt="Medizinische Atlas-Tafel des menschlichen Nerven- und Gefäßsystems"
      level={level}
      pins={PINS}
    />
  );
};
