import * as THREE from 'three';
import {
  type AssemblySpec,
  createOrganicSphere,
  createTaperedTubeGeometry,
  mkMesh
} from './cadHelpers';

/** Dedicated realistic multi-part 3D Heart Assembly (NO neck or hip arteries!) */
export function buildHeartAssembly(scope: 'organ' | 'system' = 'organ', organId?: string): AssemblySpec {
  if (scope === 'system' || (organId && ['arterien', 'venen', 'kapillaren'].includes(organId) && scope === 'organ')) {
    const isVesselFocus = organId && ['arterien', 'venen', 'kapillaren'].includes(organId);
    return {
      title: isVesselFocus ? 'Blutgefäße & Kreislauf — 3D-CAD-Explosion' : 'Herz-Kreislauf-System — 3D-Explosion',
      subtitle: {
        grundschule: 'Sieh dir Herz, rote Schlagadern, feine Kapillaren und blaue Venen im Kreislauf an!',
        matura: 'Doppelter Kreislauf: Herzpumpe, Lungenkreislauf, Arterien, Kapillarnetz, Venen & Gefäßwand',
        uni: 'Systema cardiovasculare: Hoch-/Niederdrucksystem, Mikrozirkulation & Tunica intima/media/adventitia'
      },
      cameraPos: [1.15, 0.45, 2.55],
      parts: [
        {
          id: 'heart-pump',
          label: 'Herz (Zentrale Doppelpumpe)',
          latin: 'Cor',
          color: '#b91c1c',
          assembledPos: [0, 0.08, 0.04],
          explodedOffset: [0, 0.14, 0.34],
          desc: {
            grundschule: 'Pumpt sauerstoffarmes Blut in die Lunge und sauerstoffreiches Blut in den ganzen Körper!',
            matura: 'Trennt Lungen- und Körperkreislauf strikt in rechtes und linkes Herz.',
            uni: 'Herzzeitvolumen ~5 L/min in Ruhe (bis >25 L/min unter Belastung).'
          },
          buildObject: () => {
            const g = new THREE.Group();
            const lv = mkMesh(createOrganicSphere(0.20, [0.88, 1.18, 0.85]), '#991b1b', 0.3, { clearcoat: 0.45 });
            lv.position.set(0.08, -0.05, 0);
            lv.rotation.z = 0.25;
            g.add(lv);
            const rv = mkMesh(createOrganicSphere(0.17, [0.85, 1.05, 0.85]), '#1d4ed8', 0.32, { clearcoat: 0.4 });
            rv.position.set(-0.08, -0.03, 0.04);
            g.add(rv);
            const arch = new THREE.CatmullRomCurve3([
              new THREE.Vector3(0.02, 0.12, 0),
              new THREE.Vector3(0.0, 0.30, 0),
              new THREE.Vector3(0.14, 0.26, -0.05)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(arch, 16, 0.055, 0.048, 12), '#ef4444', 0.26, { clearcoat: 0.5 }));
            return g;
          }
        },
        {
          id: 'pulm-loop',
          label: 'Lungenkreislauf (Kleiner Kreislauf)',
          latin: 'Circulatio pulmonalis',
          color: '#60a5fa',
          assembledPos: [0, 0.48, -0.02],
          explodedOffset: [0, 0.46, -0.08],
          desc: {
            grundschule: 'Hier holt das Blut frischen Sauerstoff aus der Lunge ab und gibt CO₂ ab.',
            matura: 'Niederdrucksystem (~25/10 mmHg): vom rechten Ventrikel zur Lunge und über Lungenvenen links zurück.',
            uni: 'Geringer Gefäßwiderstand (PVR); Euler-Liljestrand-Reflex reguliert Perfusion/Ventilation.'
          },
          buildObject: () => {
            const g = new THREE.Group();
            const loop = new THREE.CatmullRomCurve3([
              new THREE.Vector3(-0.12, -0.14, 0.04),
              new THREE.Vector3(-0.34, 0.06, 0),
              new THREE.Vector3(0, 0.20, 0),
              new THREE.Vector3(0.34, 0.06, 0),
              new THREE.Vector3(0.12, -0.14, 0)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(loop, 36, 0.036, 0.036, 12), '#60a5fa', 0.3, { clearcoat: 0.4 }));
            [-0.32, 0.32].forEach((x) => {
              const bed = mkMesh(createOrganicSphere(0.12, [0.85, 1.05, 0.72]), '#f472b6', 0.52, { transparent: true, opacity: 0.78 });
              bed.position.set(x, 0.05, 0);
              g.add(bed);
            });
            return g;
          }
        },
        {
          id: 'artery-wall',
          label: 'Arterie (Hochdruck-Gefäßwand)',
          latin: 'Arteria (Intima, Media, Adventitia)',
          color: '#ef4444',
          assembledPos: [0.46, -0.10, 0],
          explodedOffset: [0.46, -0.06, 0.14],
          desc: {
            grundschule: 'Kräftige, elastische Leitungen mit dicker Muskelschicht tragen frisches Blut vom Herzen weg.',
            matura: 'Dicke Tunica media aus glatter Muskulatur und elastischen Fasern hält 120/80 mmHg stand (Windkessel).',
            uni: 'Dreischichtige Wand: Endothel (Intima), Lamina elastica interna, kräftige Media & Adventitia mit Vasa vasorum.'
          },
          buildObject: () => {
            const g = new THREE.Group();
            // Concentric cutaway vessel wall layers!
            g.add(mkMesh(new THREE.CylinderGeometry(0.12, 0.12, 0.52, 22, 1, true, 0, Math.PI * 1.45), '#fca5a5', 0.45));
            g.add(mkMesh(new THREE.CylinderGeometry(0.095, 0.095, 0.56, 22, 1, true, 0, Math.PI * 1.65), '#dc2626', 0.34, { clearcoat: 0.35 }));
            g.add(mkMesh(new THREE.CylinderGeometry(0.062, 0.062, 0.60, 20, 1, true), '#991b1b', 0.25, { clearcoat: 0.5 }));
            return g;
          }
        },
        {
          id: 'capillary-bed',
          label: 'Kapillarbett (Mikrozirkulation)',
          latin: 'Rete capillare',
          color: '#a855f7',
          assembledPos: [0, -0.52, 0.02],
          explodedOffset: [0, -0.46, 0.20],
          desc: {
            grundschule: 'Haarfeine Austausch-Röhrchen, in denen Sauerstoff und Nährstoffe direkt zu den Zellen wechseln!',
            matura: 'Nur eine einzige Endothelschicht dick (~5–10 µm): optimal für Diffusion von O₂, CO₂ und Glukose.',
            uni: 'Kontinuierliche, fenestrierte & diskontinuierliche Kapillaren; Starling-Gleichgewicht von Filtration/Reabsorption.'
          },
          buildObject: () => {
            const g = new THREE.Group();
            const offsets = [-0.10, -0.05, 0, 0.05, 0.10];
            offsets.forEach((y, idx) => {
              const c = new THREE.CatmullRomCurve3([
                new THREE.Vector3(0.36, 0, 0),
                new THREE.Vector3(0.16, y * 1.4, (idx % 2 === 0 ? 1 : -1) * 0.05),
                new THREE.Vector3(0, y * 1.6, 0),
                new THREE.Vector3(-0.16, y * 1.4, (idx % 2 === 0 ? -1 : 1) * 0.05),
                new THREE.Vector3(-0.36, 0, 0)
              ]);
              const col = idx < 2 ? '#ef4444' : idx === 2 ? '#a855f7' : '#3b82f6';
              g.add(mkMesh(createTaperedTubeGeometry(c, 22, 0.014, 0.014, 8), col, 0.32));
            });
            return g;
          }
        },
        {
          id: 'vein-valves',
          label: 'Vene mit Venenklappen',
          latin: 'Vena & Valvulae venosae',
          color: '#2563eb',
          assembledPos: [-0.46, -0.10, 0],
          explodedOffset: [-0.46, -0.06, 0.14],
          desc: {
            grundschule: 'Sammeln das Blut zurück zum Herzen. Eingebaute Klappen verhindern, dass es zurücksackt!',
            matura: 'Dünnere Muskelwand als Arterien, dafür Taschenklappen und Muskelpumpe für den venösen Rückstrom.',
            uni: 'Kapazitätsgefäße (~65–70 % des Blutvolumens); Endothelduplikaturen als Segelklappen.'
          },
          buildObject: () => {
            const g = new THREE.Group();
            g.add(mkMesh(new THREE.CylinderGeometry(0.125, 0.125, 0.56, 22, 1, true, 0, Math.PI * 1.45), '#2563eb', 0.34, { clearcoat: 0.35 }));
            // Venous valve leaflets inside!
            [-0.12, 0.12].forEach((y) => {
              [-1, 1].forEach((s) => {
                const flap = mkMesh(new THREE.SphereGeometry(0.065, 12, 10, 0, Math.PI), '#93c5fd', 0.3);
                flap.scale.set(0.65, 1.2, 0.4);
                flap.position.set(s * 0.04, y, 0);
                flap.rotation.z = s * -0.45;
                g.add(flap);
              });
            });
            return g;
          }
        }
      ]
    };
  }

  return {
    title: 'Herz — 3D-CAD-Explosionsmodell',
    subtitle: {
      grundschule: 'Zerlege dein Herz in alle 4 Kammern, 4 Klappen, Herzkranzgefäße, Aortenbogen & Lungenarterie!',
      matura: '4 Herzkammern, Septum, Klappenebene, Koronararterien, Aortenbogen & Truncus pulmonalis',
      uni: 'Cor: Atria, Ventriculi, Septum, Valvae cordis, Aa. coronariae & proximale Ausstrombahnen'
    },
    cameraPos: [1.18, 0.38, 2.38],
    parts: [
      {
        id: 'aorta-arch',
        label: 'Aortenbogen (proximal)',
        latin: 'Arcus aortae (mit 3 Abgangsstümpfen)',
        color: '#ef4444',
        assembledPos: [0.02, 0.36, -0.02],
        explodedOffset: [0.04, 0.44, -0.06],
        desc: {
          grundschule: 'Die große Hauptschlagader macht oben am Herzen einen Bogen und verteilt frisches Blut.',
          matura: 'Aorta ascendens und kompakter Aortenbogen mit den 3 Abgängen für Kopf und Arme (Windkessel).',
          uni: 'Bulbus aortae (Sinus Valsalvae), Arcus aortae mit Truncus brachiocephalicus, A. carotis comm. sin. & A. subclavia sin.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const arch = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.04, -0.18, 0.02),
            new THREE.Vector3(-0.02, 0.08, 0.02),
            new THREE.Vector3(0.10, 0.18, -0.04),
            new THREE.Vector3(0.22, 0.06, -0.10),
            new THREE.Vector3(0.18, -0.22, -0.14)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(arch, 28, 0.082, 0.072, 16), '#ef4444', 0.26, { clearcoat: 0.5 }));
          // 3 short anatomical proximal branch stubs (NO long neck/hip vessels!)
          [
            [-0.02, 0.16, 0.01, -0.12],
            [0.06, 0.19, -0.02, 0.0],
            [0.14, 0.17, -0.05, 0.14]
          ].forEach(([x, y, z, rz]) => {
            const stub = mkMesh(new THREE.CylinderGeometry(0.024, 0.028, 0.12, 12), '#ef4444', 0.28, { clearcoat: 0.45 });
            stub.position.set(x, y + 0.04, z);
            stub.rotation.z = rz;
            g.add(stub);
          });
          return g;
        }
      },
      {
        id: 'pulmonary-trunk',
        label: 'Lungenarterie (Truncus pulmonalis)',
        latin: 'Truncus pulmonalis & Bifurcatio',
        color: '#3b82f6',
        assembledPos: [-0.04, 0.26, 0.10],
        explodedOffset: [-0.28, 0.36, 0.26],
        desc: {
          grundschule: 'Führt sauerstoffarmes Blut aus der rechten Herzkammer direkt in beide Lungenflügel.',
          matura: 'Teilt sich an der Bifurkation in linke und rechte Lungenarterie (Niederdrucksystem).',
          uni: 'Entspringt aus dem Conus arteriosus des rechten Ventrikels; Teilung in Aa. pulmonales dextra & sinistra.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const trunk = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.04, -0.18, 0.06),
            new THREE.Vector3(0.01, 0.02, 0.02),
            new THREE.Vector3(0.06, 0.12, -0.03)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(trunk, 16, 0.068, 0.064, 14), '#3b82f6', 0.28, { clearcoat: 0.45 }));
          const brL = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.05, 0.11, -0.03),
            new THREE.Vector3(0.26, 0.11, -0.06)
          ]);
          const brR = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.05, 0.11, -0.03),
            new THREE.Vector3(-0.24, 0.08, -0.08)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(brL, 12, 0.048, 0.042, 12), '#2563eb', 0.3));
          g.add(mkMesh(createTaperedTubeGeometry(brR, 12, 0.048, 0.042, 12), '#2563eb', 0.3));
          return g;
        }
      },
      {
        id: 'coronary-arteries',
        label: 'Herzkranzgefäße (Koronararterien)',
        latin: 'Aa. coronariae dextra & sinistra (LAD/RCX)',
        color: '#f43f5e',
        assembledPos: [0, -0.10, 0.16],
        explodedOffset: [0, -0.04, 0.56],
        desc: {
          grundschule: 'Feine Blutleitungen wie eine Krone auf dem Herzmuskel – sie versorgen das Herz selbst mit Energie!',
          matura: 'Linke (RIVA/LAD & RCX) und rechte Koronararterie entspringen direkt oberhalb der Aortenklappe.',
          uni: 'Funktionelle Endarterien mit Füllung überwiegend in der Diastole (A. coronaria sin. & dex.).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // LAD descending anterior interventricular sulcus
          const lad = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.04, 0.16, 0.02),
            new THREE.Vector3(0.03, 0.02, 0.08),
            new THREE.Vector3(0.06, -0.16, 0.06),
            new THREE.Vector3(0.14, -0.32, 0.0)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(lad, 24, 0.020, 0.008, 10), '#fb7185', 0.26, { clearcoat: 0.5 }));
          // Diagonal branch
          const diag = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.03, 0.0, 0.08),
            new THREE.Vector3(0.18, -0.10, 0.04),
            new THREE.Vector3(0.24, -0.22, -0.04)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(diag, 14, 0.014, 0.006, 8), '#f43f5e', 0.28));
          // RCX wrapping left border
          const rcx = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.04, 0.16, 0.02),
            new THREE.Vector3(0.22, 0.10, 0.0),
            new THREE.Vector3(0.30, -0.04, -0.14)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(rcx, 16, 0.017, 0.008, 8), '#f43f5e', 0.28));
          // RCA wrapping right coronary sulcus
          const rca = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.04, 0.16, 0.02),
            new THREE.Vector3(-0.22, 0.06, 0.04),
            new THREE.Vector3(-0.26, -0.12, -0.04),
            new THREE.Vector3(-0.14, -0.24, -0.14)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(rca, 20, 0.018, 0.008, 10), '#ef4444', 0.28));
          return g;
        }
      },
      {
        id: 'ra',
        label: 'Rechter Vorhof & Hohlvenen-Mündung',
        latin: 'Atrium dextrum & Vv. cavae (proximal)',
        color: '#2563eb',
        assembledPos: [-0.24, 0.12, 0.0],
        explodedOffset: [-0.46, 0.18, 0.04],
        desc: {
          grundschule: 'Sammelt das verbrauchte Blut aus dem ganzen Körper und gibt den Takt mit dem Sinusknoten vor.',
          matura: 'Hier münden obere und untere Hohlvene; der Sinusknoten erzeugt ~60–80 elektrische Impulse pro Minute.',
          uni: 'Mm. pectinati, Crista terminalis, Fossa ovalis, Sinusknoten (Keith-Flack) und ANP-Sekretion.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          g.add(mkMesh(createOrganicSphere(0.18, [0.95, 1.05, 0.92]), '#2563eb', 0.34, { clearcoat: 0.35 }));
          // Short proximal SVC & IVC stubs
          const svc = mkMesh(new THREE.CylinderGeometry(0.055, 0.062, 0.20, 14), '#1d4ed8', 0.32, { clearcoat: 0.4 });
          svc.position.set(-0.02, 0.22, -0.02);
          g.add(svc);
          const ivc = mkMesh(new THREE.CylinderGeometry(0.062, 0.065, 0.14, 14), '#1e40af', 0.32);
          ivc.position.set(-0.02, -0.18, -0.06);
          g.add(ivc);
          return g;
        }
      },
      {
        id: 'la',
        label: 'Linker Vorhof & 4 Lungenvenen',
        latin: 'Atrium sinistrum & Vv. pulmonales',
        color: '#dc2626',
        assembledPos: [0.22, 0.12, -0.06],
        explodedOffset: [0.46, 0.18, -0.08],
        desc: {
          grundschule: 'Empfängt frisch mit Sauerstoff beladenes Blut aus beiden Lungenflügeln.',
          matura: 'Vier Lungenvenen münden direkt in den linken Vorhof und leiten Blut über die Mitralklappe weiter.',
          uni: 'Bildet die dorsale Herzbasis vor dem Ösophagus; glattwandiges Atrium mit kleinem Auricula sinistra.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          g.add(mkMesh(createOrganicSphere(0.175, [1.05, 0.96, 0.9]), '#dc2626', 0.34, { clearcoat: 0.35 }));
          // 4 pulmonary vein stubs
          [
            [0.18, 0.06, -0.03],
            [0.18, -0.04, -0.03],
            [-0.16, 0.05, -0.08],
            [-0.16, -0.05, -0.08]
          ].forEach(([x, y, z]) => {
            const pv = mkMesh(new THREE.CylinderGeometry(0.026, 0.028, 0.12, 10), '#ef4444', 0.3);
            pv.rotation.z = Math.PI / 2;
            pv.position.set(x, y, z);
            g.add(pv);
          });
          return g;
        }
      },
      {
        id: 'valves',
        label: 'Alle 4 Herzklappen (Klappenebene)',
        latin: 'Valvae tricuspidalis, pulmonalis, mitralis & aortae',
        color: '#facc15',
        assembledPos: [0, -0.01, 0.02],
        explodedOffset: [0, 0.0, 0.44],
        desc: {
          grundschule: 'Vier präzise Einbahn-Ventile sorgen dafür, dass das Blut niemals rückwärts fließt!',
          matura: 'Zwei Segelklappen (Trikuspidal- & Mitralklappe) und zwei Taschenklappen (Pulmonal- & Aortenklappe).',
          uni: 'Kollagenes Herzskelett (Anuli fibrosi + Trigona fibrosa) trennt Vorhof- und Kammermyokard elektrisch.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const specs: [number, number, number, number, string][] = [
            [-0.13, -0.02, 0.0, 0.068, '#facc15'], // Tricuspid
            [0.13, -0.02, -0.02, 0.064, '#fbbf24'], // Mitral
            [-0.05, 0.07, 0.06, 0.054, '#fde047'], // Pulmonary
            [0.05, 0.06, 0.01, 0.056, '#f59e0b']   // Aortic
          ];
          specs.forEach(([x, y, z, r, col]) => {
            const vg = new THREE.Group();
            vg.position.set(x, y, z);
            const ring = mkMesh(new THREE.TorusGeometry(r, 0.014, 10, 24), col, 0.32);
            ring.rotation.x = Math.PI / 2;
            vg.add(ring);
            // Valve cusps inside ring
            const cusp = mkMesh(new THREE.ConeGeometry(r * 0.85, 0.045, 3, 1, true), '#fef08a', 0.35, {
              transparent: true,
              opacity: 0.85
            });
            cusp.rotation.x = Math.PI;
            cusp.position.y = -0.018;
            vg.add(cusp);
            g.add(vg);
          });
          return g;
        }
      },
      {
        id: 'rv',
        label: 'Rechte Herzkammer',
        latin: 'Ventriculus dexter',
        color: '#1d4ed8',
        assembledPos: [-0.15, -0.22, 0.05],
        explodedOffset: [-0.42, -0.28, 0.12],
        desc: {
          grundschule: 'Pumpt das sauerstoffarme Blut sanft in die nahegelegene Lunge.',
          matura: 'Halbmondförmiger Querschnitt und dünnere Muskelwand (~3–4 mm) für den Lungenkreislauf.',
          uni: 'Trabeculae carneae, Crista supraventricularis & Moderatorband (Trabecula septomarginalis).'
        },
        buildObject: () => {
          const m = mkMesh(createOrganicSphere(0.21, [0.88, 1.18, 0.86]), '#1d4ed8', 0.34, { clearcoat: 0.38 });
          m.rotation.z = -0.18;
          return m;
        }
      },
      {
        id: 'lv',
        label: 'Linke Herzkammer (Starkes Myokard)',
        latin: 'Ventriculus sinister & Apex cordis',
        color: '#991b1b',
        assembledPos: [0.16, -0.24, 0.0],
        explodedOffset: [0.42, -0.28, 0.06],
        desc: {
          grundschule: 'Die kräftigste Kammer bildet die Herzspitze und pumpt Blut bis in Kopf und Zehen!',
          matura: 'Rund 3× dickere Muskelwand (10–14 mm) als rechts, um ~120 mmHg Systemdruck aufzubauen.',
          uni: 'Konzentrische Muskelarchitektur mit zwei kräftigen Papillarmuskeln, Sehnenfäden und Ejektionsfraktion 55–70 %.'
        },
        buildObject: () => {
          const m = mkMesh(createOrganicSphere(0.24, [0.92, 1.28, 0.94]), '#991b1b', 0.3, { clearcoat: 0.45 });
          m.rotation.z = 0.24;
          return m;
        }
      },
      {
        id: 'septum',
        label: 'Herzscheidewand (Septum)',
        latin: 'Septum interventriculare',
        color: '#7f1d1d',
        assembledPos: [0, -0.22, 0.01],
        explodedOffset: [0, -0.52, -0.02],
        desc: {
          grundschule: 'Die feste Trennwand verhindert, dass sich frisches und verbrauchtes Blut vermischen.',
          matura: 'In ihrem Inneren verlaufen die schnellen elektrischen Leitungsbahnen (Tawara-Schenkel).',
          uni: 'Pars muscularis (90 %) & Pars membranacea; enthält His-Bündel-Teilung in rechten/linken Schenkel.'
        },
        buildObject: () => {
          const m = mkMesh(createOrganicSphere(0.20, [0.22, 1.15, 0.88]), '#7f1d1d', 0.42);
          m.rotation.z = 0.14;
          return m;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Lungs Assembly (TRUE 3-lobe right & 2-lobe left lung parenchyma + pleura!) */
export function buildLungsAssembly(organId?: string): AssemblySpec {
  const titleMap: Record<string, string> = {
    kehlkopf: 'Kehlkopf & Atemweg — 3D-CAD-Explosion',
    luftroehre: 'Luftröhre & Bronchialbaum — 3D-CAD-Explosion',
    zwerchfell: 'Zwerchfell & Atemmechanik — 3D-CAD-Explosion'
  };
  return {
    title: (organId && titleMap[organId]) || 'Lunge — 3D-CAD-Explosionsmodell',
    subtitle: {
      grundschule: 'Schau auf alle 5 echten Lungenlappen, die Luftröhre mit Knorpelringen, den Bronchialbaum & das Zwerchfell!',
      matura: 'Kehlkopf, Trachea, Bronchialbaum, rechter 3-lappiger & linker 2-lappiger Flügel, Pleura & Zwerchfell',
      uni: 'Systema respiratorium: Larynx, Cartilagines tracheales, Arbor bronchialis, Pulmo dex./sin. & Pleura'
    },
    cameraPos: [0.65, 0.25, 2.48],
    parts: [
      {
        id: 'larynx',
        label: 'Kehlkopf (Larynx)',
        latin: 'Larynx (Cartilago thyroidea & cricoidea)',
        color: '#93c5fd',
        assembledPos: [0, 0.56, 0.02],
        explodedOffset: [0, 0.42, 0.06],
        desc: {
          grundschule: 'Deine kleine Musik-Box im Hals: Stimmbänder schwingen im Luftstrom und erzeugen deine Stimme!',
          matura: 'Knorpelgerüst aus Schildknorpel, Ringknorpel und Stellknorpeln schützt die Stimmlippen.',
          uni: 'Stimmgebung (Phonation) & Aspirationsschutz; Innervation durch N. laryngeus superior & recurrens (N. X).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Thyroid cartilage shield
          const shield = mkMesh(new THREE.CylinderGeometry(0.095, 0.082, 0.13, 18), '#93c5fd', 0.34, { clearcoat: 0.3 });
          shield.scale.set(1.05, 1.0, 0.85);
          g.add(shield);
          // Cricoid cartilage ring below
          const cricoid = mkMesh(new THREE.TorusGeometry(0.078, 0.02, 10, 22), '#bfdbfe', 0.35);
          cricoid.rotation.x = Math.PI / 2;
          cricoid.position.y = -0.09;
          g.add(cricoid);
          // Epiglottis leaf above
          const epi = mkMesh(createOrganicSphere(0.055, [0.75, 1.35, 0.22]), '#60a5fa', 0.32);
          epi.position.set(0, 0.11, -0.02);
          epi.rotation.x = -0.35;
          g.add(epi);
          return g;
        }
      },
      {
        id: 'trachea',
        label: 'Luftröhre mit Knorpelspangen',
        latin: 'Trachea & Cartilagines tracheales',
        color: '#cbd5e1',
        assembledPos: [0, 0.26, 0],
        explodedOffset: [0, 0.18, 0.28],
        desc: {
          grundschule: 'Eine elastische Röhre mit hufeisenförmigen Spangen, damit sie beim Einatmen niemals zuklappt!',
          matura: '16–20 hyaline C-Knorpelspangen halten die ~11 cm lange Luftröhre dauerhaft offen; Flimmerhärchen reinigen sie.',
          uni: 'Paries membranaceus dorsal (M. trachealis) zum Ösophagus; respiratorisches mehrreihiges Flimmerepithel.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          g.add(mkMesh(new THREE.CylinderGeometry(0.068, 0.068, 0.42, 18), '#e2e8f0', 0.44));
          for (let i = 0; i < 10; i++) {
            const ring = mkMesh(new THREE.TorusGeometry(0.071, 0.011, 8, 22, Math.PI * 1.55), '#94a3b8', 0.32);
            ring.rotation.x = Math.PI / 2;
            ring.rotation.z = -Math.PI * 0.28;
            ring.position.y = 0.18 - i * 0.04;
            g.add(ring);
          }
          return g;
        }
      },
      {
        id: 'bronchial-tree',
        label: 'Bronchialbaum',
        latin: 'Arbor bronchialis (Haupt- & Lappenbronchien)',
        color: '#2dd4bf',
        assembledPos: [0, 0.0, 0],
        explodedOffset: [0, 0.0, 0.42],
        desc: {
          grundschule: 'Verzweigt sich wie ein umgedrehter Baum in tausende feine Luft-Äste tief in beiden Lungen!',
          matura: 'Teilung an der Carina (Th4/5) in rechten (steileren) und linken Hauptbronchus bis zu den Bronchiolen.',
          uni: '23 Teilungsgenerationen: konduktive Zone (0–16) und respiratorische Zone mit Alveolen (17–23).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const branches: [THREE.Vector3[], number, number][] = [
            // Right main & lobar bronchi (viewer left = anatomical right)
            [[new THREE.Vector3(0, 0.06, 0), new THREE.Vector3(-0.18, -0.06, 0), new THREE.Vector3(-0.34, -0.18, 0.02)], 0.044, 0.022],
            [[new THREE.Vector3(-0.18, -0.06, 0), new THREE.Vector3(-0.34, 0.10, 0.02)], 0.028, 0.014],
            [[new THREE.Vector3(-0.24, -0.10, 0.01), new THREE.Vector3(-0.42, -0.06, 0.06)], 0.024, 0.012],
            [[new THREE.Vector3(-0.28, -0.14, 0.01), new THREE.Vector3(-0.38, -0.34, -0.02)], 0.026, 0.012],
            // Left main & lobar bronchi (viewer right = anatomical left)
            [[new THREE.Vector3(0, 0.06, 0), new THREE.Vector3(0.20, -0.05, 0), new THREE.Vector3(0.36, -0.16, 0.02)], 0.042, 0.020],
            [[new THREE.Vector3(0.20, -0.05, 0), new THREE.Vector3(0.36, 0.12, 0.02)], 0.028, 0.014],
            [[new THREE.Vector3(0.28, -0.11, 0.01), new THREE.Vector3(0.40, -0.32, -0.02)], 0.026, 0.012]
          ];
          branches.forEach(([pts, r0, r1]) => {
            g.add(mkMesh(createTaperedTubeGeometry(new THREE.CatmullRomCurve3(pts), 16, r0, r1, 10), '#2dd4bf', 0.34, { clearcoat: 0.25 }));
          });
          return g;
        }
      },
      {
        id: 'lung-right',
        label: 'Rechter Lungenflügel (3 Lappen)',
        latin: 'Pulmo dexter (Lobus sup., med., inf.)',
        color: '#e59094',
        assembledPos: [-0.34, -0.06, -0.02],
        explodedOffset: [-0.52, 0.02, -0.02],
        desc: {
          grundschule: 'Der größere rechte Lungenflügel hat 3 klar getrennte Lappen wie weiche Luftschwämme!',
          matura: 'Ober-, Mittel- und Unterlappen getrennt durch Fissura obliqua und Fissura horizontalis (10 Segmente).',
          uni: 'Pulmo dexter (~55 % der Atemkapazität), 10 bronchopulmonale Segmente, ~150–200 Mio. Alveolen pro Flügel.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Superior lobe (apical cone-dome)
          const sup = mkMesh(createOrganicSphere(0.19, [0.88, 1.12, 0.92], 24, 16, 0.02), '#ea9a9e', 0.48, { clearcoat: 0.18 });
          sup.position.set(0.02, 0.22, -0.01);
          g.add(sup);
          // Middle lobe (anterior-inferior wedge)
          const mid = mkMesh(createOrganicSphere(0.17, [0.95, 0.72, 0.90], 24, 16, 0.02), '#df8488', 0.48, { clearcoat: 0.18 });
          mid.position.set(-0.02, -0.02, 0.05);
          g.add(mid);
          // Inferior lobe (large basal-posterior lobe)
          const inf = mkMesh(createOrganicSphere(0.22, [0.98, 0.92, 0.95], 24, 16, 0.02), '#d47479', 0.50, { clearcoat: 0.18 });
          inf.position.set(-0.04, -0.22, -0.04);
          g.add(inf);
          return g;
        }
      },
      {
        id: 'lung-left',
        label: 'Linker Lungenflügel (2 Lappen)',
        latin: 'Pulmo sinister (Lobus sup., inf. & Incisura cardiaca)',
        color: '#d97a80',
        assembledPos: [0.34, -0.06, -0.02],
        explodedOffset: [0.52, 0.02, -0.02],
        desc: {
          grundschule: 'Hat 2 Lappen und eine kleine Einbuchtung, damit dein Herz gemütlich Platz hat!',
          matura: 'Ober- und Unterlappen getrennt durch die Fissura obliqua; medial liegt die Herzeinbuchtung (Incisura cardiaca).',
          uni: 'Pulmo sinister mit Lingula pulmonis sinistri und 8–9 funktionellen bronchopulmonalen Segmenten.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // Superior lobe with cardiac notch carving
          const sup = mkMesh(createOrganicSphere(0.20, [0.85, 1.24, 0.90], 24, 16, 0.02), '#e38d92', 0.48, { clearcoat: 0.18 });
          sup.position.set(0.02, 0.16, 0.02);
          g.add(sup);
          // Inferior lobe
          const inf = mkMesh(createOrganicSphere(0.21, [0.92, 1.02, 0.94], 24, 16, 0.02), '#cf6f75', 0.50, { clearcoat: 0.18 });
          inf.position.set(0.04, -0.18, -0.04);
          g.add(inf);
          return g;
        }
      },
      {
        id: 'pleura',
        label: 'Brust- & Lungenfell (Pleura)',
        latin: 'Pleura visceralis & parietalis',
        color: '#7dd3fc',
        assembledPos: [-0.34, -0.06, -0.02],
        explodedOffset: [-0.82, 0.12, 0.18],
        desc: {
          grundschule: 'Zwei hauchdünne, feuchte Gleithäute sorgen dafür, dass die Lunge beim Atmen am Brustkorb haftet!',
          matura: 'Der Unterdruck im Pleuraspalt (−4 bis −8 cmH₂O) hält die Lunge entfaltet und ermöglicht reibungsfreies Gleiten.',
          uni: 'Seröse Doppelmembran mit Mesothel und ~5–15 mL Pleuraflüssigkeit; Recessus costodiaphragmaticus.'
        },
        buildObject: () => {
          const m = mkMesh(
            new THREE.SphereGeometry(0.28, 24, 18, 0, Math.PI * 1.35),
            '#7dd3fc',
            0.14,
            { transparent: true, opacity: 0.34, clearcoat: 0.85 }
          );
          m.scale.set(0.95, 1.52, 0.92);
          return m;
        }
      },
      {
        id: 'diaphragm',
        label: 'Zwerchfell',
        latin: 'Diaphragma & Centrum tendineum',
        color: '#be3a46',
        assembledPos: [0, -0.46, 0],
        explodedOffset: [0, -0.38, 0.04],
        desc: {
          grundschule: 'Dein stärkster Atemmuskel: zieht er nach unten, saugt die Lunge automatisch frische Luft ein!',
          matura: 'Doppelkuppeliger Muskel zwischen Brust- und Bauchhöhle; leistet rund 75 % der Ruheatmung.',
          uni: 'Innervation über N. phrenicus (C3–C5); 3 Durchtrittstellen (Foramen v. cavae, Hiatus oesophageus & aorticus).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const dome = mkMesh(
            new THREE.SphereGeometry(0.56, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.42),
            '#be3a46',
            0.46
          );
          dome.scale.set(1.16, 0.42, 0.72);
          g.add(dome);
          // Central white tendinous cloverleaf (Centrum tendineum)
          const tend = mkMesh(new THREE.CylinderGeometry(0.18, 0.22, 0.025, 20), '#f1ece1', 0.42);
          tend.scale.set(1.2, 1, 0.7);
          tend.position.set(0, 0.22, 0);
          g.add(tend);
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Liver & Gallbladder Assembly (Leber & Gallenblase) */
export function buildLiverAssembly(organId?: string): AssemblySpec {
  const isGall = organId === 'gallenblase';
  return {
    title: isGall ? 'Gallenblase & Gallengänge — 3D-CAD-Explosion' : 'Leber — 3D-CAD-Explosionsmodell',
    subtitle: {
      grundschule: 'Entdecke alle Leberlappen, die grüne Gallenblase, Pfortader, Leberarterie & Lebervenen!',
      matura: 'Rechter/Linker Lappen, Lobus caudatus/quadratus, Lig. falciforme, Gallenwege & Lebergefäße',
      uni: 'Hepar: 4 anatomische Lappen, Lig. falciforme, Vesica biliaris, V. portae, A. hepatica & Vv. hepaticae'
    },
    cameraPos: [0.55, 0.35, 2.32],
    parts: [
      {
        id: 'right-lobe',
        label: 'Rechter Leberlappen',
        latin: 'Lobus hepatis dexter',
        color: '#7d2f20',
        assembledPos: [-0.20, 0.06, 0],
        explodedOffset: [-0.42, 0.10, 0.04],
        desc: {
          grundschule: 'Der größte Teil der Leber liegt rechts unter deinen Rippen und arbeitet als Stoffwechsel-Kraftwerk.',
          matura: 'Umfasst die Segmente V–VIII und macht rund zwei Drittel der gesamten Lebermasse (~1,5 kg) aus.',
          uni: 'Facies diaphragmatica & visceralis; ~500.000 klassische Leberläppchen mit Sinusoide & Kupffer-Zellen.'
        },
        buildObject: () => {
          const m = mkMesh(createOrganicSphere(0.34, [1.08, 0.88, 0.78], 28, 20, 0.02), '#7d2f20', 0.30, { clearcoat: 0.45 });
          m.rotation.z = -0.18;
          return m;
        }
      },
      {
        id: 'left-lobe',
        label: 'Linker Leberlappen',
        latin: 'Lobus hepatis sinister',
        color: '#8f3828',
        assembledPos: [0.30, 0.10, 0.02],
        explodedOffset: [0.46, 0.16, 0.06],
        desc: {
          grundschule: 'Der schlankere, spitz zulaufende Lappen ragt über den Magen nach links hinüber.',
          matura: 'Durch das Sichelband (Lig. falciforme) vom rechten Lappen abgegrenzt; enthält die Segmente II und III.',
          uni: 'Dünner kranial-medialer Lappen unterhalb des Herzens; hohe Regenerationsfähigkeit der Hepatozyten.'
        },
        buildObject: () => {
          const m = mkMesh(createOrganicSphere(0.24, [1.22, 0.62, 0.65], 24, 18, 0.02), '#8f3828', 0.32, { clearcoat: 0.42 });
          m.rotation.z = 0.24;
          return m;
        }
      },
      {
        id: 'caudate-quadrate',
        label: 'Lobus caudatus & quadratus',
        latin: 'Lobus caudatus (I) & Lobus quadratus (IVb)',
        color: '#6b2318',
        assembledPos: [0.02, -0.06, -0.12],
        explodedOffset: [0.02, -0.22, -0.44],
        desc: {
          grundschule: 'Zwei kleinere Lappen auf der Rück- und Unterseite rund um die große Leberpforte.',
          matura: 'Begrenzen zusammen mit der Gallenblase und der Hohlvene das H-förmige Relief der Unterseite.',
          uni: 'Segment I (Lobus caudatus, eigener Venenabfluss in VCI) & Segment IVb (Lobus quadratus).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const caud = mkMesh(createOrganicSphere(0.11, [0.85, 1.15, 0.72]), '#6b2318', 0.34, { clearcoat: 0.35 });
          caud.position.set(0, 0.10, -0.04);
          g.add(caud);
          const quad = mkMesh(createOrganicSphere(0.11, [0.95, 0.85, 0.78]), '#7c2b1e', 0.34, { clearcoat: 0.35 });
          quad.position.set(0.04, -0.09, 0.04);
          g.add(quad);
          return g;
        }
      },
      {
        id: 'falciform',
        label: 'Sichelband & Rundes Leberband',
        latin: 'Lig. falciforme & Lig. teres hepatis',
        color: '#f1ece1',
        assembledPos: [0.08, 0.08, 0.18],
        explodedOffset: [0.10, 0.22, 0.52],
        desc: {
          grundschule: 'Ein dünnes, reißfestes Halteband befestigt die Leber vorne an Bauchwand und Zwerchfell.',
          matura: 'Trennt äußerlich rechten und linken Lappen und enthält unten die verschlossene embryonale Nabelvene.',
          uni: 'Peritonealduplikatur mit Lig. teres hepatis (obliterierte V. umbilicalis) am freien Unterrand.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const sheet = mkMesh(new THREE.BoxGeometry(0.022, 0.34, 0.22), '#f1ece1', 0.4, {
            transparent: true,
            opacity: 0.78
          });
          g.add(sheet);
          const cord = mkMesh(new THREE.CylinderGeometry(0.016, 0.014, 0.28, 10), '#e6dfd0', 0.42);
          cord.rotation.x = Math.PI / 2;
          cord.position.set(0, -0.17, 0.04);
          g.add(cord);
          return g;
        }
      },
      {
        id: 'gallbladder-ducts',
        label: 'Gallenblase & Gallengänge',
        latin: 'Vesica biliaris, Ductus cysticus & choledochus',
        color: '#22c55e',
        assembledPos: [-0.14, -0.22, 0.10],
        explodedOffset: [-0.30, -0.44, 0.32],
        desc: {
          grundschule: 'Der kleine grüne Beutel speichert Galle und spritzt sie nach fettigem Essen in den Darm!',
          matura: 'Konzentriert die in der Leber gebildete Galle bis 10-fach und entleert sie bei CCK-Signal ins Duodenum.',
          uni: 'Fundus/Corpus/Infundibulum; Ductus hepaticus dx./sin. + Ductus cysticus → Ductus choledochus (Papilla Vateri).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const sac = mkMesh(createOrganicSphere(0.095, [0.76, 1.38, 0.78]), '#1ea355', 0.24, { clearcoat: 0.58 });
          sac.rotation.z = -0.35;
          g.add(sac);
          const duct = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.03, 0.11, 0),
            new THREE.Vector3(0.11, 0.18, -0.02),
            new THREE.Vector3(0.18, 0.12, -0.04),
            new THREE.Vector3(0.18, -0.18, -0.06)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(duct, 22, 0.020, 0.018, 10), '#22c55e', 0.28));
          // Left & right hepatic ducts joining from above
          const hd = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.04, 0.28, -0.03),
            new THREE.Vector3(0.18, 0.14, -0.04),
            new THREE.Vector3(0.30, 0.26, -0.03)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(hd, 16, 0.014, 0.014, 8), '#16a34a', 0.3));
          return g;
        }
      },
      {
        id: 'portal-vein',
        label: 'Pfortader',
        latin: 'Vena portae hepatis',
        color: '#6366f1',
        assembledPos: [0.04, -0.24, -0.06],
        explodedOffset: [0.06, -0.52, -0.10],
        desc: {
          grundschule: 'Bringt alle frisch verdauten Nährstoffe direkt vom Darm zur Kontrolle in die Leber!',
          matura: 'Liefert ~75 % des gesamten Leberbluts (nährstoffreich, aber sauerstoffarm) aus Darm, Magen und Milz.',
          uni: 'Funktionelles Gefäß der Glisson-Trias; speist die Lebersinusoide für First-Pass-Metabolismus & Entgiftung.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const stem = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, -0.24, 0),
            new THREE.Vector3(0, 0.06, 0),
            new THREE.Vector3(-0.18, 0.20, 0.02)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(stem, 16, 0.044, 0.026, 12), '#6366f1', 0.3, { clearcoat: 0.4 }));
          const br = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, 0.06, 0),
            new THREE.Vector3(0.20, 0.18, 0.02)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(br, 10, 0.028, 0.020, 10), '#6366f1', 0.3));
          return g;
        }
      },
      {
        id: 'hepatic-artery',
        label: 'Leberarterie',
        latin: 'Arteria hepatica propria',
        color: '#ef4444',
        assembledPos: [0.12, -0.22, -0.02],
        explodedOffset: [0.34, -0.44, 0.10],
        desc: {
          grundschule: 'Versorgt die fleißigen Leberzellen mit frischem, sauerstoffreichem Blut.',
          matura: 'Liefert ~25 % des Blutvolumens, aber über 50 % der Sauerstoffversorgung der Leber.',
          uni: 'Ast des Truncus coeliacus; verzweigt sich in R. dexter (mit A. cystica) & R. sinister im Lig. hepatoduodenale.'
        },
        buildObject: () => {
          const c = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.06, -0.20, 0),
            new THREE.Vector3(0, 0.04, 0),
            new THREE.Vector3(-0.14, 0.18, 0)
          ]);
          return mkMesh(createTaperedTubeGeometry(c, 16, 0.024, 0.014, 10), '#ef4444', 0.28, { clearcoat: 0.45 });
        }
      },
      {
        id: 'hepatic-veins',
        label: 'Lebervenen (Abfluss)',
        latin: 'Venae hepaticae → V. cava inferior',
        color: '#2563eb',
        assembledPos: [-0.02, 0.32, -0.10],
        explodedOffset: [-0.04, 0.50, -0.18],
        desc: {
          grundschule: 'Leiten das frisch gereinigte Blut oben aus der Leber zurück Richtung Herz.',
          matura: 'Drei große Lebervenen münden direkt unter dem Zwerchfell in die untere Hohlvene.',
          uni: 'Vv. hepaticae dextra, intermedia & sinistra (verlaufen intersegmental nach Couinaud).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const ivc = mkMesh(new THREE.CylinderGeometry(0.055, 0.055, 0.28, 14), '#1d4ed8', 0.3, { clearcoat: 0.4 });
          g.add(ivc);
          [-0.18, 0.0, 0.18].forEach((x) => {
            const v = new THREE.CatmullRomCurve3([
              new THREE.Vector3(0, 0.04, 0),
              new THREE.Vector3(x, -0.12, 0.06)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(v, 10, 0.026, 0.016, 10), '#3b82f6', 0.32));
          });
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Stomach Assembly (Magen / Gaster) */
export function buildStomachAssembly(): AssemblySpec {
  return {
    title: 'Magen — 3D-CAD-Explosionsmodell',
    subtitle: {
      grundschule: 'Schau in alle Abschnitte des Magens, seine 3 kräftigen Muskelschichten und die Schleimhautfalten!',
      matura: 'Kardia, Fundus, Korpus, Antrum, Pylorus, 3 Muskelschichten & Schleimhautfalten',
      uni: 'Gaster: Abschnitte, 3-schichtige Tunica muscularis (Fibrae obliquae/circulares/longitudinales) & Plicae gastricae'
    },
    cameraPos: [0.82, 0.35, 2.38],
    parts: [
      {
        id: 'cardia',
        label: 'Mageneingang (Kardia)',
        latin: 'Pars cardiaca',
        color: '#e07a64',
        assembledPos: [-0.14, 0.40, 0],
        explodedOffset: [-0.26, 0.44, 0],
        desc: {
          grundschule: 'Das Einlass-Tor von der Speiseröhre direkt in den Magen.',
          matura: 'Übergangszone mit schützenden Schleimdrüsen gegen aufsteigende Magensäure.',
          uni: 'Übergang vom Plattenepithel zum einschichtigen hochprismatischen Oberflächenepithel (Z-Linie).'
        },
        buildObject: () => {
          const c = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.04, 0.20, 0),
            new THREE.Vector3(-0.02, 0.04, 0),
            new THREE.Vector3(0.04, -0.08, 0)
          ]);
          return mkMesh(createTaperedTubeGeometry(c, 16, 0.072, 0.11, 16), '#e07a64', 0.4, { clearcoat: 0.28 });
        }
      },
      {
        id: 'fundus',
        label: 'Magenkuppel (Fundus)',
        latin: 'Fundus gastricus',
        color: '#d46b53',
        assembledPos: [0.16, 0.36, 0],
        explodedOffset: [0.34, 0.42, -0.04],
        desc: {
          grundschule: 'Die kleine Kuppel ganz oben – hier sammelt sich geschluckte Luft als Magenblase.',
          matura: 'Speicherraum oberhalb der Kardia-Ebene; entspannt sich beim Essen (rezeptive Relaxation).',
          uni: 'Enthält Fundusdrüsen (Glandulae gastricae propriae) mit Beleg-, Haupt- und Nebenzellen.'
        },
        buildObject: () =>
          mkMesh(createOrganicSphere(0.22, [1.05, 0.92, 0.88]), '#d46b53', 0.38, { clearcoat: 0.3 })
      },
      {
        id: 'corpus',
        label: 'Magenkörper (Korpus)',
        latin: 'Corpus gastricum (Curvatura major & minor)',
        color: '#c95c44',
        assembledPos: [0.14, 0.02, 0],
        explodedOffset: [0.34, 0.04, -0.10],
        desc: {
          grundschule: 'Die große Hauptkammer, in der Magensäure und Enzyme dein Essen zu feinem Brei zerkleinern.',
          matura: 'Hauptort der Salzsäure- (pH 1,5–2), Pepsinogen- und Intrinsic-Factor-Produktion.',
          uni: 'Belegzellen (H⁺/K⁺-ATPase, Intrinsic Factor), Hauptzellen (Pepsinogen) & schützender HCO₃⁻-Schleimfilm.'
        },
        buildObject: () => {
          const c = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.06, 0.24, 0),
            new THREE.Vector3(0.14, 0.04, 0.02),
            new THREE.Vector3(0.06, -0.20, 0.02),
            new THREE.Vector3(-0.08, -0.26, 0)
          ]);
          return mkMesh(createTaperedTubeGeometry(c, 22, 0.22, 0.16, 18), '#c95c44', 0.38, { clearcoat: 0.32 });
        }
      },
      {
        id: 'antrum-pylorus',
        label: 'Antrum & Magenpförtner (Pylorus)',
        latin: 'Antrum pyloricum & M. sphincter pylori',
        color: '#b84b36',
        assembledPos: [-0.22, -0.26, 0.02],
        explodedOffset: [-0.46, -0.32, 0.08],
        desc: {
          grundschule: 'Der kräftige Ringmuskel-Pförtner lässt den Speisebrei nur in kleinen Portionen in den Darm!',
          matura: 'Kräftige peristaltische Durchmischung im Antrum; der Pylorus regelt die Magenentleerung ins Duodenum.',
          uni: 'G-Zellen (Gastrin) & D-Zellen (Somatostatin) im Antrum; Pylorussphinkter verhindert duodenogastralen Reflux.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const c = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.24, -0.02, 0),
            new THREE.Vector3(0.02, -0.04, 0),
            new THREE.Vector3(-0.18, 0.08, -0.02)
          ]);
          g.add(mkMesh(createTaperedTubeGeometry(c, 20, 0.15, 0.075, 16), '#b84b36', 0.4, { clearcoat: 0.28 }));
          // Muscular pyloric sphincter ring
          const ring = mkMesh(new THREE.TorusGeometry(0.092, 0.026, 12, 24), '#991b1b', 0.42);
          ring.rotation.y = Math.PI / 2;
          ring.position.set(-0.08, 0.01, -0.01);
          g.add(ring);
          return g;
        }
      },
      {
        id: 'muscle-layers',
        label: '3 Muskelschichten (Längs-, Ring- & Schrägmuskeln)',
        latin: 'Tunica muscularis (3 Schichten)',
        color: '#dc2626',
        assembledPos: [0.14, 0.02, 0.12],
        explodedOffset: [0.22, -0.02, 0.56],
        desc: {
          grundschule: 'Drei übereinanderliegende Muskellagen kneten das Essen in alle Richtungen wie eine Teigmaschine!',
          matura: 'Längs-, Ring- und innere Schrägmuskulatur (Fibrae obliquae) sorgen für kräftige Mischwellen.',
          uni: 'Einzigartige 3-schichtige glatte Muskulatur im GI-Trakt mit Schrittmacherwellen (3/min) über Cajal-Zellen.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          // 3 distinct stepped cutaway muscle shells!
          const outer = mkMesh(new THREE.SphereGeometry(0.24, 22, 16, -0.6, 1.3, 0.7, 1.6), '#991b1b', 0.42);
          outer.position.z = 0.06;
          g.add(outer);
          const mid = mkMesh(new THREE.SphereGeometry(0.215, 22, 16, -0.6, 1.3, 0.7, 1.6), '#dc2626', 0.44);
          mid.position.z = 0.02;
          g.add(mid);
          const inner = mkMesh(new THREE.SphereGeometry(0.19, 22, 16, -0.6, 1.3, 0.7, 1.6), '#f87171', 0.46);
          inner.position.z = -0.02;
          g.add(inner);
          return g;
        }
      },
      {
        id: 'rugae',
        label: 'Schleimhautfalten (Magenstraße)',
        latin: 'Plicae gastricae (Tunica mucosa)',
        color: '#fda4af',
        assembledPos: [0.10, 0.0, 0.04],
        explodedOffset: [-0.04, 0.06, 0.36],
        desc: {
          grundschule: 'Falten wie bei einer Ziehharmonika – dadurch kann sich dein Magen beim Essen riesig dehnen!',
          matura: 'Dehnungsreserve der Magenschleimhaut, geschützt von einer zähen, basischen Schleimschicht gegen Selbstverdauung.',
          uni: 'Plicae gastricae + Areae gastricae + Foveolae gastricae mit bikarbonatreichem Mucin-Schutzgel.'
        },
        buildObject: () => {
          const g = new THREE.Group();
          for (let i = -2; i <= 2; i++) {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(i * 0.045, 0.22, 0),
              new THREE.Vector3(i * 0.055 + 0.02, 0.06, 0.03),
              new THREE.Vector3(i * 0.045 - 0.02, -0.10, 0.02),
              new THREE.Vector3(i * 0.04, -0.22, 0)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(c, 18, 0.018, 0.016, 10), '#fda4af', 0.34, { clearcoat: 0.45 }));
          }
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Esophagus Assembly (Speiseröhre — concentric layer explosion!) */
export function buildEsophagusAssembly(): AssemblySpec {
  return {
    title: 'Speiseröhre — 3D-Wandschichten-Explosion',
    subtitle: {
      grundschule: 'Ziehe die 4 Wandschichten und beide Schließmuskeln der Speiseröhre wie ein Teleskop auseinander!',
      matura: 'Oberer/unterer Sphinkter, Mukosa, Submukosa, Ring- & Längsmuskulatur (Peristaltik)',
      uni: 'Oesophagus: OÖS, UÖS, mehrschichtiges Plattenepithel, Plexus submucosus & myentericus'
    },
    cameraPos: [1.35, 0.45, 2.15],
    parts: [
      {
        id: 'ues',
        label: 'Oberer Ösophagussphinkter (OÖS)',
        latin: 'M. cricopharyngeus',
        color: '#f59e0b',
        assembledPos: [0, 0.48, 0],
        explodedOffset: [0, 0.42, 0],
        desc: {
          grundschule: 'Öffnet sich beim Schlucken blitzschnell und schließt danach wieder dicht ab.',
          matura: 'Quergestreifter Ringmuskel verhindert, dass beim Atmen Luft in die Speiseröhre strömt.',
          uni: 'Hoher Ruhedruck (~60–100 mmHg), reflektorische Relaxation während der pharyngealen Schluckphase.'
        },
        buildObject: () => {
          const m = mkMesh(new THREE.TorusGeometry(0.16, 0.042, 14, 28), '#f59e0b', 0.42);
          m.rotation.x = Math.PI / 2;
          return m;
        }
      },
      {
        id: 'mucosa',
        label: 'Schleimhaut (Mukosa)',
        latin: 'Tunica mucosa (Plattenepithel)',
        color: '#fda4af',
        assembledPos: [0, 0, 0],
        explodedOffset: [-0.54, 0, 0.16],
        desc: {
          grundschule: 'Die glatte, rutschige Innenhaut mit Längsfalten schützt vor harten Brotkrusten.',
          matura: 'Mehrschichtiges, unverhorntes Plattenepithel mit hoher mechanischer Belastbarkeit.',
          uni: 'Epithel, Lamina propria & kräftige Lamina muscularis mucosae bilden sternförmiges Lumen in Ruhe.'
        },
        buildObject: () =>
          mkMesh(new THREE.CylinderGeometry(0.088, 0.088, 0.84, 24, 1, true), '#fda4af', 0.32, { clearcoat: 0.45 })
      },
      {
        id: 'submucosa',
        label: 'Submukosa & Schleimdrüsen',
        latin: 'Tela submucosa & Gll. oesophageae',
        color: '#fcd34d',
        assembledPos: [0, 0, 0],
        explodedOffset: [-0.18, 0, 0.22],
        desc: {
          grundschule: 'Die weiche Verschiebeschicht mit kleinen Drüsen macht den Weg für Bissen extra gleitfähig.',
          matura: 'Lockeres Bindegewebe mit Blutgefäßen, Nervengeflecht und schleimbildenden Ösophagusdrüsen.',
          uni: 'Enthält Plexus submucosus (Meissner), Venenplexus und muköse Drüsen zur Befeuchtung.'
        },
        buildObject: () =>
          mkMesh(new THREE.CylinderGeometry(0.125, 0.125, 0.84, 24, 1, true, 0, Math.PI * 1.55), '#fcd34d', 0.46)
      },
      {
        id: 'circular-muscle',
        label: 'Innere Ringmuskulatur',
        latin: 'Stratum circulare',
        color: '#dc2626',
        assembledPos: [0, 0, 0],
        explodedOffset: [0.20, 0, 0.22],
        desc: {
          grundschule: 'Schnürt sich hinter jedem Bissen zusammen und schiebt ihn wellenförmig Richtung Magen!',
          matura: 'Erzeugt die propulsive Peristaltik – selbst im Handstand gelangt Essen sicher in den Magen.',
          uni: 'Oben quergestreifte, im unteren Drittel glatte Muskulatur; gesteuert über Plexus myentericus (Auerbach).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          for (let i = 0; i < 11; i++) {
            const r = mkMesh(new THREE.TorusGeometry(0.158, 0.018, 10, 26, Math.PI * 1.45), '#dc2626', 0.42);
            r.rotation.x = Math.PI / 2;
            r.position.y = 0.36 - i * 0.072;
            g.add(r);
          }
          return g;
        }
      },
      {
        id: 'longitudinal-muscle',
        label: 'Äußere Längsmuskulatur & Adventitia',
        latin: 'Stratum longitudinale & Tunica adventitia',
        color: '#991b1b',
        assembledPos: [0, 0, 0],
        explodedOffset: [0.56, 0, 0.16],
        desc: {
          grundschule: 'Verkürzt das Rohr vor dem Bissen und zieht es geschmeidig über ihn hinweg.',
          matura: 'Arbeitet mit der Ringmuskulatur im Team; außen verankert die Adventitia das Rohr im Brustraum.',
          uni: 'Koordinierte Verkürzung vor der Kontraktionswelle; bindegewebige Fixation im hinteren Mediastinum.'
        },
        buildObject: () =>
          mkMesh(new THREE.CylinderGeometry(0.19, 0.19, 0.84, 24, 1, true, 0, Math.PI * 1.35), '#991b1b', 0.45)
      },
      {
        id: 'les',
        label: 'Unterer Ösophagussphinkter (UÖS)',
        latin: 'Sphincter oesophagi inferior & Hiatus',
        color: '#fb923c',
        assembledPos: [0, -0.48, 0],
        explodedOffset: [0, -0.42, 0],
        desc: {
          grundschule: 'Das wichtige Rückschlag-Ventil am Mageneingang hält scharfe Magensäure zuverlässig unten!',
          matura: 'Funktioneller Verschluss aus Ringmuskulatur, Zwerchfellschenkeln und spitzem His-Winkel.',
          uni: 'NO-/VIP-vermittelte Relaxation beim Schluckakt; Insuffizienz führt zu gastroösophagealem Reflux (GERD).'
        },
        buildObject: () => {
          const g = new THREE.Group();
          const ring = mkMesh(new THREE.TorusGeometry(0.17, 0.045, 14, 28), '#fb923c', 0.42);
          ring.rotation.x = Math.PI / 2;
          g.add(ring);
          const collar = mkMesh(new THREE.TorusGeometry(0.24, 0.025, 10, 24), '#be3a46', 0.48);
          collar.rotation.x = Math.PI / 2;
          collar.position.y = -0.02;
          g.add(collar);
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Assemblies for Small Intestine, Colon & Pancreas */
export function buildIntestinePancreasAssembly(organId: string): AssemblySpec {
  if (organId === 'bauchspeicheldruese') {
    return {
      title: 'Bauchspeicheldrüse — 3D-CAD-Explosion',
      subtitle: {
        grundschule: 'Entdecke Kopf, Körper, Schwanz, den Verdauungsgang und die Insulin-Inseln!',
        matura: 'Caput, Corpus, Cauda, Ductus pancreaticus, Duodenum-Schlinge & Langerhans-Inseln',
        uni: 'Pancreas: exokrine Azini, Ductus Wirsungianus, Papilla Vateri & endokrine Inselzellen'
      },
      cameraPos: [0.6, 0.35, 2.35],
      parts: [
        {
          id: 'duodenum-c',
          label: 'Zwölffingerdarm-Schlinge',
          latin: 'Duodenum (C-Schlinge)',
          color: '#e39f79',
          assembledPos: [-0.36, -0.02, 0.02],
          explodedOffset: [-0.46, -0.04, 0.14],
          desc: { grundschule: 'Umschließt den Kopf der Bauchspeicheldrüse wie ein C und nimmt ihre Säfte auf.', matura: 'An der Papilla Vateri münden Pankreas- und Gallengang gemeinsam ins Duodenum.', uni: 'Pars superior, descendens, horizontalis & ascendens; Brunner-Drüsen neutralisieren Magensäure.' },
          buildObject: () => {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(0.06, 0.28, 0),
              new THREE.Vector3(-0.18, 0.18, 0.02),
              new THREE.Vector3(-0.20, -0.14, 0.02),
              new THREE.Vector3(0.08, -0.26, 0)
            ]);
            return mkMesh(createTaperedTubeGeometry(c, 24, 0.085, 0.08, 14), '#e39f79', 0.42, { clearcoat: 0.25 });
          }
        },
        {
          id: 'head',
          label: 'Pankreaskopf',
          latin: 'Caput pancreatis',
          color: '#dcb065',
          assembledPos: [-0.22, -0.04, 0],
          explodedOffset: [-0.14, -0.18, 0.08],
          desc: { grundschule: 'Der dicke Anfangsteil schmiegt sich direkt an den Zwölffingerdarm.', matura: 'Produziert Enzyme für Fette, Eiweiße und Stärke sowie neutralisierendes Bikarbonat.', uni: 'Caput & Processus uncinatus; durchzogen vom distalen Ductus choledochus.' },
          buildObject: () => mkMesh(createOrganicSphere(0.18, [0.95, 1.15, 0.68], 22, 16, 0.05, 8), '#dcb065', 0.5)
        },
        {
          id: 'body-tail',
          label: 'Pankreaskörper & -schwanz',
          latin: 'Corpus & Cauda pancreatis',
          color: '#e5be74',
          assembledPos: [0.18, 0.08, -0.02],
          explodedOffset: [0.36, 0.14, -0.06],
          desc: { grundschule: 'Zieht sich quer hinter dem Magen bis hinüber zur Milz.', matura: 'Im Schwanz sitzen besonders viele Langerhans-Inseln für die Blutzucker-Hormone.', uni: 'Retroperitonealer Verlauf (Cauda intraperitoneal im Lig. splenorenale); hohe β-Zell-Dichte.' },
          buildObject: () => {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(-0.22, -0.06, 0),
              new THREE.Vector3(0.06, 0.04, 0.02),
              new THREE.Vector3(0.36, 0.14, -0.04)
            ]);
            return mkMesh(createTaperedTubeGeometry(c, 22, 0.135, 0.068, 14), '#e5be74', 0.52);
          }
        },
        {
          id: 'duct',
          label: 'Bauchspeicheldrüsengang',
          latin: 'Ductus pancreaticus (Wirsung)',
          color: '#fef08a',
          assembledPos: [0.04, 0.02, 0.08],
          explodedOffset: [0.06, 0.08, 0.44],
          desc: { grundschule: 'Die Haupt-Rinne sammelt rund 1,5 Liter Verdauungssaft pro Tag!', matura: 'Leitet alkalischen Pankreassaft (Lipase, Amylase, Trypsinogen) zur Papilla Vateri.', uni: 'Verästelter Hauptgang mit zentroazinären Zellen (CFTR-abhängige HCO₃⁻-Sekretion).' },
          buildObject: () => {
            const g = new THREE.Group();
            const main = new THREE.CatmullRomCurve3([
              new THREE.Vector3(-0.34, -0.06, 0),
              new THREE.Vector3(-0.08, 0.0, 0),
              new THREE.Vector3(0.22, 0.10, 0),
              new THREE.Vector3(0.42, 0.16, 0)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(main, 24, 0.022, 0.010, 10), '#fef08a', 0.3));
            [-0.14, 0.02, 0.18, 0.30].forEach((x, idx) => {
              const b = new THREE.CatmullRomCurve3([
                new THREE.Vector3(x, idx * 0.04, 0),
                new THREE.Vector3(x + 0.03, idx * 0.04 + (idx % 2 === 0 ? 0.10 : -0.10), 0.02)
              ]);
              g.add(mkMesh(createTaperedTubeGeometry(b, 8, 0.010, 0.005, 8), '#fde047', 0.32));
            });
            return g;
          }
        },
        {
          id: 'islets',
          label: 'Langerhans-Inseln (Insulin & Glukagon)',
          latin: 'Insulae pancreaticae',
          color: '#a855f7',
          assembledPos: [0.24, 0.10, 0.06],
          explodedOffset: [0.46, 0.36, 0.30],
          desc: { grundschule: 'Rund 1 Million winzige Hormon-Inseln halten deinen Blutzucker perfekt im Gleichgewicht!', matura: 'β-Zellen bilden blutzuckersenkendes Insulin, α-Zellen blutzuckersteigerndes Glukagon.', uni: 'Endokriner Anteil (~1–2 % der Masse) mit β-, α-, δ- (Somatostatin) & PP-Zellen.' },
          buildObject: () => {
            const g = new THREE.Group();
            [[-0.08, 0.04, 0], [0.06, 0.06, 0.04], [0, -0.06, 0.03], [0.12, -0.02, -0.03], [-0.04, 0.0, -0.05]].forEach(([x, y, z], i) => {
              const s = mkMesh(new THREE.SphereGeometry(0.045, 14, 12), i % 2 === 0 ? '#a855f7' : '#c084fc', 0.32);
              s.position.set(x, y, z);
              g.add(s);
            });
            return g;
          }
        }
      ]
    };
  }

  if (organId === 'dickdarm') {
    return {
      title: 'Dickdarm — 3D-CAD-Explosion',
      subtitle: {
        grundschule: 'Erkunde den großen Rahmen im Bauch mit Blinddarm, Ausbuchtungen und Enddarm!',
        matura: 'Zäkum & Appendix, Colon ascendens/transversum/descendens/sigmoideum, Haustren & Rektum',
        uni: 'Intestinum crassum: Caecum, Haustra coli, Taeniae coli, Mikrobiom-Fermentation & Rectum'
      },
      cameraPos: [0.65, 0.28, 2.45],
      parts: [
        {
          id: 'cecum-appendix',
          label: 'Blinddarm & Wurmfortsatz',
          latin: 'Caecum & Appendix vermiformis',
          color: '#b57450',
          assembledPos: [-0.36, -0.26, 0.02],
          explodedOffset: [-0.46, -0.24, 0.14],
          desc: { grundschule: 'Der Startpunkt des Dickdarms mit dem kleinen Wurmfortsatz – einem Versteck für gute Darmbakterien!', matura: 'Ileozökalklappe regelt den Übertritt; die Appendix ist reich an lymphatischem Abwehrgewebe.', uni: 'Bauhin-Klappe & GALT-reiche Appendix („Safe House“ für kommensale Darmmikrobiota).' },
          buildObject: () => {
            const g = new THREE.Group();
            g.add(mkMesh(createOrganicSphere(0.12, [0.95, 1.15, 0.92]), '#b57450', 0.45));
            const app = new THREE.CatmullRomCurve3([
              new THREE.Vector3(0.04, -0.10, 0),
              new THREE.Vector3(0.10, -0.20, 0.04),
              new THREE.Vector3(0.16, -0.16, 0.06)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(app, 14, 0.026, 0.018, 10), '#d48d68', 0.45));
            return g;
          }
        },
        {
          id: 'colon-asc-trans',
          label: 'Aufsteigender & Querverlaufender Dickdarm',
          latin: 'Colon ascendens & transversum',
          color: '#c78358',
          assembledPos: [-0.10, 0.14, 0.04],
          explodedOffset: [-0.14, 0.34, 0.12],
          desc: { grundschule: 'Saugt das meiste Wasser aus dem Speisebrei zurück in den Körper.', matura: 'Typische Ausbuchtungen (Haustren) und Muskelbänder (Tänien) durchmischen den Darminhalt.', uni: 'Hauptort von Na⁺-/Wasserresorption (ENaC) und bakterieller SCFA-Bildung (Butyrat).' },
          buildObject: () => {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(-0.26, -0.28, -0.02),
              new THREE.Vector3(-0.28, 0.14, 0),
              new THREE.Vector3(0.0, 0.08, 0.08),
              new THREE.Vector3(0.32, 0.18, 0)
            ]);
            return mkMesh(
              createTaperedTubeGeometry(c, 48, 0.095, 0.085, 14, (t) => 0.082 + 0.018 * Math.sin(t * Math.PI * 16)),
              '#c78358',
              0.44,
              { clearcoat: 0.18 }
            );
          }
        },
        {
          id: 'colon-desc-sig',
          label: 'Absteigender Dickdarm & Sigma',
          latin: 'Colon descendens & sigmoideum',
          color: '#bc754a',
          assembledPos: [0.34, -0.10, -0.02],
          explodedOffset: [0.46, -0.08, 0.06],
          desc: { grundschule: 'Dickt die unverdaulichen Reste ein und bewegt sie Richtung Ausgang.', matura: 'Das S-förmige Sigma speichert eingedickten Stuhl vor der Weiterleitung.', uni: 'Sekundär retroperitoneales Colon descendens → intraperitoneales Mesosigma.' },
          buildObject: () => {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(0.04, 0.36, 0),
              new THREE.Vector3(0.06, -0.08, 0),
              new THREE.Vector3(-0.08, -0.24, 0.08),
              new THREE.Vector3(-0.28, -0.20, -0.04)
            ]);
            return mkMesh(
              createTaperedTubeGeometry(c, 36, 0.082, 0.072, 14, (t) => 0.074 + 0.015 * Math.sin(t * Math.PI * 12)),
              '#bc754a',
              0.45
            );
          }
        },
        {
          id: 'rectum',
          label: 'Mastdarm (Rektum)',
          latin: 'Rectum & Canalis analis',
          color: '#a8623b',
          assembledPos: [0, -0.44, -0.06],
          explodedOffset: [0, -0.42, -0.12],
          desc: { grundschule: 'Der letzte Abschnitt meldet dem Gehirn, wenn es Zeit für die Toilette ist.', matura: 'Dehnungsrezeptoren in der Ampulla recti lösen den Defäkationsreflex aus.', uni: 'Kontinenzorgan mit innerem (glatt) und äußerem (quergestreift) Sphinkter + Plexus haemorrhoidalis.' },
          buildObject: () => {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(0.02, 0.16, 0),
              new THREE.Vector3(0, -0.02, -0.04),
              new THREE.Vector3(0, -0.18, 0.02)
            ]);
            return mkMesh(createTaperedTubeGeometry(c, 16, 0.082, 0.056, 14), '#a8623b', 0.46);
          }
        }
      ]
    };
  }

  // Default: Small Intestine (Dünndarm)
  return {
    title: 'Dünndarm & Darmzotten — 3D-CAD-Explosion',
    subtitle: {
      grundschule: 'Schau dir alle 3 Abschnitte und die winzigen Darmzotten an, die Nährstoffe ins Blut saugen!',
      matura: 'Duodenum, Jejunum, Ileum, Kerckring-Falten & vergrößerte Darmzotten (Villi intestinales)',
      uni: 'Intestinum tenue: Abschnitte, Plicae circulares, Villi intestinales mit Kapillar-/Chylusgefäß'
    },
    cameraPos: [0.88, 0.34, 2.38],
    parts: [
      {
        id: 'duodenum',
        label: 'Zwölffingerdarm',
        latin: 'Duodenum',
        color: '#e5a480',
        assembledPos: [-0.26, 0.30, 0],
        explodedOffset: [-0.42, 0.32, 0.06],
        desc: { grundschule: 'Gleich nach dem Magen mischen sich hier Galle und Bauchspeichel unter den Brei!', matura: 'Neutralisiert sauren Magenchymus und startet die Hauptphase der Enzymverdauung.', uni: 'C-förmiger retroperitonealer Abschnitt (~25 cm) mit Papilla duodeni major & Brunner-Drüsen.' },
        buildObject: () => {
          const c = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.10, 0.14, 0),
            new THREE.Vector3(-0.14, 0.08, 0.02),
            new THREE.Vector3(-0.14, -0.14, 0.02),
            new THREE.Vector3(0.10, -0.16, 0)
          ]);
          return mkMesh(createTaperedTubeGeometry(c, 22, 0.068, 0.062, 14), '#e5a480', 0.42, { clearcoat: 0.25 });
        }
      },
      {
        id: 'jejunum',
        label: 'Leerdarm (Jejunum)',
        latin: 'Jejunum',
        color: '#e29672',
        assembledPos: [0.06, 0.08, 0.04],
        explodedOffset: [0.16, 0.14, 0.22],
        desc: { grundschule: 'Hier nimmt dein Körper die meisten Zucker-, Eiweiß- und Fett-Bausteine auf!', matura: 'Besonders hohe Falten und lange Zotten sorgen für riesige Resorptionsfläche (~30–40 m²).', uni: 'Hauptort der Nährstoffaufnahme (SGLT1/GLUT2, PEPT1, Chylomikronen über Lymphe).' },
        buildObject: () => {
          const pts: THREE.Vector3[] = [];
          for (let i = 0; i <= 26; i++) {
            const t = i / 26;
            pts.push(new THREE.Vector3(Math.sin(t * Math.PI * 5) * 0.24, 0.16 - t * 0.28, Math.cos(t * Math.PI * 4) * 0.05));
          }
          return mkMesh(createTaperedTubeGeometry(new THREE.CatmullRomCurve3(pts), 52, 0.052, 0.048, 12), '#e29672', 0.42, { clearcoat: 0.24 });
        }
      },
      {
        id: 'ileum',
        label: 'Krummdarm (Ileum)',
        latin: 'Ileum',
        color: '#d98862',
        assembledPos: [0.0, -0.26, 0.02],
        explodedOffset: [-0.08, -0.38, 0.14],
        desc: { grundschule: 'Holt wichtige Vitamine (wie B12) und Gallensalze zurück und beherbergt viele Immunzellen!', matura: 'Resorbiert Vitamin B12 und Gallensäuren (enterohepatischer Kreislauf); enthält Peyer-Plaques.', uni: 'Terminales Ileum mit ASBT-Gallensäuretransporter, Cubilin (B12-IF) und GALT-Lymphfollikeln.' },
        buildObject: () => {
          const pts: THREE.Vector3[] = [];
          for (let i = 0; i <= 24; i++) {
            const t = i / 24;
            pts.push(new THREE.Vector3(Math.cos(t * Math.PI * 5) * 0.22, 0.12 - t * 0.24, Math.sin(t * Math.PI * 4) * 0.05));
          }
          return mkMesh(createTaperedTubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.046, 0.042, 12), '#d98862', 0.44);
        }
      },
      {
        id: 'villi',
        label: 'Darmzotten (Mikro-Ausschnitt)',
        latin: 'Villi intestinales & Mikrovilli',
        color: '#fb7185',
        assembledPos: [0.36, -0.06, 0.12],
        explodedOffset: [0.56, -0.04, 0.36],
        desc: { grundschule: 'Millionen samtige Finger an der Darmwand vergrößern die Aufnahmefläche wie ein riesiges Handtuch!', matura: 'Jede Zotte enthält ein Blutkapillarnetz (für Zucker/Aminosäuren) und ein zentrales Lymphgefäß (für Fette).', uni: 'Oberflächenvergrößerung ~600× (Kerckring-Falten × Zotten × Bürstensaum-Mikrovilli); Lieberkühn-Krypten.' },
        buildObject: () => {
          const g = new THREE.Group();
          const base = mkMesh(new THREE.BoxGeometry(0.32, 0.05, 0.26), '#e39f79', 0.45);
          base.position.y = -0.10;
          g.add(base);
          for (let ix = -1; ix <= 1; ix++) {
            for (let iz = -1; iz <= 1; iz++) {
              const v = mkMesh(new THREE.CapsuleGeometry(0.036, 0.14, 8, 12), '#fb7185', 0.34, { clearcoat: 0.3 });
              v.position.set(ix * 0.095, 0.02, iz * 0.08);
              g.add(v);
            }
          }
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Kidney Assembly (Niere / Ren) */
export function buildKidneyAssembly(organId?: string): AssemblySpec {
  return {
    title: organId === 'harnblase' ? 'Niere & Harnwege — 3D-CAD-Explosion' : 'Niere — 3D-Schichten-Explosion',
    subtitle: {
      grundschule: 'Klappe alle 7 Schichten der Blut-Waschmaschine auf – von der Kapsel bis zu den Markpyramiden!',
      matura: 'Nierenkapsel, Rinde, 7 Markpyramiden, Nierenkelche, Nierenbecken, Nierengefäße & Ureter',
      uni: 'Ren: Capsula fibrosa, Cortex, Pyamides renales, Calices, Pelvis renalis, A./V. renalis & Gl. suprarenalis'
    },
    cameraPos: [0.85, 0.28, 2.30],
    parts: [
      {
        id: 'capsule',
        label: 'Nierenkapsel',
        latin: 'Capsula fibrosa',
        color: '#d6a48e',
        assembledPos: [-0.10, 0, 0],
        explodedOffset: [-0.52, 0.04, 0.08],
        desc: { grundschule: 'Die feste Schutzhaut rund um deine Bohnen-förmige Niere.', matura: 'Straffe, leicht abziehbare Bindegewebskapsel schützt das empfindliche Nierengewebe.', uni: 'Nozizeptive Dehnungsrezeptoren verursachen den typischen Flankenschmerz bei Nierenstauung.' },
        buildObject: () => {
          const m = mkMesh(new THREE.SphereGeometry(0.42, 26, 20, 0, Math.PI * 1.45), '#d6a48e', 0.4, { transparent: true, opacity: 0.42, clearcoat: 0.35 });
          m.scale.set(0.76, 1.32, 0.64);
          return m;
        }
      },
      {
        id: 'cortex',
        label: 'Nierenrinde',
        latin: 'Cortex renalis & Columnae renales',
        color: '#a84f39',
        assembledPos: [-0.10, 0, 0],
        explodedOffset: [-0.24, 0, 0.0],
        desc: { grundschule: 'Hier sitzen rund 1 Million winzige Blut-Siebe (Nephrone) in jeder einzelnen Niere!', matura: 'Enthält alle Nierenkörperchen (Glomeruli) sowie proximale und distale gewundene Tubuli.', uni: 'Erhält ~90 % der Nierendurchblutung; juxtaglomerulärer Apparat (Renin) & Erythropoetin-Produktion.' },
        buildObject: () => {
          const m = mkMesh(new THREE.SphereGeometry(0.36, 26, 20, Math.PI * 0.25, Math.PI * 1.5), '#a84f39', 0.38, { clearcoat: 0.35 });
          m.scale.set(0.75, 1.28, 0.58);
          return m;
        }
      },
      {
        id: 'pyramids',
        label: 'Markpyramiden (7 Pyramiden)',
        latin: 'Pyramides renales & Papillae',
        color: '#7d251b',
        assembledPos: [-0.04, 0, 0.04],
        explodedOffset: [-0.02, 0, 0.36],
        desc: { grundschule: 'Sieben kleine Kegel sammeln den gefilterten Urin und sparen dabei wertvolles Wasser ein.', matura: 'Enthalten Henle-Schleifen und Sammelrohre; ihre Spitzen (Papillen) tropfen Urin in die Kelche.', uni: 'Gegenstrommultiplikator baut osmotischen Gradienten bis 1200 mosmol/kg im inneren Mark auf.' },
        buildObject: () => {
          const g = new THREE.Group();
          const angles = [-1.05, -0.70, -0.35, 0.0, 0.35, 0.70, 1.05];
          angles.forEach((a) => {
            const cone = mkMesh(new THREE.ConeGeometry(0.068, 0.19, 14), '#7d251b', 0.44);
            cone.position.set(-Math.cos(a) * 0.14, Math.sin(a) * 0.28, 0);
            cone.rotation.z = a - Math.PI / 2;
            g.add(cone);
          });
          return g;
        }
      },
      {
        id: 'calyces',
        label: 'Nierenkelche (kleine & große)',
        latin: 'Calices renales minores & majores',
        color: '#fde047',
        assembledPos: [0.06, 0, 0.02],
        explodedOffset: [0.16, 0.02, 0.24],
        desc: { grundschule: 'Kleine Trichter fangen jeden Tropfen Urin aus den Pyramiden-Spitzen auf.', matura: '7–12 kleine Kelche münden in 2–3 große Kelche und leiten den Endharn ins Nierenbecken.', uni: 'Ausgekleidet mit Urothel (Übergangsepithel); Schrittmacherzellen starten die Ureterperistaltik.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-0.22, -0.07, 0.07, 0.22].forEach((y) => {
            const cup = new THREE.CatmullRomCurve3([
              new THREE.Vector3(-0.08, y, 0),
              new THREE.Vector3(0.02, y * 0.55, 0),
              new THREE.Vector3(0.08, 0, 0)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(cup, 12, 0.044, 0.030, 10), '#fde047', 0.36));
          });
          return g;
        }
      },
      {
        id: 'pelvis-ureter',
        label: 'Nierenbecken & Harnleiter',
        latin: 'Pelvis renalis & Ureter',
        color: '#f59e0b',
        assembledPos: [0.18, -0.10, 0],
        explodedOffset: [0.38, -0.22, 0.08],
        desc: { grundschule: 'Der große Sammeltrichter führt den Urin über den Harnleiter hinunter zur Harnblase.', matura: 'Peristaltische Muskelwellen befördern den Harn schubweise durch den ~28 cm langen Harnleiter.', uni: 'Urothel mit Crusta/Uroplakin; 3 physiologische Engstellen (relevant für Urolithiasis).' },
        buildObject: () => {
          const c = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.08, 0.10, 0),
            new THREE.Vector3(0.06, 0.02, 0),
            new THREE.Vector3(0.10, -0.22, 0),
            new THREE.Vector3(0.12, -0.48, 0.02)
          ]);
          return mkMesh(createTaperedTubeGeometry(c, 22, 0.095, 0.036, 14), '#f59e0b', 0.36, { clearcoat: 0.25 });
        }
      },
      {
        id: 'renal-vessels',
        label: 'Nierenarterie & Nierenvene',
        latin: 'A. & V. renalis (mit Segmentästen)',
        color: '#ef4444',
        assembledPos: [0.28, 0.06, 0.02],
        explodedOffset: [0.58, 0.14, 0.06],
        desc: { grundschule: 'Bis zu 1.500 Liter Blut strömen jeden Tag durch diese kräftigen Leitungen zum Waschen!', matura: 'Etwa 20–25 % des gesamten Herzzeitvolumens fließen durch beide Nieren.', uni: 'A. renalis teilt sich in 5 Endarterien (Aa. segmentales) ohne Kollateralen.' },
        buildObject: () => {
          const g = new THREE.Group();
          const art = mkMesh(new THREE.CylinderGeometry(0.044, 0.044, 0.42, 14), '#ef4444', 0.28, { clearcoat: 0.45 });
          art.rotation.z = Math.PI / 2;
          art.position.set(0, 0.06, 0.02);
          g.add(art);
          const vein = mkMesh(new THREE.CylinderGeometry(0.052, 0.052, 0.42, 14), '#2563eb', 0.3, { clearcoat: 0.4 });
          vein.rotation.z = Math.PI / 2;
          vein.position.set(0, -0.05, -0.02);
          g.add(vein);
          return g;
        }
      },
      {
        id: 'adrenal',
        label: 'Nebenniere',
        latin: 'Glandula suprarenalis',
        color: '#eab308',
        assembledPos: [-0.04, 0.48, 0],
        explodedOffset: [-0.06, 0.46, 0.04],
        desc: { grundschule: 'Sitzt wie eine kleine gelbe Mütze oben auf der Niere und bildet Stress- und Wach-Hormone.', matura: 'Produziert in der Rinde Cortisol & Aldosteron und im Mark Adrenalin & Noradrenalin.', uni: 'Endokrines Organ auf dem oberen Nierenpol (Zona glomerulosa/fasciculata/reticularis + chromaffines Mark).' },
        buildObject: () => {
          const m = mkMesh(new THREE.ConeGeometry(0.15, 0.18, 16), '#eab308', 0.44);
          m.scale.set(1.15, 0.85, 0.65);
          return m;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Female Reproductive System (Weibliche Fortpflanzungsorgane) */
export function buildFemaleReproAssembly(): AssemblySpec {
  return {
    title: 'Weibliche Fortpflanzungsorgane — 3D-CAD-Explosion',
    subtitle: {
      grundschule: 'Sauberes medizinisches 3D-Modell: Gebärmutter, Schleimhaut, Eileiter, Eierstöcke & Scheide!',
      matura: 'Uterus (Myometrium & Endometrium), Tubae uterinae mit Fimbrien, Ovarien, Zervix & Vagina',
      uni: 'Organa genitalia feminina interna: Uterus-Wandschichten, Adnexe, Portio & Vagina (Lehrbuch-CAD)'
    },
    cameraPos: [0.65, 0.34, 2.38],
    parts: [
      {
        id: 'myometrium',
        label: 'Gebärmutter-Muskelwand (Myometrium)',
        latin: 'Uterus — Myometrium & Perimetrium',
        color: '#c94c6f',
        assembledPos: [0, 0.14, -0.02],
        explodedOffset: [0, 0.20, -0.22],
        desc: { grundschule: 'Ein sehr starkes, birnenförmiges Muskelorgan, das während einer Schwangerschaft enorm mitwachsen kann.', matura: 'Kräftige glatte Muskulatur (Fundus & Corpus uteri), geschützt vom Perimetrium.', uni: 'Dreischichtige glatte Muskulatur mit spiraligem Faserverlauf; Oxytocin-Rezeptoren für Wehentätigkeit.' },
        buildObject: () => {
          const g = new THREE.Group();
          // Sculpted pear-shaped uterus shell (front cutaway so endometrium shows!)
          const body = mkMesh(
            new THREE.SphereGeometry(0.24, 28, 20, Math.PI * 0.15, Math.PI * 1.7),
            '#c94c6f',
            0.38,
            { clearcoat: 0.28 }
          );
          body.scale.set(1.05, 1.24, 0.78);
          body.rotation.y = Math.PI * 0.65;
          g.add(body);
          return g;
        }
      },
      {
        id: 'endometrium',
        label: 'Gebärmutterschleimhaut (Endometrium)',
        latin: 'Endometrium & Cavitas uteri',
        color: '#fb7185',
        assembledPos: [0, 0.14, 0.04],
        explodedOffset: [0, 0.24, 0.34],
        desc: { grundschule: 'Die weiche, gut durchblutete Innenschicht bereitet jeden Monat ein gemütliches Nest vor.', matura: 'Baut sich im Menstruationszyklus unter Östrogen/Progesteron zyklisch auf und erneuert sich.', uni: 'Stratum basale (Regeneration) & Stratum functionale (Spiralarterien, Sekretionsphase zur Nidation).' },
        buildObject: () => {
          // Inverted triangle uterine cavity lining
          const m = mkMesh(new THREE.ConeGeometry(0.155, 0.34, 20), '#fb7185', 0.34, { clearcoat: 0.38 });
          m.rotation.x = Math.PI;
          m.scale.set(1.0, 1.0, 0.42);
          return m;
        }
      },
      {
        id: 'fallopian-tubes',
        label: 'Beide Eileiter & Fimbrientrichter',
        latin: 'Tubae uterinae (Isthmus, Ampulla, Fimbriae)',
        color: '#e67e98',
        assembledPos: [0, 0.28, 0],
        explodedOffset: [0, 0.46, 0.06],
        desc: { grundschule: 'Zwei feine Gänge mit zarten Fransen fangen die Eizelle auf und tragen sie sanft zur Gebärmutter.', matura: 'Flimmerhärchen und Muskelwellen transportieren die Eizelle; in der Ampulle findet meist die Befruchtung statt.', uni: 'Pars uterina, Isthmus, Ampulla & Infundibulum mit Fimbriae tubae (Kinozilien + Sekretionszellen).' },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(s * 0.16, 0.04, 0),
              new THREE.Vector3(s * 0.36, 0.12, 0.02),
              new THREE.Vector3(s * 0.56, 0.04, 0.04),
              new THREE.Vector3(s * 0.60, -0.10, 0.02)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(c, 26, 0.024, 0.052, 12), '#e67e98', 0.38, { clearcoat: 0.25 }));
            // Delicate fimbriae petals around the ostium
            for (let k = 0; k < 6; k++) {
              const ang = (k / 6) * Math.PI * 2;
              const f = mkMesh(new THREE.ConeGeometry(0.015, 0.065, 8), '#f472b6', 0.4);
              f.position.set(s * 0.60 + Math.cos(ang) * 0.036, -0.13, 0.02 + Math.sin(ang) * 0.036);
              f.rotation.z = Math.cos(ang) * 0.4;
              f.rotation.x = Math.PI + Math.sin(ang) * 0.4;
              g.add(f);
            }
          });
          return g;
        }
      },
      {
        id: 'ovaries',
        label: 'Beide Eierstöcke (Ovarien)',
        latin: 'Ovaria (mit Follikeln & Lig. ovarii)',
        color: '#f5d0d8',
        assembledPos: [0, 0.08, 0.02],
        explodedOffset: [0, 0.02, 0.26],
        desc: { grundschule: 'Zwei mandelgroße Organe, in denen Eizellen heranreifen und weibliche Hormone gebildet werden.', matura: 'Produzieren Östrogene und Progesteron und geben beim Eisprung (Ovulation) eine reife Eizelle frei.', uni: 'Rinde mit Primordial- bis Graaf-Follikeln & Corpus luteum; gesteuert durch FSH und LH.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const ov = mkMesh(createOrganicSphere(0.11, [1.2, 0.78, 0.75], 20, 14, 0.05, 7), '#f5d0d8', 0.38, { clearcoat: 0.25 });
            ov.position.set(s * 0.50, 0, 0);
            g.add(ov);
            // Developing Graafian follicle bump
            const fol = mkMesh(new THREE.SphereGeometry(0.034, 12, 10), '#fde047', 0.26, { clearcoat: 0.5 });
            fol.position.set(s * 0.56, 0.04, 0.05);
            g.add(fol);
            // Ovarian ligament connecting to uterus
            const lig = mkMesh(new THREE.CylinderGeometry(0.014, 0.014, 0.24, 8), '#e2d8ce', 0.46);
            lig.rotation.z = Math.PI / 2;
            lig.position.set(s * 0.30, 0.02, -0.02);
            g.add(lig);
          });
          return g;
        }
      },
      {
        id: 'cervix-vagina',
        label: 'Gebärmutterhals (Zervix) & Scheide',
        latin: 'Cervix uteri & Vagina',
        color: '#d46a88',
        assembledPos: [0, -0.28, 0],
        explodedOffset: [0, -0.44, 0.04],
        desc: { grundschule: 'Der schmale Gebärmutterhals schützt die Gebärmutter und öffnet sich zur dehnbaren Scheide.', matura: 'Die Zervix bildet einen schützenden Schleimpfropf; die elastische Vagina hat eine saure Schutzflora.', uni: 'Portio vaginalis cervicis mit Übergangszone; Vagina mit Rugae vaginales & Döderlein-Laktobazillen (pH ~4).' },
        buildObject: () => {
          const g = new THREE.Group();
          const cervix = mkMesh(new THREE.CylinderGeometry(0.095, 0.088, 0.14, 20), '#c94c6f', 0.4);
          cervix.position.y = 0.14;
          g.add(cervix);
          const vag = mkMesh(new THREE.CylinderGeometry(0.092, 0.105, 0.36, 22, 1, true, 0, Math.PI * 1.55), '#d46a88', 0.42);
          vag.position.y = -0.10;
          g.add(vag);
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Male Reproductive System (Männliche Fortpflanzungsorgane) */
export function buildMaleReproAssembly(): AssemblySpec {
  return {
    title: 'Männliche Fortpflanzungsorgane — 3D-CAD-Explosion',
    subtitle: {
      grundschule: 'Sauberes medizinisches 3D-Modell: Blase, Prostata, Samenbläschen, Samenleiter, Nebenhoden & Hoden!',
      matura: 'Harnblase, Prostata, Samenbläschen, Ductus deferens, Epididymis, Testis & Urethra',
      uni: 'Organa genitalia masculina: Vesica, Prostata, Gll. vesiculosae, Ductus deferens, Testis & Urethra (Lehrbuch-CAD)'
    },
    cameraPos: [1.42, 0.34, 1.98],
    parts: [
      {
        id: 'bladder',
        label: 'Harnblase (Lageorientierung)',
        latin: 'Vesica urinaria',
        color: '#d98f71',
        assembledPos: [0, 0.36, 0.04],
        explodedOffset: [0, 0.44, 0.08],
        desc: { grundschule: 'Sammelt den Urin oberhalb der Prostata – beide Wege treffen sich erst unterhalb der Blase.', matura: 'Dehnbares Hohlorgan (M. detrusor) direkt über der Prostata; der Blasenhals schließt bei Ejakulation ab.', uni: 'Urothel & M. detrusor vesicae; Trigonum vesicae mit Ostia ureterum.' },
        buildObject: () => mkMesh(createOrganicSphere(0.20, [1.05, 0.92, 0.95]), '#d98f71', 0.4, { clearcoat: 0.28 })
      },
      {
        id: 'prostate',
        label: 'Prostata (Vorsteherdrüse)',
        latin: 'Prostata',
        color: '#d16b85',
        assembledPos: [0, 0.12, 0.02],
        explodedOffset: [0, 0.12, 0.36],
        desc: { grundschule: 'Kastanienförmige Drüse unterhalb der Blase – sie bildet eine Nähr- und Schutzflüssigkeit.', matura: 'Umschließt die obere Harnröhre ringförmig und liefert ~30 % des Ejakulatvolumens (leicht sauer, PSA).', uni: 'Periphere, zentrale und Übergangszone; fibromuskuläres Stroma mit tubuloalveolären Drüsen.' },
        buildObject: () => {
          const m = mkMesh(createOrganicSphere(0.115, [1.15, 0.92, 0.95]), '#d16b85', 0.42, { clearcoat: 0.25 });
          return m;
        }
      },
      {
        id: 'seminal-vesicles',
        label: 'Samenbläschen (Bläschendrüsen)',
        latin: 'Glandulae vesiculosae',
        color: '#f59e0b',
        assembledPos: [0, 0.24, -0.18],
        explodedOffset: [0, 0.26, -0.46],
        desc: { grundschule: 'Zwei kleine Energie-Speicher hinter der Blase liefern Fruchtzucker als Treibstoff für Spermien!', matura: 'Produzieren ~60–70 % des Ejakulats: alkalisches, fruktosereiches Sekret als Schutz vor Säure.', uni: 'Paarige stark gewundene Drüsen dorsal des Fundus vesicae; Vereinigung mit Ampulla zum Ductus ejaculatorius.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const v = mkMesh(createOrganicSphere(0.078, [0.72, 1.35, 0.65], 18, 12, 0.08, 9), '#f59e0b', 0.44);
            v.position.set(s * 0.11, 0, 0);
            v.rotation.z = s * -0.45;
            g.add(v);
          });
          return g;
        }
      },
      {
        id: 'vas-deferens',
        label: 'Samenleiter',
        latin: 'Ductus deferens',
        color: '#facc15',
        assembledPos: [0, 0.04, -0.02],
        explodedOffset: [0, 0.18, -0.26],
        desc: { grundschule: 'Zwei muskulöse Leitungs-Schleifen transportieren reife Spermien vom Nebenhoden zur Prostata.', matura: 'Etwa 40 cm langer dickwandiger Gang mit kräftiger dreischichtiger glatter Muskulatur.', uni: 'Verlauf im Funiculus spermaticus durch den Leistenkanal, kreuzt Ureter und bildet Ampulla ductus deferentis.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(s * 0.15, -0.34, 0.04),
              new THREE.Vector3(s * 0.26, -0.04, 0.14),
              new THREE.Vector3(s * 0.24, 0.34, 0.04),
              new THREE.Vector3(s * 0.14, 0.40, -0.10),
              new THREE.Vector3(s * 0.06, 0.18, -0.14)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(c, 32, 0.020, 0.022, 10), '#facc15', 0.36));
          });
          return g;
        }
      },
      {
        id: 'epididymis',
        label: 'Nebenhoden',
        latin: 'Epididymis (Caput, Corpus, Cauda)',
        color: '#e879f9',
        assembledPos: [0, -0.32, -0.05],
        explodedOffset: [0, -0.34, -0.34],
        desc: { grundschule: 'Sitzt wie ein gebogener Helm am Hoden – hier reifen Spermien heran und lernen zu schwimmen!', matura: 'Enthält einen ~5–6 m langen, eng aufgeknäuelten Gang zur Ausreifung und Speicherung.', uni: 'Ductuli efferentes → Ductus epididymidis (Stereozilien zur Resorption und funktionellen Reifung).' },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(s * 0.14, 0.12, 0.03),
              new THREE.Vector3(s * 0.16, 0.04, -0.06),
              new THREE.Vector3(s * 0.15, -0.08, -0.05),
              new THREE.Vector3(s * 0.14, -0.12, 0.02)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(c, 18, 0.042, 0.024, 10), '#d946ef', 0.42));
          });
          return g;
        }
      },
      {
        id: 'testis',
        label: 'Hoden (Testis)',
        latin: 'Testis (Tubuli seminiferi & Leydig-Zellen)',
        color: '#f4a5b5',
        assembledPos: [0, -0.34, 0.05],
        explodedOffset: [0, -0.46, 0.16],
        desc: { grundschule: 'Bilden täglich Millionen neuer Samenzellen und das männliche Hormon Testosteron.', matura: 'Liegen im Hodensack (~2 °C kühler als Körperkern) für optimale Spermienreifung.', uni: 'Tunica albuginea, ~250–300 Lobuli mit Tubuli seminiferi (Sertoli-Zellen/Blut-Hoden-Schranke) & Leydig-Zellen.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            const t = mkMesh(createOrganicSphere(0.105, [0.82, 1.18, 0.90]), '#f4a5b5', 0.36, { clearcoat: 0.3 });
            t.position.set(s * 0.14, 0, 0);
            g.add(t);
          });
          return g;
        }
      },
      {
        id: 'urethra',
        label: 'Harnröhre (Urethra)',
        latin: 'Urethra masculina (Pars prostatica/spongiosa)',
        color: '#38bdf8',
        assembledPos: [0, -0.08, 0.16],
        explodedOffset: [0, -0.08, 0.56],
        desc: { grundschule: 'Leitet Urin aus der Blase sicher nach außen – durch die Prostata hindurch.', matura: 'Gemeinsamer Endabschnitt für Harn- und Samenwege mit sicherer Umschaltung über Schließmuskeln.', uni: 'Pars intramuralis, prostatica (Colliculus seminalis), membranacea (M. sphincter urethrae ext.) & spongiosa.' },
        buildObject: () => {
          const c = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, 0.24, -0.10),
            new THREE.Vector3(0, 0.04, -0.08),
            new THREE.Vector3(0, -0.14, 0.02),
            new THREE.Vector3(0, -0.12, 0.24)
          ]);
          return mkMesh(createTaperedTubeGeometry(c, 22, 0.028, 0.026, 12), '#38bdf8', 0.32, { clearcoat: 0.35 });
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Brain Assembly (Gehirn: Lappen, Balken, Thalamus, Hippocampus, Amygdala, Hypophyse, Kleinhirn, Hirnstamm) */
export function buildBrainAssembly(organId?: string): AssemblySpec {
  const titleMap: Record<string, string> = {
    kleinhirn: 'Kleinhirn & Gehirn — 3D-CAD-Explosion',
    hirnstamm: 'Hirnstamm & Gehirn — 3D-CAD-Explosion',
    rueckenmark: 'Gehirn & Rückenmark — 3D-CAD-Explosion',
    'periphere-nerven': 'Zentrales Nervensystem — 3D-CAD-Explosion'
  };
  return {
    title: (organId && titleMap[organId]) || 'Gehirn — 3D-CAD-Explosionsmodell',
    subtitle: {
      grundschule: 'Zerlege dein Gehirn in alle Lappen, den Balken, das Gedächtnis-Zentrum, Kleinhirn und Hirnstamm!',
      matura: 'Großhirnlappen, Corpus callosum, Thalamus, Hippocampus & Amygdala, Hypophyse, Kleinhirn & Hirnstamm',
      uni: 'Encephalon: Telencephalon, Limbisches System, Diencephalon, Cerebellum & Truncus encephali'
    },
    cameraPos: [1.58, 0.44, 2.25],
    parts: [
      {
        id: 'frontal',
        label: 'Stirnlappen (links & rechts)',
        latin: 'Lobus frontalis',
        color: '#e5989b',
        assembledPos: [0, 0.14, 0.26],
        explodedOffset: [0, 0.24, 0.44],
        desc: { grundschule: 'Hier entstehen deine Ideen, Pläne, bewusste Bewegungen und Sprache!', matura: 'Willkürmotorik (Gyrus praecentralis), Broca-Sprachzentrum und präfrontale Handlungsplanung.', uni: 'M1 (BA 4, Betz-Riesenzellen), prämotorischer Cortex, Broca (BA 44/45) & präfrontaler Cortex.' },
        buildObject: (m) => {
          const g = new THREE.Group();
          [-0.17, 0.17].forEach((x) => {
            const lobe = new THREE.Mesh(createOrganicSphere(0.24, [0.74, 0.90, 1.04], 24, 18, 0.03, 7), m.brain.clone());
            lobe.position.set(x, 0, 0);
            g.add(lobe);
          });
          return g;
        }
      },
      {
        id: 'parietal',
        label: 'Scheitellappen',
        latin: 'Lobus parietalis',
        color: '#f2cc8f',
        assembledPos: [0, 0.28, -0.06],
        explodedOffset: [0, 0.50, -0.08],
        desc: { grundschule: 'Spürt jede Berührung, Wärme, Kälte und sagt dir genau, wo deine Arme und Beine sind.', matura: 'Primär somatosensorischer Cortex (Gyrus postcentralis) & räumliche Orientierung.', uni: 'S1 (BA 3, 1, 2) mit somatotopem Homunkulus und posteriorer Assoziationscortex.' },
        buildObject: () => mkMesh(createOrganicSphere(0.28, [1.22, 0.72, 0.84], 24, 18, 0.03, 7), '#f2cc8f', 0.48)
      },
      {
        id: 'occipital',
        label: 'Hinterhauptslappen',
        latin: 'Lobus occipitalis',
        color: '#72b5e8',
        assembledPos: [0, 0.08, -0.34],
        explodedOffset: [0, 0.12, -0.56],
        desc: { grundschule: 'Das Kino in deinem Kopf – hier werden die Signale der Augen zu klaren Bildern!', matura: 'Primäre und sekundäre Sehrinde (V1–V5) für Farben, Kanten, Formen und Bewegung.', uni: 'Cortex striatus (BA 17, Gennari-Streifen) um den Sulcus calcarinus; dorsaler/ventraler Pfad.' },
        buildObject: () => mkMesh(createOrganicSphere(0.24, [1.12, 0.80, 0.84], 24, 18, 0.03, 7), '#72b5e8', 0.48)
      },
      {
        id: 'temporal',
        label: 'Schläfenlappen',
        latin: 'Lobus temporalis',
        color: '#90be6d',
        assembledPos: [0, -0.06, 0.02],
        explodedOffset: [-0.52, -0.14, 0.04],
        desc: { grundschule: 'Versteht Musik und gesprochene Wörter und hilft dir, Gesichter wiederzuerkennen.', matura: 'Primäre Hörrinde, Wernicke-Sprachverständnis und Zugang zum Langzeitgedächtnis.', uni: 'Heschl-Querwindungen (A1, BA 41/42), Wernicke-Areal (BA 22) & Gyrus fusiformis.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-0.29, 0.29].forEach((x) => {
            const t = mkMesh(createOrganicSphere(0.15, [0.68, 0.72, 1.55], 20, 14, 0.03, 7), '#90be6d', 0.48);
            t.position.set(x, 0, 0);
            g.add(t);
          });
          return g;
        }
      },
      {
        id: 'corpus-callosum',
        label: 'Balken (Corpus callosum)',
        latin: 'Corpus callosum',
        color: '#c7a4ff',
        assembledPos: [0, 0.11, 0.02],
        explodedOffset: [0, 0.28, 0.04],
        desc: { grundschule: 'Die gigantische Datenbrücke aus 200 Millionen Fasern zwischen linker und rechter Gehirnhälfte!', matura: 'Verbindet beide Hemisphären blitzschnell für abgestimmtes Denken und Bewegen.', uni: 'Größtes Kommissurensystem: Rostrum, Genu, Truncus und Splenium corporis callosi.' },
        buildObject: () => {
          const c = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, -0.02, 0.20),
            new THREE.Vector3(0, 0.09, 0.08),
            new THREE.Vector3(0, 0.09, -0.08),
            new THREE.Vector3(0, -0.02, -0.20)
          ]);
          const mesh = mkMesh(createTaperedTubeGeometry(c, 22, 0.055, 0.065, 12), '#c7a4ff', 0.42);
          mesh.scale.set(2.1, 0.85, 1.0);
          return mesh;
        }
      },
      {
        id: 'limbic',
        label: 'Hippocampus & Amygdala',
        latin: 'Hippocampus, Fornix & Corpus amygdaloideum',
        color: '#f472b6',
        assembledPos: [0, -0.04, 0.02],
        explodedOffset: [0.46, 0.02, 0.22],
        desc: { grundschule: 'Das Seepferdchen-Gedächtnis speichert neue Erinnerungen, der Mandelkern prüft Gefühle und Gefahren!', matura: 'Hippocampus überführt Kurz- in Langzeitgedächtnis; die Amygdala bewertet Emotionen wie Angst oder Freude.', uni: 'Archicortex (CA1–CA3, Gyrus dentatus, LTP) + Papez-Neuronenkreis + basolaterale Amygdala.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-1, 1].forEach((s) => {
            // Iconic C-shaped Fornix + Hippocampus arch
            const arch = new THREE.CatmullRomCurve3([
              new THREE.Vector3(s * 0.04, 0.06, 0.12),
              new THREE.Vector3(s * 0.08, 0.08, -0.04),
              new THREE.Vector3(s * 0.14, -0.02, -0.14),
              new THREE.Vector3(s * 0.16, -0.10, 0.02)
            ]);
            g.add(mkMesh(createTaperedTubeGeometry(arch, 24, 0.022, 0.038, 10), '#f472b6', 0.38));
            // Almond-shaped Amygdala at anterior tip!
            const amyg = mkMesh(new THREE.SphereGeometry(0.044, 14, 12), '#ec4899', 0.34);
            amyg.position.set(s * 0.16, -0.10, 0.07);
            g.add(amyg);
          });
          return g;
        }
      },
      {
        id: 'thalamus-pituitary',
        label: 'Thalamus & Hypophyse',
        latin: 'Thalamus & Hypophysis (Glandula pituitaria)',
        color: '#a855f7',
        assembledPos: [0, -0.04, 0.0],
        explodedOffset: [0.40, -0.08, -0.18],
        desc: { grundschule: 'Das schlaue Filter-Tor für alle Sinne und darunter die erbsengroße Chef-Hormondrüse.', matura: 'Der Thalamus filtert Sinneseindrücke vor der Großhirnrinde; die Hypophyse steuert andere Drüsen.', uni: 'Spezifische Umschaltkerne (VPL, VPM, CGL, CGM) + Adeno-/Neurohypophyse in der Sella turcica.' },
        buildObject: () => {
          const g = new THREE.Group();
          [-0.07, 0.07].forEach((x) => {
            const th = mkMesh(createOrganicSphere(0.085, [0.85, 0.78, 1.32]), '#a855f7', 0.4);
            th.position.set(x, 0.02, 0);
            g.add(th);
          });
          // Infundibulum stalk + Pituitary gland
          const stalk = mkMesh(new THREE.CylinderGeometry(0.014, 0.012, 0.10, 8), '#c084fc', 0.4);
          stalk.position.set(0, -0.08, 0.08);
          g.add(stalk);
          const pit = mkMesh(createOrganicSphere(0.046, [1.2, 0.85, 0.95]), '#e879f9', 0.34, { clearcoat: 0.4 });
          pit.position.set(0, -0.14, 0.09);
          g.add(pit);
          return g;
        }
      },
      {
        id: 'cerebellum',
        label: 'Kleinhirn',
        latin: 'Cerebellum (Hemisphaeria & Vermis)',
        color: '#c97e74',
        assembledPos: [0, -0.22, -0.26],
        explodedOffset: [0, -0.38, -0.52],
        desc: { grundschule: 'Dein Koordinations-Meister sorgt für perfekte Balance beim Radfahren, Werfen und Schreiben!', matura: 'Vergleicht geplante und echte Bewegung in Millisekunden; enthält über die Hälfte aller Neuronen.', uni: 'Dreischichtige Rinde mit Purkinje-Zellen (GABA), Kletter-/Moosfasern und tiefen Kleinhirnkernen.' },
        buildObject: (m) => {
          const g = new THREE.Group();
          [-0.14, 0.14].forEach((x) => {
            const hemi = new THREE.Mesh(createOrganicSphere(0.16, [1.0, 0.78, 0.92], 22, 16, 0.025, 14), m.cerebellum.clone());
            hemi.position.set(x, 0, 0);
            g.add(hemi);
          });
          const vermis = new THREE.Mesh(createOrganicSphere(0.10, [0.65, 0.72, 0.85]), m.cerebellum.clone());
          g.add(vermis);
          return g;
        }
      },
      {
        id: 'brainstem',
        label: 'Hirnstamm',
        latin: 'Mesencephalon, Pons & Medulla oblongata',
        color: '#cbbba9',
        assembledPos: [0, -0.34, -0.02],
        explodedOffset: [0, -0.58, 0.08],
        desc: { grundschule: 'Der verlässliche Autopilot regelt Atmung, Herzschlag, Schlucken und Wachheit rund um die Uhr.', matura: 'Besteht aus Mittelhirn, Brücke (Pons) und verlängertem Mark – Ursprung der meisten Hirnnerven.', uni: 'Hirnnervenkerne III–XII, ARAS, Prä-Bötzinger-Atemzentrum, Kreislaufzentrum & Pyramidenkreuzung.' },
        buildObject: () => {
          const g = new THREE.Group();
          const stem = mkMesh(new THREE.CylinderGeometry(0.082, 0.058, 0.40, 18), '#cbbba9', 0.48);
          g.add(stem);
          const pons = mkMesh(createOrganicSphere(0.105, [1.14, 0.76, 1.12]), '#d9cbb9', 0.48);
          pons.position.set(0, 0.07, 0.04);
          g.add(pons);
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Endocrine, Immune & Skin Assemblies */
export function buildEndocrineImmuneAssembly(organId?: string): AssemblySpec {
  if (organId === 'schilddruese') {
    return {
      title: 'Schilddrüse & Nebenschilddrüsen — 3D-CAD-Explosion',
      subtitle: {
        grundschule: 'Die schmetterlingsförmige Stoffwechsel-Drüse direkt vor deiner Luftröhre!',
        matura: 'Rechter/Linker Lappen, Isthmus, 4 Nebenschilddrüsen, Schilddrüsenfollikel & Luftröhre',
        uni: 'Glandula thyroidea (T₃/T₄, Calcitonin) & Glandulae parathyroideae (PTH) an der Trachea'
      },
      cameraPos: [0.95, 0.32, 2.25],
      parts: [
        {
          id: 'trachea-ref', label: 'Luftröhre & Kehlkopf (Lagebezug)', latin: 'Trachea & Larynx', color: '#cbd5e1',
          assembledPos: [0, 0.04, -0.10], explodedOffset: [0, 0.06, -0.38],
          desc: { grundschule: 'Die Schilddrüse schmiegt sich vorne direkt um die Luftröhre unter dem Kehlkopf.', matura: 'Liegt ventral der 2.–4. Trachealknorpelspange.', uni: 'Enge Nachbarschaft zum N. laryngeus recurrens dorsal der Lappen.' },
          buildObject: () => mkMesh(new THREE.CylinderGeometry(0.11, 0.11, 0.74, 20), '#cbd5e1', 0.44)
        },
        {
          id: 'thyroid-lobes', label: 'Rechter & Linker Schilddrüsenlappen', latin: 'Lobus dexter & sinister', color: '#c084fc',
          assembledPos: [0, -0.02, 0.04], explodedOffset: [0, 0.0, 0.24],
          desc: { grundschule: 'Wie zwei Flügel bilden sie T3 und T4 – das Gaspedal für deinen Stoffwechsel!', matura: 'Enthalten Follikel mit jodhaltigem Thyreoglobulin sowie C-Zellen für Calcitonin.', uni: 'TSH-regulierte Hormonsynthese (NIS-Jodidaufnahme, TPO) und Speicherung im Kolloid.' },
          buildObject: () => {
            const g = new THREE.Group();
            [-0.18, 0.18].forEach((x) => {
              const lobe = mkMesh(createOrganicSphere(0.14, [0.76, 1.55, 0.78]), '#c084fc', 0.36, { clearcoat: 0.32 });
              lobe.position.set(x, 0, 0);
              lobe.rotation.z = x > 0 ? -0.12 : 0.12;
              g.add(lobe);
            });
            return g;
          }
        },
        {
          id: 'isthmus', label: 'Isthmus (Mittelbrücke)', latin: 'Isthmus glandulae thyroideae', color: '#a855f7',
          assembledPos: [0, -0.06, 0.12], explodedOffset: [0, -0.08, 0.44],
          desc: { grundschule: 'Verbindet die beiden Schmetterlings-Flügel vorne vor der Luftröhre.', matura: 'Schmale Parenchymbrücke über der 2.–3. Knorpelspange.', uni: 'Gelegentlich mit Lobus pyramidalis als Relikt des Ductus thyroglossus.' },
          buildObject: () => mkMesh(createOrganicSphere(0.10, [1.55, 0.65, 0.45]), '#a855f7', 0.38)
        },
        {
          id: 'parathyroids', label: '4 Nebenschilddrüsen', latin: 'Glandulae parathyroideae', color: '#facc15',
          assembledPos: [0, -0.02, -0.04], explodedOffset: [0.46, 0.04, -0.12],
          desc: { grundschule: 'Vier winzige Linsen auf der Rückseite halten deinen Kalzium-Spiegel stabil!', matura: 'Bilden Parathormon (PTH), das Kalzium aus Knochen und Niere im Blut konstant hält.', uni: 'Hauptzellen mit Ca²⁺-sensing Receptor (CaSR) steuern PTH-Freisetzung & Calcitriol-Aktivierung.' },
          buildObject: () => {
            const g = new THREE.Group();
            [[-0.16, 0.10], [0.16, 0.10], [-0.16, -0.10], [0.16, -0.10]].forEach(([x, y]) => {
              const p = mkMesh(new THREE.SphereGeometry(0.036, 12, 10), '#facc15', 0.34);
              p.position.set(x, y, 0);
              g.add(p);
            });
            return g;
          }
        }
      ]
    };
  }

  if (organId === 'nebennieren' || organId === 'hypothalamus-hypophyse') {
    return {
      title: 'Nebenniere — 3D-Schalen-Explosion',
      subtitle: {
        grundschule: 'Schäle die Rinden-Schichten auf bis zum Adrenalin-Kern!',
        matura: 'Kapsel, Zona glomerulosa, Zona fasciculata, Zona reticularis & Nebennierenmark',
        uni: 'Glandula suprarenalis: Steroidzonen der Rinde & chromaffines Mark'
      },
      cameraPos: [1.28, 0.42, 2.08],
      parts: [
        { id: 'cap', label: 'Drüsenkapsel', latin: 'Capsula fibrosa', color: '#cbd5e1', assembledPos: [0, 0, 0], explodedOffset: [-0.50, 0.10, 0], desc: { grundschule: 'Äußere schützende Hülle.', matura: 'Bindegewebskapsel mit zuführenden Gefäßen.', uni: 'Gefäßführende Trabekel und subkapsulärer Plexus.' }, buildObject: () => mkMesh(new THREE.SphereGeometry(0.40, 24, 18, 0, Math.PI * 1.35), '#cbd5e1', 0.42, { transparent: true, opacity: 0.44 }) },
        { id: 'glom', label: 'Zona glomerulosa (Aldosteron)', latin: 'Mineralokortikoide', color: '#fde047', assembledPos: [0, 0, 0], explodedOffset: [-0.16, 0.06, 0.16], desc: { grundschule: 'Regelt deinen Salz- und Wasserhaushalt.', matura: 'Bildet Aldosteron im RAAS-Blutdrucksystem.', uni: 'Steigert ENaC & Na⁺/K⁺-ATPase im Sammelrohr.' }, buildObject: () => mkMesh(new THREE.SphereGeometry(0.32, 24, 18, 0, Math.PI * 1.45), '#fde047', 0.42) },
        { id: 'fasc', label: 'Zona fasciculata (Cortisol)', latin: 'Glukokortikoide', color: '#f59e0b', assembledPos: [0, 0, 0], explodedOffset: [0.16, 0, 0.24], desc: { grundschule: 'Stellt bei Stress schnell Energie bereit.', matura: 'Größte Rindenzone; ACTH-gesteuerte Cortisol-Synthese.', uni: 'Spongiozyten; fördert Glukoneogenese und wirkt antiphlogistisch.' }, buildObject: () => mkMesh(new THREE.SphereGeometry(0.23, 22, 16, 0, Math.PI * 1.55), '#f59e0b', 0.44) },
        { id: 'med', label: 'Nebennierenmark (Adrenalin)', latin: 'Medulla suprarenalis', color: '#dc2626', assembledPos: [0, 0, 0], explodedOffset: [0.50, -0.06, 0.28], desc: { grundschule: 'Schüttet bei Aufregung blitzschnell Adrenalin für Extra-Power aus!', matura: 'Adrenalin (~80 %) und Noradrenalin (~20 %) bei Sympathikus-Aktivierung.', uni: 'Modifizierte sympathische Ganglienzellen (chromaffine Zellen, PNMT).' }, buildObject: () => mkMesh(new THREE.SphereGeometry(0.14, 18, 14), '#dc2626', 0.34, { clearcoat: 0.35 }) }
      ]
    };
  }

  return {
    title: 'Lymphknoten & Immunzentrum — 3D-Explosion',
    subtitle: {
      grundschule: 'Entdecke das Innere einer Körper-Abwehrstation für Bakterien und Viren!',
      matura: 'Kapsel & Randsinus, B-Zell-Follikel (Antikörper), T-Zell-Parakortex & Markstränge',
      uni: 'Nodus lymphoideus: Subkapsulärsinus, Keimzentren, HEV-Parakortex & Medulla'
    },
    cameraPos: [1.18, 0.44, 2.25],
    parts: [
      {
        id: 'cap', label: 'Kapsel & Randsinus', latin: 'Capsula & Sinus subcapsularis', color: '#10b981',
        assembledPos: [0, 0, 0], explodedOffset: [-0.46, 0, -0.10],
        desc: { grundschule: 'Die äußere Filter-Hülle fängt Lymphe und Eindringlinge über viele Eingänge auf.', matura: 'Mehrere zuführende Lymphgefäße (Vasa afferentia) leiten Gewebsflüssigkeit in den Randsinus.', uni: 'Subkapsuläre Makrophagen präsentieren Antigene direkt den B-Zell-Follikeln.' },
        buildObject: () => {
          const m = mkMesh(new THREE.SphereGeometry(0.42, 24, 18, 0, Math.PI * 1.45), '#10b981', 0.4, { transparent: true, opacity: 0.42 });
          m.scale.set(1.22, 0.9, 0.72);
          return m;
        }
      },
      {
        id: 'fol', label: 'B-Zell-Follikel & Keimzentren', latin: 'Folliculi lymphoidei', color: '#38bdf8',
        assembledPos: [-0.14, 0.06, 0.08], explodedOffset: [-0.20, 0.26, 0.40],
        desc: { grundschule: 'Die Antikörper-Werkstätten: hier lernen B-Zellen passgenaue Abwehr-Schlüssel zu bauen!', matura: 'Sekundärfollikel mit Keimzentren bilden hochspezifische Antikörper gegen Bakterien & Viren.', uni: 'Somatische Hypermutation, Affinitätsreifung & Immunglobulin-Klassenwechsel mit Tfh-Zellen.' },
        buildObject: () => {
          const g = new THREE.Group();
          [[-0.12, 0.09, 0], [0.10, 0.12, 0.03], [-0.08, -0.12, 0.02], [0.12, -0.08, -0.02]].forEach(([x, y, z]) => {
            const f = mkMesh(new THREE.SphereGeometry(0.092, 16, 14), '#38bdf8', 0.34, { clearcoat: 0.3 });
            f.position.set(x, y, z);
            g.add(f);
          });
          return g;
        }
      },
      {
        id: 'para', label: 'T-Zell-Zone (Parakortex)', latin: 'Paracortex & HEV', color: '#c084fc',
        assembledPos: [0.06, 0, 0], explodedOffset: [0.18, 0.04, 0.14],
        desc: { grundschule: 'Hier treffen dendritische Späher auf T-Helferzellen und T-Killerzellen gegen Viren!', matura: 'Antigenpräsentation über MHC-I und MHC-II aktiviert gezielt zelluläre Immunantworten.', uni: 'T-Lymphozyten wandern über hochendotheliale Venolen (HEV) ein; CD4⁺- & CD8⁺-Priming.' },
        buildObject: () => mkMesh(createOrganicSphere(0.20, [1.0, 0.92, 0.85]), '#c084fc', 0.42)
      },
      {
        id: 'med', label: 'Markstränge & Abfluss', latin: 'Medulla & Vas efferens', color: '#fbbf24',
        assembledPos: [0.28, 0, 0], explodedOffset: [0.58, -0.06, 0.14],
        desc: { grundschule: 'Gereinigte Lymphe, Antikörper und aktivierte Abwehrzellen strömen wieder hinaus in den Körper.', matura: 'Plasmazellen geben große Mengen Antikörper in die abfließende Lymphe ab.', uni: 'Markstränge mit Plasmazellen und Marksinus; Austritt am Hilus über das Vas efferens.' },
        buildObject: () => {
          const g = new THREE.Group();
          const out = mkMesh(new THREE.CylinderGeometry(0.058, 0.064, 0.42, 14), '#fbbf24', 0.36);
          out.rotation.z = Math.PI / 2;
          g.add(out);
          return g;
        }
      }
    ]
  };
}

/** Textbook-grade 3D CAD Skin Block Assembly (Haut) */
export function buildSkinAssembly(): AssemblySpec {
  return {
    title: 'Haut — 3D-Schichten-Explosion',
    subtitle: {
      grundschule: 'Hebe die drei Stockwerke deiner Haut auseinander und entdecke Haar, Schweißdrüse & Fettpolster!',
      matura: 'Epidermis, Dermis, Haarfollikel & Talgdrüse, Schweißdrüse, Hautgefäße & Subkutis',
      uni: 'Integumentum commune: Epidermis, Corium, Anhangsgebilde & Tela subcutanea'
    },
    cameraPos: [1.48, 0.90, 1.88],
    parts: [
      {
        id: 'epidermis', label: 'Oberhaut (Epidermis)', latin: 'Epidermis', color: '#e6b898',
        assembledPos: [0, 0.24, 0], explodedOffset: [0, 0.46, 0],
        desc: { grundschule: 'Die wasserdichte Schutzschicht außen – sie erneuert sich alle 4 Wochen komplett!', matura: 'Gefäßfreies, mehrschichtig verhorntes Plattenepithel mit Melanozyten (UV-Schutz).', uni: 'Stratum basale bis corneum; Keratinozyten, Melanozyten, Langerhans- & Merkel-Zellen.' },
        buildObject: () => mkMesh(new THREE.BoxGeometry(0.88, 0.11, 0.68), '#e6b898', 0.54)
      },
      {
        id: 'dermis', label: 'Lederhaut (Dermis)', latin: 'Dermis (Corium)', color: '#d97a7c',
        assembledPos: [0, 0.03, 0], explodedOffset: [0, 0.06, 0],
        desc: { grundschule: 'Reißfestes Leder-Polster mit Tastfühlern für Druck, Kälte, Wärme und Schmerz.', matura: 'Kollagen- und Elastinnetz, Kapillaren zur Thermoregulation und Tastkörperchen.', uni: 'Stratum papillare & reticulare; Meissner-/Ruffini-Körperchen und kutane AV-Anastomosen.' },
        buildObject: () => mkMesh(new THREE.BoxGeometry(0.88, 0.28, 0.68), '#d97a7c', 0.48)
      },
      {
        id: 'hair', label: 'Haar, Follikel & Talgdrüse', latin: 'Folliculus pili & Gl. sebacea', color: '#3f3f46',
        assembledPos: [-0.22, 0.22, 0.08], explodedOffset: [-0.26, 0.28, 0.34],
        desc: { grundschule: 'Ein winziger Muskel stellt das Haar bei Kälte auf – dann bekommst du Gänsehaut!', matura: 'Mit pflegender Talgdrüse (Sebum) und dem kleinen Haaraufrichtemuskel (M. arrector pili).', uni: 'Holokrine Talgdrüse & sympathisch (α₁) gesteuerte Piloerektion.' },
        buildObject: () => {
          const g = new THREE.Group();
          const shaft = mkMesh(new THREE.CylinderGeometry(0.018, 0.030, 0.68, 12), '#3f3f46', 0.45);
          shaft.rotation.z = 0.15;
          g.add(shaft);
          const bulb = mkMesh(new THREE.SphereGeometry(0.048, 12, 10), '#52525b', 0.45);
          bulb.position.set(0.05, -0.32, 0);
          g.add(bulb);
          const seb = mkMesh(createOrganicSphere(0.055, [0.9, 1.1, 0.8]), '#fde047', 0.46);
          seb.position.set(-0.06, -0.04, 0.02);
          g.add(seb);
          return g;
        }
      },
      {
        id: 'sweat', label: 'Schweißdrüse', latin: 'Glandula sudorifera eccrina', color: '#38bdf8',
        assembledPos: [0.22, 0.04, 0.12], explodedOffset: [0.34, 0.10, 0.34],
        desc: { grundschule: 'Kühlt dich beim Sport oder im Sommer durch Verdunstungskälte ab!', matura: 'Aufgeknäuelte Drüse in der Tiefe mit geschlängeltem Ausführungsgang zur Hautpore.', uni: 'Ekkrine Schweißdrüse; sympathisch-cholinerg (M₃) innerviert, bis >1 L/h bei Hitze.' },
        buildObject: () => {
          const c = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, 0.28, 0),
            new THREE.Vector3(0.02, 0.12, 0),
            new THREE.Vector3(-0.02, -0.04, 0.02),
            new THREE.Vector3(0.08, -0.14, 0.05),
            new THREE.Vector3(-0.05, -0.19, -0.03),
            new THREE.Vector3(0.04, -0.22, 0.04)
          ]);
          return mkMesh(createTaperedTubeGeometry(c, 32, 0.022, 0.028, 10), '#38bdf8', 0.28, { clearcoat: 0.4 });
        }
      },
      {
        id: 'subcutis', label: 'Unterhaut (Fettpolster)', latin: 'Tela subcutanea (Subcutis)', color: '#f59e0b',
        assembledPos: [0, -0.24, 0], explodedOffset: [0, -0.44, 0],
        desc: { grundschule: 'Die weiche Wärme-Decke aus Fettläppchen polstert Stöße ab und speichert Energie.', matura: 'Isolationsschicht, mechanischer Stoßdämpfer und Energiespeicher mit großen Nerven & Gefäßen.', uni: 'Adipozyten-Läppchen, Retinacula cutis und Vater-Pacini-Lamellenkörperchen (Vibration).' },
        buildObject: (m) => new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.24, 0.68), m.fat.clone())
      }
    ]
  };
}
