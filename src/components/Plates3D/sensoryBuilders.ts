import * as THREE from 'three';
import {
  type AssemblySpec,
  createOrganicSphere,
  createTaperedTubeGeometry,
  makeIrisTexture,
  makeRetinaTexture,
  mkMesh
} from './cadHelpers';

/** Textbook-grade 3D CAD Eye Assembly (Auge / Bulbus oculi) */
export function buildEyeAssembly(): AssemblySpec {
  return {
    title: 'Auge — 3D-CAD-Explosionsmodell',
    subtitle: {
      grundschule: 'Zerlege dein Auge wie eine Hochleistungs-Kamera in alle 10 Bauteile!',
      matura: 'Cornea, Vorderkammer, Iris, Ziliarkörper & Zonulafasern, Linse, Retina, Aderhaut, Sklera & 6 Augenmuskeln',
      uni: 'Bulbus oculi: Dioptrischer Apparat, Tunica fibrosa/vasculosa/interna & Mm. externi bulbi'
    },
    cameraPos: [1.55, 0.48, 2.05],
    parts: [
      {
        id: 'cornea',
        label: 'Hornhaut & Vorderkammer',
        latin: 'Cornea & Camera anterior',
        color: '#7dd3fc',
        assembledPos: [0, 0, 0.34],
        explodedOffset: [0, 0, 0.78],
        desc: {
          grundschule: 'Das glasklare, stark gewölbte Fenster ganz vorne. Dahinter liegt klares Kammerwasser.',
          matura: 'Leistet ~43 dpt (über 2/3 der Gesamtbrechkraft). Die Vorderkammer enthält nährstoffreiches Kammerwasser.',
          uni: '5-schichtige gefäßfreie Cornea (Epithel, Bowman, Stroma, Descemet, Endothelpumpe) + Kammerwinkel (Schlemm-Kanal).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Sculpted corneal dome (stronger curvature than sclera)
          const dome = mkMesh(
            new THREE.SphereGeometry(0.24, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.42),
            '#bae6fd',
            0.05,
            { transparent: true, opacity: 0.56, clearcoat: 1.0, clearcoatRoughness: 0.04, transmission: 0.35 }
          );
          dome.rotation.x = Math.PI / 2;
          dome.position.z = -0.10;
          g.add(dome);
          // Subtle limbus ring
          const limbus = mkMesh(new THREE.TorusGeometry(0.228, 0.012, 12, 36), '#93c5fd', 0.25, {
            transparent: true,
            opacity: 0.7
          });
          limbus.position.z = -0.04;
          g.add(limbus);
          // Aqueous humor tint
          const chamber = mkMesh(
            new THREE.SphereGeometry(0.215, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.36),
            '#38bdf8',
            0.08,
            { transparent: true, opacity: 0.22 }
          );
          chamber.rotation.x = Math.PI / 2;
          chamber.position.z = -0.11;
          g.add(chamber);
          return g;
        }
      },
      {
        id: 'iris',
        label: 'Regenbogenhaut (Iris) & Pupille',
        latin: 'Iris & Pupilla',
        color: '#2563eb',
        assembledPos: [0, 0, 0.26],
        explodedOffset: [0, 0, 0.50],
        desc: {
          grundschule: 'Die farbige Blende deines Auges! Sie macht die schwarze Pupille bei Sonne klein und im Dunkeln groß.',
          matura: 'Ringmuskel (M. sphincter pupillae → Miosis) und Radiärmuskel (M. dilatator pupillae → Mydriasis) regeln den Lichteinfall.',
          uni: 'Vorderster Abschnitt der Uvea; parasympathische (N. III) vs. sympathische Pupillomotorik und doppeltes Pigmentepithel.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const irisTex = makeIrisTexture();
          // Annular disk with proper planar radial UVs
          const ringGeo = new THREE.RingGeometry(0.085, 0.228, 48, 3);
          const pos = ringGeo.attributes.position as THREE.BufferAttribute;
          const uv = ringGeo.attributes.uv as THREE.BufferAttribute;
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const y = pos.getY(i);
            uv.setXY(i, x / 0.456 + 0.5, y / 0.456 + 0.5);
          }
          const irisMat = new THREE.MeshPhysicalMaterial({
            map: irisTex,
            roughness: 0.42,
            clearcoat: 0.25,
            side: THREE.DoubleSide
          });
          const disk = new THREE.Mesh(ringGeo, irisMat);
          g.add(disk);
          // Dark pupillary inner collar
          const pupilEdge = mkMesh(new THREE.TorusGeometry(0.085, 0.011, 10, 32), '#090d16', 0.5);
          g.add(pupilEdge);
          return g;
        }
      },
      {
        id: 'ciliary-zonules',
        label: 'Ziliarkörper & Zonulafasern',
        latin: 'Corpus ciliare & Fibrae zonulares',
        color: '#b45309',
        assembledPos: [0, 0, 0.18],
        explodedOffset: [0, 0, 0.26],
        desc: {
          grundschule: 'Ein Ringmuskel mit feinen Haltefäden rund um die Linse – so kann dein Auge scharf stellen.',
          matura: 'Der Ziliarmuskel entspannt beim Nahsehen die Zonulafasern, sodass sich die elastische Linse stärker kugelt.',
          uni: 'Corona ciliaris mit Processus ciliares (Kammerwasserproduktion) und Zinn-Aufhängeapparat (Akkommodation).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Pleated ciliary ring
          const body = mkMesh(new THREE.TorusGeometry(0.245, 0.036, 14, 42), '#9a3412', 0.48, {
            clearcoat: 0.2
          });
          g.add(body);
          // 28 radiating suspensory zonular fibers
          const fiberMat = new THREE.MeshStandardMaterial({
            color: '#fef3c7',
            roughness: 0.35,
            transparent: true,
            opacity: 0.85
          });
          const fiberGeo = new THREE.CylinderGeometry(0.0045, 0.0045, 0.095, 6);
          for (let i = 0; i < 28; i++) {
            const ang = (i / 28) * Math.PI * 2;
            const f = new THREE.Mesh(fiberGeo, fiberMat);
            f.position.set(Math.cos(ang) * 0.195, Math.sin(ang) * 0.195, 0);
            f.rotation.z = ang - Math.PI / 2;
            g.add(f);
          }
          return g;
        }
      },
      {
        id: 'lens',
        label: 'Augenlinse',
        latin: 'Lens crystallina',
        color: '#e0f2fe',
        assembledPos: [0, 0, 0.16],
        explodedOffset: [0, 0, 0.08],
        desc: {
          grundschule: 'Eine elastische Kristalllinse, die für Nah und Fern sekundenschnell scharf stellt.',
          matura: 'Bikonvexe, glasklare Linse (~19 dpt in Ruhe, bis +14 dpt Akkommodationsbreite bei jungen Menschen).',
          uni: 'Zellkernfreie Linsenfasern mit Kristallinen, umschlossen von elastischer Basallamina (Capsula lentis).'
        },
        buildObject: () => {
          // Asymmetric biconvex lens (posterior curve steeper than anterior)
          const geo = new THREE.SphereGeometry(0.155, 32, 22);
          const pos = geo.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < pos.count; i++) {
            const z = pos.getZ(i);
            pos.setZ(i, z > 0 ? z * 0.38 : z * 0.50);
          }
          geo.computeVertexNormals();
          return mkMesh(geo, '#e0f2fe', 0.04, {
            transparent: true,
            opacity: 0.84,
            clearcoat: 1.0,
            clearcoatRoughness: 0.03
          });
        }
      },
      {
        id: 'vitreous',
        label: 'Glaskörper',
        latin: 'Corpus vitreum',
        color: '#67e8f9',
        assembledPos: [0, 0, -0.05],
        explodedOffset: [0, 0, -0.12],
        desc: {
          grundschule: 'Das glasklare Gel im Inneren, das den Augapfel prall und rund hält.',
          matura: 'Besteht zu ~98 % aus Wasser, Kollagenfibrillen und Hyaluronsäure; stabilisiert die Netzhaut.',
          uni: 'Gelartiger Raum zwischen Linsenrückfläche (Fossa hyaloidea) und Membrana limitans interna.'
        },
        buildObject: () =>
          mkMesh(new THREE.SphereGeometry(0.30, 28, 20), '#a5f3fc', 0.08, {
            transparent: true,
            opacity: 0.28,
            clearcoat: 0.8
          })
      },
      {
        id: 'retina',
        label: 'Netzhaut mit Makula & Papille',
        latin: 'Retina, Fovea centralis & Discus nervi optici',
        color: '#f97316',
        assembledPos: [0, 0, -0.05],
        explodedOffset: [0, 0, -0.38],
        desc: {
          grundschule: 'Die lichtempfindliche Leinwand hinten im Auge mit dem Punkt des schärfsten Sehens (Makula).',
          matura: '~120 Mio. Stäbchen (Dämmerung) & ~6 Mio. Zapfen (Farben), konzentriert in der Fovea centralis.',
          uni: '10-schichtige inverse Retina mit RPE, retinaler Gefäßarkade, Fovea centralis (1:1-Verschaltung) und Papille.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const retTex = makeRetinaTexture();
          const shellGeo = new THREE.SphereGeometry(0.34, 32, 22, 0, Math.PI * 2, Math.PI * 0.38, Math.PI * 0.62);
          const shellMat = new THREE.MeshPhysicalMaterial({
            map: retTex,
            roughness: 0.42,
            clearcoat: 0.18,
            side: THREE.DoubleSide
          });
          const shell = new THREE.Mesh(shellGeo, shellMat);
          shell.rotation.x = Math.PI / 2;
          g.add(shell);
          // Raised optic disc marker (medial) & fovea marker (central)
          const fovea = mkMesh(new THREE.SphereGeometry(0.032, 14, 12), '#f59e0b', 0.35);
          fovea.position.set(0, 0, -0.325);
          fovea.scale.set(1, 1, 0.35);
          g.add(fovea);
          const papilla = mkMesh(new THREE.SphereGeometry(0.038, 14, 12), '#fde047', 0.35);
          papilla.position.set(0.095, -0.015, -0.312);
          papilla.scale.set(1, 1, 0.35);
          g.add(papilla);
          return g;
        }
      },
      {
        id: 'choroid',
        label: 'Aderhaut',
        latin: 'Choroidea (Tunica vasculosa)',
        color: '#991b1b',
        assembledPos: [0, 0, -0.05],
        explodedOffset: [0, 0, -0.58],
        desc: {
          grundschule: 'Die dunkle, blutreiche Versorgungsschicht, die die Netzhaut ernährt und Streulicht schluckt.',
          matura: 'Dichtes Gefäßnetz zur Sauerstoff- und Nährstoffversorgung der äußeren Netzhautschichten.',
          uni: 'Lamina vasculosa, Choriokapillaris (fenestriert) und Bruch-Membran; höchste Durchblutungsrate pro Gramm Gewebe.'
        },
        buildObject: () => {
          const m = mkMesh(
            new THREE.SphereGeometry(0.372, 32, 22, 0, Math.PI * 2, Math.PI * 0.36, Math.PI * 0.64),
            '#881337',
            0.44,
            { clearcoat: 0.25 }
          );
          m.rotation.x = Math.PI / 2;
          return m;
        }
      },
      {
        id: 'sclera',
        label: 'Lederhaut (Weiße Augenhaut)',
        latin: 'Sclera (Tunica fibrosa)',
        color: '#f1f5f9',
        assembledPos: [0, 0, -0.05],
        explodedOffset: [0, 0, -0.78],
        desc: {
          grundschule: 'Die feste weiße Schutzhülle außen um deinen Augapfel.',
          matura: 'Reißfeste Hülle aus Kollagenfasern, an der die 6 äußeren Augenmuskeln ansetzen.',
          uni: 'Straffes Kollagen Typ I/III mit Lamina cribrosa sclerae am Sehnervenaustritt.'
        },
        buildObject: () => {
          const m = mkMesh(
            new THREE.SphereGeometry(0.405, 32, 22, 0, Math.PI * 2, Math.PI * 0.34, Math.PI * 0.66),
            '#f1f5f9',
            0.34,
            { clearcoat: 0.35 }
          );
          m.rotation.x = Math.PI / 2;
          return m;
        }
      },
      {
        id: 'eye-muscles',
        label: '6 Äußere Augenmuskeln',
        latin: 'Mm. recti (4) & Mm. obliqui (2)',
        color: '#dc2626',
        assembledPos: [0, 0, -0.10],
        explodedOffset: [0, 0.34, -0.18],
        desc: {
          grundschule: 'Sechs blitzschnelle Zug-Muskeln drehen dein Auge in jede Richtung!',
          matura: '4 gerade (oben, unten, innen, außen) und 2 schräge Augenmuskeln ermöglichen präzise Blickfolge.',
          uni: 'Innervation durch N. oculomotorius (III), N. trochlearis (IV, M. obliquus sup.) und N. abducens (VI, M. rectus lat.).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const rectiDirs: [number, number][] = [
            [0, 1],
            [0, -1],
            [1, 0],
            [-1, 0]
          ];
          // 4 Rectus muscles converging posteriorly toward the annulus of Zinn
          rectiDirs.forEach(([dx, dy]) => {
            const curve = new THREE.CatmullRomCurve3([
              new THREE.Vector3(dx * 0.36, dy * 0.36, 0.16),
              new THREE.Vector3(dx * 0.44, dy * 0.44, -0.12),
              new THREE.Vector3(dx * 0.18, dy * 0.18, -0.62)
            ]);
            const muscle = mkMesh(createTaperedTubeGeometry(curve, 18, 0.036, 0.024, 10), '#b91c1c', 0.46, {
              clearcoat: 0.15
            });
            g.add(muscle);
            // White tendinous insertion on sclera
            const tendon = mkMesh(new THREE.BoxGeometry(dx ? 0.018 : 0.11, dy ? 0.018 : 0.11, 0.08), '#f1ece1', 0.4);
            tendon.position.set(dx * 0.37, dy * 0.37, 0.16);
            g.add(tendon);
          });
          // 2 Oblique muscles (superior & inferior wrapping obliquely)
          const supObl = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.08, 0.43, -0.02),
            new THREE.Vector3(0.28, 0.41, 0.16),
            new THREE.Vector3(0.24, 0.24, -0.52)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(supObl, 18, 0.025, 0.022, 8), '#dc2626', 0.48));
          const infObl = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.34, -0.28, -0.06),
            new THREE.Vector3(0.0, -0.44, 0.04),
            new THREE.Vector3(0.32, -0.34, 0.18)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(infObl, 16, 0.026, 0.022, 8), '#dc2626', 0.48));
          return g;
        }
      },
      {
        id: 'optic-nerve',
        label: 'Sehnerv & Zentralgefäße',
        latin: 'Nervus opticus (II)',
        color: '#facc15',
        assembledPos: [0.11, -0.02, -0.56],
        explodedOffset: [0.22, -0.04, -1.06],
        desc: {
          grundschule: 'Das dicke Datenkabel mit über einer Million Leitungen direkt ins Sehzentrum des Gehirns.',
          matura: 'Leitet Aktionspotentiale der retinalen Ganglienzellen über das Chiasma opticum zur Sehrinde.',
          uni: 'ZNS-Fasertrakt mit Oligodendrozyten-Myelin, Dura-/Arachnoidea-/Pia-Scheide und A./V. centralis retinae.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const c = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, 0, 0.14),
            new THREE.Vector3(0.04, -0.01, -0.10),
            new THREE.Vector3(0.12, 0.01, -0.34)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(c, 18, 0.065, 0.075, 16), '#facc15', 0.36, { clearcoat: 0.2 }));
          // Central retinal artery & vein emerging at sheath
          const art = mkMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.36, 8), '#ef4444', 0.3);
          art.rotation.x = Math.PI / 2;
          art.position.set(0.05, 0.03, -0.10);
          g.add(art);
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Ear Assembly (Ohr / Auris externa, media & interna) */
export function buildEarAssembly(): AssemblySpec {
  return {
    title: 'Ohr — 3D-CAD-Explosionsmodell',
    subtitle: {
      grundschule: 'Entdecke Ohrmuschel, Trommelfell, die 3 winzigen Gehörknöchelchen und die 3D-Hörschnecke!',
      matura: 'Außen-, Mittel- & Innenohr mit Hammer, Amboss, Steigbügel, 3 Bogengängen, Cochlea & Ohrtrompete',
      uni: 'Auris externa, media & interna: Ossicula auditus, Labyrinthus osseus/membranaceus & N. VIII'
    },
    cameraPos: [0.45, 0.52, 2.38],
    parts: [
      {
        id: 'pinna',
        label: 'Ohrmuschel (Auricula)',
        latin: 'Auricula (Helix, Antihelix, Concha)',
        color: '#e6b898',
        assembledPos: [-0.82, 0.04, 0],
        explodedOffset: [-0.52, 0.04, 0.08],
        desc: {
          grundschule: 'Der geformte Schall-Trichter hilft dir sogar zu erkennen, ob ein Geräusch von vorne oder hinten kommt!',
          matura: 'Elastisches Knorpelrelief (Helix, Antihelix, Concha) bündelt Schallwellen und codiert Richtungsinformationen.',
          uni: 'Richtungsabhängige Außenohr-Transferfunktion (HRTF) über Reliefkanten aus elastischem Knorpel.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Sculpted outer Helix curve (C-shaped anatomical ear rim)
          const helixPts = [
            new THREE.Vector3(0.02, 0.08, 0.06),
            new THREE.Vector3(-0.04, 0.28, 0.02),
            new THREE.Vector3(-0.14, 0.34, -0.06),
            new THREE.Vector3(-0.20, 0.18, -0.12),
            new THREE.Vector3(-0.16, -0.08, -0.08),
            new THREE.Vector3(-0.08, -0.28, 0.0)
          ];
          g.add(
            mkMesh(
              createTaperedTubeGeometry(new THREE.CatmullRomCurve3(helixPts), 28, 0.038, 0.046, 12),
              '#e6b898',
              0.52,
              { sheen: 0.25, sheenColor: new THREE.Color('#ffd8c2') }
            )
          );
          // Inner Antihelix ridge
          const antiPts = [
            new THREE.Vector3(-0.06, 0.22, -0.01),
            new THREE.Vector3(-0.11, 0.12, -0.05),
            new THREE.Vector3(-0.09, -0.06, -0.03),
            new THREE.Vector3(-0.04, -0.14, 0.02)
          ];
          g.add(
            mkMesh(
              createTaperedTubeGeometry(new THREE.CatmullRomCurve3(antiPts), 18, 0.026, 0.024, 10),
              '#dfa987',
              0.54
            )
          );
          // Concha bowl + Lobule (earlobe)
          const concha = mkMesh(
            new THREE.SphereGeometry(0.14, 20, 14, 0, Math.PI, 0, Math.PI),
            '#d99f7c',
            0.55
          );
          concha.scale.set(0.65, 1.25, 0.85);
          concha.rotation.y = Math.PI / 2;
          concha.position.set(-0.06, 0.02, -0.02);
          g.add(concha);

          const lobule = mkMesh(createOrganicSphere(0.078, [0.75, 1.08, 0.72]), '#e6b898', 0.54);
          lobule.position.set(-0.06, -0.28, 0.02);
          g.add(lobule);
          return g;
        }
      },
      {
        id: 'meatus',
        label: 'Äußerer Gehörgang',
        latin: 'Meatus acusticus externus',
        color: '#d9a07e',
        assembledPos: [-0.52, 0, 0],
        explodedOffset: [-0.30, 0, 0.04],
        desc: {
          grundschule: 'Der kleine Tunnel, durch den der Schall zum Trommelfell wandert.',
          matura: 'Ca. 2,5–3 cm langer, leicht S-förmiger Gang mit Resonanzverstärkung im Sprachbereich (2–4 kHz).',
          uni: 'Laterales knorpeliges Drittel (Ceruminaldrüsen) & mediale knöcherne Pars tympanica des Os temporale.'
        },
        buildObject: () => {
          const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.22, 0.02, 0.01),
            new THREE.Vector3(-0.08, 0.035, 0.02),
            new THREE.Vector3(0.08, 0.01, -0.01),
            new THREE.Vector3(0.20, -0.01, 0)
          ]);
          return mkMesh(createTaperedTubeGeometry(curve, 22, 0.068, 0.056, 16), '#d9a07e', 0.54);
        }
      },
      {
        id: 'tympanic',
        label: 'Trommelfell',
        latin: 'Membrana tympanica',
        color: '#fbbf24',
        assembledPos: [-0.26, -0.01, 0],
        explodedOffset: [-0.14, 0, 0.16],
        desc: {
          grundschule: 'Eine hauchdünne, schräg gespannte Haut, die bei jedem Ton mitzittert!',
          matura: 'Schräg eingespannte, leicht trichterförmige Membran (~0,1 mm dünn); überträgt Luftschall auf den Hammer.',
          uni: 'Pars tensa (3-schichtig, radiäre/zirkuläre Fasern) & Pars flaccida (Shrapnell-Membran) mit Umbo.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Conical slightly tilted eardrum membrane
          const cone = mkMesh(new THREE.ConeGeometry(0.135, 0.035, 28, 1, true), '#fcd34d', 0.28, {
            transparent: true,
            opacity: 0.84,
            clearcoat: 0.45
          });
          cone.rotation.z = -Math.PI / 2 + 0.32;
          g.add(cone);
          const rim = mkMesh(new THREE.TorusGeometry(0.135, 0.011, 10, 28), '#d97706', 0.45);
          rim.rotation.y = Math.PI / 2;
          rim.rotation.x = 0.32;
          g.add(rim);
          return g;
        }
      },
      {
        id: 'malleus',
        label: 'Hammer',
        latin: 'Malleus',
        color: '#f5f0e4',
        assembledPos: [-0.15, 0.05, 0],
        explodedOffset: [-0.08, 0.34, 0.24],
        desc: {
          grundschule: 'Der erste der drei winzigen Gehörknöchelchen – sein Stiel sitzt direkt am Trommelfell.',
          matura: 'Nimmt die Schwingungen des Trommelfells über das Manubrium auf und leitet sie an den Amboss weiter.',
          uni: 'Caput mallei (Articulatio incudomallearis), Collum, Manubrium mallei; Ansatz des M. tensor tympani.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Head of malleus
          const head = mkMesh(createOrganicSphere(0.048, [1.0, 1.25, 0.92]), '#f5f0e4', 0.36);
          head.position.set(0.01, 0.09, 0);
          g.add(head);
          // Neck + handle (manubrium) angling downward onto the eardrum
          const handleCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.01, 0.06, 0),
            new THREE.Vector3(-0.02, -0.02, 0),
            new THREE.Vector3(-0.07, -0.10, 0)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(handleCurve, 14, 0.024, 0.011, 10), '#ede6d6', 0.38));
          // Lateral process
          const proc = mkMesh(new THREE.ConeGeometry(0.016, 0.04, 8), '#ede6d6', 0.38);
          proc.rotation.z = Math.PI / 2;
          proc.position.set(-0.03, 0.01, 0);
          g.add(proc);
          return g;
        }
      },
      {
        id: 'incus',
        label: 'Amboss',
        latin: 'Incus',
        color: '#ebe2cf',
        assembledPos: [-0.02, 0.07, -0.01],
        explodedOffset: [0.02, 0.44, 0.20],
        desc: {
          grundschule: 'Das mittlere Knöchelchen wirkt wie eine kleine Wippe zwischen Hammer und Steigbügel.',
          matura: 'Bildet mit dem Hammer ein Sattelgelenk und überträgt die Hebelkraft über seinen langen Schenkel.',
          uni: 'Corpus incudis, Crus breve und Crus longum mit Processus lenticularis zum Stapes-Köpfchen.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Sculpted body (molar-tooth-like)
          const body = mkMesh(createOrganicSphere(0.052, [1.15, 1.05, 0.85]), '#ebe2cf', 0.36);
          body.position.set(0, 0.08, 0);
          g.add(body);
          // Short crus (posterior)
          const shortCrus = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.02, 0.08, 0),
            new THREE.Vector3(0.10, 0.07, -0.03)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(shortCrus, 10, 0.022, 0.01, 8), '#e2d7c0', 0.38));
          // Long crus descending and curving medially to meet stapes
          const longCrus = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.01, 0.05, 0),
            new THREE.Vector3(0.04, -0.03, 0),
            new THREE.Vector3(0.08, -0.07, 0)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(longCrus, 14, 0.022, 0.012, 10), '#e2d7c0', 0.38));
          return g;
        }
      },
      {
        id: 'stapes',
        label: 'Steigbügel & Ovales Fenster',
        latin: 'Stapes & Fenestra vestibuli',
        color: '#e5dcc8',
        assembledPos: [0.12, 0.01, 0],
        explodedOffset: [0.14, 0.24, 0.34],
        desc: {
          grundschule: 'Der kleinste Knochen deines ganzen Körpers (~3 mm)! Er sieht wirklich aus wie ein Reit-Steigbügel.',
          matura: 'Stempelt die verstärkte Schwingung (~20× Druckverstärkung) über seine Fußplatte ins ovale Fenster.',
          uni: 'Caput stapedis, Crus anterius/posterius & Basis stapedis im Lig. anulare; M. stapedius (N. VII) schützt vor Lärm.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Stapes head
          const head = mkMesh(new THREE.SphereGeometry(0.022, 12, 10), '#e5dcc8', 0.36);
          head.position.set(-0.06, 0, 0);
          g.add(head);
          // Anterior & posterior crura forming true stirrup arch!
          const upperCrus = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.05, 0.005, 0),
            new THREE.Vector3(0.0, 0.048, 0.008),
            new THREE.Vector3(0.055, 0.042, 0)
          ]);
          const lowerCrus = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.05, -0.005, 0),
            new THREE.Vector3(0.0, -0.048, -0.008),
            new THREE.Vector3(0.055, -0.042, 0)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(upperCrus, 12, 0.011, 0.010, 8), '#e5dcc8', 0.38));
          g.add(mkMesh(createTaperedTubeGeometry(lowerCrus, 12, 0.011, 0.010, 8), '#e5dcc8', 0.38));
          // Oval footplate (Basis stapedis)
          const footplate = mkMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.014, 18), '#f5f0e4', 0.35);
          footplate.rotation.z = Math.PI / 2;
          footplate.scale.set(1.0, 1.0, 0.65);
          footplate.position.set(0.06, 0, 0);
          g.add(footplate);
          return g;
        }
      },
      {
        id: 'vestibule-canals',
        label: 'Vorhof & 3 Bogengänge (mit Ampullen)',
        latin: 'Vestibulum & Canales semicirculares',
        color: '#a855f7',
        assembledPos: [0.30, 0.16, -0.04],
        explodedOffset: [0.22, 0.36, -0.18],
        desc: {
          grundschule: 'Dein eingebauter 3D-Kompass! Drei Ringe in alle Raumrichtungen melden jede Drehung deines Kopfes.',
          matura: 'Drei senkrecht zueinander stehende Bogengänge (Drehbeschleunigung) plus Vorhof (Utriculus/Sacculus für Lage).',
          uni: 'Ductus semicirculares ant./post./lat. mit Ampullae (Crista ampullaris + Cupula) sowie Oval-/Rundfenster-Region.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Central vestibule chamber
          const vest = mkMesh(createOrganicSphere(0.095, [1.1, 1.15, 0.9]), '#c084fc', 0.34, { clearcoat: 0.3 });
          g.add(vest);
          // Oval & round window badges on lateral wall
          const ovalWin = mkMesh(new THREE.CylinderGeometry(0.036, 0.036, 0.016, 16), '#fef08a', 0.3);
          ovalWin.rotation.z = Math.PI / 2;
          ovalWin.position.set(-0.095, 0.02, 0.02);
          g.add(ovalWin);
          const roundWin = mkMesh(new THREE.CylinderGeometry(0.026, 0.026, 0.016, 16), '#fb7185', 0.35);
          roundWin.rotation.z = Math.PI / 2;
          roundWin.position.set(-0.088, -0.055, 0.03);
          g.add(roundWin);

          // 3 orthogonal semicircular canals with bulbous ampullae!
          const addCanal = (rot: [number, number, number], radius: number, color: string, ampPos: [number, number, number]) => {
            const cg = new THREE.Group();
            const arc = mkMesh(new THREE.TorusGeometry(radius, 0.021, 12, 32, Math.PI * 1.55), color, 0.32, {
              clearcoat: 0.35
            });
            cg.add(arc);
            const amp = mkMesh(new THREE.SphereGeometry(0.038, 14, 12), color, 0.3, { clearcoat: 0.4 });
            amp.position.set(...ampPos);
            cg.add(amp);
            cg.rotation.set(...rot);
            cg.position.set(0, 0.06, 0);
            g.add(cg);
          };
          addCanal([0.1, 0.15, -0.2], 0.145, '#c084fc', [0.135, 0.02, 0]);
          addCanal([0.1, Math.PI / 2 + 0.15, 0.25], 0.135, '#a855f7', [0.125, -0.02, 0]);
          addCanal([Math.PI / 2 - 0.15, 0.1, 0.3], 0.12, '#9333ea', [0.11, 0.02, 0]);
          return g;
        }
      },
      {
        id: 'cochlea',
        label: 'Hörschnecke (2,5 Windungen)',
        latin: 'Cochlea (Organum spirale / Corti)',
        color: '#14b8a6',
        assembledPos: [0.44, -0.08, 0.06],
        explodedOffset: [0.46, -0.18, 0.20],
        desc: {
          grundschule: 'Sieht aus wie ein echtes Schneckenhaus! Tausende winzige Härchen übersetzen Töne in Nervensignale.',
          matura: '2,5 flüssigkeitsgefüllte Windungen mit Tonotopie: hohe Töne werden am Eingang, tiefe an der Spitze gehört.',
          uni: 'Scala vestibuli, Ductus cochlearis (Endolymphe +80 mV, Corti-Organ) & Scala tympani um den Modiolus.'
        },
        buildObject: () => {
          const pts: THREE.Vector3[] = [];
          const turns = 2.5;
          const steps = 90;
          for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = t * Math.PI * 2 * turns;
            const r = 0.21 * (1 - t * 0.80);
            const z = t * 0.20; // true 3D conical snail helix!
            pts.push(new THREE.Vector3(Math.cos(ang) * r, Math.sin(ang) * r, z));
          }
          const geo = createTaperedTubeGeometry(
            new THREE.CatmullRomCurve3(pts),
            90,
            0.056,
            0.015,
            14
          );
          const g = new THREE.Group();
          const shell = mkMesh(geo, '#14b8a6', 0.28, { clearcoat: 0.45 });
          shell.rotation.y = 0.55;
          g.add(shell);
          return g;
        }
      },
      {
        id: 'eustachian',
        label: 'Ohrtrompete (Eustachi-Röhre)',
        latin: 'Tuba auditiva',
        color: '#f472b6',
        assembledPos: [0.02, -0.28, 0.08],
        explodedOffset: [0.04, -0.52, 0.14],
        desc: {
          grundschule: 'Der Druckausgleichs-Gang zum Rachen – deshalb knackt es beim Schlucken im Flugzeug!',
          matura: 'Verbindet Paukenhöhle und Nasopharynx zum Druckausgleich beidseits des Trommelfells.',
          uni: 'Pars ossea & Pars cartilaginea; Öffnung durch M. tensor & levator veli palatini beim Schluckakt.'
        },
        buildObject: () => {
          const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.14, 0.18, -0.02),
            new THREE.Vector3(0.02, 0.02, 0.02),
            new THREE.Vector3(0.20, -0.18, 0.06)
          ]);
          return mkMesh(createTaperedTubeGeometry(curve, 18, 0.032, 0.052, 12), '#ec4899', 0.44, {
            clearcoat: 0.2
          });
        }
      },
      {
        id: 'vestibulocochlear-nerve',
        label: 'Hör- & Gleichgewichtsnerv',
        latin: 'Nervus vestibulocochlearis (VIII)',
        color: '#facc15',
        assembledPos: [0.72, 0.04, -0.02],
        explodedOffset: [0.68, 0.04, -0.04],
        desc: {
          grundschule: 'Ein doppeltes Nervenkabel: ein Ast meldet Musik & Sprache, der andere dein Gleichgewicht.',
          matura: 'Zwei getrennte Anteile (N. cochlearis & N. vestibularis) ziehen gemeinsam zum Hirnstamm.',
          uni: 'Verlauf durch den Meatus acusticus internus mit Ganglion spirale & Ganglion vestibulare zum Kleinhirnbrückenwinkel.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const mainC = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.08, 0.0, 0),
            new THREE.Vector3(0.18, 0.02, -0.02)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(mainC, 12, 0.052, 0.058, 12), '#facc15', 0.36));
          const vestBr = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.24, 0.10, -0.02),
            new THREE.Vector3(-0.08, 0.01, 0)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(vestBr, 10, 0.03, 0.036, 10), '#fde047', 0.36));
          const cochBr = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.22, -0.10, 0.04),
            new THREE.Vector3(-0.08, -0.01, 0)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(cochBr, 10, 0.032, 0.038, 10), '#eab308', 0.36));
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Nose & Pharynx Assembly (Nase & Rachen) */
export function buildNosePharynxAssembly(organId?: string): AssemblySpec {
  const isNose = organId === 'nase';
  return {
    title: isNose ? 'Nase & Riechorgan — 3D-CAD-Explosion' : 'Rachen & Nasenraum — 3D-CAD-Explosion',
    subtitle: {
      grundschule: 'Schau hinter die Nasenwand auf Nasenmuscheln, Nebenhöhlen, Riechkolben und Rachen!',
      matura: 'Nasenmuscheln, Nasennebenhöhlen, Siebbeinplatte, Naso-/Oro-/Hypopharynx & Epiglottis',
      uni: 'Cavitas nasi, Sinus paranasales, Bulbus olfactorius & Pharynx-Etagenbau (CAD-Schnitt)'
    },
    cameraPos: [1.58, 0.32, 1.88],
    parts: [
      {
        id: 'turbinates',
        label: '3 Nasenmuscheln',
        latin: 'Conchae nasales (sup., med., inf.)',
        color: '#e07a7c',
        assembledPos: [-0.28, 0.16, 0.18],
        explodedOffset: [-0.46, 0.12, 0.36],
        desc: {
          grundschule: 'Drei gerollte Schleimhaut-Heizkörper, die kalte Luft anwärmen, anfeuchten und Staub abfangen.',
          matura: 'Vergrößern die innere Oberfläche stark und erzeugen Luftwirbel für effiziente Klimatisierung.',
          uni: 'Flimmerepithel mit venösen Schwellkörpern (Plexus cavernosi concharum) und 3 Nasengängen.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const ys = [0.12, 0.0, -0.13];
          const lens = [0.22, 0.30, 0.36];
          ys.forEach((y, i) => {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(0, y, lens[i] * 0.5),
              new THREE.Vector3(0.04, y + 0.025, 0),
              new THREE.Vector3(0.01, y - 0.01, -lens[i] * 0.5)
            ]);
            g.add(
              mkMesh(createTaperedTubeGeometry(c, 18, 0.032 + i * 0.008, 0.024 + i * 0.006, 12), '#e07a7c', 0.42, {
                clearcoat: 0.25
              })
            );
          });
          return g;
        }
      },
      {
        id: 'sinuses',
        label: 'Nasennebenhöhlen',
        latin: 'Sinus frontalis, maxillaris & sphenoidalis',
        color: '#60a5fa',
        assembledPos: [-0.14, 0.30, 0.14],
        explodedOffset: [-0.26, 0.46, 0.24],
        desc: {
          grundschule: 'Luftgefüllte Hohlräume im Schädelknochen – sie machen den Kopf leichter und geben deiner Stimme Klang.',
          matura: 'Stirn-, Kiefer-, Keilbein- und Siebbeinhöhlen sind über kleine Ostien mit den Nasengängen verbunden.',
          uni: 'Pneumatisierte Schädelräume mit respiratorischem Flimmerepithel; Drainage u. a. über den Hiatus semilunaris.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Frontal sinus
          const front = mkMesh(createOrganicSphere(0.11, [1.2, 1.0, 0.7]), '#60a5fa', 0.25, {
            transparent: true,
            opacity: 0.62,
            clearcoat: 0.5
          });
          front.position.set(0, 0.18, 0.18);
          g.add(front);
          // Maxillary sinuses (L/R)
          [-0.16, 0.16].forEach((x) => {
            const max = mkMesh(createOrganicSphere(0.11, [0.82, 1.05, 0.95]), '#38bdf8', 0.25, {
              transparent: true,
              opacity: 0.55,
              clearcoat: 0.45
            });
            max.position.set(x, -0.14, 0.08);
            g.add(max);
          });
          // Sphenoid sinus
          const sph = mkMesh(createOrganicSphere(0.09, [1.0, 0.85, 0.9]), '#818cf8', 0.25, {
            transparent: true,
            opacity: 0.62
          });
          sph.position.set(0, 0.04, -0.18);
          g.add(sph);
          return g;
        }
      },
      {
        id: 'olfactory',
        label: 'Riechschleimhaut & Siebbeinplatte',
        latin: 'Regio olfactoria, Lamina cribrosa & Bulbus olfactorius',
        color: '#facc15',
        assembledPos: [-0.14, 0.36, 0.08],
        explodedOffset: [0, 0.62, 0.08],
        desc: {
          grundschule: 'Ganz oben im Nasendach fangen Millionen Riechhärchen Düfte auf und funken sie durch feine Knochenlöcher ins Gehirn!',
          matura: 'Riechsinneszellen ziehen als Fila olfactoria durch die Siebbeinplatte direkt in den Riechkolben.',
          uni: 'Primäre Chemorezeptoren (GPCRs) → Lamina cribrosa ossis ethmoidalis → Glomeruli im Bulbus olfactorius (N. I).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Cribriform plate
          const plate = mkMesh(new THREE.BoxGeometry(0.16, 0.025, 0.24), '#ece3d0', 0.48);
          g.add(plate);
          // Olfactory bulb & tract above
          const bulb = mkMesh(createOrganicSphere(0.055, [0.95, 0.65, 1.65]), '#facc15', 0.35);
          bulb.position.set(0, 0.055, 0.02);
          g.add(bulb);
          const tract = mkMesh(new THREE.CylinderGeometry(0.02, 0.024, 0.24, 10), '#fde047', 0.36);
          tract.rotation.x = Math.PI / 2;
          tract.position.set(0, 0.055, -0.16);
          g.add(tract);
          // Fila olfactoria hanging down into mucosa
          for (let i = -3; i <= 3; i++) {
            const fila = mkMesh(new THREE.CylinderGeometry(0.005, 0.004, 0.09, 6), '#f59e0b', 0.4);
            fila.position.set((i % 2) * 0.03, -0.045, i * 0.03);
            g.add(fila);
          }
          return g;
        }
      },
      {
        id: 'nasopharynx',
        label: 'Nasenrachen (Nasopharynx)',
        latin: 'Pars nasalis pharyngis',
        color: '#f472b6',
        assembledPos: [0.06, 0.16, -0.22],
        explodedOffset: [0.30, 0.26, -0.34],
        desc: {
          grundschule: 'Der obere Rachenraum hinter der Nase – hier mündet auch die Ohrtrompete.',
          matura: 'Rein luftführender oberer Rachenabschnitt mit Rachenmandel und Tubenöffnung.',
          uni: 'Epipharynx mit respiratorischem Flimmerepithel, Tonsilla pharyngea und Ostium pharyngeum tubae auditivae.'
        },
        buildObject: () => {
          const m = mkMesh(new THREE.CylinderGeometry(0.14, 0.13, 0.24, 20, 1, true), '#f472b6', 0.45, {
            clearcoat: 0.2
          });
          return m;
        }
      },
      {
        id: 'oropharynx',
        label: 'Mundrachen (Oropharynx)',
        latin: 'Pars oralis pharyngis',
        color: '#fb7185',
        assembledPos: [0.06, -0.08, -0.22],
        explodedOffset: [0.34, -0.06, -0.34],
        desc: {
          grundschule: 'Die Kreuzung von Luft und Essen! Hier liegen auch deine Gaumenmandeln als Wächter.',
          matura: 'Gemeinsamer Abschnitt für Atemluft und Speisebrei zwischen weichem Gaumen und Kehldeckel.',
          uni: 'Mesopharynx mit mehrschichtig unverhorntem Plattenepithel und Waldeyer-Rachenring (Tonsilla palatina).'
        },
        buildObject: () =>
          mkMesh(new THREE.CylinderGeometry(0.13, 0.125, 0.24, 20, 1, true), '#fb7185', 0.45, { clearcoat: 0.22 })
      },
      {
        id: 'hypopharynx',
        label: 'Kehlkopfrachen (Hypopharynx)',
        latin: 'Pars laryngea pharyngis',
        color: '#e11d48',
        assembledPos: [0.06, -0.34, -0.22],
        explodedOffset: [0.34, -0.38, -0.32],
        desc: {
          grundschule: 'Der untere Rachen teilt den Weg auf: vorne zur Luftröhre, hinten zur Speiseröhre.',
          matura: 'Leitet Nahrung über den Recessus piriformis gezielt in die Speiseröhre.',
          uni: 'Laryngopharynx (C4–C6) mit Übergang in den oberen Ösophagussphinkter (M. cricopharyngeus).'
        },
        buildObject: () =>
          mkMesh(new THREE.CylinderGeometry(0.125, 0.095, 0.24, 20, 1, true), '#e11d48', 0.46, { clearcoat: 0.2 })
      },
      {
        id: 'epiglottis',
        label: 'Kehldeckel (Epiglottis)',
        latin: 'Epiglottis (Cartilago epiglottica)',
        color: '#93c5fd',
        assembledPos: [-0.02, -0.28, -0.06],
        explodedOffset: [-0.28, -0.38, 0.22],
        desc: {
          grundschule: 'Die schlaue Sicherheitsklappe! Beim Schlucken klappt sie die Luftröhre blitzschnell zu.',
          matura: 'Elastischer Knorpeldeckel, der beim Schluckakt den Kehlkopfeingang zuverlässig verschließt.',
          uni: 'Elastischer Knorpel (Lamina propria ohne Ossifikation); verhindert Aspiration in den Aditus laryngis.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const leaf = mkMesh(createOrganicSphere(0.10, [0.78, 1.35, 0.22]), '#93c5fd', 0.3, { clearcoat: 0.4 });
          leaf.rotation.x = -0.38;
          g.add(leaf);
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Tongue & Oral Cavity Assembly (Zunge & Mundhöhle) */
export function buildTongueMouthAssembly(organId?: string): AssemblySpec {
  const isTongue = organId === 'zunge';
  return {
    title: isTongue ? 'Zunge & Geschmackssinn — 3D-CAD-Explosion' : 'Mundhöhle & Speicheldrüsen — 3D-CAD-Explosion',
    subtitle: {
      grundschule: 'Entdecke Zungenmuskeln, Geschmackspapillen, alle 3 Speicheldrüsen und dein Gebiss in 3D!',
      matura: 'Zungenmuskulatur, Papillen, Parotis, Submandibularis, Sublingualis, Kiefer & Zähne',
      uni: 'Cavitas oris: Lingua (Binnen-/Außenmuskeln, Papillae), Glandulae salivariae majores & Arcus dentalis'
    },
    cameraPos: [1.45, 0.65, 2.02],
    parts: [
      {
        id: 'tongue-muscle',
        label: 'Zungenmuskulatur',
        latin: 'Musculi linguae (intrinseci & extrinseci)',
        color: '#d45d6a',
        assembledPos: [0, -0.04, 0.08],
        explodedOffset: [0, 0.14, 0.34],
        desc: {
          grundschule: 'Ein super bewegliches Muskelpaket, das in alle Richtungen biegen, rollen und sprechen kann!',
          matura: 'Dreidimensional verflochtene Binnenmuskeln + Außenmuskeln (u. a. M. genioglossus) formen den Speisebolus.',
          uni: 'Hydrostatisches Muskelsystem (Mm. longitudinales, transversus, verticalis + genioglossus); motorisch N. XII.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const body = mkMesh(createOrganicSphere(0.24, [0.95, 0.44, 1.55], 28, 18, 0.02), '#d45d6a', 0.38, {
            clearcoat: 0.32
          });
          g.add(body);
          // Genioglossus fan underneath
          const root = mkMesh(new THREE.ConeGeometry(0.14, 0.20, 16), '#b94452', 0.48);
          root.rotation.x = Math.PI;
          root.position.set(0, -0.14, -0.02);
          g.add(root);
          return g;
        }
      },
      {
        id: 'papillae',
        label: 'Zungenpapillen & Geschmacksknospen',
        latin: 'Papillae vallatae, fungiformes & Caliculi gustatorii',
        color: '#fb7185',
        assembledPos: [0, 0.06, 0.10],
        explodedOffset: [0, 0.42, 0.30],
        desc: {
          grundschule: 'Kleine Hügelchen mit Geschmacksknospen erkennen süß, sauer, salzig, bitter und umami!',
          matura: 'Wallpapillen bilden ein V am Zungengrund; Pilzpapillen sitzen vorne und tragen Geschmacksknospen.',
          uni: 'Sekundäre Sinneszellen (N. VII Chorda tympani vorne, N. IX hinten) für 5 Geschmacksqualitäten.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // V-shaped row of circumvallate papillae at sulcus terminalis
          for (let i = -3; i <= 3; i++) {
            const p = mkMesh(new THREE.CylinderGeometry(0.024, 0.028, 0.026, 12), '#f43f5e', 0.35);
            p.position.set(i * 0.05, 0.01, -0.14 + Math.abs(i) * 0.036);
            g.add(p);
          }
          // Fungiform papillae dotted anteriorly
          const dots: [number, number][] = [
            [-0.12, 0.06], [0.12, 0.06], [-0.08, 0.16], [0.08, 0.16],
            [0, 0.24], [-0.05, 0.22], [0.05, 0.22], [0, 0.08], [-0.14, 0.12], [0.14, 0.12]
          ];
          dots.forEach(([x, z]) => {
            const d = mkMesh(new THREE.SphereGeometry(0.018, 10, 8), '#fda4af', 0.32);
            d.position.set(x, 0.02, z);
            g.add(d);
          });
          return g;
        }
      },
      {
        id: 'parotid',
        label: 'Ohrspeicheldrüse (Parotis)',
        latin: 'Glandula parotidea & Ductus parotideus',
        color: '#eab308',
        assembledPos: [-0.40, 0.14, -0.14],
        explodedOffset: [-0.62, 0.24, -0.12],
        desc: {
          grundschule: 'Die größte Speicheldrüse sitzt vor dem Ohr und liefert dünnflüssigen Speichel beim Kauen.',
          matura: 'Rein seröse Speicheldrüse; produziert α-Amylase zur frühen Stärkespaltung im Mund.',
          uni: 'Seröse Azini, durchzogen vom Plexus parotideus (N. VII); Mündung am Stenon-Gang gegenüber 2. oberem Molar.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const gland = mkMesh(createOrganicSphere(0.11, [0.65, 1.25, 0.95], 18, 14, 0.06, 7), '#eab308', 0.48);
            gland.position.set(s * 0.40, 0, 0);
            g.add(gland);
            const duct = new THREE.CatmullRomCurve3([
              new THREE.Vector3(s * 0.36, 0.02, 0.06),
              new THREE.Vector3(s * 0.28, 0.0, 0.24)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(duct, 10, 0.013, 0.011, 8), '#fde047', 0.38));
          });
          return g;
        }
      },
      {
        id: 'submandibular-sublingual',
        label: 'Unterkiefer- & Unterzungendrüse',
        latin: 'Gl. submandibularis & Gl. sublingualis',
        color: '#f59e0b',
        assembledPos: [0, -0.22, 0.02],
        explodedOffset: [0, -0.46, 0.14],
        desc: {
          grundschule: 'Zwei fleißige Speicheldrüsen unter Zunge und Kiefer halten deinen Mund rund um die Uhr feucht.',
          matura: 'Liefern rund 70 % des täglichen Ruhespeichels (~1–1,5 L/Tag) mit schleimigem Mucin.',
          uni: 'Seromuköse (Gl. submandibularis, Wharton-Gang) und mukoseröse Drüse (Gl. sublingualis) unter der Zunge.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const submand = mkMesh(createOrganicSphere(0.085, [0.9, 0.72, 1.1], 16, 12, 0.06, 7), '#f59e0b', 0.48);
            submand.position.set(s * 0.24, -0.05, -0.06);
            g.add(submand);
            const subling = mkMesh(createOrganicSphere(0.062, [0.75, 0.62, 1.35], 16, 12, 0.05, 7), '#fbbf24', 0.46);
            subling.position.set(s * 0.13, 0.03, 0.14);
            g.add(subling);
          });
          return g;
        }
      },
      {
        id: 'jaw-teeth',
        label: 'Kiefer & Zahnbogen',
        latin: 'Mandibula, Maxilla & Dentes',
        color: '#f8fafc',
        assembledPos: [0, -0.06, 0.06],
        explodedOffset: [0, -0.18, -0.34],
        desc: {
          grundschule: 'Schneidezähne beißen ab, Eckzähne halten fest und Backenzähne mahlen das Essen klein.',
          matura: '32 bleibende Zähne mit extrem hartem Zahnschmelz zerkleinern Nahrung mechanisch für die Enzyme.',
          uni: 'Dentes incisivi, canini, praemolares & molares im Parodontium (Gomphosis) des Ober- und Unterkiefers.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Sculpted U-shaped mandible bone arch
          const archPts: THREE.Vector3[] = [];
          for (let i = 0; i <= 18; i++) {
            const t = (i / 18) * Math.PI - Math.PI / 2;
            archPts.push(new THREE.Vector3(Math.sin(t) * 0.34, -0.08, Math.cos(t) * 0.38 - 0.06));
          }
          g.add(mkMesh(createTaperedTubeGeometry(new THREE.CatmullRomCurve3(archPts), 24, 0.048, 0.048, 12), '#e6dcc6', 0.46));
          // Individual enamel teeth along the dental arch
          for (let i = 1; i <= 14; i++) {
            const t = (i / 15) * Math.PI - Math.PI / 2;
            const x = Math.sin(t) * 0.32;
            const z = Math.cos(t) * 0.36 - 0.06;
            const isMolar = Math.abs(t) > 0.72;
            const tooth = mkMesh(
              new THREE.BoxGeometry(isMolar ? 0.052 : 0.038, 0.062, isMolar ? 0.056 : 0.032),
              '#f8fafc',
              0.12,
              { clearcoat: 0.92 }
            );
            tooth.position.set(x, -0.01, z);
            tooth.rotation.y = t;
            g.add(tooth);
          }
          return g;
        }
      }
    ]
  };
}
