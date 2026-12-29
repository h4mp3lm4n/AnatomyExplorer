import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'hypothalamus',
    label: 'Hypothalamus & Hypophysenstiel',
    latin: 'Hypothalamus & Infundibulum',
    color: '#c084fc',
    x: 27,
    y: 22,
    desc: {
      grundschule: 'Die kleine Steuerzentrale mitten im Zwischenhirn! Sie merkt sofort, ob du müde, durstig, aufgeregt oder hungrig bist, und gibt der winzigen Hirnanhangsdrüse darunter genaue Befehle.',
      matura: 'Wichtigste Schnittstelle zwischen Nervensystem und Hormonsystem. Über den Hypophysenstiel schickt der Hypothalamus Steuerhormone (Releasing-Hormone) an den Vorderlappen sowie Nervenbahnen direkt an den Hinterlappen.',
      uni: 'Über das hypophysäre Pfortadersystem gelangen TRH, CRH, GnRH, GHRH und Dopamin zur Adenohypophyse; großzellige Neurone (Nucl. supraopticus & paraventricularis) transportieren ADH und Oxytocin axonal in die Neurohypophyse.'
    }
  },
  {
    id: 'adenohypophysis',
    label: 'Hypophysenvorderlappen (Adenohypophyse)',
    latin: 'Adenohypophysis (Lobus anterior)',
    color: '#fb7185',
    x: 22,
    y: 38,
    desc: {
      grundschule: 'Die rote Hälfte der kleinen Hormon-Erbsen-Drüse unter dem Gehirn! Sie stellt Botenstoffe her, die Schilddrüse, Nebennieren, Wachstum und Fortpflanzung steuern.',
      matura: 'Echtes Drüsengewebe in der geschützten Knochenmulde des Keilbeins (Sella turcica). Es bildet unter anderem TSH (Schilddrüse), ACTH (Nebenniere), FSH/LH (Geschlechtsdrüsen), Wachstumshormon (GH) und Prolaktin.',
      uni: 'Aus der Rathke-Tasche (Mundbucht-Ektoderm) hervorgegangener endokriner Drüsenlappen mit azidophilen (GH, PRL) und basophilen (TSH, ACTH, FSH/LH) Zelltypen; unterliegt strenger negativer Rückkopplung der Zielorgane.'
    }
  },
  {
    id: 'neurohypophysis',
    label: 'Hypophysenhinterlappen (Neurohypophyse)',
    latin: 'Neurohypophysis (Lobus posterior)',
    color: '#f59e0b',
    x: 31,
    y: 37,
    desc: {
      grundschule: 'Die hellere Hälfte speichert zwei besondere Botenstoffe: einen, der der Niere sagt „Spar Wasser!“, und einen zweiten („Kuschelhormon“ Oxytocin), der Nähe und Geborgenheit fördert.',
      matura: 'Funktioniert als Ausstülpung des Zwischenhirns und Speicherorgan. Gibt das Dursthormon ADH (Wasserrückresorption in der Niere) und Oxytocin (Wehen, Milchfluss, soziale Bindung) direkt ins Blut ab.',
      uni: 'Neuroektodermales Gewebe aus Axonen und Pituizyten; die Hormone ADH (Vasopressin) und Oxytocin werden im Hypothalamus synthetisiert und in Auftreibungen der Nervenendigungen (Herring-Körperchen) gespeichert.'
    }
  },
  {
    id: 'thyroid',
    label: 'Schilddrüse (Vorderansicht)',
    latin: 'Glandula thyroidea',
    color: '#ef4444',
    x: 68,
    y: 35,
    desc: {
      grundschule: 'Der weiche kleine Schmetterling vorne an deinem Hals! Er gibt deinem ganzen Körper das richtige Tempo vor – ob du voller Energie rennst oder dich gemütlich ausruhst.',
      matura: 'Zwei durch den schmalen Isthmus verbundene Lappen umfassen die Luftröhre direkt unter dem Kehlkopf. Die Drüse bildet die jodhaltigen Stoffwechselhormone T₃ und T₄ sowie das kalziumsenkende Hormon Calcitonin.',
      uni: 'Tausende von Follikeln (Epithel + kolloidgefülltes Lumen mit Thyreoglobulin) nehmen Jodid über den Na⁺/I⁻-Symporter (NIS) auf; die Thyreoperoxidase (TPO) koppelt Jod zu T₃/T₄. Dazwischen liegen die parafollikulären C-Zellen.'
    }
  },
  {
    id: 'parathyroid',
    label: 'Nebenschilddrüsen (Rückansicht)',
    latin: 'Glandulae parathyroideae',
    color: '#facc15',
    x: 86,
    y: 36,
    desc: {
      grundschule: 'Vier winzige gelbe Kügelchen hinten auf der Schilddrüse. Sie passen genau auf, dass genug Kalzium für feste Knochen und arbeitende Muskeln in deinem Blut schwimmt.',
      matura: 'Die vier linsengroßen Epithelkörperchen bilden Parathormon (PTH), den Gegenspieler zu Calcitonin. Es erhöht den Kalziumspiegel im Blut durch Wirkung auf Knochen, Nieren und indirekt den Darm (Vitamin D).',
      uni: 'Hauptzellen sezernieren PTH bei niedrigem ionisiertem Serum-Ca²⁺ (über CaSR-Sensoren): Aktivierung von Osteoklasten (indirekt via RANKL), renale Ca²⁺-Rückresorption, Phosphatausscheidung und 1α-Hydroxylase-Stimulation.'
    }
  },
  {
    id: 'adrenal-cortex',
    label: 'Nebennierenrinde',
    latin: 'Cortex glandulae suprarenalis',
    color: '#eab308',
    x: 42,
    y: 66,
    desc: {
      grundschule: 'Die gelbe äußere Schicht der kleinen Hormon-Mütze auf jeder Niere. Sie hilft deinem Körper, Salz und Wasser richtig zu verteilen und an anstrengenden Tagen ruhig und stark zu bleiben.',
      matura: 'Gliedert sich in drei konzentrische Schichten, die aus Cholesterin Steroidhormone bilden: Aldosteron (Salz-/Wasserhaushalt), Cortisol (Energiebereitstellung & Entzündungsdämpfung) sowie geringe Mengen Sexualhormone.',
      uni: 'Zonierung von außen nach innen: Zona glomerulosa (RAAS → Aldosteron), Zona fasciculata (ACTH → Cortisol) und Zona reticularis (DHEA/Androstendion). Cortisol unterliegt einer ausgeprägten zirkadianen Rhythmik.'
    }
  },
  {
    id: 'adrenal-medulla',
    label: 'Nebennierenmark',
    latin: 'Medulla glandulae suprarenalis',
    color: '#dc2626',
    x: 49,
    y: 69,
    desc: {
      grundschule: 'Der rötliche Kern tief innen in der Nebenniere! Wenn du dich erschreckst oder vor Aufregung ein Wettrennen startest, schickt er blitzschnell Adrenalin los – dein Herz klopft schneller und du bist sofort hellwach.',
      matura: 'Teil des sympathischen Nervensystems: Schüttet bei Stress oder Gefahr Adrenalin (~80 %) und Noradrenalin (~20 %) direkt in die Blutbahn aus, um Puls, Atmung und Muskelenergie sofort hochzufahren.',
      uni: 'Chromaffine Zellen (umgewandelte postganglionäre Sympathikusneurone) werden cholinerg-präganglionär aktiviert; lokal hohes Cortisol aus der Rinde induziert das Enzym PNMT zur Methylierung von Noradrenalin zu Adrenalin.'
    }
  }
];

export const EndocrinePlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Hormonsystem — Hypophyse, Schilddrüse & Nebenniere (Tafel)"
      subtitle={{
        grundschule: 'Die wichtigsten Hormon-Schaltzentralen deines Körpers übersichtlich nebeneinander!',
        matura: 'Hypothalamus-Hypophyse, Schilddrüse/Nebenschilddrüsen & geschichtete Nebenniere',
        uni: 'Systema endocrinium: HPT-/HPA-Achse, Kalziumregulation & Katecholaminmark'
      }}
      imageFile="endocrine.jpg"
      imageAlt="Medizinische Lehrbuchtafel von Hypophyse, Schilddrüse, Nebenschilddrüsen und Nebenniere"
      level={level}
      pins={PINS}
    />
  );
};
