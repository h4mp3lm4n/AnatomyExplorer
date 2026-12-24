import * as THREE from 'three';
import {
  type AssemblySpec,
  createOrganicSphere,
  createTaperedTubeGeometry,
  mkMesh
} from './cadHelpers';

/** Textbook-grade Labeled 3D CAD Skull Assembly (Schädel / Cranium) */
export function buildSkullAssembly(): AssemblySpec {
  return {
    title: 'Schädel — 3D-Knochen-Explosion',
    subtitle: {
      grundschule: 'Entdecke alle Schädelknochen wie ein echtes 3D-Puzzle rund um dein Gehirn!',
      matura: 'Stirn-, Scheitel-, Schläfen-, Hinterhaupts-, Keilbein, Oberkiefer & Unterkiefer',
      uni: 'Cranium: Neurocranium (Os frontale, parietale, temporale, occipitale, sphenoidale) & Viscerocranium'
    },
    cameraPos: [1.45, 0.35, 2.05],
    parts: [
      {
        id: 'frontal-bone', label: 'Stirnbein', latin: 'Os frontale', color: '#f2ead8',
        assembledPos: [0, 0.22, 0.24], explodedOffset: [0, 0.30, 0.42],
        desc: { grundschule: 'Schützt vorne deine Stirn und bildet das Dach über deinen Augenhöhlen.', matura: 'Enthält die luftgefüllten Stirnhöhlen (Sinus frontales) und die oberen Augenhöhlenränder.', uni: 'Squama frontalis, Pars orbitalis & Pars nasalis; verbunden über die Sutura coronalis.' },
        buildObject: () => {
          const m = mkMesh(new THREE.SphereGeometry(0.32, 24, 18, -Math.PI * 0.45, Math.PI * 0.9, 0.2, Math.PI * 0.55), '#f2ead8', 0.42);
          m.scale.set(0.96, 1.0, 0.85);
          return m;
        }
      },
      {
        id: 'parietal-bones', label: 'Scheitelbeine (L & R)', latin: 'Ossa parietalia', color: '#ece2cc',
        assembledPos: [0, 0.34, -0.06], explodedOffset: [0, 0.48, -0.06],
        desc: { grundschule: 'Bilden das gewölbte Schädeldach oben links und rechts.', matura: 'Zwei paarige Knochenplatten, verbunden durch die Pfeilnaht (Sutura sagittalis).', uni: 'Lamina externa, Diploe und Lamina interna mit Sulci arteriosi für die A. meningea media.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-0.14, 0.14].forEach((x) => {
            const p = mkMesh(createOrganicSphere(0.24, [0.78, 0.74, 1.15]), '#ece2cc', 0.44);
            p.position.set(x, 0, 0);
            g.add(p);
          });
          return g;
        }
      },
      {
        id: 'temporal-bones', label: 'Schläfenbeine (L & R)', latin: 'Ossa temporalia', color: '#e2d7be',
        assembledPos: [0, 0.04, -0.04], explodedOffset: [-0.46, 0.04, 0],
        desc: { grundschule: 'Schützen seitlich das empfindliche Innenohr und tragen das Kiefergelenk!', matura: 'Enthalten im Felsenbein (Pars petrosa) das gesamte Mittel- und Innenohr.', uni: 'Pars squamosa, tympanica, petrosa & Processus mastoideus; Fossa mandibularis.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-0.30, 0.30].forEach((x) => {
            const t = mkMesh(createOrganicSphere(0.16, [0.46, 0.88, 1.18]), '#e2d7be', 0.46);
            t.position.set(x, 0, 0);
            g.add(t);
          });
          return g;
        }
      },
      {
        id: 'occipital-bone', label: 'Hinterhauptsbein', latin: 'Os occipitale', color: '#dfd3b8',
        assembledPos: [0, 0.04, -0.32], explodedOffset: [0, 0.06, -0.52],
        desc: { grundschule: 'Schützt den Hinterkopf und hat unten die Öffnung für das Rückenmark.', matura: 'Ruht über zwei Gelenkhöcker (Condyli occipitales) beweglich auf dem 1. Halswirbel (Atlas).', uni: 'Foramen magnum, Protuberantia occipitalis externa und Clivus der hinteren Schädelgrube.' },
        buildObject: () => mkMesh(createOrganicSphere(0.24, [1.05, 0.92, 0.65]), '#dfd3b8', 0.46)
      },
      {
        id: 'sphenoid-bone', label: 'Keilbein & Siebbein', latin: 'Os sphenoidale & Os ethmoidale', color: '#d8caa9',
        assembledPos: [0, 0.02, 0.06], explodedOffset: [0.48, 0.04, 0.08],
        desc: { grundschule: 'Der schmetterlingsförmige Zentral-Knochen in der Schädelmitte verbindet fast alle anderen!', matura: 'Trägt im Türkensattel (Sella turcica) geschützt die Hypophyse.', uni: 'Corpus, Ala major/minor & Processus pterygoideus; Kanäle für Hirnnerven II–VI.' },
        buildObject: () => {
          const g = new THREE.Group();
          g.add(mkMesh(new THREE.BoxGeometry(0.14, 0.11, 0.14), '#d8caa9', 0.45));
          [-1, 1].forEach((s) => {
            const wing = mkMesh(createOrganicSphere(0.11, [1.3, 0.62, 0.72]), '#d8caa9', 0.45);
            wing.position.set(s * 0.16, 0.02, 0);
            g.add(wing);
          });
          return g;
        }
      },
      {
        id: 'maxilla', label: 'Oberkiefer & Jochbein', latin: 'Maxilla & Os zygomaticum', color: '#efe6d2',
        assembledPos: [0, -0.10, 0.26], explodedOffset: [0, -0.06, 0.48],
        desc: { grundschule: 'Trägt deine oberen Zähne, die Wangenknochen und den Boden der Augenhöhlen.', matura: 'Fest mit dem Schädel verwachsen; enthält die große Kieferhöhle (Sinus maxillaris).', uni: 'Processus alveolaris, palatinus, frontalis & Arcus zygomaticus als Kaumuskel-Ansatz.' },
        buildObject: () => {
          const g = new THREE.Group();
          const m = mkMesh(createOrganicSphere(0.18, [1.18, 0.65, 0.75]), '#efe6d2', 0.44);
          g.add(m);
          // Upper dental arch
          for (let i = -3; i <= 3; i++) {
            const t = mkMesh(new THREE.BoxGeometry(0.036, 0.048, 0.028), '#f8fafc', 0.12, { clearcoat: 0.9 });
            t.position.set(i * 0.044, -0.11, 0.10 - Math.abs(i) * 0.02);
            g.add(t);
          }
          return g;
        }
      },
      {
        id: 'mandible', label: 'Unterkiefer (beweglich)', latin: 'Mandibula', color: '#e8dec8',
        assembledPos: [0, -0.32, 0.20], explodedOffset: [0, -0.46, 0.36],
        desc: { grundschule: 'Der einzige frei bewegliche Schädelknochen – unverzichtbar zum Kauen und Sprechen!', matura: 'Über das Kiefergelenk am Schläfenbein aufgehängt und von kräftigen Kaumuskeln bewegt.', uni: 'Corpus & Ramus mandibulae, Processus condylaris/coronoideus; stärkster Gesichtsknochen.' },
        buildObject: () => {
          const g = new THREE.Group();
          const archPts = [
            new THREE.Vector3(-0.26, 0.14, -0.16),
            new THREE.Vector3(-0.24, -0.04, -0.12),
            new THREE.Vector3(-0.18, -0.08, 0.10),
            new THREE.Vector3(0, -0.09, 0.22),
            new THREE.Vector3(0.18, -0.08, 0.10),
            new THREE.Vector3(0.24, -0.04, -0.12),
            new THREE.Vector3(0.26, 0.14, -0.16)
          ];
          g.add(mkMesh(createTaperedTubeGeometry(new THREE.CatmullRomCurve3(archPts), 28, 0.042, 0.042, 12), '#e8dec8', 0.44));
          for (let i = -3; i <= 3; i++) {
            const t = mkMesh(new THREE.BoxGeometry(0.035, 0.045, 0.028), '#f8fafc', 0.12, { clearcoat: 0.9 });
            t.position.set(i * 0.042, -0.03, 0.19 - Math.abs(i) * 0.025);
            g.add(t);
          }
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade Labeled 3D CAD Spine Assembly (Wirbelsäule / Columna vertebralis) */
export function buildSpineAssembly(): AssemblySpec {
  return {
    title: 'Wirbelsäule — 3D-Abschnitts-Explosion',
    subtitle: {
      grundschule: 'Die doppelte S-Feder deines Rückens: Hals-, Brust-, Lendenwirbel, Bandscheiben & Kreuzbein!',
      matura: 'Atlas (C1), Axis (C2), HWS (7), BWS (12), LWS (5), Bandscheiben & Kreuz-/Steißbein',
      uni: 'Columna vertebralis: Doppel-S-Krümmung, Disci intervertebrales & Sakrum'
    },
    cameraPos: [1.45, 0.25, 2.08],
    parts: [
      {
        id: 'atlas-axis', label: 'Atlas (C1) & Axis (C2)', latin: 'Atlas (C1) & Axis (C2, Dens)', color: '#f5efe0',
        assembledPos: [0, 0.54, 0.02], explodedOffset: [0, 0.42, 0.16],
        desc: { grundschule: 'Die zwei obersten Spezial-Wirbel lassen dich nicken (Ja!) und den Kopf drehen (Nein!).', matura: 'Atlas trägt den Schädel ringförmig; um den Zahn (Dens) des Axis dreht sich der Kopf.', uni: 'Articulatio atlantooccipitalis (Flexion/Extension) & atlantoaxialis (Rotation).' },
        buildObject: () => {
          const g = new THREE.Group();
          const atlas = mkMesh(new THREE.TorusGeometry(0.11, 0.028, 10, 22), '#f5efe0', 0.44);
          atlas.rotation.x = Math.PI / 2;
          atlas.position.y = 0.05;
          g.add(atlas);
          const axis = mkMesh(new THREE.CylinderGeometry(0.095, 0.10, 0.06, 16), '#ebe2cf', 0.45);
          axis.position.y = -0.04;
          g.add(axis);
          const dens = mkMesh(new THREE.CylinderGeometry(0.022, 0.026, 0.10, 10), '#f5efe0', 0.44);
          dens.position.set(0, 0.03, 0.04);
          g.add(dens);
          return g;
        }
      },
      {
        id: 'cervical', label: 'Halswirbelsäule (C3–C7)', latin: 'Vertebrae cervicales (Lordose)', color: '#efe6d2',
        assembledPos: [0, 0.34, 0.04], explodedOffset: [0, 0.22, 0.24],
        desc: { grundschule: 'Fünf besonders bewegliche Wirbel tragen deinen Kopf.', matura: 'Bildet eine leichte Vorwärtskrümmung (Halslordose); Querfortsatzlöcher führen die Wirbelarterie.', uni: 'Foramina transversaria (A. vertebralis), Unkovertebralgelenke & Vertebra prominens (C7).' },
        buildObject: () => {
          const g = new THREE.Group();
          for (let i = 0; i < 5; i++) {
            const v = mkMesh(new THREE.CylinderGeometry(0.095, 0.095, 0.042, 16), '#efe6d2', 0.45);
            v.position.set(0, 0.11 - i * 0.055, Math.sin(i * 0.4) * 0.02);
            g.add(v);
            const sp = mkMesh(new THREE.BoxGeometry(0.028, 0.024, 0.10), '#e5dac4', 0.46);
            sp.position.set(0, 0.10 - i * 0.055, -0.10);
            g.add(sp);
          }
          return g;
        }
      },
      {
        id: 'thoracic', label: 'Brustwirbelsäule (Th1–Th12)', latin: 'Vertebrae thoracicae (Kyphose)', color: '#e8dec8',
        assembledPos: [0, 0.04, -0.04], explodedOffset: [-0.28, 0.02, -0.16],
        desc: { grundschule: 'Zwölf stabile Wirbel, an denen hinten alle 12 Rippenpaare verankert sind.', matura: 'Leichte Rückwärtskrümmung (Brustkyphose) und dachziegelartige Dornfortsätze.', uni: 'Foveae costales für Rippenkopf- und Rippengelenke; primäre Rotationsebene des Rumpfes.' },
        buildObject: () => {
          const g = new THREE.Group();
          for (let i = 0; i < 8; i++) {
            const y = 0.22 - i * 0.062;
            const z = -Math.sin((i / 7) * Math.PI) * 0.06;
            const v = mkMesh(new THREE.CylinderGeometry(0.115, 0.118, 0.048, 16), '#e8dec8', 0.46);
            v.position.set(0, y, z);
            g.add(v);
            const sp = mkMesh(new THREE.BoxGeometry(0.032, 0.028, 0.12), '#dfd3b8', 0.46);
            sp.position.set(0, y - 0.015, z - 0.12);
            sp.rotation.x = 0.35;
            g.add(sp);
          }
          return g;
        }
      },
      {
        id: 'discs', label: 'Bandscheiben (Stoßdämpfer)', latin: 'Disci intervertebrales', color: '#38bdf8',
        assembledPos: [0, -0.04, 0.02], explodedOffset: [0.46, 0.04, 0.24],
        desc: { grundschule: '23 elastische Gel-Kissen zwischen den Wirbeln federn jeden Sprung weich ab!', matura: 'Fester Faserknorpelring (Anulus fibrosus) umschließt den wasserreichen Gallertkern (Nucleus pulposus).', uni: 'Bradytrophes Gewebe ernährt durch Diffusion im Wechsel von Be- und Entlastung.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-0.24, -0.12, 0.0, 0.12, 0.24].forEach((y) => {
            const ring = mkMesh(new THREE.CylinderGeometry(0.125, 0.125, 0.032, 20), '#38bdf8', 0.3, { clearcoat: 0.4 });
            ring.position.y = y;
            g.add(ring);
            const nuc = mkMesh(new THREE.SphereGeometry(0.045, 12, 10), '#0284c7', 0.2);
            nuc.scale.set(1.2, 0.45, 1.2);
            nuc.position.y = y;
            g.add(nuc);
          });
          return g;
        }
      },
      {
        id: 'lumbar', label: 'Lendenwirbelsäule (L1–L5)', latin: 'Vertebrae lumbales (Lordose)', color: '#e2d7be',
        assembledPos: [0, -0.28, 0.04], explodedOffset: [0, -0.24, 0.20],
        desc: { grundschule: 'Die fünf größten und kräftigsten Wirbel tragen das gesamte Gewicht deines Oberkörpers!', matura: 'Mächtige nierenförmige Wirbelkörper in stabiler Vorwärtskrümmung (Lendenlordose).', uni: 'Sagittal gestellte Facettengelenke erlauben Flexion/Extension, kaum Rotation.' },
        buildObject: () => {
          const g = new THREE.Group();
          for (let i = 0; i < 5; i++) {
            const v = mkMesh(new THREE.CylinderGeometry(0.145, 0.15, 0.056, 18), '#e2d7be', 0.46);
            v.scale.set(1.15, 1, 0.92);
            v.position.set(0, 0.13 - i * 0.068, Math.sin((i / 4) * Math.PI) * 0.03);
            g.add(v);
          }
          return g;
        }
      },
      {
        id: 'sacrum', label: 'Kreuzbein & Steißbein', latin: 'Os sacrum & Os coccygis', color: '#d8caa9',
        assembledPos: [0, -0.54, -0.04], explodedOffset: [0, -0.44, -0.14],
        desc: { grundschule: 'Fünf verschmolzene Wirbel bilden den festen Keil hinten im Becken, ganz unten sitzt das Steißbein.', matura: 'Leitet die Last der Wirbelsäule über die Iliosakralgelenke auf beide Hüftbeine weiter.', uni: 'Synostose S1–S5 mit Foramina sacralia & Promontorium; Os coccygis (3–5 rudimentäre Wirbel).' },
        buildObject: () => {
          const g = new THREE.Group();
          const sac = mkMesh(new THREE.ConeGeometry(0.18, 0.26, 14), '#d8caa9', 0.46);
          sac.rotation.x = Math.PI;
          sac.scale.set(1.15, 1.0, 0.46);
          g.add(sac);
          const coc = mkMesh(new THREE.ConeGeometry(0.055, 0.09, 10), '#cfc09d', 0.48);
          coc.rotation.x = Math.PI;
          coc.position.set(0, -0.16, 0.03);
          g.add(coc);
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade Labeled 3D CAD Thorax Assembly (Brustkorb) */
export function buildThoraxAssembly(): AssemblySpec {
  return {
    title: 'Brustkorb — 3D-Knochen-Explosion',
    subtitle: {
      grundschule: 'Der schützende Käfig rund um Herz und Lunge: Brustbein, Rippen, Schlüsselbeine & Schulterblätter!',
      matura: 'Sternum, echte Rippen (1–7), falsche/freie Rippen (8–12), Rippenknorpel, Clavicula & Scapula',
      uni: 'Cavea thoracis: Sternum, Costae verae/spuriae/fluctuantes, Cingulum pectorale & BWS'
    },
    cameraPos: [0.85, 0.32, 2.38],
    parts: [
      {
        id: 'sternum', label: 'Brustbein (Sternum)', latin: 'Manubrium, Corpus & Processus xiphoideus', color: '#f0e7d4',
        assembledPos: [0, 0.04, 0.24], explodedOffset: [0, 0.04, 0.56],
        desc: { grundschule: 'Der flache Schutz-Schild vorne in der Mitte deiner Brust, an dem die Rippen ansetzen.', matura: 'Dreiteilig: Handgriff (Manubrium), Körper (Corpus) und Schwertfortsatz (Xiphoid).', uni: 'Angulus sterni (Louis-Winkel, Höhe 2. Rippe); enthält lebenslang rotes Knochenmark.' },
        buildObject: () => {
          const g = new THREE.Group();
          const man = mkMesh(new THREE.BoxGeometry(0.18, 0.14, 0.042), '#f0e7d4', 0.44);
          man.position.y = 0.22;
          g.add(man);
          const corp = mkMesh(new THREE.BoxGeometry(0.11, 0.34, 0.038), '#ebe1cc', 0.44);
          corp.position.y = -0.03;
          g.add(corp);
          const xiph = mkMesh(new THREE.ConeGeometry(0.042, 0.10, 10), '#bfd4e8', 0.36);
          xiph.rotation.x = Math.PI;
          xiph.position.y = -0.24;
          g.add(xiph);
          return g;
        }
      },
      {
        id: 'true-ribs', label: 'Echte Rippen (Costae 1–7) & Knorpel', latin: 'Costae verae & Cartilagines costales', color: '#e8dec8',
        assembledPos: [0, 0.10, 0], explodedOffset: [0, 0.18, 0.12],
        desc: { grundschule: 'Die oberen 7 Rippenpaare reichen über elastischen Knorpel direkt bis zum Brustbein.', matura: 'Elastischer Rippenknorpel lässt den Brustkorb bei jedem Atemzug weit aufschwingen.', uni: 'Direkte sternokostale Gelenke; Rippenhebung vergrößert Sagittal- und Transversaldurchmesser.' },
        buildObject: () => {
          const g = new THREE.Group();
          for (let r = 0; r < 6; r++) {
            const y = 0.22 - r * 0.082;
            const w = 0.26 + Math.sin((r / 5) * Math.PI * 0.75) * 0.18;
            [-1, 1].forEach((s) => {
              const c = new THREE.CatmullRomCurve3([
                new THREE.Vector3(s * 0.06, y + 0.04, -0.20),
                new THREE.Vector3(s * w, y, -0.02),
                new THREE.Vector3(s * (w * 0.72), y - 0.04, 0.18),
                new THREE.Vector3(s * 0.08, y - 0.03, 0.23)
              ]);
              g.add(mkMesh(createTaperedTubeGeometry(c, 22, 0.017, 0.015, 8), '#e8dec8', 0.44));
            });
          }
          return g;
        }
      },
      {
        id: 'false-ribs', label: 'Falsche & freie Rippen (Costae 8–12)', latin: 'Costae spuriae & fluctuantes', color: '#dfd3b8',
        assembledPos: [0, -0.28, -0.02], explodedOffset: [0, -0.34, 0.06],
        desc: { grundschule: 'Rippen 8–10 bilden den Rippenbogen; die untersten zwei schweben vorne frei zum Schutz der Nieren.', matura: 'Costae 8–10 setzen am Rippenbogen (Arcus costalis) an; Costae 11–12 enden frei in der Bauchwand.', uni: 'Schützen Oberbauchorgane (Leber, Milz, Nieren) bei gleichzeitiger Beweglichkeit der Taille.' },
        buildObject: () => {
          const g = new THREE.Group();
          for (let r = 0; r < 4; r++) {
            const y = 0.08 - r * 0.072;
            const w = 0.36 - r * 0.04;
            const floating = r >= 2;
            [-1, 1].forEach((s) => {
              const pts = [
                new THREE.Vector3(s * 0.06, y + 0.03, -0.18),
                new THREE.Vector3(s * w, y - 0.02, -0.04)
              ];
              if (!floating) pts.push(new THREE.Vector3(s * (w * 0.52), y - 0.01, 0.16));
              else pts.push(new THREE.Vector3(s * (w * 0.85), y - 0.06, 0.06));
              g.add(mkMesh(createTaperedTubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.016, 0.013, 8), '#dfd3b8', 0.46));
            });
          }
          return g;
        }
      },
      {
        id: 'clavicles', label: 'Schlüsselbeine (L & R)', latin: 'Claviculae', color: '#f5efe0',
        assembledPos: [0, 0.36, 0.14], explodedOffset: [0, 0.46, 0.24],
        desc: { grundschule: 'Die S-förmigen Querstreben halten deine Schultern schön breit vom Brustbein weg.', matura: 'Einzige knöcherne Verbindung zwischen Arm-Schultergürtel und Rumpfskelett.', uni: 'Articulatio sternoclavicularis & acromioclavicularis; überträgt Armkräfte auf das Sternum.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(s * 0.06, 0, 0.08),
              new THREE.Vector3(s * 0.22, 0.02, 0.10),
              new THREE.Vector3(s * 0.42, 0.04, -0.04)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(c, 16, 0.022, 0.022, 10), '#f5efe0', 0.42));
          });
          return g;
        }
      },
      {
        id: 'scapulae', label: 'Schulterblätter (L & R)', latin: 'Scapulae', color: '#e2d7be',
        assembledPos: [0, 0.14, -0.26], explodedOffset: [0, 0.14, -0.56],
        desc: { grundschule: 'Zwei dreieckige Flügel am Rücken, an denen deine Arme super beweglich aufgehängt sind!', matura: 'Gleiten muskelgeführt über die hinteren Rippen und tragen die Schultergelenkpfanne.', uni: 'Spina scapulae, Acromion, Processus coracoideus & Cavitas glenoidalis; Ansatz der Rotatorenmanschette.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const blade = mkMesh(new THREE.ConeGeometry(0.16, 0.32, 3), '#e2d7be', 0.46);
            blade.rotation.x = Math.PI;
            blade.scale.set(0.95, 1.0, 0.16);
            blade.position.set(s * 0.28, 0, 0);
            g.add(blade);
          });
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade Labeled 3D CAD Pelvis Assembly (Becken / Pelvis) */
export function buildPelvisAssembly(): AssemblySpec {
  return {
    title: 'Becken — 3D-Knochen-Explosion',
    subtitle: {
      grundschule: 'Das kräftige Knochen-Schiff trägt deinen Oberkörper und verbindet ihn mit beiden Beinen!',
      matura: 'Darmbein (Os ilium), Sitzbein (Os ischii), Schambein (Os pubis), Symphyse & Kreuzbein',
      uni: 'Cingulum pelvicum: Os coxae (Ilium, Ischium, Pubis), Acetabulum, Symphysis pubica & Os sacrum'
    },
    cameraPos: [0.82, 0.40, 2.25],
    parts: [
      {
        id: 'ilium', label: 'Darmbeinschaufeln (L & R)', latin: 'Ossa ilium (Ala ossis ilii)', color: '#efe6d2',
        assembledPos: [0, 0.18, -0.02], explodedOffset: [0, 0.30, 0.0],
        desc: { grundschule: 'Die großen, geschwungenen Hüft-Schaufeln kannst du seitlich an der Taille gut ertasten!', matura: 'Größter Teil des Hüftbeins; bietet breite Ansatzflächen für Bauch-, Rücken- und Gesäßmuskeln.', uni: 'Crista iliaca, Spina iliaca anterior superior (SIAS) & Facies auricularis zum ISG.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const wing = mkMesh(createOrganicSphere(0.24, [1.05, 1.0, 0.30]), '#efe6d2', 0.44);
            wing.position.set(s * 0.34, 0, 0.02);
            wing.rotation.y = s * -0.52;
            wing.rotation.z = s * -0.26;
            g.add(wing);
          });
          return g;
        }
      },
      {
        id: 'sacrum-pelvis', label: 'Kreuzbein (Keil hinten)', latin: 'Os sacrum', color: '#dfd3b8',
        assembledPos: [0, 0.14, -0.18], explodedOffset: [0, 0.18, -0.50],
        desc: { grundschule: 'Schließt den Beckenring hinten wie der Schlussstein einer Brücke.', matura: 'Überträgt das gesamte Rumpfgewicht über die Iliosakralgelenke ins Becken.', uni: 'Articulatio sacroiliaca (straffe Amphiarthrose mit starken Bändern).' },
        buildObject: () => {
          const sac = mkMesh(new THREE.ConeGeometry(0.18, 0.34, 14), '#dfd3b8', 0.46);
          sac.rotation.x = Math.PI;
          sac.scale.set(1.15, 1, 0.44);
          return sac;
        }
      },
      {
        id: 'acetabulum', label: 'Hüftgelenkspfannen (L & R)', latin: 'Acetabula', color: '#93c5fd',
        assembledPos: [0, -0.08, 0.04], explodedOffset: [0, -0.06, 0.28],
        desc: { grundschule: 'Die tiefen Kugel-Schalen seitlich am Becken, in denen beide Oberschenkelköpfe sitzen.', matura: 'Hier treffen alle drei Hüftbeinknochen (Darm-, Sitz- und Schambein) Y-förmig zusammen.', uni: 'Facies lunata (hyaliner Knorpel) & Labrum acetabulare bilden ein tiefes Nussgelenk.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const cup = mkMesh(new THREE.SphereGeometry(0.11, 18, 14, 0, Math.PI), '#93c5fd', 0.28, { clearcoat: 0.45 });
            cup.position.set(s * 0.34, 0, 0);
            cup.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2;
            g.add(cup);
          });
          return g;
        }
      },
      {
        id: 'pubis-symphysis', label: 'Schambeine & Schambeinfuge', latin: 'Ossa pubis & Symphysis pubica', color: '#e8dec8',
        assembledPos: [0, -0.18, 0.18], explodedOffset: [0, -0.18, 0.50],
        desc: { grundschule: 'Schließen den Beckenring vorne über eine feste Knorpelbrücke.', matura: 'Die Symphyse besteht aus Faserknorpel und federt Geh- und Geburtskräfte elastisch ab.', uni: 'Ramus superior/inferior ossis pubis & Discus interpubicus.' },
        buildObject: () => {
          const g = new THREE.Group();
          const sym = mkMesh(new THREE.BoxGeometry(0.055, 0.12, 0.06), '#60a5fa', 0.35);
          g.add(sym);
          [-1, 1].forEach((s) => {
            const ram = mkMesh(new THREE.CylinderGeometry(0.032, 0.036, 0.26, 12), '#e8dec8', 0.44);
            ram.rotation.z = Math.PI / 2 - s * 0.22;
            ram.position.set(s * 0.16, 0.03, -0.05);
            g.add(ram);
          });
          return g;
        }
      },
      {
        id: 'ischium', label: 'Sitzbeine (Sitzbeinhöcker)', latin: 'Ossa ischii (Tubera ischiadica)', color: '#d8caa9',
        assembledPos: [0, -0.30, -0.04], explodedOffset: [0, -0.46, -0.14],
        desc: { grundschule: 'Die zwei runden Kufen ganz unten – genau auf ihnen sitzt du gerade!', matura: 'Tragen im Sitzen das Körpergewicht und sind Ursprung der rückseitigen Oberschenkelmuskeln.', uni: 'Corpus, Ramus & Tuber ischiadicum; umgrenzen mit dem Schambein das Foramen obturatum.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const loop = mkMesh(new THREE.TorusGeometry(0.11, 0.034, 10, 22), '#d8caa9', 0.46);
            loop.position.set(s * 0.22, 0, 0);
            loop.rotation.y = s * 0.3;
            g.add(loop);
          });
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade Labeled 3D CAD Arm & Hand Assembly (Arme & Hände) */
export function buildArmHandAssembly(): AssemblySpec {
  return {
    title: 'Arm & Hand — 3D-Knochen-Explosion',
    subtitle: {
      grundschule: 'Alle Knochen von der Schulter bis in die Fingerspitzen: Oberarm, Speiche, Elle & 27 Handknochen!',
      matura: 'Schultergürtel, Humerus, Radius, Ulna, 8 Handwurzel-, 5 Mittelhand- & 14 Fingerknochen',
      uni: 'Skeleton membri superioris: Humerus, Radius, Ulna, Ossa carpi, metacarpi & phalanges'
    },
    cameraPos: [0.95, 0.28, 2.45],
    parts: [
      {
        id: 'humerus', label: 'Oberarmknochen (Humerus)', latin: 'Humerus', color: '#f0e7d4',
        assembledPos: [0, 0.36, 0], explodedOffset: [0, 0.38, 0],
        desc: { grundschule: 'Der kräftige Röhrenknochen zwischen Schulter- und Ellbogengelenk.', matura: 'Kugeliger Kopf für das beweglichste Gelenk des Körpers; unten Rolle (Trochlea) für den Ellbogen.', uni: 'Caput humeri, Tuberculum majus/minus, Sulcus n. radialis & Epicondyli.' },
        buildObject: () => {
          const g = new THREE.Group();
          g.add(mkMesh(new THREE.CylinderGeometry(0.052, 0.048, 0.46, 16), '#f0e7d4', 0.44));
          const head = mkMesh(new THREE.SphereGeometry(0.088, 18, 14), '#f5efe0', 0.36);
          head.position.set(-0.02, 0.25, 0);
          g.add(head);
          const dist = mkMesh(new THREE.CylinderGeometry(0.044, 0.044, 0.14, 14), '#e8dec8', 0.42);
          dist.rotation.z = Math.PI / 2;
          dist.position.y = -0.24;
          g.add(dist);
          return g;
        }
      },
      {
        id: 'radius', label: 'Speiche (Radius — Daumenseite)', latin: 'Radius', color: '#e8dec8',
        assembledPos: [-0.07, -0.06, 0.02], explodedOffset: [-0.34, -0.04, 0.08],
        desc: { grundschule: 'Liegt auf der Daumenseite und dreht sich über die Elle, wenn du deine Hand umdrehst!', matura: 'Trägt das Handgelenk maßgeblich mit und ermöglicht Umwendbewegungen (Pronation/Supination).', uni: 'Caput radii im Lig. anulare, Tuberositas radii (M. biceps) & Processus styloideus radii.' },
        buildObject: () => {
          const g = new THREE.Group();
          g.add(mkMesh(new THREE.CylinderGeometry(0.028, 0.042, 0.40, 14), '#e8dec8', 0.44));
          const cap = mkMesh(new THREE.CylinderGeometry(0.042, 0.036, 0.035, 14), '#f0e7d4', 0.4);
          cap.position.y = 0.21;
          g.add(cap);
          return g;
        }
      },
      {
        id: 'ulna', label: 'Elle (Ulna — Kleinfingerseite)', latin: 'Ulna (mit Olecranon)', color: '#dfd3b8',
        assembledPos: [0.07, -0.06, -0.02], explodedOffset: [0.34, -0.04, -0.06],
        desc: { grundschule: 'Bildet oben deine fühlbare Ellbogenspitze und stabilisiert das Ellbogenscharnier.', matura: 'Umgreift mit dem Olecranon die Oberarmrolle und bildet das Scharniergelenk.', uni: 'Incisura trochlearis, Olecranon (M. triceps) & Caput ulnae distal.' },
        buildObject: () => {
          const g = new THREE.Group();
          g.add(mkMesh(new THREE.CylinderGeometry(0.040, 0.026, 0.42, 14), '#dfd3b8', 0.45));
          const ole = mkMesh(createOrganicSphere(0.052, [0.9, 1.15, 1.0]), '#e8dec8', 0.44);
          ole.position.set(0, 0.22, -0.02);
          g.add(ole);
          return g;
        }
      },
      {
        id: 'carpals', label: '8 Handwurzelknochen', latin: 'Ossa carpi (2 Reihen à 4 Knochen)', color: '#93c5fd',
        assembledPos: [0, -0.32, 0.02], explodedOffset: [0, -0.28, 0.24],
        desc: { grundschule: 'Acht kleine, glatte Knochen-Steine machen dein Handgelenk in fast alle Richtungen beweglich!', matura: 'Kahn-, Mond-, Dreiecks-, Erbsenbein (proximal) + großes/kleines Vieleck-, Kopf-, Hakenbein (distal).', uni: 'Bilden mit dem Retinaculum flexorum den Karpaltunnel (N. medianus & Beugesehnen).' },
        buildObject: () => {
          const g = new THREE.Group();
          for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 4; c++) {
              const b = mkMesh(new THREE.SphereGeometry(0.026, 12, 10), r === 0 ? '#93c5fd' : '#bfdbfe', 0.36);
              b.position.set(-0.08 + c * 0.052, 0.022 - r * 0.048, 0);
              g.add(b);
            }
          }
          return g;
        }
      },
      {
        id: 'metacarpals-phalanges', label: 'Mittelhand & 14 Fingerknochen', latin: 'Ossa metacarpi (5) & Phalanges (14)', color: '#f5efe0',
        assembledPos: [0, -0.52, 0.02], explodedOffset: [0, -0.56, 0.14],
        desc: { grundschule: 'Fünf Mittelhandknochen und 14 Fingerglieder – der Daumen steht gegenüber zum präzisen Greifen!', matura: 'Daumen hat 2 Glieder (Sattelgelenk für Opposition), alle übrigen Finger je 3 Glieder.', uni: 'Ossa metacarpi I–V; Phalanges proximalis, media & distalis für Feinmotorik & Präzisionsgriff.' },
        buildObject: () => {
          const g = new THREE.Group();
          const xs = [-0.11, -0.055, 0.0, 0.055, 0.105];
          const lens = [0.16, 0.24, 0.27, 0.25, 0.20];
          xs.forEach((x, idx) => {
            const mc = mkMesh(new THREE.CylinderGeometry(0.014, 0.015, 0.11, 8), '#ebe1cc', 0.44);
            mc.position.set(x, 0.08, 0);
            if (idx === 0) mc.rotation.z = 0.38;
            g.add(mc);
            const ph = mkMesh(new THREE.CylinderGeometry(0.012, 0.010, lens[idx] * 0.72, 8), '#f5efe0', 0.44);
            ph.position.set(idx === 0 ? x - 0.05 : x, -0.05 - lens[idx] * 0.15, 0.01);
            if (idx === 0) ph.rotation.z = 0.45;
            g.add(ph);
          });
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade Labeled 3D CAD Leg & Foot Assembly (Beine & Füße) */
export function buildLegFootAssembly(): AssemblySpec {
  return {
    title: 'Bein & Fuß — 3D-Knochen-Explosion',
    subtitle: {
      grundschule: 'Vom stärksten Knochen (Oberschenkel) über Kniescheibe, Schien- & Wadenbein bis ins Fußgewölbe!',
      matura: 'Femur, Patella, Tibia, Fibula, Fußwurzel (Talus/Calcaneus) & Mittelfuß/Zehen',
      uni: 'Skeleton membri inferioris: Femur, Patella, Tibia, Fibula, Ossa tarsi, metatarsi & phalanges'
    },
    cameraPos: [1.05, 0.24, 2.48],
    parts: [
      {
        id: 'femur', label: 'Oberschenkelknochen (Femur)', latin: 'Femur (Caput, Collum, Condyli)', color: '#f0e7d4',
        assembledPos: [0, 0.36, 0], explodedOffset: [0, 0.36, 0],
        desc: { grundschule: 'Der längste und stabilste Knochen deines ganzen Körpers!', matura: 'Schenkelhals und Kugelkopf passen in die Hüftpfanne; innen produziert rotes Mark neue Blutzellen.', uni: 'CCD-Winkel (~126°), Trochanter major/minor, Trajektorien-Spongiosa und distale Kondylen.' },
        buildObject: () => {
          const g = new THREE.Group();
          g.add(mkMesh(new THREE.CylinderGeometry(0.056, 0.054, 0.48, 16), '#f0e7d4', 0.44));
          // Femoral neck + head
          const neck = mkMesh(new THREE.CylinderGeometry(0.036, 0.044, 0.14, 12), '#ebe1cc', 0.44);
          neck.position.set(-0.07, 0.25, 0);
          neck.rotation.z = 0.78;
          g.add(neck);
          const head = mkMesh(new THREE.SphereGeometry(0.072, 18, 14), '#f8f4e8', 0.32);
          head.position.set(-0.13, 0.30, 0);
          g.add(head);
          // Distal condyles
          [-0.045, 0.045].forEach((x) => {
            const cond = mkMesh(new THREE.SphereGeometry(0.055, 14, 12), '#e8dec8', 0.42);
            cond.position.set(x, -0.24, 0);
            g.add(cond);
          });
          return g;
        }
      },
      {
        id: 'patella', label: 'Kniescheibe (Patella)', latin: 'Patella (Sesambein)', color: '#93c5fd',
        assembledPos: [0, 0.08, 0.10], explodedOffset: [0, 0.08, 0.46],
        desc: { grundschule: 'Der bewegliche Schutzschild vorne am Knie vergrößert die Zugkraft deines Oberschenkels!', matura: 'Größtes Sesambein des Körpers, eingebettet in die Quadrizepssehne als Umlenkrolle.', uni: 'Dickster hyaliner Knorpelüberzug des Menschen (~6 mm) gegen hohe retropatellare Druckkräfte.' },
        buildObject: () => mkMesh(createOrganicSphere(0.068, [1.05, 1.15, 0.52]), '#93c5fd', 0.32, { clearcoat: 0.4 })
      },
      {
        id: 'tibia', label: 'Schienbein (Tibia)', latin: 'Tibia (Innenknöchel)', color: '#e8dec8',
        assembledPos: [-0.04, -0.18, 0], explodedOffset: [-0.30, -0.14, 0.08],
        desc: { grundschule: 'Der kräftige Tragpfeiler deines Unterschenkels – vorne direkt unter der Haut spürbar.', matura: 'Trägt fast die gesamte Körperlast im Unterschenkel und bildet unten den Innenknöchel.', uni: 'Tibiaplateau (Meniskenauflage), Tuberositas tibiae & Malleolus medialis.' },
        buildObject: () => {
          const g = new THREE.Group();
          g.add(mkMesh(new THREE.CylinderGeometry(0.068, 0.046, 0.44, 16), '#e8dec8', 0.44));
          const plat = mkMesh(new THREE.CylinderGeometry(0.088, 0.068, 0.05, 16), '#f0e7d4', 0.42);
          plat.position.y = 0.22;
          g.add(plat);
          return g;
        }
      },
      {
        id: 'fibula', label: 'Wadenbein (Fibula)', latin: 'Fibula (Außenknöchel)', color: '#dfd3b8',
        assembledPos: [0.09, -0.18, -0.02], explodedOffset: [0.36, -0.14, -0.06],
        desc: { grundschule: 'Der schlanke Begleitknochen außen am Unterschenkel stabilisiert dein Sprunggelenk!', matura: 'Bildet mit dem Schienbein die feste Malleolengabel und den Außenknöchel.', uni: 'Caput fibulae (N. fibularis communis!), Membrana interossea & Malleolus lateralis.' },
        buildObject: () => mkMesh(new THREE.CylinderGeometry(0.024, 0.026, 0.42, 12), '#dfd3b8', 0.46)
      },
      {
        id: 'tarsals-foot', label: 'Fußwurzel, Mittelfuß & Zehen', latin: 'Talus, Calcaneus, Ossa metatarsi & Phalanges', color: '#f2ead8',
        assembledPos: [0, -0.48, 0.12], explodedOffset: [0, -0.52, 0.28],
        desc: { grundschule: '26 Knochen bilden ein federndes Längs- und Quergewölbe – wie eingebaute Turnschuh-Sohlen!', matura: 'Sprungbein (Talus) & Fersenbein (Calcaneus) verteilen dein Körpergewicht auf 3 Auflagepunkte.', uni: '7 Ossa tarsi (Talus, Calcaneus, Naviculare, Cuboideum, 3 Cuneiformia), 5 Metatarsalia & 14 Phalangen.' },
        buildObject: () => {
          const g = new THREE.Group();
          // Calcaneus (heel) & Talus
          const calc = mkMesh(createOrganicSphere(0.075, [0.85, 0.85, 1.45]), '#e5dac4', 0.46);
          calc.position.set(0, -0.04, -0.10);
          g.add(calc);
          const talus = mkMesh(createOrganicSphere(0.065, [0.9, 0.8, 1.0]), '#93c5fd', 0.36);
          talus.position.set(0, 0.03, -0.06);
          g.add(talus);
          // 5 Metatarsals + toes arching forward
          [-0.075, -0.038, 0, 0.038, 0.075].forEach((x, idx) => {
            const mt = mkMesh(new THREE.CylinderGeometry(0.014, 0.016, 0.22 - idx * 0.01, 8), '#f2ead8', 0.44);
            mt.rotation.x = Math.PI / 2 + 0.18;
            mt.position.set(x, -0.02, 0.08);
            g.add(mt);
          });
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Joint & Muscle Telescopic Explosion (Gelenke & Skelettmuskulatur) */
export function buildMuscleJointAssembly(organId?: string): AssemblySpec {
  const isJoint = organId === 'gelenke';
  return {
    title: isJoint ? 'Gelenk & Knorpel — 3D-CAD-Explosion' : 'Knochen, Sehne & Muskel — CAD-Explosion',
    subtitle: {
      grundschule: 'Ziehe Knochen, Knochenmark, Gelenkknorpel, Sehne und Muskelbündel wie ein Teleskop auseinander!',
      matura: 'Periost & Knochenmark, Knorpel, Sehne, Muskelbauch, Faszikel & Myofibrille',
      uni: 'Osteon-Aufbau, Gelenkknorpel & hierarchische Skelettmuskel-Architektur (Sarkomer)'
    },
    cameraPos: [0.68, 0.45, 2.38],
    parts: [
      {
        id: 'bone-shell', label: 'Knochenhaut & Kompakta', latin: 'Periosteum & Substantia compacta', color: '#e6dfd0',
        assembledPos: [-0.46, 0, 0], explodedOffset: [-0.46, 0, 0],
        desc: { grundschule: 'Die harte weiße Außenwand des Knochens gibt riesige Stabilität bei leichtem Gewicht.', matura: 'Besteht aus röhrenförmigen Havers-Osteonen und schmerzempfindlicher Knochenhaut.', uni: 'Lamellenknochen mit Volkmann-Kanälen; Remodeling durch Osteoblasten & Osteoklasten.' },
        buildObject: (m) => new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.66, 24, 1, true), m.bone.clone())
      },
      {
        id: 'marrow', label: 'Knochenmark-Kern', latin: 'Medulla ossium rubra', color: '#dc2626',
        assembledPos: [-0.46, 0, 0], explodedOffset: [-0.46, 0.38, 0.24],
        desc: { grundschule: 'Hier entstehen jede Sekunde Millionen neue rote und weiße Blutzellen!', matura: 'Rotes Knochenmark betreibt Blutbildung (Hämatopoese); gelbes Mark speichert Fett.', uni: 'CD34⁺ hämatopoetische Stammzellnische und fenestrierte Sinusoide.' },
        buildObject: () => mkMesh(new THREE.CylinderGeometry(0.105, 0.105, 0.56, 16), '#dc2626', 0.44)
      },
      {
        id: 'tendon', label: 'Sehne & Gelenkknorpel', latin: 'Tendo & Cartilago articularis', color: '#f1ece1',
        assembledPos: [-0.12, 0, 0], explodedOffset: [-0.08, 0, 0],
        desc: { grundschule: 'Zugfeste Seile verbinden den Muskel sicher mit dem Knochen.', matura: 'Straffes, parallelfaseriges Kollagen Typ I überträgt Muskelkräfte verlustfrei.', uni: 'Enthält Golgi-Sehnenorgane (Ib-Afferenzen) zum Schutz vor Überlastung.' },
        buildObject: (m) => {
          const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.155, 0.34, 18), m.tendon.clone());
          mesh.rotation.z = Math.PI / 2;
          return mesh;
        }
      },
      {
        id: 'belly', label: 'Muskelbauch', latin: 'Venter musculi (Epimysium)', color: '#991b1b',
        assembledPos: [0.18, 0, 0], explodedOffset: [0.16, 0, 0],
        desc: { grundschule: 'Der kräftige Zug-Motor verkürzt sich, sobald ein Nerven-Befehl ankommt!', matura: 'Von einer bindegewebigen Hülle (Epimysium) umschlossener Gesamtmuskel.', uni: 'Enthält zahlreiche Faszikel, Muskelspindeln (Ia/II) und reiches Kapillarnetz.' },
        buildObject: (m) => {
          const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 18), m.muscle.clone());
          mesh.scale.set(1.36, 0.84, 0.84);
          return mesh;
        }
      },
      {
        id: 'fascicle', label: 'Muskelfaserbündel (Faszikel)', latin: 'Fasciculus (Perimysium)', color: '#dc2626',
        assembledPos: [0.34, 0, 0], explodedOffset: [0.46, 0.08, 0.12],
        desc: { grundschule: 'Wie ein Kabelstrang aus vielen einzelnen Muskelfasern gebündelt.', matura: 'Bündel paralleler Muskelfasern, umhüllt vom Perimysium mit Blutgefäßen.', uni: 'Funktionelle Bündelung mehrkerniger Skelettmuskelzellen (Synzytien).' },
        buildObject: () => {
          const m = mkMesh(new THREE.CylinderGeometry(0.084, 0.084, 0.42, 16), '#dc2626', 0.42);
          m.rotation.z = Math.PI / 2;
          return m;
        }
      },
      {
        id: 'myofibril', label: 'Myofibrille & Sarkomere', latin: 'Myofibrilla (Aktin & Myosin)', color: '#fb7185',
        assembledPos: [0.42, 0, 0], explodedOffset: [0.74, -0.06, 0.22],
        desc: { grundschule: 'Winzige Eiweiß-Fäden greifen ineinander und ziehen den Muskel zusammen!', matura: 'Aktin- und Myosinfilamente gleiten mit ATP-Energie zwischen den Z-Scheiben aneinander vorbei.', uni: 'Querbrückenzyklus mit Ca²⁺-Bindung an Troponin C, Tropomyosin-Freigabe & Titin-Feder.' },
        buildObject: () => {
          const m = mkMesh(new THREE.CylinderGeometry(0.042, 0.042, 0.42, 14), '#fb7185', 0.36);
          m.rotation.z = Math.PI / 2;
          return m;
        }
      }
    ]
  };
}
