import React, { useEffect, useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

type EndocrinePlateMode = 'lymph' | 'gland' | 'repro-f' | 'repro-m';

const ENDOCRINE_IMMUNE_PINS: AtlasPin[] = [
  {
    id: 'lymphnode',
    label: 'Lymphknoten (Querschnitt)',
    latin: 'Nodus lymphoideus',
    color: '#22c55e',
    x: 30,
    y: 49,
    desc: {
      grundschule: 'Die Filter-Station deiner Körperpolizei – sammelt Lymphe und fängt Erreger ab!',
      matura: 'Mit Kapsel, Randsinus, Rindenfollikeln (B-Zellen), Parakortex (T-Zellen) und Marksträngen.',
      uni: 'Mehrere Vasa afferentia, meist ein Vas efferens am Hilum; HEV für Lymphozyten-Rezirkulation.'
    }
  },
  {
    id: 'follicles',
    label: 'B-Zell-Follikel & Keimzentrum',
    latin: 'Folliculi lymphoidei',
    color: '#38bdf8',
    x: 28,
    y: 30,
    desc: {
      grundschule: 'Kleine Zimmer voller Abwehrzellen, die passende Antikörper bauen!',
      matura: 'Ort der B-Zell-Aktivierung, Vermehrung und Antikörper-Reifung bei Infektionen.',
      uni: 'Somatische Hypermutation, Affinitätsreifung und Klassenwechsel (IgM → IgG/A/E).'
    }
  },
  {
    id: 'thyroid',
    label: 'Schilddrüse',
    latin: 'Glandula thyroidea',
    color: '#fb7185',
    x: 76,
    y: 22,
    desc: {
      grundschule: 'Das schmetterlingsförmige Gaspedal an deinem Hals – steuert Tempo und Energie!',
      matura: 'Bildet T₃/T₄ (Stoffwechselrate) und Calcitonin (Senkung des Kalziumspiegels).',
      uni: 'Follikulare Epithelzellen (TPO, Thyreoglobulin) und parafollikuläre C-Zellen; HPT-Achse.'
    }
  },
  {
    id: 'thymus',
    label: 'Thymus',
    latin: 'Thymus',
    color: '#f59e0b',
    x: 76,
    y: 52,
    desc: {
      grundschule: 'Das Reifungsorgan hinter deinem Brustbein, in dem T-Zellen Freund und Feind erkennen lernen!',
      matura: 'Primäres lymphatisches Organ für die Reifung und Toleranzselektion der T-Lymphozyten.',
      uni: 'Positive/negative Selektion in Rinde & Mark (AIRE-Gen); physiologische Involution ab Pubertät.'
    }
  },
  {
    id: 'spleen',
    label: 'Milz',
    latin: 'Splen (Lien)',
    color: '#a855f7',
    x: 65,
    y: 81,
    desc: {
      grundschule: 'Der große rote Blutfilter links im Bauch – fischt alte Blutzellen und Keime heraus!',
      matura: 'Rote Pulpa (Blutmauserung/Erythrozytenabbau) und weiße Pulpa (Immunabwehr).',
      uni: 'Sekundäres lymphatisches Organ; PALS (T-Zellen) und Malpighi-Körperchen (B-Zellen); Schutz gegen bekapselte Keime.'
    }
  },
  {
    id: 'adrenal',
    label: 'Nebenniere (Rinde & Mark)',
    latin: 'Glandula suprarenalis',
    color: '#eab308',
    x: 86,
    y: 81,
    desc: {
      grundschule: 'Die kleine Hormon-Mütze auf der Niere – schickt blitzschnell Adrenalin bei Aufregung!',
      matura: 'Rinde: Aldosteron, Cortisol, Androgene. Mark: Adrenalin (~80 %) & Noradrenalin (~20 %).',
      uni: 'Zonierung GFR (glomerulosa, fasciculata, reticularis); chromaffine Markzellen (modifiziertes Ganglion).'
    }
  }
];

const REPRO_F_PINS: AtlasPin[] = [
  {
    id: 'uterus',
    label: 'Gebärmutter (Corpus & Fundus)',
    latin: 'Uterus',
    color: '#e11d48',
    x: 52,
    y: 40,
    desc: {
      grundschule: 'Der starke, dehnbare Muskelbeutel mit warmer Innenschleimhaut, in dem ein Baby wachsen kann.',
      matura: 'Dreischichtiges Myometrium außen; innen zyklisch auf- und abbauendes Endometrium.',
      uni: 'Fundus, Corpus, Isthmus, Cervix; Stratum functionale/basale mit Spiralarterien.'
    }
  },
  {
    id: 'tube',
    label: 'Eileiter & Fimbrien',
    latin: 'Tuba uterina',
    color: '#f472b6',
    x: 34,
    y: 34,
    desc: {
      grundschule: 'Die feinen Trichterarme fangen die Eizelle auf und tragen sie sanft zur Gebärmutter.',
      matura: 'Flimmerepithel transportiert die Eizelle; Befruchtung erfolgt meist in der Ampulla.',
      uni: 'Infundibulum, Ampulla, Isthmus, Pars uterina; Östrogen fördert Zilienschlag.'
    }
  },
  {
    id: 'ovary',
    label: 'Eierstock',
    latin: 'Ovarium',
    color: '#d97706',
    x: 72,
    y: 30,
    desc: {
      grundschule: 'Hier reifen Eizellen heran und wichtige Botenstoffe entstehen.',
      matura: 'Ort der Follikulogenese, Ovulation sowie Östrogen- und Progesteronbildung.',
      uni: 'Rinde mit Primordial- bis Graaf-Follikeln; Corpus luteum; Zwei-Zell-Theorie.'
    }
  },
  {
    id: 'bladder-f',
    label: 'Harnblase (vorne)',
    latin: 'Vesica urinaria',
    color: '#38bdf8',
    x: 51,
    y: 57,
    desc: {
      grundschule: 'Liegt direkt vor der Gebärmutter im Becken und sammelt den Urin.',
      matura: 'Muskuläres Hohlorgan anterior des Uterus; hier halbtransparent dargestellt.',
      uni: 'Topografie im kleinen Becken: Vesica urinaria anterior, Uterus zentral, Rektum posterior.'
    }
  },
  {
    id: 'cervix',
    label: 'Gebärmutterhals & Vagina',
    latin: 'Cervix uteri & Vagina',
    color: '#c084fc',
    x: 50,
    y: 74,
    desc: {
      grundschule: 'Der schützende untere Eingang, der die Gebärmutter sicher verschließt.',
      matura: 'Zervikalschleim schützt vor Keimen; elastischer Muskelschlauch als Geburtskanal.',
      uni: 'Transformationszone (Übergang Zylinder-/Plattenepithel) und Laktobazillen-Schutzflora.'
    }
  }
];

const REPRO_M_PINS: AtlasPin[] = [
  {
    id: 'bladder-m',
    label: 'Harnblase',
    latin: 'Vesica urinaria',
    color: '#38bdf8',
    x: 43,
    y: 38,
    desc: {
      grundschule: 'Sammelt den Urin direkt oberhalb der Prostata.',
      matura: 'Muskuläres Hohlorgan mit Urothel; leitet Urin über die gemeinsame Harnröhre ab.',
      uni: 'M. detrusor vesicae; Trigonum vesicae mit Ureterostien.'
    }
  },
  {
    id: 'prostate',
    label: 'Prostata & Bläschendrüse',
    latin: 'Prostata & Glandula vesiculosa',
    color: '#a855f7',
    x: 44,
    y: 52,
    desc: {
      grundschule: 'Kleine Helferdrüsen, die Nähr- und Schutzflüssigkeit für Samenzellen liefern.',
      matura: 'Bläschendrüse liefert Fruktose (~65 %), Prostata alkalisches Sekret (~30 %).',
      uni: 'Transitionszone (BPH) vs. periphere Zone (Karzinom); PSA & 5α-Reduktase (DHT).'
    }
  },
  {
    id: 'vas',
    label: 'Samenleiter',
    latin: 'Ductus deferens',
    color: '#eab308',
    x: 72,
    y: 34,
    desc: {
      grundschule: 'Die feste Transportröhre vom Nebenhoden hoch bis hinter die Blase.',
      matura: 'Zieht durch den Leistenkanal (Canalis inguinalis) in den Samenstrang.',
      uni: 'Dreischichtige dicke Muskulatur; Ductus ejaculatorius mündet in die Pars prostatica urethrae.'
    }
  },
  {
    id: 'testis',
    label: 'Hoden & Nebenhoden',
    latin: 'Testis & Epididymis',
    color: '#22c55e',
    x: 57,
    y: 81,
    desc: {
      grundschule: 'Bilden Samenzellen und Testosteron – gut gekühlt im Hodensack!',
      matura: 'Tubuli seminiferi (Spermatogenese) und Leydig-Zellen (Testosteron); Reifung im Nebenhoden.',
      uni: 'Blut-Hoden-Schranke (Sertoli-Tight-Junctions), Plexus pampiniformis (~34–35 °C).'
    }
  },
  {
    id: 'urethra-m',
    label: 'Schwellkörper & Harnröhre',
    latin: 'Corpora cavernosa & Urethra',
    color: '#fb7185',
    x: 61,
    y: 58,
    desc: {
      grundschule: 'Der gemeinsame Ausgangsweg nach draußen für Urin und Samenzellen (nie gleichzeitig!).',
      matura: 'Prostatischer, membranöser und spongiöser Abschnitt (~20 cm lang).',
      uni: 'Verläuft durch das Corpus spongiosum; dorsale Gefäße & drei physiologische Engstellen.'
    }
  }
];

interface Props {
  level: KnowledgeLevel;
  defaultMode?: EndocrinePlateMode;
}

export const EndocrineImmunePlate: React.FC<Props> = ({ level, defaultMode = 'lymph' }) => {
  const [mode, setMode] = useState<EndocrinePlateMode>(defaultMode);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  const isReproF = mode === 'repro-f';
  const isReproM = mode === 'repro-m';

  return (
    <div>
      <div style={{ display: 'flex', gap: 5, marginBottom: 10, flexWrap: 'wrap' }}>
        <button type="button" className={`sim-btn ${!isReproF && !isReproM ? 'primary' : ''}`} onClick={() => setMode('lymph')}>
          Lymph &amp; Hormone
        </button>
        <button type="button" className={`sim-btn ${isReproF ? 'primary' : ''}`} onClick={() => setMode('repro-f')}>
          Fortpflanzung ♀
        </button>
        <button type="button" className={`sim-btn ${isReproM ? 'primary' : ''}`} onClick={() => setMode('repro-m')}>
          Fortpflanzung ♂
        </button>
      </div>

      {isReproF ? (
        <InteractiveAtlasPlate
          title="Weibliches Fortpflanzungssystem — Tafel"
          subtitle={{
            grundschule: 'Eierstöcke, Eileiter und Gebärmutter im anatomischen Überblick.',
            matura: 'Uterus, Tubae uterinae, Ovarien, Cervix & Vagina',
            uni: 'Organa genitalia feminina interna (medizinischer Scan)'
          }}
          imageFile="repro-female.jpg"
          imageAlt="Medizinische Atlas-Tafel des weiblichen Fortpflanzungssystems"
          level={level}
          pins={REPRO_F_PINS}
        />
      ) : isReproM ? (
        <InteractiveAtlasPlate
          title="Männliches Fortpflanzungssystem — Tafel"
          subtitle={{
            grundschule: 'Harnblase, Prostata, Samenleiter, Hoden & Harnröhre im Überblick.',
            matura: 'Organa genitalia masculina mit akzessorischen Drüsen & Harnröhre',
            uni: 'Organa genitalia masculina (medizinischer Scan)'
          }}
          imageFile="repro-male.jpg"
          imageAlt="Medizinische Atlas-Tafel des männlichen Fortpflanzungssystems"
          level={level}
          pins={REPRO_M_PINS}
        />
      ) : (
        <InteractiveAtlasPlate
          title="Immun- & Hormonsystem — Übersichtstafel"
          subtitle={{
            grundschule: 'Lymphknoten, Thymus, Milz, Schilddrüse und Nebenniere auf einen Blick!',
            matura: 'Lymphknoten-Aufbau, Schilddrüse, Thymus, Milz & Nebenniere',
            uni: 'Systema lymphoideum & endocrinium: primäre/sekundäre Organe'
          }}
          imageFile="endocrine-immune.jpg"
          imageAlt="Medizinische Lehrbuchtafel von Lymphknoten, Schilddrüse, Thymus, Milz und Nebenniere"
          level={level}
          pins={ENDOCRINE_IMMUNE_PINS}
        />
      )}
    </div>
  );
};
