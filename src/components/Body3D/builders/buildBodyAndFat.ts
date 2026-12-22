import * as THREE from 'three';
import type { BiologicalSex } from '../../../types/anatomy';
import type { TissueMaterialSet } from '../../../three/tissueMaterials';

/** Helper to create an organic tapered limb along a CatmullRomCurve3 */
function makeLimbSegment(
  points: [number, number, number][],
  radii: number[],
  material: THREE.Material,
  tubularSegments = 20,
  radialSegments = 16
): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const geo = new THREE.TubeGeometry(curve, tubularSegments, 1, radialSegments, false);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  const c = new THREE.Vector3();
  const ringCount = tubularSegments + 1;
  for (let i = 0; i < ringCount; i++) {
    const t = i / tubularSegments;
    const rf = t * (radii.length - 1);
    const r0 = Math.floor(rf);
    const r1 = Math.min(radii.length - 1, r0 + 1);
    const r = radii[r0] + (radii[r1] - radii[r0]) * (rf - r0);
    curve.getPointAt(t, c);
    for (let j = 0; j <= radialSegments; j++) {
      const idx = i * (radialSegments + 1) + j;
      v.fromBufferAttribute(pos, idx).sub(c).multiplyScalar(r).add(c);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}

/** Multi-ring sculpted torso loft so Male & Female silhouettes look genuinely anatomical */
function makeTorsoGeometry(sex: BiologicalSex, inset = 0): THREE.BufferGeometry {
  const isF = sex === 'female';
  // [y, halfWidthX, halfDepthZ, zCenterOffset]
  const slices: [number, number, number, number][] = isF
    ? [
        [0.01, 0.148, 0.106, -0.008], // lower hips/pelvis base
        [0.08, 0.172, 0.114, -0.010], // widest hips
        [0.18, 0.162, 0.105, -0.004], // iliac crest
        [0.29, 0.126, 0.089, 0.004],  // narrow sculpted waist
        [0.41, 0.142, 0.102, 0.008],  // lower ribcage
        [0.52, 0.166, 0.114, 0.010],  // chest
        [0.60, 0.178, 0.095, 0.002],  // upper shoulders/clavicles
        [0.64, 0.088, 0.068, 0.0],    // base of neck
        [0.73, 0.056, 0.056, 0.004]   // neck top
      ]
    : [
        [0.01, 0.136, 0.098, -0.006], // lower pelvis
        [0.10, 0.148, 0.105, -0.006], // hips
        [0.21, 0.152, 0.104, 0.0],    // lower abdomen
        [0.32, 0.148, 0.103, 0.004],  // waist
        [0.44, 0.168, 0.112, 0.008],  // lower chest
        [0.55, 0.194, 0.116, 0.010],  // broad pectorals
        [0.61, 0.210, 0.098, 0.002],  // broad shoulders
        [0.65, 0.098, 0.074, 0.0],    // trapezius base
        [0.74, 0.066, 0.062, 0.004]   // muscular neck
      ];

  const radialSegs = 32;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < slices.length; i++) {
    const [y, hw, hd, zOff] = slices[i];
    const rx = Math.max(0.02, hw - inset);
    const rz = Math.max(0.02, hd - inset);
    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const theta = u * Math.PI * 2;
      let x = Math.cos(theta) * rx;
      let z = Math.sin(theta) * rz + zOff;
      // Slight flattening across the spine/back & subtle gluteal fullness
      if (z < zOff && y < 0.16) z -= 0.024 * (1 - Math.abs(Math.cos(theta))) * (1 - y / 0.16);
      if (z < zOff && y > 0.3 && y < 0.56) z += 0.012 * Math.pow(Math.cos(theta * 2) * 0.5 + 0.5, 2);
      // subtle chest fullness on anterior side
      if (z > zOff && y > 0.44 && y < 0.59 && !isF) {
        z += 0.012 * Math.sin(((y - 0.44) / 0.15) * Math.PI);
      }
      positions.push(x, y, z);
      uvs.push(u, i / (slices.length - 1));
    }
  }

  for (let i = 0; i < slices.length - 1; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * (radialSegs + 1) + j;
      const b = a + radialSegs + 1;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function buildBodyShell(
  sex: BiologicalSex,
  material: THREE.Material,
  inset = 0
): THREE.Group {
  const group = new THREE.Group();
  const isF = sex === 'female';
  const rScale = Math.max(0.75, 1 - inset * 4.5);

  // Sculpted Torso
  group.add(new THREE.Mesh(makeTorsoGeometry(sex, inset), material));

  // Head & Face
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.104 * rScale, 28, 24), material);
  head.scale.set(0.86, 1.12, 0.96);
  head.position.set(0, 0.845, 0.008);
  group.add(head);

  // Nose bridge
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.015 * rScale, 0.048 * rScale, 10), material);
  nose.rotation.x = Math.PI * 0.42;
  nose.position.set(0, 0.835, 0.105 * rScale);
  group.add(nose);

  // Ears
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.022 * rScale, 12, 12), material);
    ear.scale.set(0.45, 1.15, 0.72);
    ear.position.set(s * 0.092 * rScale, 0.84, -0.005);
    group.add(ear);
  });

  // Female anatomical breast contours (present in both skin & subcutaneous fat shell)
  if (isF) {
    [-1, 1].forEach((s) => {
      const breast = new THREE.Mesh(new THREE.SphereGeometry(0.072 * rScale, 22, 18), material);
      breast.scale.set(0.95, 0.86, 0.88);
      breast.position.set(s * 0.078, 0.488, 0.094 - inset * 0.6);
      group.add(breast);
    });
  }

    // Smooth shoulder cap spheres so fat/skin shoulders never appear squared-off
    [-1, 1].forEach((s) => {
      const shCap = new THREE.Mesh(new THREE.SphereGeometry(0.068 * rScale, 18, 14), material);
      shCap.scale.set(1.05, 0.92, 0.88);
      shCap.position.set(s * (isF ? 0.168 : 0.198), 0.585, 0.002);
      group.add(shCap);
    });
  const shX = isF ? 0.188 : 0.218;
  [-1, 1].forEach((s) => {
    group.add(
      makeLimbSegment(
        [
          [s * shX, 0.59, 0],
          [s * (shX + 0.055), 0.42, -0.008],
          [s * (shX + 0.095), 0.24, 0.014],
          [s * (shX + 0.125), 0.08, 0.026]
        ],
        [0.062 * rScale, 0.050 * rScale, 0.042 * rScale, 0.028 * rScale],
        material
      )
    );
    // Palm & fingers cluster
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.04 * rScale, 14, 12), material);
    hand.scale.set(0.55, 1.45, 0.95);
    hand.position.set(s * (shX + 0.136), 0.02, 0.032);
    hand.rotation.z = s * -0.18;
    group.add(hand);
  });

  // Legs & Feet (feet rest cleanly at Y = -0.96)
  const hipX = isF ? 0.098 : 0.092;
  [-1, 1].forEach((s) => {
    group.add(
      makeLimbSegment(
        [
          [s * hipX, 0.04, 0],
          [s * (hipX - 0.006), -0.24, 0.008],
          [s * (hipX - 0.012), -0.47, 0.006],
          [s * (hipX - 0.014), -0.71, -0.012],
          [s * (hipX - 0.015), -0.92, -0.004]
        ],
        [
          (isF ? 0.090 : 0.082) * rScale,
          (isF ? 0.072 : 0.068) * rScale,
          0.052 * rScale,
          0.056 * rScale,
          0.032 * rScale
        ],
        material
      )
    );
    // Foot
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.048 * rScale, 16, 12), material);
    foot.scale.set(0.78, 0.56, 1.92);
    foot.position.set(s * (hipX - 0.015), -0.945, 0.056);
    group.add(foot);
  });

  return group;
}

export function buildSkinAndFatGroups(sex: BiologicalSex, mats: TissueMaterialSet) {
  const skinGroup = buildBodyShell(sex, mats.skin, 0);
  skinGroup.name = 'layer_skin';

  const fatGroup = buildBodyShell(sex, mats.fat, 0.012);
  fatGroup.name = 'layer_fat';

  // Extra anatomical subcutaneous fat pads (sex-dimorphic)
  if (sex === 'female') {
    [-1, 1].forEach((s) => {
      const hipPad = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 14), mats.fat);
      hipPad.scale.set(0.55, 1.5, 1.0);
      hipPad.position.set(s * 0.145, 0.02, -0.005);
      fatGroup.add(hipPad);
    });
  } else {
    const bellyPad = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), mats.fat);
    bellyPad.scale.set(1.05, 0.9, 0.42);
    bellyPad.position.set(0, 0.22, 0.065);
    fatGroup.add(bellyPad);
  }

  return { skinGroup, fatGroup };
}
