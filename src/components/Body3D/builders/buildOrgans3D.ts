import * as THREE from 'three';
import type { BiologicalSex } from '../../../types/anatomy';
import type { TissueMaterialSet } from '../../../three/tissueMaterials';

export interface Organs3DResult {
  organsGroup: THREE.Group;
  heartMesh: THREE.Group;
}

export function buildOrgans3D(sex: BiologicalSex, mats: TissueMaterialSet): Organs3DResult {
  const g = new THREE.Group();
  g.name = 'layer_organs';

  // === BRAIN (Left & Right Gyri Hemispheres, Cerebellum, Brainstem) ===
  const brainG = new THREE.Group();
  brainG.userData.organId = 'grosshirn';
  [-1, 1].forEach((s) => {
    const hemi = new THREE.Mesh(new THREE.SphereGeometry(0.056, 24, 20), mats.brain);
    hemi.scale.set(0.68, 0.92, 1.18);
    hemi.position.set(s * 0.026, 0.865, -0.004);
    hemi.userData.organId = 'grosshirn';
    brainG.add(hemi);
  });
  const cerebellum = new THREE.Mesh(new THREE.SphereGeometry(0.034, 18, 16), mats.cerebellum);
  cerebellum.scale.set(1.25, 0.68, 0.82);
  cerebellum.position.set(0, 0.798, -0.044);
  cerebellum.userData.organId = 'kleinhirn';
  brainG.add(cerebellum);

  const brainstem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.010, 0.068, 12), mats.brain);
  brainstem.position.set(0, 0.768, -0.016);
  brainstem.rotation.x = 0.22;
  brainstem.userData.organId = 'hirnstamm';
  brainG.add(brainstem);
  g.add(brainG);

  // === LARYNX, RINGED TRACHEA & BRONCHI ===
  const tracheaG = new THREE.Group();
  const larynx = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.036, 14), mats.cartilage);
  larynx.position.set(0, 0.675, 0.028);
  larynx.userData.organId = 'kehlkopf';
  tracheaG.add(larynx);

  const trachea = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.145, 14), mats.trachea);
  trachea.position.set(0, 0.585, 0.018);
  trachea.userData.organId = 'luftroehre';
  tracheaG.add(trachea);

  for (let i = 0; i < 8; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.015, 0.0026, 8, 16), mats.cartilage);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0.642 - i * 0.016, 0.018);
    tracheaG.add(ring);
  }
  g.add(tracheaG);

  // === LOBED LUNGS ===
  [-1, 1].forEach((s) => {
    const lung = new THREE.Mesh(new THREE.SphereGeometry(0.088, 22, 18), mats.lung);
    lung.scale.set(s === -1 ? 0.80 : 0.72, 1.38, 0.84);
    lung.position.set(s * 0.072, 0.480, 0.014);
    lung.userData.organId = 'lunge';
    g.add(lung);
  });

  // === 3D HEART (animated subtle beat in render loop!) ===
  const heartMesh = new THREE.Group();
  heartMesh.position.set(0.018, 0.468, 0.044);
  heartMesh.rotation.z = -0.24;
  heartMesh.userData.organId = 'herz';

  const ventricles = new THREE.Mesh(new THREE.SphereGeometry(0.046, 22, 18), mats.heart);
  ventricles.scale.set(0.92, 1.18, 0.86);
  ventricles.userData.organId = 'herz';
  heartMesh.add(ventricles);

  const aortaCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.006, 0.036, 0.006),
    new THREE.Vector3(-0.002, 0.078, 0.002),
    new THREE.Vector3(0.014, 0.082, -0.022),
    new THREE.Vector3(0.010, 0.030, -0.038)
  ]);
  const aortaArch = new THREE.Mesh(new THREE.TubeGeometry(aortaCurve, 18, 0.013, 12, false), mats.artery);
  heartMesh.add(aortaArch);

  const pulmCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.018, 0.024, 0.018),
    new THREE.Vector3(0.006, 0.056, 0.012),
    new THREE.Vector3(0.036, 0.056, -0.006)
  ]);
  heartMesh.add(new THREE.Mesh(new THREE.TubeGeometry(pulmCurve, 12, 0.010, 10, false), mats.vein));
  g.add(heartMesh);

  // === DIAPHRAGM DOME ===
  const diaphragm = new THREE.Mesh(new THREE.SphereGeometry(0.132, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.45), mats.diaphragm);
  diaphragm.scale.set(1.06, 0.42, 0.66);
  diaphragm.position.set(0, 0.352, 0.006);
  diaphragm.userData.organId = 'zwerchfell';
  g.add(diaphragm);

  // === LIVER & GALLBLADDER ===
  const liver = new THREE.Mesh(new THREE.SphereGeometry(0.078, 22, 18), mats.liver);
  liver.scale.set(1.16, 0.62, 0.80);
  liver.rotation.z = 0.14;
  liver.position.set(-0.044, 0.338, 0.028);
  liver.userData.organId = 'leber';
  g.add(liver);

  const gb = new THREE.Mesh(new THREE.SphereGeometry(0.016, 14, 12), mats.gallbladder);
  gb.scale.set(0.85, 1.38, 0.85);
  gb.position.set(-0.046, 0.292, 0.058);
  gb.userData.organId = 'gallenblase';
  g.add(gb);

  // === STOMACH, SPLEEN & PANCREAS ===
  const stomachCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.018, 0.355, 0.022),
    new THREE.Vector3(0.068, 0.320, 0.030),
    new THREE.Vector3(0.058, 0.268, 0.038),
    new THREE.Vector3(0.008, 0.266, 0.024)
  ]);
  const stomach = new THREE.Mesh(new THREE.TubeGeometry(stomachCurve, 20, 0.030, 14, false), mats.stomach);
  stomach.userData.organId = 'magen';
  g.add(stomach);

  const spleen = new THREE.Mesh(new THREE.SphereGeometry(0.030, 16, 14), mats.spleen);
  spleen.scale.set(0.65, 1.25, 0.90);
  spleen.position.set(0.096, 0.328, -0.010);
  spleen.userData.organId = 'milz';
  g.add(spleen);

  const pancreas = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.095, 8, 12), mats.pancreas);
  pancreas.rotation.z = Math.PI / 2 - 0.12;
  pancreas.position.set(0.012, 0.262, -0.004);
  pancreas.userData.organId = 'bauchspeicheldruese';
  g.add(pancreas);

  // === RETROPERITONEAL KIDNEYS & ADRENALS ===
  [-1, 1].forEach((s) => {
    const ky = s === -1 ? 0.242 : 0.258;
    const kidney = new THREE.Mesh(new THREE.SphereGeometry(0.026, 16, 14), mats.kidney);
    kidney.scale.set(0.76, 1.32, 0.65);
    kidney.position.set(s * 0.064, ky, -0.026);
    kidney.userData.organId = 'nieren';
    g.add(kidney);

    const adrenal = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.022, 6), mats.endocrine);
    adrenal.position.set(s * 0.064, ky + 0.038, -0.026);
    adrenal.userData.organId = 'nebennieren';
    g.add(adrenal);

    // Ureter
    const uCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.056, ky - 0.016, -0.022),
      new THREE.Vector3(s * 0.042, 0.16, -0.008),
      new THREE.Vector3(s * 0.018, 0.072, 0.022)
    ]);
    const ureter = new THREE.Mesh(new THREE.TubeGeometry(uCurve, 14, 0.0042, 8, false), mats.tendon);
    ureter.userData.organId = 'harnleiter';
    g.add(ureter);
  });

  // === LARGE & SMALL INTESTINE ===
  const colonCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.088, 0.118, 0.024),
    new THREE.Vector3(-0.092, 0.255, 0.024),
    new THREE.Vector3(-0.030, 0.242, 0.046),
    new THREE.Vector3(0.048, 0.246, 0.046),
    new THREE.Vector3(0.090, 0.258, 0.020),
    new THREE.Vector3(0.088, 0.125, 0.020),
    new THREE.Vector3(0.036, 0.095, 0.004),
    new THREE.Vector3(0.002, 0.046, -0.018)
  ]);
  const colon = new THREE.Mesh(new THREE.TubeGeometry(colonCurve, 44, 0.024, 12, false), mats.colon);
  colon.userData.organId = 'dickdarm';
  g.add(colon);

  // Coiled small intestine loops
  const siPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    const x = Math.sin(t * Math.PI * 7) * 0.056;
    const y = 0.228 - t * 0.115;
    const z = 0.032 + Math.cos(t * Math.PI * 5) * 0.016;
    siPts.push(new THREE.Vector3(x, y, z));
  }
  const smallInt = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(siPts), 64, 0.013, 10, false), mats.smallIntestine);
  smallInt.userData.organId = 'duenndarm';
  g.add(smallInt);

  // === URINARY BLADDER ===
  const bladder = new THREE.Mesh(new THREE.SphereGeometry(0.030, 16, 14), mats.bladder);
  bladder.scale.set(1.12, 0.88, 0.96);
  bladder.position.set(0, 0.068, 0.034);
  bladder.userData.organId = 'harnblase';
  g.add(bladder);

  // === SEX-SPECIFIC REPRODUCTIVE ORGANS (medically accurate) ===
  if (sex === 'female') {
    const uterus = new THREE.Mesh(new THREE.SphereGeometry(0.026, 16, 14), mats.repro);
    uterus.scale.set(1.0, 1.32, 0.72);
    uterus.position.set(0, 0.058, 0.002);
    uterus.userData.organId = 'fortpflanzung-w';
    g.add(uterus);

    [-1, 1].forEach((s) => {
      const tube = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.018, 0.076, 0.002),
        new THREE.Vector3(s * 0.048, 0.082, 0.0),
        new THREE.Vector3(s * 0.062, 0.066, -0.006)
      ]);
      const tMesh = new THREE.Mesh(new THREE.TubeGeometry(tube, 10, 0.0045, 8, false), mats.repro);
      tMesh.userData.organId = 'fortpflanzung-w';
      g.add(tMesh);
      const ovary = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 10), mats.repro);
      ovary.scale.set(1.2, 0.82, 0.82);
      ovary.position.set(s * 0.060, 0.058, -0.006);
      ovary.userData.organId = 'fortpflanzung-w';
      g.add(ovary);
    });
  } else {
    const prostate = new THREE.Mesh(new THREE.SphereGeometry(0.019, 14, 12), mats.repro);
    prostate.position.set(0, 0.036, 0.024);
    prostate.userData.organId = 'fortpflanzung-m';
    g.add(prostate);

    // Vas deferens + testes/epididymis (external anatomical positioning)
    [-1, 1].forEach((s) => {
      const vas = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.012, 0.038, 0.026),
        new THREE.Vector3(s * 0.036, 0.024, 0.052),
        new THREE.Vector3(s * 0.020, -0.038, 0.040)
      ]);
      const vMesh = new THREE.Mesh(new THREE.TubeGeometry(vas, 12, 0.003, 8, false), mats.repro);
      vMesh.userData.organId = 'fortpflanzung-m';
      g.add(vMesh);

      const testis = new THREE.Mesh(new THREE.SphereGeometry(0.016, 14, 12), mats.repro);
      testis.scale.set(0.86, 1.24, 0.96);
      testis.position.set(s * 0.018, -0.048, 0.036);
      testis.userData.organId = 'fortpflanzung-m';
      g.add(testis);
    });
  }

  return { organsGroup: g, heartMesh };
}
