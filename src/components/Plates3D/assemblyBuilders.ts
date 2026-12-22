import * as THREE from 'three';
import type { KnowledgeLevel, PlateId } from '../../types/anatomy';
import type { TissueMaterialSet } from '../../three/tissueMaterials';

export interface AssemblyPartSpec {
  id: string;
  label: string;
  latin: string;
  color: string;
  assembledPos: [number, number, number];
  explodedOffset: [number, number, number];
  desc: Record<KnowledgeLevel, string>;
  buildObject: (mats: TissueMaterialSet) => THREE.Object3D;
}

export interface AssemblySpec {
  title: string;
  subtitle: Record<KnowledgeLevel, string>;
  cameraPos: [number, number, number];
  parts: AssemblyPartSpec[];
}

function mkMesh(geo: THREE.BufferGeometry, color: string | number, rough = 0.45, extra?: Partial<THREE.MeshPhysicalMaterialParameters>) {
  const mat = new THREE.MeshPhysicalMaterial({ color, roughness: rough, metalness: 0.04, side: THREE.DoubleSide, ...extra });
  return new THREE.Mesh(geo, mat);
}

export function getAssemblySpec(plateId: PlateId, organId?: string): AssemblySpec {
  switch (plateId) {
    case 'brain':
      return {
        title: 'Gehirn — 3D-Explosionsmodell',
        subtitle: {
          grundschule: 'Drehe das Gehirn und zerlege alle Zimmer wie ein echtes 3D-Puzzle!',
          matura: 'Großhirnlappen, Balken, Thalamus, Kleinhirn & Hirnstamm frei in 3D',
          uni: 'Encephalon: Tel-, Di-, Met- & Myelencephalon (CAD-Explosionsansicht)'
        },
        cameraPos: [1.55, 0.45, 2.35],
        parts: [
          {
            id: 'frontal-l',
            label: 'Stirnlappen (links)',
            latin: 'Lobus frontalis sinister',
            color: '#e5989b',
            assembledPos: [-0.20, 0.14, 0.24],
            explodedOffset: [-0.36, 0.26, 0.42],
            desc: {
              grundschule: 'Plant deine Ideen, Bewegungen und Sprache!',
              matura: 'Willkürmotorik, exekutive Kontrolle und Broca-Sprachzentrum (meist links).',
              uni: 'M1 (Lamina V), prämotorischer Cortex, BA 44/45 und präfrontaler Cortex.'
            },
            buildObject: (m) => {
              const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 18), m.brain.clone());
              mesh.scale.set(0.72, 0.85, 1.05);
              return mesh;
            }
          },
          {
            id: 'frontal-r',
            label: 'Stirnlappen (rechts)',
            latin: 'Lobus frontalis dexter',
            color: '#e5989b',
            assembledPos: [0.20, 0.14, 0.24],
            explodedOffset: [0.36, 0.26, 0.42],
            desc: {
              grundschule: 'Steuert die linke Hand und hilft beim Planen und Fühlen.',
              matura: 'Kontralaterale Motorik, Aufmerksamkeit und soziale Emotionen.',
              uni: 'Ipsilaterale Hemisphäre für Prosodie, Aufmerksamkeitslenkung und kontralaterale Pyramidenbahn.'
            },
            buildObject: (m) => {
              const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 18), m.brain.clone());
              mesh.scale.set(0.72, 0.85, 1.05);
              return mesh;
            }
          },
          {
            id: 'parietal',
            label: 'Scheitellappen',
            latin: 'Lobus parietalis',
            color: '#f2cc8f',
            assembledPos: [0, 0.28, -0.06],
            explodedOffset: [0, 0.56, -0.10],
            desc: {
              grundschule: 'Spürt Berührungen, Wärme, Kälte und sagt dir, wo deine Hände sind.',
              matura: 'Primär somatosensorischer Cortex (Gyrus postcentralis) & Raumwahrnehmung.',
              uni: 'S1 (BA 3,1,2) mit somatotopem Homunkulus und posteriorer Parietalcortex.'
            },
            buildObject: () => {
              const m = mkMesh(new THREE.SphereGeometry(0.32, 22, 16), '#f2cc8f', 0.52);
              m.scale.set(1.15, 0.68, 0.82);
              return m;
            }
          },
          {
            id: 'occipital',
            label: 'Hinterhauptslappen',
            latin: 'Lobus occipitalis',
            color: '#72b5e8',
            assembledPos: [0, 0.08, -0.34],
            explodedOffset: [0, 0.14, -0.62],
            desc: {
              grundschule: 'Das Kino in deinem Kopf – hier entstehen alle Bilder!',
              matura: 'Primäre und sekundäre Sehrinde (V1/V2) für Form, Farbe und Bewegung.',
              uni: 'Cortex striatus (BA 17, Gennari-Streifen) um den Sulcus calcarinus.'
            },
            buildObject: () => {
              const m = mkMesh(new THREE.SphereGeometry(0.26, 22, 16), '#72b5e8', 0.52);
              m.scale.set(1.1, 0.78, 0.85);
              return m;
            }
          },
          {
            id: 'temporal',
            label: 'Schläfenlappen',
            latin: 'Lobus temporalis',
            color: '#90be6d',
            assembledPos: [-0.30, -0.06, 0.02],
            explodedOffset: [-0.66, -0.18, 0.0],
            desc: {
              grundschule: 'Hört Musik und hilft dir, Wörter und Gesichter zu behalten.',
              matura: 'Hörrinde, Sprachverständnis (Wernicke) und Hippocampus für das Gedächtnis.',
              uni: 'Heschl-Querwindung (A1), Wernicke (BA 22), Amygdala & Hippocampusformation.'
            },
            buildObject: () => {
              const m = mkMesh(new THREE.CapsuleGeometry(0.11, 0.30, 10, 16), '#90be6d', 0.5);
              m.rotation.x = Math.PI / 2;
              return m;
            }
          },
          {
            id: 'corpus',
            label: 'Balken (Corpus callosum)',
            latin: 'Corpus callosum',
            color: '#c7a4ff',
            assembledPos: [0, 0.09, 0.02],
            explodedOffset: [0, 0.24, 0.02],
            desc: {
              grundschule: 'Die große Brücke zwischen der linken und rechten Gehirnhälfte.',
              matura: 'Rund 200 Mio. Nervenfasern verbinden beide Hemisphären direkt.',
              uni: 'Größtes Kommissurenfaserbündel (Rostrum, Genu, Truncus, Splenium).'
            },
            buildObject: () => {
              const c = new THREE.CatmullRomCurve3([
                new THREE.Vector3(-0.08, -0.02, 0.16),
                new THREE.Vector3(0, 0.08, 0),
                new THREE.Vector3(0.08, -0.02, -0.16)
              ]);
              return mkMesh(new THREE.TubeGeometry(c, 16, 0.065, 12, false), '#c7a4ff', 0.45);
            }
          },
          {
            id: 'thalamus',
            label: 'Thalamus & Hypophyse',
            latin: 'Thalamus & Hypophysis',
            color: '#a855f7',
            assembledPos: [0, -0.06, 0.0],
            explodedOffset: [0.42, -0.06, 0.06],
            desc: {
              grundschule: 'Das schlaue Postamt für alle Sinne und der kleine Hormon-Chef.',
              matura: 'Filtert sensorische Signale auf dem Weg zur Großhirnrinde.',
              uni: 'Diencephale Umschaltkerne (VPL, VPM, CGL, CGM) und Sella-turcica-Hypophyse.'
            },
            buildObject: () => {
              const grp = new THREE.Group();
              const th = mkMesh(new THREE.SphereGeometry(0.11, 16, 14), '#a855f7', 0.45);
              th.scale.set(1.2, 0.78, 1.0);
              grp.add(th);
              const pit = mkMesh(new THREE.SphereGeometry(0.04, 12, 12), '#e879f9', 0.38);
              pit.position.set(0, -0.12, 0.06);
              grp.add(pit);
              return grp;
            }
          },
          {
            id: 'cerebellum',
            label: 'Kleinhirn',
            latin: 'Cerebellum',
            color: '#d48c7e',
            assembledPos: [0, -0.22, -0.26],
            explodedOffset: [0, -0.44, -0.58],
            desc: {
              grundschule: 'Hält dich im Gleichgewicht beim Balancieren und Fahrradfahren!',
              matura: 'Feinmotorik, Haltung und Soll-Ist-Vergleich von Bewegungen.',
              uni: 'Dreischichtige Rinde, Purkinje-Zellen (GABA) und tiefe Kleinhirnkerne.'
            },
            buildObject: (m) => {
              const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.20, 20, 16), m.cerebellum.clone());
              mesh.scale.set(1.38, 0.68, 0.85);
              return mesh;
            }
          },
          {
            id: 'brainstem',
            label: 'Hirnstamm',
            latin: 'Truncus encephali',
            color: '#b8a99a',
            assembledPos: [0, -0.34, -0.02],
            explodedOffset: [0, -0.66, 0.08],
            desc: {
              grundschule: 'Der Autopilot für Atmung, Herzschlag und Reflexe.',
              matura: 'Mittelhirn, Brücke (Pons) und Medulla oblongata.',
              uni: 'Hirnnervenkerne III–XII, ARAS, Prä-Bötzinger-Komplex & Decussatio pyramidum.'
            },
            buildObject: () => {
              const grp = new THREE.Group();
              grp.add(mkMesh(new THREE.CylinderGeometry(0.085, 0.065, 0.36, 16), '#b8a99a', 0.55));
              const pons = mkMesh(new THREE.SphereGeometry(0.105, 16, 14), '#cbbba9', 0.55);
              pons.scale.set(1.05, 0.72, 1.12);
              pons.position.set(0, 0.06, 0.04);
              grp.add(pons);
              return grp;
            }
          }
        ]
      };

    case 'eye':
      return {
        title: 'Auge — 3D-Objektiv-Explosion',
        subtitle: {
          grundschule: 'Zerlege dein Auge wie eine Kamera in alle Schichten!',
          matura: 'Cornea, Iris, Linse, Glaskörper, Retina, Sklera & Sehnerv',
          uni: 'Bulbus oculi entlang der optischen Z-Achse'
        },
        cameraPos: [1.65, 0.42, 1.95],
        parts: [
          {
            id: 'cornea',
            label: 'Hornhaut',
            latin: 'Cornea',
            color: '#7dd3fc',
            assembledPos: [0, 0, 0.42],
            explodedOffset: [0, 0, 0.72],
            desc: {
              grundschule: 'Das klare Fenster ganz vorne, das Licht stark bündelt.',
              matura: 'Leistet ~2/3 der gesamten Brechkraft (~43 dpt).',
              uni: '5-schichtiges gefäßfreies Gewebe mit Endothelpumpe.'
            },
            buildObject: () => mkMesh(new THREE.SphereGeometry(0.28, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.35), '#7dd3fc', 0.12, { transparent: true, opacity: 0.72, clearcoat: 0.9 })
          },
          {
            id: 'iris',
            label: 'Iris & Pupille',
            latin: 'Iris & Pupilla',
            color: '#2563eb',
            assembledPos: [0, 0, 0.30],
            explodedOffset: [0, 0, 0.44],
            desc: {
              grundschule: 'Steuert wie eine Blende, wie viel Licht ins Auge fällt.',
              matura: 'M. sphincter (Miosis) und M. dilatator pupillae (Mydriasis).',
              uni: 'Vordere Uvea mit doppeltem Pigmentepithel.'
            },
            buildObject: () => mkMesh(new THREE.TorusGeometry(0.16, 0.065, 14, 28), '#2563eb', 0.45)
          },
          {
            id: 'lens',
            label: 'Linse',
            latin: 'Lens',
            color: '#bae6fd',
            assembledPos: [0, 0, 0.18],
            explodedOffset: [0, 0, 0.16],
            desc: {
              grundschule: 'Stellt Bilder scharf für Nah und Fern.',
              matura: 'Elastische bikonvexe Linse zur Akkommodation.',
              uni: 'Kristalline Fasern; wird über Zonulafasern und Ziliarmuskel verformt.'
            },
            buildObject: () => {
              const m = mkMesh(new THREE.SphereGeometry(0.20, 24, 18), '#bae6fd', 0.08, { transparent: true, opacity: 0.85, clearcoat: 1 });
              m.scale.set(1, 1, 0.38);
              return m;
            }
          },
          {
            id: 'vitreous',
            label: 'Glaskörper',
            latin: 'Corpus vitreum',
            color: '#67e8f9',
            assembledPos: [0, 0, -0.04],
            explodedOffset: [0, 0, -0.14],
            desc: {
              grundschule: 'Die klare Götterspeise, die das Auge rund hält.',
              matura: '98 % Wasser, Kollagen & Hyaluronsäure.',
              uni: 'Stabilisiert Bulbusform und hält Retina an der Choroidea.'
            },
            buildObject: () => mkMesh(new THREE.SphereGeometry(0.32, 24, 18), '#67e8f9', 0.1, { transparent: true, opacity: 0.35 })
          },
          {
            id: 'retina',
            label: 'Netzhaut (Retina)',
            latin: 'Retina & Fovea centralis',
            color: '#fb7185',
            assembledPos: [0, 0, -0.06],
            explodedOffset: [0, 0, -0.44],
            desc: {
              grundschule: 'Fängt das Licht und alle Farben hinten im Auge auf.',
              matura: 'Stäbchen (Hell/Dunkel) & 3 Zapfentypen (Farbe).',
              uni: '10-schichtige inverse Retina mit RPE und cGMP-Phototransduktion.'
            },
            buildObject: () => {
              const m = mkMesh(new THREE.SphereGeometry(0.36, 26, 20, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58), '#fb7185', 0.48);
              m.rotation.x = Math.PI / 2;
              return m;
            }
          },
          {
            id: 'sclera',
            label: 'Ader- & Lederhaut',
            latin: 'Choroidea & Sclera',
            color: '#e2e8f0',
            assembledPos: [0, 0, -0.06],
            explodedOffset: [0, 0, -0.72],
            desc: {
              grundschule: 'Die weiße Schutzschale außen um das Auge.',
              matura: 'Feste Sklera + stark durchblutete Aderhaut.',
              uni: 'Tunica fibrosa (Kollagen I) und fenestrierte Choriokapillaris.'
            },
            buildObject: () => {
              const m = mkMesh(new THREE.SphereGeometry(0.42, 26, 20, 0, Math.PI * 2, Math.PI * 0.40, Math.PI * 0.60), '#e2e8f0', 0.42);
              m.rotation.x = Math.PI / 2;
              return m;
            }
          },
          {
            id: 'optic-nerve',
            label: 'Sehnerv',
            latin: 'Nervus opticus (II)',
            color: '#facc15',
            assembledPos: [0.06, 0, -0.58],
            explodedOffset: [0.12, 0, -1.04],
            desc: {
              grundschule: 'Trägt die fertigen Bilder direkt ins Gehirn.',
              matura: 'Ca. 1 Mio. Ganglienzellaxone (Blinder Fleck am Austritt).',
              uni: 'Von Meningen umgebener ZNS-Fasertrakt zum Chiasma opticum.'
            },
            buildObject: () => {
              const m = mkMesh(new THREE.CylinderGeometry(0.068, 0.082, 0.42, 16), '#facc15', 0.42);
              m.rotation.x = Math.PI / 2;
              return m;
            }
          }
        ]
      };

    case 'ear':
      return {
        title: 'Ohr — 3D-Explosionsmodell',
        subtitle: {
          grundschule: 'Sieh dir Hammer, Amboss, Steigbügel und die 3D-Hörschnecke an!',
          matura: 'Außen-, Mittel- & Innenohr entlang der Schallachse',
          uni: 'Auris externa, media & interna mit Bogengängen & Cochlea'
        },
        cameraPos: [0.65, 0.55, 2.35],
        parts: [
          {
            id: 'auricle',
            label: 'Ohrmuschel & Gang',
            latin: 'Auricula & Meatus',
            color: '#e6b898',
            assembledPos: [-0.62, 0, 0],
            explodedOffset: [-0.46, 0, 0],
            desc: { grundschule: 'Fängt Geräusche wie ein Trichter auf.', matura: 'Bündelt Schallwellen zum Trommelfell.', uni: 'Elastischer Knorpel & Ceruminaldrüsen.' },
            buildObject: () => {
              const g = new THREE.Group();
              const ring = mkMesh(new THREE.TorusGeometry(0.24, 0.065, 14, 24, Math.PI * 1.65), '#e6b898', 0.58);
              ring.rotation.y = Math.PI / 2;
              ring.rotation.x = -0.3;
              g.add(ring);
              const canal = mkMesh(new THREE.CylinderGeometry(0.065, 0.075, 0.36, 16), '#d9a484', 0.6);
              canal.rotation.z = Math.PI / 2;
              canal.position.set(0.18, 0, 0);
              g.add(canal);
              return g;
            }
          },
          {
            id: 'eardrum',
            label: 'Trommelfell',
            latin: 'Membrana tympanica',
            color: '#fbbf24',
            assembledPos: [-0.26, 0, 0],
            explodedOffset: [-0.22, 0, 0],
            desc: { grundschule: 'Eine hauchdünne Haut, die bei Tönen vibriert.', matura: 'Grenze Außen-/Mittelohr.', uni: 'Pars tensa (3-schichtig) & Pars flaccida.' },
            buildObject: () => {
              const m = mkMesh(new THREE.CylinderGeometry(0.15, 0.15, 0.018, 24), '#fbbf24', 0.38, { transparent: true, opacity: 0.85 });
              m.rotation.z = Math.PI / 2;
              return m;
            }
          },
          {
            id: 'ossicles',
            label: 'Hammer, Amboss & Steigbügel',
            latin: 'Malleus, Incus & Stapes',
            color: '#f1ede2',
            assembledPos: [0.02, 0.06, 0],
            explodedOffset: [0.02, 0.30, 0.16],
            desc: { grundschule: 'Die drei winzigsten Knochen deines ganzen Körpers!', matura: 'Verstärken den Schalldruck ~20-fach.', uni: 'Hebelübersetzung + Flächenverhältnis zum ovalen Fenster.' },
            buildObject: () => {
              const grp = new THREE.Group();
              const malleus = mkMesh(new THREE.CapsuleGeometry(0.032, 0.18, 8, 12), '#f1ede2', 0.4);
              malleus.position.set(-0.10, 0.02, 0);
              malleus.rotation.z = 0.25;
              grp.add(malleus);
              const incus = mkMesh(new THREE.BoxGeometry(0.12, 0.11, 0.07), '#e5dcc8', 0.4);
              incus.position.set(0.02, 0.05, 0);
              grp.add(incus);
              const stapes = mkMesh(new THREE.TorusGeometry(0.052, 0.018, 8, 16), '#d9d0be', 0.4);
              stapes.position.set(0.14, 0.02, 0);
              grp.add(stapes);
              return grp;
            }
          },
          {
            id: 'vestibule',
            label: '3 Bogengänge',
            latin: 'Canales semicirculares',
            color: '#c084fc',
            assembledPos: [0.30, 0.18, -0.02],
            explodedOffset: [0.26, 0.38, -0.10],
            desc: { grundschule: 'Merken genau, wenn du dich drehst oder hüpfst!', matura: 'Drehbeschleunigung in allen 3 Raumachsen.', uni: 'Crista ampullaris mit Cupula und Macula-Otolithen.' },
            buildObject: () => {
              const grp = new THREE.Group();
              const r1 = mkMesh(new THREE.TorusGeometry(0.14, 0.026, 10, 24), '#c084fc', 0.38);
              const r2 = mkMesh(new THREE.TorusGeometry(0.13, 0.026, 10, 24), '#a855f7', 0.38);
              r2.rotation.y = Math.PI / 2;
              const r3 = mkMesh(new THREE.TorusGeometry(0.12, 0.026, 10, 24), '#9333ea', 0.38);
              r3.rotation.x = Math.PI / 2;
              grp.add(r1, r2, r3);
              return grp;
            }
          },
          {
            id: 'cochlea',
            label: 'Hörschnecke',
            latin: 'Cochlea',
            color: '#2dd4bf',
            assembledPos: [0.42, -0.12, 0.06],
            explodedOffset: [0.48, -0.22, 0.16],
            desc: { grundschule: 'Verwandelt Töne in Signale fürs Gehirn.', matura: 'Tonotopie: hohe Töne basal, tiefe apikal.', uni: 'Corti-Organ, Endolymphe (+80 mV) & Prestin.' },
            buildObject: () => {
              const pts: THREE.Vector3[] = [];
              for (let i = 0; i <= 48; i++) {
                const t = i / 48;
                const ang = t * Math.PI * 5;
                const r = 0.20 * (1 - t * 0.72);
                pts.push(new THREE.Vector3(Math.cos(ang) * r, Math.sin(ang) * r, t * 0.18));
              }
              return mkMesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.036, 10, false), '#2dd4bf', 0.36);
            }
          },
          {
            id: 'nerve',
            label: 'Hör- & Gleichgewichtsnerv',
            latin: 'N. vestibulocochlearis (VIII)',
            color: '#facc15',
            assembledPos: [0.72, 0, 0],
            explodedOffset: [0.64, 0, 0],
            desc: { grundschule: 'Kabel zum Gehirn für Musik und Balance.', matura: 'Leitet Cochlea- & Vestibularsignale zum Hirnstamm.', uni: 'Verlauf im Meatus acusticus internus.' },
            buildObject: () => {
              const m = mkMesh(new THREE.CylinderGeometry(0.055, 0.068, 0.38, 14), '#facc15', 0.4);
              m.rotation.z = Math.PI / 2;
              return m;
            }
          }
        ]
      };

    case 'heart':
      return {
        title: 'Herz — 3D-Explosionsmodell',
        subtitle: {
          grundschule: 'Zerlege die Lebenspumpe in alle Kammern, Klappen und Adern!',
          matura: 'Atrien, Ventrikel, Septum, Herzklappen & große Gefäße',
          uni: 'Cor: Myokardwände, Klappenebene & Ausstrombahnen'
        },
        cameraPos: [1.32, 0.40, 2.88],
        parts: [
          {
            id: 'aorta',
            label: 'Aortenbogen',
            latin: 'Arcus aortae',
            color: '#ef4444',
            assembledPos: [0.06, 0.38, -0.02],
            explodedOffset: [0.08, 0.52, -0.06],
            desc: { grundschule: 'Riesige Hauptschlagader für frisches Blut.', matura: 'Versorgt den gesamten Körperkreislauf (Windkesseleffekt).', uni: 'Truncus brachiocephalicus, A. carotis comm. sin., A. subclavia sin.' },
            buildObject: () => {
              const c = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.04, -0.14, 0.04), new THREE.Vector3(0, 0.14, 0), new THREE.Vector3(0.18, 0.08, -0.12), new THREE.Vector3(0.16, -0.16, -0.18)]);
              return mkMesh(new THREE.TubeGeometry(c, 22, 0.085, 14, false), '#ef4444', 0.3, { clearcoat: 0.4 });
            }
          },
          {
            id: 'pulm',
            label: 'Lungenarterie',
            latin: 'Truncus pulmonalis',
            color: '#3b82f6',
            assembledPos: [-0.08, 0.30, 0.08],
            explodedOffset: [-0.36, 0.42, 0.20],
            desc: { grundschule: 'Führt verbrauchtes Blut in die Lunge.', matura: 'O₂-armes Blut aus dem rechten Ventrikel.', uni: 'Niederdrucksystem; Teilung in Aa. pulmonales dextra & sinistra.' },
            buildObject: () => {
              const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0.06, -0.12, 0.06), new THREE.Vector3(-0.02, 0.08, 0.02), new THREE.Vector3(-0.24, 0.08, -0.04)]);
              return mkMesh(new THREE.TubeGeometry(c, 16, 0.072, 12, false), '#3b82f6', 0.32);
            }
          },
          {
            id: 'ra',
            label: 'Rechter Vorhof',
            latin: 'Atrium dextrum',
            color: '#2563eb',
            assembledPos: [-0.22, 0.10, 0],
            explodedOffset: [-0.46, 0.16, 0.04],
            desc: { grundschule: 'Sammelt das blaue Blut aus dem Körper.', matura: 'Mündung beider Hohlvenen; Sitz des Sinusknotens.', uni: 'Mm. pectinati, Crista terminalis, Fossa ovalis, ANP.' },
            buildObject: () => mkMesh(new THREE.SphereGeometry(0.18, 20, 16), '#2563eb', 0.38)
          },
          {
            id: 'la',
            label: 'Linker Vorhof',
            latin: 'Atrium sinistrum',
            color: '#dc2626',
            assembledPos: [0.22, 0.10, -0.04],
            explodedOffset: [0.46, 0.16, -0.06],
            desc: { grundschule: 'Bekommt frisches rotes Blut aus der Lunge.', matura: 'Mündung der 4 Lungenvenen.', uni: 'Dorsale Basis des Herzens, direkt vor dem Ösophagus.' },
            buildObject: () => mkMesh(new THREE.SphereGeometry(0.18, 20, 16), '#dc2626', 0.38)
          },
          {
            id: 'valves',
            label: '4 Herzklappen',
            latin: 'Valvae cordis',
            color: '#facc15',
            assembledPos: [0, -0.02, 0.02],
            explodedOffset: [0, -0.02, 0.56],
            desc: { grundschule: 'Vier Einbahn-Türen für den Blutfluss!', matura: 'Trikuspidal-, Mitral-, Pulmonal- & Aortenklappe.', uni: 'Kollagenes Herzskelett trägt alle 4 Anuli fibrosi.' },
            buildObject: () => {
              const g = new THREE.Group();
              [[-0.14, 0, 0], [0.14, 0, 0], [-0.07, 0.09, 0.04], [0.07, 0.09, 0.04]].forEach(([x, y, z]) => {
                g.add(mkMesh(new THREE.TorusGeometry(0.065, 0.018, 10, 20), '#facc15', 0.35).translateX(x).translateY(y).translateZ(z));
              });
              return g;
            }
          },
          {
            id: 'rv',
            label: 'Rechte Kammer',
            latin: 'Ventriculus dexter',
            color: '#1d4ed8',
            assembledPos: [-0.15, -0.22, 0.04],
            explodedOffset: [-0.42, -0.34, 0.10],
            desc: { grundschule: 'Pumpt blaues Blut in die Lunge.', matura: 'Dünnere Wand als links wegen geringem Lungenwiderstand.', uni: 'Moderatorband (Trabecula septomarginalis), Trikuspidalklappe.' },
            buildObject: () => {
              const m = mkMesh(new THREE.SphereGeometry(0.22, 22, 16), '#1d4ed8', 0.36);
              m.scale.set(0.88, 1.18, 0.92);
              return m;
            }
          },
          {
            id: 'lv',
            label: 'Linke Kammer (dicke Wand)',
            latin: 'Ventriculus sinister',
            color: '#991b1b',
            assembledPos: [0.15, -0.24, 0],
            explodedOffset: [0.42, -0.34, 0.06],
            desc: { grundschule: 'Die kräftigste Pumpe – schickt Blut bis in die Zehen!', matura: '3× dickere Muskelwand als der rechte Ventrikel.', uni: 'Mitralklappe, Papillarmuskeln, EF 55–70 %.' },
            buildObject: () => {
              const m = mkMesh(new THREE.SphereGeometry(0.25, 22, 16), '#991b1b', 0.34, { clearcoat: 0.35 });
              m.scale.set(0.92, 1.24, 0.96);
              return m;
            }
          },
          {
            id: 'septum',
            label: 'Herzscheidewand',
            latin: 'Septum interventriculare',
            color: '#7f1d1d',
            assembledPos: [0, -0.22, 0.01],
            explodedOffset: [0, -0.58, -0.02],
            desc: { grundschule: 'Trennt rotes und blaues Blut sauber voneinander.', matura: 'Führt die Tawara-Schenkel der Erregungsleitung.', uni: 'Pars muscularis & membranacea.' },
            buildObject: () => mkMesh(new THREE.BoxGeometry(0.065, 0.38, 0.24), '#7f1d1d', 0.45)
          }
        ]
      };

    case 'lungs':
      return {
        title: 'Lunge & Atemtrakt — 3D-Explosion',
        subtitle: { grundschule: 'Schau hinter die Lungenflügel auf den Baum aus Bronchien!', matura: 'Kehlkopf, Luftröhre, Lappen, Alveolen & Zwerchfell', uni: 'Systema respiratorium in 3D-Explosionsansicht' },
        cameraPos: [0.95, 0.25, 2.55],
        parts: [
          {
            id: 'larynx', label: 'Kehlkopf', latin: 'Larynx', color: '#93c5fd',
            assembledPos: [0, 0.46, 0], explodedOffset: [0, 0.42, 0],
            desc: { grundschule: 'Hier entstehen deine Stimme und dein Gesang!', matura: 'Schild-, Ringknorpel & Stimmlippen.', uni: 'Innervation N. laryngeus recurrens.' },
            buildObject: () => mkMesh(new THREE.CylinderGeometry(0.11, 0.09, 0.16, 16), '#93c5fd', 0.38)
          },
          {
            id: 'trachea', label: 'Luftröhre & Bronchien', latin: 'Trachea & Bronchi', color: '#99f6e4',
            assembledPos: [0, 0.16, 0], explodedOffset: [0, 0.02, 0.28],
            desc: { grundschule: 'Die feste Röhre mit Ringen führt in beide Lungen.', matura: 'Knorpelspangen & mukoziliäre Clearance.', uni: 'Bifurcatio tracheae (Th4/5), Generationen 0–16.' },
            buildObject: () => {
              const g = new THREE.Group();
              g.add(mkMesh(new THREE.CylinderGeometry(0.075, 0.075, 0.44, 16), '#cbd5e1', 0.42));
              [-1, 1].forEach((s) => {
                const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, -0.2, 0), new THREE.Vector3(s * 0.26, -0.36, 0)]);
                g.add(mkMesh(new THREE.TubeGeometry(c, 10, 0.042, 10, false), '#2dd4bf', 0.4));
              });
              return g;
            }
          },
          {
            id: 'lung-r', label: 'Rechter Lungenflügel', latin: 'Pulmo dexter (3 Lappen)', color: '#e5989b',
            assembledPos: [-0.30, -0.04, 0], explodedOffset: [-0.54, 0, 0],
            desc: { grundschule: 'Hat 3 Lappen und tankt frischen Sauerstoff.', matura: 'Ober-, Mittel- & Unterlappen.', uni: '10 bronchopulmonale Segmente.' },
            buildObject: (m) => { const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.30, 22, 18), m.lung.clone()); mesh.scale.set(0.84, 1.38, 0.9); return mesh; }
          },
          {
            id: 'lung-l', label: 'Linker Lungenflügel', latin: 'Pulmo sinister (2 Lappen)', color: '#d47a79',
            assembledPos: [0.30, -0.04, 0], explodedOffset: [0.54, 0, 0],
            desc: { grundschule: 'Etwas kleiner, damit dein Herz Platz hat!', matura: '2 Lappen mit Incisura cardiaca.', uni: '8–9 funktionelle Segmente.' },
            buildObject: (m) => { const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.28, 22, 18), m.lung.clone()); mesh.scale.set(0.80, 1.34, 0.88); return mesh; }
          },
          {
            id: 'alveoli', label: 'Alveolartraube', latin: 'Alveoli pulmonis', color: '#2dd4bf',
            assembledPos: [0.36, -0.10, 0.08], explodedOffset: [0.76, 0.22, 0.36],
            desc: { grundschule: 'Winzige Bläschen zum Sauerstoff-Tausch.', matura: '~100 m² Diffusionsfläche.', uni: 'Pneumozyten Typ I/II (Surfactant), Blut-Luft-Schranke.' },
            buildObject: () => {
              const g = new THREE.Group();
              [[0, 0, 0], [0.09, 0.06, 0], [-0.08, 0.07, 0.04], [0.03, -0.08, 0.06], [-0.04, -0.06, -0.06]].forEach(([x, y, z]) => {
                g.add(mkMesh(new THREE.SphereGeometry(0.08, 14, 12), '#2dd4bf', 0.32).translateX(x).translateY(y).translateZ(z));
              });
              return g;
            }
          },
          {
            id: 'diaphragm', label: 'Zwerchfell', latin: 'Diaphragma', color: '#fb7185',
            assembledPos: [0, -0.44, 0], explodedOffset: [0, -0.36, 0],
            desc: { grundschule: 'Zieht beim Einatmen nach unten!', matura: 'Wichtigster Inspirationsmuskel (~75 % in Ruhe).', uni: 'N. phrenicus (C3–C5), 3 Durchtrittshiatus.' },
            buildObject: () => { const m = mkMesh(new THREE.SphereGeometry(0.46, 26, 14, 0, Math.PI * 2, 0, Math.PI * 0.45), '#fb7185', 0.48); m.scale.set(1.18, 0.42, 0.72); return m; }
          }
        ]
      };

    case 'digestion':
      return {
        title: 'Verdauungssystem — 3D-Explosion',
        subtitle: { grundschule: 'Alle Bauchorgane einzeln in 3D erkunden!', matura: 'Leber, Galle, Magen, Pankreas, Dünn- & Dickdarm', uni: 'Systema digestorium in Explosionsansicht' },
        cameraPos: [0.85, 0.30, 2.50],
        parts: [
          {
            id: 'liver', label: 'Leber', latin: 'Hepar', color: '#7d2d1e',
            assembledPos: [-0.26, 0.24, 0.04], explodedOffset: [-0.46, 0.28, 0.14],
            desc: { grundschule: 'Entgiftet das Blut und baut Galle.', matura: 'Zentrale Stoffwechselfabrik (~1,5 kg).', uni: '8 Segmente, Glisson-Trias, Sinusoide.' },
            buildObject: (m) => { const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.28, 22, 16), m.liver.clone()); mesh.scale.set(1.22, 0.65, 0.85); return mesh; }
          },
          {
            id: 'gall', label: 'Gallenblase', latin: 'Vesica biliaris', color: '#1ea355',
            assembledPos: [-0.24, 0.06, 0.14], explodedOffset: [-0.44, -0.02, 0.42],
            desc: { grundschule: 'Speichert Galle wie Spülmittel für Fette.', matura: 'Konzentriert Galle bis 10-fach.', uni: 'Ductus cysticus, Calot-Dreieck, CCK.' },
            buildObject: (m) => { const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 14), m.gallbladder.clone()); mesh.scale.set(0.85, 1.38, 0.85); return mesh; }
          },
          {
            id: 'stomach', label: 'Magen', latin: 'Gaster', color: '#c96b4d',
            assembledPos: [0.24, 0.18, 0.06], explodedOffset: [0.48, 0.26, 0.16],
            desc: { grundschule: 'Knetet Essen mit starker Säure zu Brei.', matura: 'HCl (pH 1,5–2), Pepsin & Intrinsic Factor.', uni: 'H⁺/K⁺-ATPase, Gastrin/Histamin (H₂).' },
            buildObject: (m) => {
              const c = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.08, 0.22, 0), new THREE.Vector3(0.14, 0.08, 0.04), new THREE.Vector3(0.10, -0.14, 0.08), new THREE.Vector3(-0.10, -0.16, 0)]);
              return new THREE.Mesh(new THREE.TubeGeometry(c, 20, 0.115, 14, false), m.stomach.clone());
            }
          },
          {
            id: 'pancreas', label: 'Bauchspeicheldrüse', latin: 'Pancreas', color: '#dcb065',
            assembledPos: [0.02, -0.02, -0.08], explodedOffset: [0.06, -0.02, -0.44],
            desc: { grundschule: 'Macht Verdauungssaft und Insulin!', matura: 'Exokrin (Enzyme/HCO₃⁻) + endokrin (Insulin/Glukagon).', uni: 'Zentroazinäre Zellen & Langerhans-Inseln.' },
            buildObject: (m) => { const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.42, 10, 14), m.pancreas.clone()); mesh.rotation.z = Math.PI / 2; return mesh; }
          },
          {
            id: 'small', label: 'Dünndarm', latin: 'Intestinum tenue', color: '#e39f79',
            assembledPos: [0, -0.22, 0.06], explodedOffset: [0, -0.18, 0.36],
            desc: { grundschule: 'Saugt fast alle Nährstoffe ins Blut auf!', matura: '~90 % der Resorption über Falten/Zotten/Mikrovilli.', uni: 'SGLT1/GLUT2, PEPT1, Chylomikronen.' },
            buildObject: (m) => {
              const pts: THREE.Vector3[] = [];
              for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push(new THREE.Vector3(Math.sin(t * Math.PI * 6) * 0.24, 0.16 - t * 0.32, Math.cos(t * Math.PI * 4) * 0.06)); }
              return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 52, 0.052, 10, false), m.smallIntestine.clone());
            }
          },
          {
            id: 'colon', label: 'Dickdarm', latin: 'Intestinum crassum', color: '#c78358',
            assembledPos: [0, -0.22, 0], explodedOffset: [0, -0.42, -0.20],
            desc: { grundschule: 'Spart Wasser und füttert gute Bakterien!', matura: 'Wasserresorption & Mikrobiom.', uni: 'Tänien, Haustren, ENaC, Butyrat.' },
            buildObject: (m) => {
              const c = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.36, -0.16, 0), new THREE.Vector3(-0.38, 0.16, 0), new THREE.Vector3(0, 0.12, 0.06), new THREE.Vector3(0.38, 0.16, 0), new THREE.Vector3(0.36, -0.18, 0), new THREE.Vector3(0, -0.28, -0.06)]);
              return new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.075, 12, false), m.colon.clone());
            }
          }
        ]
      };

    case 'kidney':
      return {
        title: 'Niere — 3D-Schichten-Explosion',
        subtitle: { grundschule: 'Klappe alle Schichten der Blut-Waschmaschine auf!', matura: 'Kapsel, Rinde, Markpyramiden, Nierenbecken & Gefäße', uni: 'Ren: Parenchymzonen & Sinus renalis in 3D' },
        cameraPos: [0.9, 0.25, 2.25],
        parts: [
          {
            id: 'capsule', label: 'Nierenkapsel', latin: 'Capsula fibrosa', color: '#d6a48e',
            assembledPos: [-0.08, 0, 0], explodedOffset: [-0.52, 0, 0],
            desc: { grundschule: 'Schützende Haut rund um die Niere.', matura: 'Straffe Bindegewebskapsel.', uni: 'Dehnungsrezeptoren bei Nierenstauung.' },
            buildObject: () => { const m = mkMesh(new THREE.SphereGeometry(0.42, 22, 18), '#d6a48e', 0.45, { transparent: true, opacity: 0.45 }); m.scale.set(0.75, 1.32, 0.65); return m; }
          },
          {
            id: 'cortex', label: 'Nierenrinde', latin: 'Cortex renalis', color: '#a84f39',
            assembledPos: [-0.08, 0, 0], explodedOffset: [-0.24, 0, 0],
            desc: { grundschule: 'Hier sitzen 1 Million winzige Blut-Siebe!', matura: 'Enthält alle Glomeruli & gewundene Tubuli.', uni: 'JGA, Renin-Synthese, ~90 % Perfusion.' },
            buildObject: (m) => { const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.36, 22, 18), m.kidney.clone()); mesh.scale.set(0.74, 1.28, 0.60); return mesh; }
          },
          {
            id: 'pyramids', label: 'Markpyramiden', latin: 'Pyramides renales', color: '#7d251b',
            assembledPos: [-0.02, 0, 0.04], explodedOffset: [0.02, 0, 0.34],
            desc: { grundschule: 'Kleine Trichter für den fertigen Urin.', matura: 'Henle-Schleifen & Sammelrohre.', uni: 'Gegenstrommultiplikator bis 1200 mosmol/kg.' },
            buildObject: () => {
              const g = new THREE.Group();
              [0.24, 0.08, -0.08, -0.24].forEach((py) => {
                const cone = mkMesh(new THREE.ConeGeometry(0.085, 0.20, 12), '#7d251b', 0.48);
                cone.rotation.z = -Math.PI / 2;
                cone.position.set(-0.04, py, 0);
                g.add(cone);
              });
              return g;
            }
          },
          {
            id: 'pelvis', label: 'Nierenbecken & Harnleiter', latin: 'Pelvis renalis & Ureter', color: '#facc15',
            assembledPos: [0.16, -0.06, 0], explodedOffset: [0.36, -0.22, 0.04],
            desc: { grundschule: 'Sammelt alle Tropfen und führt zur Blase.', matura: 'Urothel-Trichter + peristaltischer Ureter.', uni: 'Schrittmacherzellen im Nierenkelchsystem.' },
            buildObject: () => {
              const c = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.08, 0.06, 0), new THREE.Vector3(0.08, 0, 0), new THREE.Vector3(0.14, -0.44, 0)]);
              return mkMesh(new THREE.TubeGeometry(c, 16, 0.065, 12, false), '#facc15', 0.38);
            }
          },
          {
            id: 'artery-vein', label: 'Nierenarterie & -vene', latin: 'A. & V. renalis', color: '#ef4444',
            assembledPos: [0.28, 0.06, 0], explodedOffset: [0.58, 0.16, 0],
            desc: { grundschule: 'Frisches und gereinigtes Blut im Wechsel.', matura: '20–25 % des HZV pro Minute.', uni: 'Endarterien ohne Kollateralen.' },
            buildObject: () => {
              const g = new THREE.Group();
              const a = mkMesh(new THREE.CylinderGeometry(0.055, 0.055, 0.42, 14), '#ef4444', 0.3);
              a.rotation.z = Math.PI / 2; a.position.y = 0.06; g.add(a);
              const v = mkMesh(new THREE.CylinderGeometry(0.06, 0.06, 0.42, 14), '#3b82f6', 0.3);
              v.rotation.z = Math.PI / 2; v.position.y = -0.06; g.add(v);
              return g;
            }
          }
        ]
      };

    case 'musculoskeletal':
      return {
        title: 'Knochen & Muskel — CAD-Teleskop-Explosion',
        subtitle: { grundschule: 'Ziehe Knochen, Sehne und Muskelbündel wie ein Teleskop auseinander!', matura: 'Vom Periost & Knochenmark bis zur Myofibrille', uni: 'Osteon-Schichten & hierarchische Myologie in 3D' },
        cameraPos: [0.65, 0.45, 2.35],
        parts: [
          {
            id: 'bone-shell', label: 'Knochenhaut & Kompakta', latin: 'Periosteum & Compacta', color: '#e6dfd0',
            assembledPos: [-0.46, 0, 0], explodedOffset: [-0.46, 0, 0],
            desc: { grundschule: 'Die harte weiße Außenwand des Knochens.', matura: 'Havers-Osteone und Osteoblasten.', uni: 'Lamellenknochen mit Volkmann-Kanälen.' },
            buildObject: (m) => new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.68, 22, 1, true), m.bone.clone())
          },
          {
            id: 'marrow', label: 'Knochenmark-Kern', latin: 'Medulla ossium', color: '#dc2626',
            assembledPos: [-0.46, 0, 0], explodedOffset: [-0.46, 0.38, 0.26],
            desc: { grundschule: 'Hier entstehen Millionen neue Blutzellen!', matura: 'Rotes Mark = Hämatopoese; gelbes = Fett.', uni: 'CD34⁺-Stammzellnische und Sinusoide.' },
            buildObject: () => mkMesh(new THREE.CylinderGeometry(0.11, 0.11, 0.56, 16), '#dc2626', 0.48)
          },
          {
            id: 'tendon', label: 'Sehne', latin: 'Tendo', color: '#f1ece1',
            assembledPos: [-0.12, 0, 0], explodedOffset: [-0.08, 0, 0],
            desc: { grundschule: 'Bindet den Muskel fest an den Knochen.', matura: 'Paralleles Kollagen Typ I.', uni: 'Golgi-Sehnenorgane & Zugfestigkeit.' },
            buildObject: (m) => { const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, 0.34, 16), m.tendon.clone()); mesh.rotation.z = Math.PI / 2; return mesh; }
          },
          {
            id: 'belly', label: 'Muskelbauch', latin: 'Venter musculi', color: '#991b1b',
            assembledPos: [0.18, 0, 0], explodedOffset: [0.16, 0, 0],
            desc: { grundschule: 'Der kräftige Zug-Motor!', matura: 'Umhüllt vom Epimysium.', uni: 'Mehrere Faszikel + Gefäß-Nerven-Netz.' },
            buildObject: (m) => { const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.24, 22, 16), m.muscle.clone()); mesh.scale.set(1.38, 0.86, 0.86); return mesh; }
          },
          {
            id: 'fascicle', label: 'Faszikel (Bündel)', latin: 'Fasciculus', color: '#dc2626',
            assembledPos: [0.34, 0, 0], explodedOffset: [0.48, 0.08, 0.12],
            desc: { grundschule: 'Ein kleineres Bündel aus Muskelfasern.', matura: 'Umhüllt vom Perimysium.', uni: 'Einheit aus parallel gebündelten Myozyten.' },
            buildObject: () => { const m = mkMesh(new THREE.CylinderGeometry(0.085, 0.085, 0.42, 16), '#dc2626', 0.45); m.rotation.z = Math.PI / 2; return m; }
          },
          {
            id: 'myofibril', label: 'Myofibrille & Sarkomere', latin: 'Myofibrilla', color: '#fb7185',
            assembledPos: [0.42, 0, 0], explodedOffset: [0.76, -0.06, 0.24],
            desc: { grundschule: 'Winzige Fäden, die sich zusammenziehen.', matura: 'Aktin und Myosin zwischen Z-Scheiben.', uni: 'Titin, RyR1 & ATP-Querbrückenzyklus.' },
            buildObject: () => { const m = mkMesh(new THREE.CylinderGeometry(0.042, 0.042, 0.42, 14), '#fb7185', 0.38); m.rotation.z = Math.PI / 2; return m; }
          }
        ]
      };

    case 'skin':
      return {
        title: 'Haut — 3D-Block-Explosion',
        subtitle: { grundschule: 'Hebe die drei Stockwerke deiner Haut auseinander!', matura: 'Epidermis, Dermis, Haarfollikel, Schweißdrüse & Subkutis', uni: 'Integumentum commune in vertikaler 3D-Schichtenexplosion' },
        cameraPos: [1.45, 0.95, 1.85],
        parts: [
          {
            id: 'epidermis', label: 'Oberhaut', latin: 'Epidermis', color: '#e6b898',
            assembledPos: [0, 0.22, 0], explodedOffset: [0, 0.48, 0],
            desc: { grundschule: 'Die äußerste Schutzschicht!', matura: 'Gefäßfreies verhorntes Plattenepithel.', uni: 'Str. basale bis corneum; Melano-/Langerhans-Zellen.' },
            buildObject: () => mkMesh(new THREE.BoxGeometry(0.88, 0.12, 0.68), '#e6b898', 0.58)
          },
          {
            id: 'dermis', label: 'Lederhaut', latin: 'Dermis (Corium)', color: '#d97a7c',
            assembledPos: [0, 0.02, 0], explodedOffset: [0, 0.06, 0],
            desc: { grundschule: 'Hier sitzen Fühler und feine Adern.', matura: 'Bindegewebe, Gefäße, Drüsen & Rezeptoren.', uni: 'Meissner/Merkel/Ruffini & AV-Anastomosen.' },
            buildObject: () => mkMesh(new THREE.BoxGeometry(0.88, 0.28, 0.68), '#d97a7c', 0.52)
          },
          {
            id: 'hair', label: 'Haar & Follikel', latin: 'Folliculus pili', color: '#3f3f46',
            assembledPos: [-0.20, 0.22, 0.08], explodedOffset: [-0.26, 0.26, 0.34],
            desc: { grundschule: 'Stellt sich bei Kälte auf (Gänsehaut!).', matura: 'Mit Talgdrüse und M. arrector pili.', uni: 'Sympathisch α₁-gesteuerte Piloerektion.' },
            buildObject: () => mkMesh(new THREE.CylinderGeometry(0.018, 0.032, 0.66, 12), '#3f3f46', 0.5)
          },
          {
            id: 'sweat', label: 'Schweißdrüse', latin: 'Glandula sudorifera', color: '#38bdf8',
            assembledPos: [0.22, 0.04, 0.12], explodedOffset: [0.34, 0.08, 0.32],
            desc: { grundschule: 'Kühlt dich an heißen Sommertagen!', matura: 'Verdunstungskälte über ekkrinen Schweiß.', uni: 'Sympathisch-cholinerg (M₃).' },
            buildObject: () => {
              const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.24, 0), new THREE.Vector3(0, -0.06, 0), new THREE.Vector3(0.08, -0.14, 0.04), new THREE.Vector3(-0.04, -0.18, -0.04)]);
              return mkMesh(new THREE.TubeGeometry(c, 22, 0.028, 10, false), '#38bdf8', 0.25);
            }
          },
          {
            id: 'subcutis', label: 'Unterhaut (Fettläppchen)', latin: 'Tela subcutanea', color: '#f59e0b',
            assembledPos: [0, -0.24, 0], explodedOffset: [0, -0.46, 0],
            desc: { grundschule: 'Die weiche Wärme-Decke aus Fettpolstern.', matura: 'Isolierung, Polster & Energiespeicher.', uni: 'Retinacula cutis & Vater-Pacini-Körperchen.' },
            buildObject: (m) => new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.24, 0.68), m.fat.clone())
          }
        ]
      };

    case 'endocrineImmune': {
      const isGland = ['nebennieren', 'schilddruese', 'hypothalamus-hypophyse', 'fortpflanzung-w', 'fortpflanzung-m'].includes(organId ?? '');
      if (isGland) {
        return {
          title: 'Hormondrüse — 3D-Schalen-Explosion',
          subtitle: { grundschule: 'Schäle die Schichten ab bis zum Adrenalin-Kern!', matura: 'Kapsel, 3 Rindenzonen & Mark', uni: 'Zona glomerulosa, fasciculata, reticularis & Medulla' },
          cameraPos: [1.3, 0.48, 2.05],
          parts: [
            { id: 'c', label: 'Drüsenkapsel', latin: 'Capsula', color: '#cbd5e1', assembledPos: [0, 0, 0], explodedOffset: [-0.52, 0.14, 0], desc: { grundschule: 'Äußere Schutzschale.', matura: 'Bindegewebige Hülle.', uni: 'Gefäßführende Trabekel.' }, buildObject: () => mkMesh(new THREE.SphereGeometry(0.42, 22, 16, 0, Math.PI * 1.4), '#cbd5e1', 0.42, { transparent: true, opacity: 0.45 }) },
            { id: 'g', label: 'Zona glomerulosa (Salz)', latin: 'Mineralokortikoide', color: '#fbbf24', assembledPos: [0, 0, 0], explodedOffset: [-0.16, 0.08, 0.18], desc: { grundschule: 'Regelt Salz und Wasser.', matura: 'Aldosteron (RAAS).', uni: 'ENaC- & Na⁺/K⁺-ATPase-Induktion.' }, buildObject: () => mkMesh(new THREE.SphereGeometry(0.34, 22, 16, 0, Math.PI * 1.5), '#fbbf24', 0.44) },
            { id: 'f', label: 'Zona fasciculata (Stress)', latin: 'Glukokortikoide', color: '#f59e0b', assembledPos: [0, 0, 0], explodedOffset: [0.16, 0, 0.24], desc: { grundschule: 'Energie bei Stress.', matura: 'Cortisol (ACTH-gesteuert).', uni: 'Spongiozyten, Glukoneogenese↑.' }, buildObject: () => mkMesh(new THREE.SphereGeometry(0.24, 20, 14), '#f59e0b', 0.45) },
            { id: 'm', label: 'Nebennierenmark', latin: 'Medulla (Adrenalin)', color: '#dc2626', assembledPos: [0, 0, 0], explodedOffset: [0.54, -0.06, 0.28], desc: { grundschule: 'Macht Adrenalin für Extra-Power!', matura: 'Adrenalin & Noradrenalin.', uni: 'Chromaffine Zellen & PNMT.' }, buildObject: () => mkMesh(new THREE.SphereGeometry(0.14, 18, 14), '#dc2626', 0.35) }
          ]
        };
      }
      return {
        title: 'Lymphknoten — 3D-Explosionsmodell',
        subtitle: { grundschule: 'Entdecke das Innere einer Körper-Polizeistation!', matura: 'Kapsel, B-Follikel, T-Parakortex & Mark', uni: 'Nodus lymphoideus mit HEVs & Keimzentren' },
        cameraPos: [1.2, 0.45, 2.25],
        parts: [
          { id: 'cap', label: 'Kapsel & Randsinus', latin: 'Capsula & Sinus', color: '#10b981', assembledPos: [0, 0, 0], explodedOffset: [-0.46, 0, -0.10], desc: { grundschule: 'Filter-Hülle für Lymphe.', matura: 'Mehrere Vasa afferentia.', uni: 'Subkapsulärsinus mit Makrophagen.' }, buildObject: () => { const m = mkMesh(new THREE.SphereGeometry(0.42, 22, 16), '#10b981', 0.42, { transparent: true, opacity: 0.4 }); m.scale.set(1.25, 0.9, 0.72); return m; } },
          { id: 'fol', label: 'B-Zell-Follikel', latin: 'Folliculi lymphoidei', color: '#38bdf8', assembledPos: [-0.14, 0.08, 0.08], explodedOffset: [-0.24, 0.26, 0.42], desc: { grundschule: 'Hier entstehen Antikörper!', matura: 'Keimzentrumsreaktion.', uni: 'Somatische Hypermutation & Klassenwechsel.' }, buildObject: () => { const g = new THREE.Group(); [[-0.12, 0.08], [0.10, 0.12], [-0.08, -0.12], [0.12, -0.08]].forEach(([x, y]) => g.add(mkMesh(new THREE.SphereGeometry(0.095, 14, 12), '#38bdf8', 0.35).translateX(x).translateY(y))); return g; } },
          { id: 'para', label: 'T-Zell-Zone (Parakortex)', latin: 'Paracortex', color: '#c084fc', assembledPos: [0.06, 0, 0], explodedOffset: [0.18, 0.04, 0.12], desc: { grundschule: 'Treffpunkt der T-Zellen.', matura: 'T-Lymphozyten & dendritische Zellen.', uni: 'Hochendotheliale Venolen (HEV).' }, buildObject: () => mkMesh(new THREE.SphereGeometry(0.20, 18, 14), '#c084fc', 0.45) },
          { id: 'med', label: 'Mark & Abfluss', latin: 'Medulla & Vas efferens', color: '#fbbf24', assembledPos: [0.28, 0, 0], explodedOffset: [0.62, -0.06, 0.16], desc: { grundschule: 'Hier fließt saubere Lymphe wieder hinaus.', matura: 'Plasmazellen & Vas efferens.', uni: 'Markstränge & Antikörperabgabe.' }, buildObject: () => { const m = mkMesh(new THREE.CylinderGeometry(0.065, 0.065, 0.44, 14), '#fbbf24', 0.38); m.rotation.z = Math.PI / 2; return m; } }
        ]
      };
    }

    default:
      return getAssemblySpec('heart');
  }
}
