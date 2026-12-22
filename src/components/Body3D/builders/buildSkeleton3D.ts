import * as THREE from 'three';
import type { BiologicalSex } from '../../../types/anatomy';
import type { TissueMaterialSet } from '../../../three/tissueMaterials';

function addBoneTube(
  parent: THREE.Group,
  pts: [number, number, number][],
  radius: number,
  mat: THREE.Material,
  segs = 14
) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  const geo = new THREE.TubeGeometry(curve, segs, radius, 10, false);
  const mesh = new THREE.Mesh(geo, mat);
  parent.add(mesh);
  return mesh;
}

export function buildSkeleton3D(sex: BiologicalSex, mats: TissueMaterialSet): THREE.Group {
  const g = new THREE.Group();
  g.name = 'layer_skeleton';
  const isF = sex === 'female';
  const shX = isF ? 0.175 : 0.204;

  // === SKULL (Cranium, Orbits, Cheekbones, Jaw, Teeth) ===
  const skull = new THREE.Group();
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.088, 24, 20), mats.bone);
  cranium.scale.set(0.86, 1.04, 1.02);
  cranium.position.set(0, 0.855, -0.004);
  skull.add(cranium);

  const darkSocketMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.9,
    clippingPlanes: mats.bone.clippingPlanes ?? undefined
  });
  [-1, 1].forEach((s) => {
    const orbit = new THREE.Mesh(new THREE.SphereGeometry(0.021, 14, 12), darkSocketMat);
    orbit.scale.set(1.0, 0.92, 0.65);
    orbit.position.set(s * 0.030, 0.835, 0.070);
    skull.add(orbit);

    // Zygomatic arch
    addBoneTube(
      skull,
      [
        [s * 0.044, 0.82, 0.066],
        [s * 0.062, 0.818, 0.032],
        [s * 0.060, 0.822, -0.014]
      ],
      0.007,
      mats.bone,
      10
    );
  });

  // Nasal aperture
  const nasal = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.028, 6), darkSocketMat);
  nasal.position.set(0, 0.812, 0.078);
  skull.add(nasal);

  // Maxilla & teeth
  const maxilla = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.028, 16), mats.bone);
  maxilla.position.set(0, 0.785, 0.052);
  skull.add(maxilla);

  // Mandible arch
  addBoneTube(
    skull,
    [
      [-0.048, 0.81, 0.008],
      [-0.044, 0.76, 0.026],
      [0, 0.742, 0.068],
      [0.044, 0.76, 0.026],
      [0.048, 0.81, 0.008]
    ],
    0.011,
    mats.bone,
    18
  );
  g.add(skull);

  // === VERTEBRAL COLUMN (24 articulated vertebrae + intervertebral discs) ===
  for (let i = 0; i < 24; i++) {
    const t = i / 23;
    const y = 0.71 - t * 0.56;
    const zCurve = Math.sin(t * Math.PI * 2.1) * 0.018 - 0.038;
    const r = 0.015 + t * 0.012;

    const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.04, 0.016, 12), mats.bone);
    body.position.set(0, y, zCurve);
    g.add(body);

    // Spinous process (visible from back view!)
    const spinous = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.010, 0.028), mats.bone);
    spinous.position.set(0, y - 0.003, zCurve - r - 0.010);
    g.add(spinous);

    // Intervertebral disc
    if (i < 23) {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.96, r * 0.96, 0.006, 12), mats.cartilage);
      disc.position.set(0, y - 0.012, zCurve);
      g.add(disc);
    }
  }

  // === STERNUM (Manubrium, Corpus, Xiphoid) ===
  const manubrium = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.044, 0.013), mats.bone);
  manubrium.position.set(0, 0.565, 0.088);
  g.add(manubrium);
  const sternBody = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.145, 0.011), mats.bone);
  sternBody.position.set(0, 0.470, 0.094);
  g.add(sternBody);
  const xiphoid = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.032, 6), mats.cartilage);
  xiphoid.rotation.x = Math.PI;
  xiphoid.position.set(0, 0.382, 0.090);
  g.add(xiphoid);

  // === S-CURVED CLAVICLES & SCAPULAE ===
  [-1, 1].forEach((s) => {
    addBoneTube(
      g,
      [
        [s * 0.022, 0.585, 0.086],
        [s * (shX * 0.52), 0.596, 0.056],
        [s * shX, 0.592, 0.006]
      ],
      0.009,
      mats.bone
    );
    // Scapula blade (dorsal view!)
    const scapula = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.125, 3), mats.bone);
    scapula.scale.set(1.1, 1, 0.22);
    scapula.rotation.z = Math.PI + s * 0.18;
    scapula.position.set(s * 0.105, 0.505, -0.068);
    g.add(scapula);
  });

  // === 12 PAIRS OF CURVED 3D RIBS + COSTAL CARTILAGE ===
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const yBack = 0.595 - i * 0.0285;
    const yFront = yBack - 0.026;
    const width = (0.095 + Math.sin(t * Math.PI * 0.85) * 0.058) * (isF ? 0.90 : 1.0);
    const depthF = 0.085 + Math.sin(t * Math.PI * 0.78) * 0.015;
    const isFloating = i >= 10;

    [-1, 1].forEach((s) => {
      const ribPts: [number, number, number][] = [
        [s * 0.016, yBack, -0.044],
        [s * (width * 0.76), yBack - 0.008, -0.058],
        [s * width, (yBack + yFront) * 0.5, 0.006],
        isFloating
          ? [s * (width * 0.84), yFront - 0.01, 0.044]
          : [s * (width * 0.56), yFront, depthF]
      ];
      addBoneTube(g, ribPts, 0.0068, mats.bone, 16);

      // Costal cartilage joining sternum (ribs 1-7 direct, 8-10 arch)
      if (i < 7) {
        addBoneTube(
          g,
          [
            [s * (width * 0.56), yFront, depthF],
            [s * 0.018, yFront + 0.006, 0.091]
          ],
          0.0056,
          mats.cartilage,
          8
        );
      } else if (i < 10) {
        addBoneTube(
          g,
          [
            [s * (width * 0.56), yFront, depthF],
            [s * (width * 0.36), yFront + 0.025, 0.088]
          ],
          0.005,
          mats.cartilage,
          8
        );
      }
    });
  }

  // === SEX-DIMORPHIC PELVIS & SACRUM ===
  const pelvisW = isF ? 0.145 : 0.122;
  const sacrum = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.115, 6), mats.bone);
  sacrum.rotation.x = Math.PI;
  sacrum.scale.set(1.0, 1.0, 0.45);
  sacrum.position.set(0, 0.125, -0.036);
  g.add(sacrum);

  [-1, 1].forEach((s) => {
    // Iliac wing
    const ilium = new THREE.Mesh(new THREE.SphereGeometry(0.072, 16, 12), mats.bone);
    ilium.scale.set(isF ? 0.92 : 0.78, 1.1, 0.36);
    ilium.rotation.y = s * -0.45;
    ilium.rotation.z = s * -0.22;
    ilium.position.set(s * (pelvisW * 0.68), 0.145, 0.004);
    g.add(ilium);

    // Pubic & ischial ring (obturator foramen arch)
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.011, 10, 18), mats.bone);
    arch.scale.set(isF ? 1.12 : 0.92, 1.05, 0.7);
    arch.position.set(s * (pelvisW * 0.36), 0.035, 0.036);
    arch.rotation.y = s * 0.3;
    g.add(arch);
  });

  // Pubic symphysis
  const symph = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.034, 0.022), mats.cartilage);
  symph.position.set(0, 0.035, 0.058);
  g.add(symph);

  // === ARMS & HANDS ===
  [-1, 1].forEach((s) => {
    const elbow: [number, number, number] = [s * (shX + 0.056), 0.39, -0.006];
    const wrist: [number, number, number] = [s * (shX + 0.118), 0.09, 0.022];

    // Humerus
    addBoneTube(g, [[s * shX, 0.585, 0], elbow], 0.015, mats.bone, 10);
    const humHead = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 12), mats.bone);
    humHead.position.set(s * shX, 0.585, 0);
    g.add(humHead);

    // Radius & Ulna
    addBoneTube(g, [[elbow[0] + s * 0.01, elbow[1], elbow[2]], [wrist[0] + s * 0.009, wrist[1], wrist[2]]], 0.009, mats.bone, 8);
    addBoneTube(g, [[elbow[0] - s * 0.01, elbow[1], elbow[2]], [wrist[0] - s * 0.008, wrist[1], wrist[2]]], 0.008, mats.bone, 8);

    // 5 Metacarpals + Phalanges
    for (let f = -2; f <= 2; f++) {
      addBoneTube(
        g,
        [
          [wrist[0] + f * 0.007, wrist[1], wrist[2]],
          [wrist[0] + f * 0.012 + s * (f === -2 ? -0.012 : 0.006), wrist[1] - 0.095 + Math.abs(f) * 0.008, wrist[2] + 0.008]
        ],
        0.004,
        mats.bone,
        6
      );
    }
  });

  // === LEGS, KNEES & FEET ===
  const hipX = isF ? 0.098 : 0.092;
  [-1, 1].forEach((s) => {
    const hipHead = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 12), mats.bone);
    hipHead.position.set(s * (hipX * 0.85), 0.045, 0.008);
    g.add(hipHead);

    const knee: [number, number, number] = [s * (hipX - 0.012), -0.455, 0.006];
    const ankle: [number, number, number] = [s * (hipX - 0.015), -0.90, -0.006];

    // Femoral neck + shaft
    addBoneTube(g, [[s * (hipX * 0.85), 0.045, 0.008], [s * (hipX + 0.022), 0.015, 0], knee], 0.021, mats.bone, 12);
    // Patella
    const patella = new THREE.Mesh(new THREE.SphereGeometry(0.020, 12, 10), mats.bone);
    patella.scale.set(0.95, 1.05, 0.52);
    patella.position.set(knee[0], knee[1], 0.040);
    g.add(patella);

    // Tibia & Fibula
    addBoneTube(g, [knee, ankle], 0.018, mats.bone, 10);
    addBoneTube(g, [[knee[0] + s * 0.020, knee[1] - 0.018, -0.01], [ankle[0] + s * 0.016, ankle[1], -0.01]], 0.007, mats.bone, 8);

    // Arched Foot skeleton (calcaneus + 5 metatarsals)
    for (let t = -2; t <= 2; t++) {
      addBoneTube(
        g,
        [
          [ankle[0], -0.93, -0.032],
          [ankle[0] + t * 0.011, -0.93, 0.035],
          [ankle[0] + t * 0.013, -0.946, 0.115 - Math.abs(t) * 0.008]
        ],
        0.0055,
        mats.bone,
        6
      );
    }
  });

  return g;
}
