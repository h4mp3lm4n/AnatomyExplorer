import * as THREE from 'three';
import type { BiologicalSex } from '../../../types/anatomy';
import type { TissueMaterialSet } from '../../../three/tissueMaterials';

export interface VascularAndNeuralResult {
  vesselsGroup: THREE.Group;
  nervesGroup: THREE.Group;
  lymphEndocrineGroup: THREE.Group;
  impulseParticles: { mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; speed: number; offset: number }[];
}

function tube(
  parent: THREE.Group,
  pts: [number, number, number][],
  r: number,
  mat: THREE.Material,
  segs = 14
): THREE.CatmullRomCurve3 {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  const geo = new THREE.TubeGeometry(curve, segs, r, 7, false);
  parent.add(new THREE.Mesh(geo, mat));
  return curve;
}

/** Adds delicate secondary & tertiary twigs along any major vessel/nerve curve for true fine wiring */
function addFineTwigs(
  parent: THREE.Group,
  curve: THREE.CatmullRomCurve3,
  count: number,
  baseLength: number,
  radius: number,
  mat: THREE.Material,
  seed: number
) {
  for (let i = 1; i <= count; i++) {
    const t = i / (count + 1);
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const ang = seed + i * 2.18;
    const dir = new THREE.Vector3(
      Math.cos(ang) * 0.85,
      (i % 2 === 0 ? -0.35 : 0.15),
      Math.sin(ang) * 0.55
    ).normalize();
    const mid = p.clone().addScaledVector(dir, baseLength * 0.55).addScaledVector(tan, baseLength * 0.25);
    const end = p.clone().addScaledVector(dir, baseLength).addScaledVector(tan, baseLength * 0.35);
    const twig = new THREE.CatmullRomCurve3([p, mid, end]);
    parent.add(new THREE.Mesh(new THREE.TubeGeometry(twig, 6, radius, 5, false), mat));
  }
}

export function buildVesselsNervesLymph3D(
  sex: BiologicalSex,
  mats: TissueMaterialSet
): VascularAndNeuralResult {
  const isF = sex === 'female';
  const shX = isF ? 0.184 : 0.212;
  const hipX = isF ? 0.098 : 0.092;

  // === ULTRA-FINE 3D VASCULAR TREE (Arteries & Veins) ===
  const vesselsGroup = new THREE.Group();
  vesselsGroup.name = 'layer_vessels';

  // Descending Aorta & Inferior Vena Cava
  const aorta = tube(
    vesselsGroup,
    [
      [0.012, 0.52, -0.008],
      [0.008, 0.36, -0.020],
      [-0.006, 0.10, -0.018]
    ],
    0.011,
    mats.artery,
    20
  );
  addFineTwigs(vesselsGroup, aorta, 8, 0.055, 0.0028, mats.artery, 0.5);

  const ivc = tube(
    vesselsGroup,
    [
      [-0.012, 0.49, -0.012],
      [-0.018, 0.32, -0.022],
      [-0.022, 0.10, -0.018]
    ],
    0.011,
    mats.vein,
    20
  );
  addFineTwigs(vesselsGroup, ivc, 8, 0.052, 0.0026, mats.vein, 1.4);

  [-1, 1].forEach((s) => {
    // Carotid Artery & Jugular Vein branching into fine cranial vessels
    const car = tube(vesselsGroup, [[s * 0.020, 0.56, 0.008], [s * 0.032, 0.72, 0.008], [s * 0.028, 0.86, 0.018]], 0.0055, mats.artery, 12);
    addFineTwigs(vesselsGroup, car, 5, 0.038, 0.0018, mats.artery, s * 2);

    const jug = tube(vesselsGroup, [[s * 0.028, 0.56, 0.004], [s * 0.040, 0.72, 0.002], [s * 0.034, 0.85, -0.008]], 0.0052, mats.vein, 12);
    addFineTwigs(vesselsGroup, jug, 4, 0.034, 0.0016, mats.vein, s * 3);

    // Subclavian → Brachial → Radial & Ulnar + Digital twigs
    const armA = tube(
      vesselsGroup,
      [
        [s * 0.022, 0.57, 0.008],
        [s * shX, 0.565, 0.008],
        [s * (shX + 0.052), 0.39, 0.012],
        [s * (shX + 0.112), 0.09, 0.028]
      ],
      0.0052,
      mats.artery,
      18
    );
    addFineTwigs(vesselsGroup, armA, 9, 0.032, 0.0016, mats.artery, s * 1.1);

    const armV = tube(
      vesselsGroup,
      [
        [s * 0.026, 0.56, 0.002],
        [s * (shX + 0.012), 0.55, 0.016],
        [s * (shX + 0.064), 0.38, 0.020],
        [s * (shX + 0.122), 0.09, 0.032]
      ],
      0.0046,
      mats.vein,
      18
    );
    addFineTwigs(vesselsGroup, armV, 8, 0.028, 0.0015, mats.vein, s * 2.7);

    // Digital vessels for all 5 fingers
    for (let f = -2; f <= 2; f++) {
      tube(
        vesselsGroup,
        [
          [s * (shX + 0.112), 0.09, 0.028],
          [s * (shX + 0.125 + f * 0.008), 0.01, 0.034]
        ],
        0.0016,
        mats.artery,
        5
      );
    }

    // Iliac → Femoral → Popliteal → Tibial + Foot arches
    const legA = tube(
      vesselsGroup,
      [
        [-0.006, 0.10, -0.018],
        [s * (hipX * 0.72), 0.04, 0.018],
        [s * hipX, -0.22, 0.020],
        [s * (hipX - 0.010), -0.46, -0.014],
        [s * (hipX - 0.014), -0.90, 0.004],
        [s * (hipX - 0.014), -0.94, 0.095]
      ],
      0.0062,
      mats.artery,
      22
    );
    addFineTwigs(vesselsGroup, legA, 12, 0.040, 0.0018, mats.artery, s * 1.9);

    const legV = tube(
      vesselsGroup,
      [
        [-0.022, 0.10, -0.018],
        [s * (hipX * 0.84), 0.04, 0.026],
        [s * (hipX + 0.016), -0.22, 0.028],
        [s * (hipX + 0.002), -0.46, 0.004],
        [s * (hipX - 0.004), -0.90, 0.014],
        [s * (hipX - 0.008), -0.94, 0.090]
      ],
      0.0056,
      mats.vein,
      22
    );
    addFineTwigs(vesselsGroup, legV, 10, 0.036, 0.0016, mats.vein, s * 3.1);
  });

  // === ULTRA-FINE 3D NERVOUS SYSTEM (Spinal Cord, 31 Roots, Plexuses, Fine Wiring) ===
  const nervesGroup = new THREE.Group();
  nervesGroup.name = 'layer_nerves';
  const impulseParticles: VascularAndNeuralResult['impulseParticles'] = [];

  // Spinal cord
  const cordCurve = tube(
    nervesGroup,
    [
      [0, 0.78, -0.018],
      [0, 0.56, -0.042],
      [0, 0.34, -0.032],
      [0, 0.18, -0.038]
    ],
    0.0075,
    mats.nerve,
    24
  );

  // Cauda equina fine roots
  for (let i = -3; i <= 3; i++) {
    tube(
      nervesGroup,
      [
        [i * 0.003, 0.18, -0.038],
        [i * 0.008, 0.10, -0.038],
        [i * 0.012, 0.04, -0.030]
      ],
      0.0018,
      mats.nerve,
      8
    );
  }

  // 12 pairs of intercostal nerves wrapping along ribs
  for (let i = 0; i < 12; i++) {
    const y = 0.59 - i * 0.0285;
    const w = 0.096 + Math.sin((i / 11) * Math.PI * 0.85) * 0.052;
    [-1, 1].forEach((s) => {
      tube(
        nervesGroup,
        [
          [0, y, -0.040],
          [s * w, y - 0.016, 0.006],
          [s * (w * 0.65), y - 0.026, 0.080]
        ],
        0.0018,
        mats.nerve,
        10
      );
    });
  }

  // Brachial plexus, Radial, Median & Ulnar nerves + fine twigs
  const mainPaths: THREE.CatmullRomCurve3[] = [cordCurve];
  [-1, 1].forEach((s) => {
    const armN1 = tube(
      nervesGroup,
      [
        [0, 0.65, -0.036],
        [s * shX, 0.58, -0.004],
        [s * (shX + 0.058), 0.39, 0.002],
        [s * (shX + 0.120), 0.08, 0.020],
        [s * (shX + 0.132), 0.0, 0.030]
      ],
      0.0036,
      mats.nerve,
      20
    );
    addFineTwigs(nervesGroup, armN1, 11, 0.032, 0.0014, mats.nerve, s * 1.5);
    mainPaths.push(armN1);

    // Parallel ulnar / radial wire
    const armN2 = tube(
      nervesGroup,
      [
        [0, 0.62, -0.036],
        [s * (shX - 0.01), 0.56, -0.018],
        [s * (shX + 0.044), 0.39, -0.016],
        [s * (shX + 0.106), 0.09, 0.012]
      ],
      0.0024,
      mats.nerve,
      16
    );
    addFineTwigs(nervesGroup, armN2, 7, 0.026, 0.0012, mats.nerve, s * 2.2);

    // Sciatic nerve (thick dorsal wire) → Tibial & Common Fibular
    const sciatic = tube(
      nervesGroup,
      [
        [0, 0.16, -0.038],
        [s * (hipX * 0.85), 0.04, -0.052],
        [s * hipX, -0.24, -0.042],
        [s * (hipX - 0.010), -0.46, -0.028],
        [s * (hipX - 0.016), -0.91, -0.016],
        [s * (hipX - 0.016), -0.95, 0.092]
      ],
      0.0042,
      mats.nerve,
      22
    );
    addFineTwigs(nervesGroup, sciatic, 13, 0.038, 0.0014, mats.nerve, s * 0.8);
    mainPaths.push(sciatic);

    // Femoral nerve (anterior)
    const femoral = tube(
      nervesGroup,
      [
        [0, 0.22, -0.034],
        [s * (hipX * 0.78), 0.06, 0.024],
        [s * (hipX - 0.008), -0.28, 0.034],
        [s * (hipX - 0.012), -0.48, 0.024]
      ],
      0.0028,
      mats.nerve,
      14
    );
    addFineTwigs(nervesGroup, femoral, 7, 0.030, 0.0012, mats.nerve, s * 4.1);
  });

  // Animated glowing neural impulse dots
  const pulseGeo = new THREE.SphereGeometry(0.0085, 8, 8);
  const pulseMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    clippingPlanes: mats.nerve.clippingPlanes ?? undefined
  });
  mainPaths.forEach((curve, idx) => {
    const mesh = new THREE.Mesh(pulseGeo, pulseMat);
    nervesGroup.add(mesh);
    impulseParticles.push({ mesh, curve, speed: 0.42 + (idx % 3) * 0.12, offset: idx * 0.23 });
  });

  // === 3D LYMPHATIC & ENDOCRINE ===
  const lymphEndocrineGroup = new THREE.Group();
  lymphEndocrineGroup.name = 'layer_lymphEndocrine';

  // Thoracic duct
  tube(lymphEndocrineGroup, [[0.004, 0.18, -0.024], [0.006, 0.46, -0.028], [0.020, 0.59, 0.010]], 0.0034, mats.lymph, 14);
  const nodeGeo = new THREE.SphereGeometry(0.0095, 10, 10);
  const nodeCoords: [number, number, number][] = [
    [-0.04, 0.65, 0.018], [0.04, 0.65, 0.018], [-0.042, 0.61, 0.020], [0.042, 0.61, 0.020],
    [-0.14, 0.51, 0.015], [0.14, 0.51, 0.015], [-0.13, 0.48, 0.018], [0.13, 0.48, 0.018],
    [-0.06, 0.04, 0.044], [0.06, 0.04, 0.044], [-0.045, 0.02, 0.046], [0.045, 0.02, 0.046],
    [0.01, 0.22, 0.022], [-0.01, 0.20, 0.022]
  ];
  nodeCoords.forEach(([x, y, z]) => {
    const n = new THREE.Mesh(nodeGeo, mats.lymph);
    n.position.set(x, y, z);
    lymphEndocrineGroup.add(n);
  });

  // Pituitary, Thyroid, Thymus
  const pit = new THREE.Mesh(new THREE.SphereGeometry(0.009, 10, 10), mats.endocrine);
  pit.position.set(0, 0.805, 0.008);
  pit.userData.organId = 'hypothalamus-hypophyse';
  lymphEndocrineGroup.add(pit);

  [-1, 1].forEach((s) => {
    const th = new THREE.Mesh(new THREE.SphereGeometry(0.016, 12, 10), mats.endocrine);
    th.scale.set(0.75, 1.35, 0.72);
    th.position.set(s * 0.020, 0.635, 0.036);
    th.userData.organId = 'schilddruese';
    lymphEndocrineGroup.add(th);
  });

  const thymus = new THREE.Mesh(new THREE.SphereGeometry(0.020, 12, 10), mats.lymph);
  thymus.scale.set(1.1, 1.25, 0.48);
  thymus.position.set(0, 0.545, 0.056);
  thymus.userData.organId = 'thymus';
  lymphEndocrineGroup.add(thymus);

  return { vesselsGroup, nervesGroup, lymphEndocrineGroup, impulseParticles };
}
