import * as THREE from 'three';
import {
  buildRealisticMaterial,
  type MeshMeta,
  type MuscleSubLayer
} from '../../../three/anatomyMeshMap';
import type { LayerKey } from '../../../types/anatomy';

export interface AugmentedMeshEntry {
  mesh: THREE.Mesh;
  meshKey: string;
  layer: LayerKey;
  organId: string;
  muscleSubLayer?: MuscleSubLayer;
  origOpacity: number;
  origTransparent: boolean;
  origColor: THREE.Color;
}

export interface NeuralImpulse {
  mesh: THREE.Mesh;
  curve: THREE.CatmullRomCurve3;
  speed: number;
  offset: number;
}

export interface AnatomicalAugmentsResult {
  group: THREE.Group;
  entries: AugmentedMeshEntry[];
  nerveGroup: THREE.Group;
  impulses: NeuralImpulse[];
}

/** Collects world bounding boxes and mesh references keyed by GLB node name */
function indexGLBMeshes(root: THREE.Object3D): {
  meshes: Map<string, THREE.Mesh>;
  boxes: Map<string, THREE.Box3>;
} {
  root.updateMatrixWorld(true);
  const meshes = new Map<string, THREE.Mesh>();
  const boxes = new Map<string, THREE.Box3>();

  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const key = node.userData.meshKey || node.name || node.parent?.name || '';
    if (!key) return;
    if (!meshes.has(key)) meshes.set(key, node);
    const box = boxes.get(key) ?? new THREE.Box3();
    box.expandByObject(node);
    boxes.set(key, box);
  });

  return { meshes, boxes };
}

/**
 * Samples world-space centroids along a vertical (Y) slice sequence of a real GLB mesh!
 * Guarantees that generated nerves hug the EXACT loaded Male or Female vessels/bones.
 */
function sampleVerticalMeshSpine(
  mesh: THREE.Mesh | undefined,
  sliceCount: number,
  xBias = 0,
  zBias = 0
): THREE.Vector3[] {
  if (!mesh) return [];
  const pos = mesh.geometry.attributes.position;
  if (!pos || pos.count === 0) return [];

  mesh.updateMatrixWorld(true);
  const mat = mesh.matrixWorld;
  const v = new THREE.Vector3();

  // First pass: find Y range (step by stride for speed on dense meshes)
  const step = Math.max(1, Math.floor(pos.count / 1800));
  let minY = Infinity;
  let maxY = -Infinity;
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < pos.count; i += step) {
    v.fromBufferAttribute(pos, i).applyMatrix4(mat);
    if (v.y < minY) minY = v.y;
    if (v.y > maxY) maxY = v.y;
    pts.push(v.clone());
  }
  if (!Number.isFinite(minY) || maxY - minY < 0.01) return [];

  const out: THREE.Vector3[] = [];
  const bandHalf = ((maxY - minY) / sliceCount) * 0.65;
  for (let s = 0; s < sliceCount; s++) {
    // Top to bottom (proximal -> distal)
    const targetY = maxY - (s / Math.max(1, sliceCount - 1)) * (maxY - minY);
    let sx = 0;
    let sy = 0;
    let sz = 0;
    let count = 0;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (Math.abs(p.y - targetY) <= bandHalf) {
        sx += p.x;
        sy += p.y;
        sz += p.z;
        count++;
      }
    }
    if (count > 0) {
      out.push(new THREE.Vector3(sx / count + xBias, sy / count, sz / count + zBias));
    }
  }
  return out;
}

/** Samples lateral rib curvature from a real GLB ribs_l/ribs_r mesh at a given Y band */
function sampleRibArc(
  mesh: THREE.Mesh | undefined,
  yTarget: number,
  bandHalf: number,
  sideSign: 1 | -1
): THREE.Vector3[] {
  if (!mesh) return [];
  const pos = mesh.geometry.attributes.position;
  if (!pos || pos.count === 0) return [];

  mesh.updateMatrixWorld(true);
  const mat = mesh.matrixWorld;
  const v = new THREE.Vector3();
  const step = Math.max(1, Math.floor(pos.count / 2400));

  let backPt: THREE.Vector3 | null = null;
  let latPt: THREE.Vector3 | null = null;
  let frontPt: THREE.Vector3 | null = null;

  for (let i = 0; i < pos.count; i += step) {
    v.fromBufferAttribute(pos, i).applyMatrix4(mat);
    if (Math.abs(v.y - yTarget) > bandHalf) continue;
    if (!backPt || v.z < backPt.z) backPt = v.clone();
    if (!frontPt || v.z > frontPt.z) frontPt = v.clone();
    if (!latPt || v.x * sideSign > latPt.x * sideSign) latPt = v.clone();
  }
  if (!backPt || !latPt || !frontPt) return [];

  return [
    new THREE.Vector3(sideSign * 0.012, yTarget + 0.004, backPt.z + 0.006),
    new THREE.Vector3(backPt.x * 0.94, yTarget, backPt.z + 0.004),
    new THREE.Vector3(latPt.x * 0.95, yTarget - 0.008, latPt.z),
    new THREE.Vector3(frontPt.x * 0.92, yTarget - 0.016, frontPt.z - 0.005)
  ];
}

function registerMesh(
  entries: AugmentedMeshEntry[],
  parent: THREE.Group,
  mesh: THREE.Mesh,
  meshKey: string,
  meta: MeshMeta
) {
  const mat = mesh.material as THREE.MeshPhysicalMaterial;
  mesh.userData.organId = meta.organId;
  mesh.userData.layer = meta.layer;
  mesh.userData.meshKey = meshKey;
  if (meta.muscleSubLayer) mesh.userData.muscleSubLayer = meta.muscleSubLayer;
  parent.add(mesh);
  entries.push({
    mesh,
    meshKey,
    layer: meta.layer,
    organId: meta.organId,
    muscleSubLayer: meta.muscleSubLayer,
    origOpacity: mat.opacity,
    origTransparent: mat.transparent,
    origColor: mat.color.clone()
  });
}

/**
 * 1. FULL SCULPTED 3D LUNG LOBES (Pulmo dexter 3 lobes, Pulmo sinister 2 lobes + cardiac notch)
 * Fitted directly to the GLB lung_l, lung_r, ribs_l, ribs_r, and heart bounding boxes so the
 * solid spongy lung parenchyma cleanly envelops the GLB intrapulmonary bronchial trees!
 */
function buildSculptedLungsFromGLB(
  boxes: Map<string, THREE.Box3>,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
) {
  const lungRBox = boxes.get('lung_r');
  const lungLBox = boxes.get('lung_l');
  const ribsRBox = boxes.get('ribs_r');
  const ribsLBox = boxes.get('ribs_l');
  const heartBox = boxes.get('heart');
  if (!lungRBox || !lungLBox) return;

  const heartCenter = heartBox ? heartBox.getCenter(new THREE.Vector3()) : new THREE.Vector3(0.022, 1.28, 0.02);
  const heartSize = heartBox ? heartBox.getSize(new THREE.Vector3()) : new THREE.Vector3(0.11, 0.10, 0.10);

  /** Builds a sculpted anatomical lung hemisphere with dome apex, concave base, fissures, and cardiac notch */
  const createLungMesh = (side: 'left' | 'right', box: THREE.Box3, ribBox?: THREE.Box3) => {
    // side === 'left' is anatomical left (+X in GLB); side === 'right' is anatomical right (-X in GLB)
    const isLeft = side === 'left';
    const sideSign = isLeft ? 1 : -1;

    // Fit cleanly inside the ribcage while enveloping the bronchial tree
    const minY = ribBox ? Math.max(box.min.y, ribBox.min.y + (ribBox.max.y - ribBox.min.y) * 0.16) : box.min.y;
    const maxY = Math.min(box.max.y, ribBox ? ribBox.max.y - 0.012 : box.max.y);
    const height = Math.max(0.17, maxY - minY);
    const centerY = (minY + maxY) * 0.5;

    const innerX = isLeft ? Math.max(0.018, box.min.x) : Math.min(-0.016, box.max.x);
    const outerX = ribBox
      ? isLeft
        ? Math.min(box.max.x + 0.008, ribBox.max.x - 0.014)
        : Math.max(box.min.x - 0.008, ribBox.min.x + 0.014)
      : isLeft
        ? box.max.x
        : box.min.x;

    const width = Math.max(0.075, Math.abs(outerX - innerX));
    const centerX = (innerX + outerX) * 0.5;
    const depth = Math.max(0.10, Math.min(0.155, (ribBox ? ribBox.max.z - ribBox.min.z - 0.036 : box.max.z - box.min.z)));
    const centerZ = (box.min.z + box.max.z) * 0.5;

    const geo = new THREE.SphereGeometry(1, 36, 28);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i); // unit sphere (-1..1)
      const ny = v.y; // -1 bottom (diaphragmatic) .. +1 top (apex)
      const nx = v.x; // lateral/medial
      const nz = v.z; // -1 posterior .. +1 anterior

      // Conical anatomical taper: broad lower base, narrow rounded apex (Cupula pleurae)
      const taper = 1.0 - Math.max(0, ny) * 0.44 + Math.max(0, -ny) * 0.12;
      let x = nx * (width * 0.5) * taper;
      let y = ny * (height * 0.5);
      let z = nz * (depth * 0.5) * (1.0 - Math.max(0, ny) * 0.36);

      // Flatten medial mediastinal face slightly toward midline
      const isMedial = nx * sideSign < 0;
      if (isMedial) {
        x *= 0.72;
      }

      // Concave diaphragmatic base (Facies diaphragmatica)
      if (ny < -0.45) {
        const baseFactor = (-ny - 0.45) / 0.55;
        const radial = Math.min(1, Math.hypot(nx, nz));
        y += baseFactor * (1 - radial * 0.75) * (height * 0.14);
      }

      // Anatomical interlobar fissures!
      // Oblique fissure (Fissura obliqua) runs diagonally from high posterior to low anterior
      const obliqueDist = Math.abs(ny - (-0.12 - nz * 0.48));
      if (obliqueDist < 0.09) {
        const groove = Math.cos((obliqueDist / 0.09) * Math.PI * 0.5) * 0.0055;
        x -= Math.sign(nx) * groove;
        z -= Math.sign(nz) * groove * 0.85;
      }
      // Horizontal fissure (Fissura horizontalis) on RIGHT lung only -> 3 lobes!
      if (!isLeft && nz > -0.1) {
        const horizDist = Math.abs(ny - 0.08);
        if (horizDist < 0.075) {
          const groove = Math.cos((horizDist / 0.075) * Math.PI * 0.5) * 0.005;
          x -= Math.sign(nx) * groove;
          z -= groove * 0.7;
        }
      }

      // World-space test for authentic Cardiac Notch (Incisura cardiaca) on LEFT lung
      let wx = centerX + x;
      const wy = centerY + y;
      let wz = centerZ + z;

      if (isLeft) {
        const dxH = (wx - heartCenter.x) / (heartSize.x * 0.62);
        const dyH = (wy - heartCenter.y) / (heartSize.y * 0.68);
        const dzH = (wz - heartCenter.z) / (heartSize.z * 0.68);
        const dH = Math.hypot(dxH, dyH, dzH);
        if (dH < 1.12) {
          const push = (1.12 - dH) * 0.032;
          wx += push;
          wz -= push * 0.35;
        }
      }

      pos.setXYZ(i, wx, wy, wz);
    }

    geo.computeVertexNormals();

    const meshKey = isLeft ? 'lung_parenchyma_l' : 'lung_parenchyma_r';
    const meta: MeshMeta = {
      layer: 'organs',
      organId: 'lunge',
      color: isLeft ? '#df888e' : '#e28d93',
      roughness: 0.48,
      clearcoat: 0.22,
      sheen: 0.44,
      sheenColor: '#ffd4d8'
    };
    const mat = buildRealisticMaterial(meta, clippingPlanes, undefined, undefined, undefined, false);
    // Slightly translucent pleura (0.90) so lung looks like a solid fleshy organ while hinting at inner bronchi
    mat.transparent = true;
    mat.opacity = 0.90;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = meshKey;
    registerMesh(entries, parent, mesh, meshKey, meta);
  };

  createLungMesh('right', lungRBox, ribsRBox);
  createLungMesh('left', lungLBox, ribsLBox);
}

/**
 * 2. SCULPTED ANATOMICAL FACIAL & CRANIAL MUSCULATURE
 * Dynamically positioned on the actual GLB skull, mandible, eye_l/r, and clavicle bounding boxes
 * so it aligns cleanly on BOTH Male and Female heads!
 */
function buildFacialMusclesFromGLB(
  boxes: Map<string, THREE.Box3>,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
) {
  const skullBox = boxes.get('skull');
  if (!skullBox) return;

  const mandBox = boxes.get('mandible');
  const teethBox = boxes.get('teeth');
  const eyeLBox = boxes.get('eye_l');
  const eyeRBox = boxes.get('eye_r');
  const clavLBox = boxes.get('clavicle_l');

  const sCenter = skullBox.getCenter(new THREE.Vector3());
  const sSize = skullBox.getSize(new THREE.Vector3());
  const frontZ = skullBox.max.z;
  const topY = skullBox.max.y;
  const botY = mandBox ? mandBox.min.y : skullBox.min.y - sSize.y * 0.22;
  const faceW = sSize.x * 0.5; // ~0.075 m

  const eyeLC = eyeLBox
    ? eyeLBox.getCenter(new THREE.Vector3())
    : new THREE.Vector3(faceW * 0.42, sCenter.y - sSize.y * 0.14, frontZ - 0.025);
  const eyeRC = eyeRBox
    ? new THREE.Vector3(-Math.abs(eyeLC.x), eyeLC.y, eyeLC.z)
    : new THREE.Vector3(-faceW * 0.42, sCenter.y - sSize.y * 0.14, frontZ - 0.025);
  const eyeY = eyeLC.y;
  const eyeMaxZ = eyeLBox ? eyeLBox.max.z : frontZ - 0.018;
  // Center the oral fissure accurately on the GLB teeth/incisor plane (never down on the chin!)
  const mouthY = teethBox
    ? teethBox.min.y + (teethBox.max.y - teethBox.min.y) * 0.58
    : mandBox
      ? mandBox.min.y + (mandBox.max.y - mandBox.min.y) * 0.46
      : botY + (eyeY - botY) * 0.44;
  const mouthZ = teethBox
    ? teethBox.max.z + 0.004
    : mandBox
      ? Math.max(mandBox.max.z + 0.008, frontZ - 0.010)
      : frontZ - 0.006;
  const clavY = clavLBox ? clavLBox.getCenter(new THREE.Vector3()).y : botY - 0.12;

  const facialGroup = new THREE.Group();
  facialGroup.name = 'facial_muscles_group';
  parent.add(facialGroup);

  const makeMeta = (color: string): MeshMeta => ({
    layer: 'muscles',
    organId: 'skelettmuskulatur',
    color,
    roughness: 0.44,
    clearcoat: 0.16,
    sheen: 0.46,
    sheenColor: '#f8beb8',
    muscleSubLayer: 'facial'
  });

  const addRibbon = (
    meshKey: string,
    pts: THREE.Vector3[],
    radiusX: number,
    radiusZ: number,
    color = '#bf424b'
  ) => {
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, 14, 1, 10, false);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    const c = new THREE.Vector3();
    const rings = 15;
    const radSegs = 10;
    for (let i = 0; i < rings; i++) {
      const t = i / (rings - 1);
      // Taper muscle belly ends into tendon attachments
      const belly = 0.55 + Math.sin(t * Math.PI) * 0.55;
      curve.getPointAt(t, c);
      for (let j = 0; j <= radSegs; j++) {
        const idx = i * (radSegs + 1) + j;
        v.fromBufferAttribute(pos, idx).sub(c);
        v.x *= radiusX * belly;
        v.y *= radiusX * belly;
        v.z *= radiusZ * belly;
        v.add(c);
        pos.setXYZ(idx, v.x, v.y, v.z);
      }
    }
    geo.computeVertexNormals();
    const meta = makeMeta(color);
    const mat = buildRealisticMaterial(meta, clippingPlanes, undefined, undefined, undefined, false);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = meshKey;
    registerMesh(entries, facialGroup, mesh, meshKey, meta);
  };

  const addEllipsoidPatch = (
    meshKey: string,
    pos: [number, number, number],
    scale: [number, number, number],
    rot: [number, number, number],
    color = '#bd3f48'
  ) => {
    const geo = new THREE.SphereGeometry(1, 18, 14);
    const meta = makeMeta(color);
    const mat = buildRealisticMaterial(meta, clippingPlanes, undefined, undefined, undefined, false);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = meshKey;
    mesh.position.set(...pos);
    mesh.scale.set(...scale);
    mesh.rotation.set(...rot);
    registerMesh(entries, facialGroup, mesh, meshKey, meta);
  };

  // --- 1. M. frontalis (bilateral curved forehead bellies flush on frontal bone) ---
  [-1, 1].forEach((s) => {
    const side = s > 0 ? 'l' : 'r';
    addEllipsoidPatch(
      `facial_frontalis_${side}`,
      [s * faceW * 0.34, eyeY + (topY - eyeY) * 0.42, eyeMaxZ + 0.002],
      [faceW * 0.35, (topY - eyeY) * 0.28, 0.011],
      [-0.38, s * 0.24, 0],
      '#c4454f'
    );
  });

  // --- 2. M. temporalis (fan-shaped lateral temple chewing muscle flush on temporal fossa) ---
  [-1, 1].forEach((s) => {
    const side = s > 0 ? 'l' : 'r';
    addEllipsoidPatch(
      `facial_temporalis_${side}`,
      [s * (faceW * 1.0), eyeY + (topY - eyeY) * 0.20, sCenter.z + sSize.z * 0.05],
      [0.010, (topY - eyeY) * 0.34, sSize.z * 0.24],
      [0.12, s * 0.10, s * -0.14],
      '#a83440'
    );
  });

  // --- 3. M. orbicularis oculi (concentric eye-ring sphincters on anterior orbital rim) ---
  [
    { side: 'l', c: eyeLC, s: 1 },
    { side: 'r', c: eyeRC, s: -1 }
  ].forEach(({ side, c, s }) => {
    const torus = new THREE.TorusGeometry(0.0195, 0.0052, 10, 24);
    torus.scale(1.16, 0.88, 0.55);
    const meta = makeMeta('#c94a54');
    const mat = buildRealisticMaterial(meta, clippingPlanes, undefined, undefined, undefined, false);
    const mesh = new THREE.Mesh(torus, mat);
    mesh.name = `facial_orbicularis_oculi_${side}`;
    mesh.position.set(c.x, c.y, eyeMaxZ + 0.005);
    mesh.rotation.y = s * 0.22;
    registerMesh(entries, facialGroup, mesh, mesh.name, meta);
  });

  // --- 4. M. nasalis (transverse nasal bridge & alar bands) ---
  addRibbon(
    'facial_nasalis',
    [
      new THREE.Vector3(-0.014, eyeY - 0.024, frontZ - 0.006),
      new THREE.Vector3(0, eyeY - 0.018, frontZ + 0.006),
      new THREE.Vector3(0.014, eyeY - 0.024, frontZ - 0.006)
    ],
    0.0048,
    0.0038,
    '#ca525b'
  );

  // --- 5. M. orbicularis oris (oval mouth sphincter centered on the oral fissure/teeth) ---
  {
    const mouthTorus = new THREE.TorusGeometry(0.019, 0.0058, 10, 26);
    mouthTorus.scale(1.22, 0.68, 0.52);
    const meta = makeMeta('#cc4a56');
    const mat = buildRealisticMaterial(meta, clippingPlanes, undefined, undefined, undefined, false);
    const mesh = new THREE.Mesh(mouthTorus, mat);
    mesh.name = 'facial_orbicularis_oris';
    mesh.position.set(0, mouthY, mouthZ);
    registerMesh(entries, facialGroup, mesh, mesh.name, meta);
  }

  // --- 6. Bilateral Cheek, Smile, Jaw & Chin Muscles ---
  [-1, 1].forEach((s) => {
    const side = s > 0 ? 'l' : 'r';

    // M. zygomaticus major (cheekbone -> mouth corner)
    addRibbon(
      `facial_zygomaticus_${side}`,
      [
        new THREE.Vector3(s * faceW * 0.78, eyeY - 0.018, frontZ - 0.032),
        new THREE.Vector3(s * faceW * 0.56, (eyeY + mouthY) * 0.5 - 0.002, frontZ - 0.010),
        new THREE.Vector3(s * 0.023, mouthY + 0.004, mouthZ + 0.002)
      ],
      0.0056,
      0.0040,
      '#c6444e'
    );

    // M. levator labii superioris (infraorbital -> upper lip)
    addRibbon(
      `facial_levator_labii_${side}`,
      [
        new THREE.Vector3(s * faceW * 0.36, eyeY - 0.020, eyeMaxZ + 0.004),
        new THREE.Vector3(s * 0.016, mouthY + 0.015, mouthZ + 0.003)
      ],
      0.0048,
      0.0036,
      '#c84d56'
    );

    // M. masseter (powerful quadrilateral jaw muscle: zygomatic arch -> mandibular angle)
    addEllipsoidPatch(
      `facial_masseter_${side}`,
      [s * (faceW * 0.80), (eyeY + botY) * 0.48, sCenter.z + sSize.z * 0.16],
      [0.011, (eyeY - botY) * 0.32, 0.021],
      [0.14, s * 0.16, s * -0.10],
      '#9e2c38'
    );

    // M. buccinator (cheek wall behind zygomaticus)
    addEllipsoidPatch(
      `facial_buccinator_${side}`,
      [s * faceW * 0.56, mouthY + 0.005, mouthZ - 0.016],
      [0.008, 0.014, 0.016],
      [0, s * 0.35, 0],
      '#ad3742'
    );

    // M. depressor anguli oris (mouth corner -> lower mandible border)
    addRibbon(
      `facial_depressor_anguli_${side}`,
      [
        new THREE.Vector3(s * 0.022, mouthY, mouthZ + 0.001),
        new THREE.Vector3(s * 0.028, botY + 0.010, mouthZ - 0.005)
      ],
      0.0048,
      0.0035,
      '#bf414c'
    );

    // Platysma (broad superficial anterior neck sheet sweeping from mandible to clavicle!)
    for (let b = 0; b < 3; b++) {
      const f = b / 2; // 0 medial .. 1 lateral
      addRibbon(
        `facial_platysma_${side}_${b}`,
        [
          new THREE.Vector3(s * (0.016 + f * 0.032), botY + 0.006, mouthZ - 0.008 - f * 0.020),
          new THREE.Vector3(s * (0.022 + f * 0.038), (botY + clavY) * 0.5, mouthZ - 0.022 - f * 0.018),
          new THREE.Vector3(s * (0.032 + f * 0.068), clavY + 0.014, mouthZ - 0.014 - f * 0.012)
        ],
        0.0052,
        0.0026,
        '#b83c46'
      );
    }
  });

  // M. mentalis (chin dimple muscle)
  addEllipsoidPatch(
    'facial_mentalis',
    [0, botY + 0.012, mouthZ + 0.001],
    [0.014, 0.010, 0.007],
    [0.12, 0, 0],
    '#c44852'
  );
}

/**
 * 3. REALIGNED PERIPHERAL NERVOUS SYSTEM & COMPLETE SPINAL CORD
 * Dynamically derived from the loaded GLB spine_*, arteries_arm_l/r, arteries_leg_l/r, and ribs_l/r
 * meshes so every nerve bundle hugs the real vessels & bones on BOTH Male and Female!
 */
function buildAlignedNervousSystemFromGLB(
  meshes: Map<string, THREE.Mesh>,
  boxes: Map<string, THREE.Box3>,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
): { nerveGroup: THREE.Group; impulses: NeuralImpulse[] } {
  const nerveGroup = new THREE.Group();
  nerveGroup.name = 'aligned_nervous_system';
  parent.add(nerveGroup);

  const impulses: NeuralImpulse[] = [];
  const mainCurves: THREE.CatmullRomCurve3[] = [];

  const cordMeta: MeshMeta = { layer: 'nerves', organId: 'rueckenmark', color: '#facc15', roughness: 0.30 };
  const periphMeta: MeshMeta = { layer: 'nerves', organId: 'periphere-nerven', color: '#facc15', roughness: 0.32 };

  const addNerveTube = (
    pts: THREE.Vector3[],
    radius: number,
    meshKey: string,
    meta: MeshMeta,
    segs = 20
  ): THREE.CatmullRomCurve3 | null => {
    if (pts.length < 2) return null;
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, segs, radius, 7, false);
    const mat = buildRealisticMaterial(meta, clippingPlanes, undefined, undefined, undefined, false);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = meshKey;
    registerMesh(entries, nerveGroup, mesh, meshKey, meta);
    return curve;
  };

  // --- A. Full Medulla Spinalis derived from GLB cervical + thoracic + lumbar vertebrae ---
  const cervPts = sampleVerticalMeshSpine(meshes.get('spine_cervical'), 4, 0, -0.006);
  const thorPts = sampleVerticalMeshSpine(meshes.get('spine_thoracic'), 7, 0, -0.008);
  const lumbPts = sampleVerticalMeshSpine(meshes.get('spine_lumbar'), 4, 0, -0.006);

  const spineAll: THREE.Vector3[] = [];
  [...cervPts, ...thorPts, ...lumbPts].forEach((p) => {
    // Enforce clean midline & monotonically decreasing Y
    const cleaned = new THREE.Vector3(p.x * 0.15, p.y, p.z);
    if (spineAll.length === 0 || spineAll[spineAll.length - 1].y - cleaned.y > 0.015) {
      spineAll.push(cleaned);
    }
  });

  // Fallback anchors if spine meshes missing
  const cordCurve = addNerveTube(spineAll, 0.0062, 'spinal_cord_full', cordMeta, 32);
  if (cordCurve) mainCurves.push(cordCurve);

  // Helper to get a point on the spinal cord at a given Y
  const spinePointAtY = (targetY: number): THREE.Vector3 => {
    if (spineAll.length === 0) return new THREE.Vector3(0, targetY, -0.04);
    let best = spineAll[0];
    let bestD = Math.abs(best.y - targetY);
    for (const p of spineAll) {
      const d = Math.abs(p.y - targetY);
      if (d < bestD) {
        best = p;
        bestD = d;
      }
    }
    return new THREE.Vector3(best.x, targetY, best.z);
  };

  // Cauda equina roots below conus medullaris
  const lumbarBox = boxes.get('spine_lumbar');
  const pelvisBox = boxes.get('pelvis');
  if (lumbarBox && pelvisBox) {
    const conusY = lumbarBox.min.y + (lumbarBox.max.y - lumbarBox.min.y) * 0.45;
    const conusPt = spinePointAtY(conusY);
    const sacrumY = pelvisBox.min.y + (pelvisBox.max.y - pelvisBox.min.y) * 0.45;
    for (let i = -2; i <= 2; i++) {
      addNerveTube(
        [
          conusPt.clone(),
          new THREE.Vector3(i * 0.005, (conusY + sacrumY) * 0.5, conusPt.z - 0.004),
          new THREE.Vector3(i * 0.010, sacrumY, conusPt.z + 0.004)
        ],
        0.0017,
        'spinal_cord_full',
        cordMeta,
        8
      );
    }
  }

  // --- B. Bilateral Arm Nerves (Plexus brachialis -> N. medianus & N. ulnaris) from REAL arteries_arm_l/r ---
  (['l', 'r'] as const).forEach((side) => {
    const s: 1 | -1 = side === 'l' ? 1 : -1;
    const armArtery = meshes.get(`arteries_arm_${side}`);
    const armSpine = sampleVerticalMeshSpine(armArtery, 8, s * 0.004, -0.006);
    if (armSpine.length >= 3) {
      const topArmY = armSpine[0].y;
      const c6Root = spinePointAtY(topArmY + 0.06);
      const c7Root = spinePointAtY(topArmY + 0.03);
      const t1Root = spinePointAtY(topArmY - 0.01);

      // Brachial plexus cords joining main median/radial trunk right alongside brachial/radial artery
      const medianPts = [c7Root, armSpine[0].clone().lerp(c7Root, 0.35), ...armSpine];
      const medianCurve = addNerveTube(medianPts, 0.0030, 'peripheral_nerves', periphMeta, 26);
      if (medianCurve) mainCurves.push(medianCurve);

      // Upper brachial root (C5/C6)
      addNerveTube([c6Root, armSpine[0].clone()], 0.0022, 'peripheral_nerves', periphMeta, 8);
      // Lower brachial root + Ulnar nerve (posterior-medial offset along the real arm artery)
      const ulnarPts = [
        t1Root,
        ...armSpine.slice(0, armSpine.length - 1).map((p) => p.clone().add(new THREE.Vector3(-s * 0.009, -0.004, -0.011)))
      ];
      addNerveTube(ulnarPts, 0.0021, 'peripheral_nerves', periphMeta, 20);
    }
  });

  // --- C. Bilateral Leg Nerves (N. ischiadicus + N. femoralis) from REAL arteries_leg_l/r ---
  (['l', 'r'] as const).forEach((side) => {
    const s: 1 | -1 = side === 'l' ? 1 : -1;
    const legArtery = meshes.get(`arteries_leg_${side}`);
    // Posterior offset for Sciatic -> Tibial nerve running behind femur & alongside popliteal/tibial vessels
    const sciaticSpine = sampleVerticalMeshSpine(legArtery, 10, s * 0.006, -0.022);
    if (sciaticSpine.length >= 4) {
      const sacralOrigin = spinePointAtY(sciaticSpine[0].y + 0.07);
      const glutealNotch = new THREE.Vector3(
        sciaticSpine[0].x * 0.85,
        sciaticSpine[0].y + 0.01,
        sciaticSpine[0].z - 0.024
      );
      const sciaticCurve = addNerveTube(
        [sacralOrigin, glutealNotch, ...sciaticSpine],
        0.0036,
        'peripheral_nerves',
        periphMeta,
        30
      );
      if (sciaticCurve) mainCurves.push(sciaticCurve);

      // Common fibular (peroneal) lateral branch from knee down to ankle
      const kneeIdx = Math.floor(sciaticSpine.length * 0.45);
      const fibularPts = sciaticSpine
        .slice(kneeIdx, sciaticSpine.length - 1)
        .map((p, idx) => p.clone().add(new THREE.Vector3(s * (0.012 + idx * 0.002), 0, 0.016)));
      if (fibularPts.length >= 2) {
        addNerveTube(fibularPts, 0.0020, 'peripheral_nerves', periphMeta, 14);
      }
    }

    // Anterior Femoral nerve alongside femoral artery (upper half of leg)
    const femoralSpine = sampleVerticalMeshSpine(legArtery, 6, -s * 0.006, 0.014).slice(0, 4);
    if (femoralSpine.length >= 3) {
      const l3Origin = spinePointAtY(femoralSpine[0].y + 0.13);
      addNerveTube([l3Origin, ...femoralSpine], 0.0024, 'peripheral_nerves', periphMeta, 16);
    }
  });

  // --- D. Thoracic Intercostal Nerves (Nn. intercostales) hugging the REAL GLB ribs_l / ribs_r ---
  const ribsLBox = boxes.get('ribs_l');
  const ribsLMesh = meshes.get('ribs_l');
  const ribsRMesh = meshes.get('ribs_r');
  if (ribsLBox && ribsLMesh && ribsRMesh) {
    const rMinY = ribsLBox.min.y + 0.03;
    const rMaxY = ribsLBox.max.y - 0.025;
    const count = 9;
    const stepY = (rMaxY - rMinY) / (count - 1);
    for (let i = 0; i < count; i++) {
      const y = rMaxY - i * stepY;
      const arcL = sampleRibArc(ribsLMesh, y, stepY * 0.42, 1);
      if (arcL.length >= 3) addNerveTube(arcL, 0.0014, 'peripheral_nerves', periphMeta, 12);
      const arcR = sampleRibArc(ribsRMesh, y, stepY * 0.42, -1);
      if (arcR.length >= 3) addNerveTube(arcR, 0.0014, 'peripheral_nerves', periphMeta, 12);
    }
  }

  // --- E. Animated Action Potential Sparks along main nerve pathways ---
  const pulseGeo = new THREE.SphereGeometry(0.0068, 8, 8);
  const pulseMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, clippingPlanes });
  mainCurves.forEach((curve, idx) => {
    const mesh = new THREE.Mesh(pulseGeo, pulseMat);
    mesh.userData.isPulse = true;
    nerveGroup.add(mesh);
    impulses.push({ mesh, curve, speed: 0.38 + (idx % 3) * 0.09, offset: idx * 0.21 });
  });

  return { nerveGroup, impulses };
}

/**
 * 4. DEDICATED MICRO-CIRCULATION CAPILLARY BEDS & MISSING ANATOMICAL LANDMARKS
 * - Capillary beds (kapillaren) at hands, feet, lungs, and mesentery so arteries stay 100% bilateral!
 * - Butterfly Thyroid gland (schilddruese) on trachea
 * - Lymph node chains & thoracic duct (lymphknoten)
 * - Nasal cavity (nase) & bilateral inner ear anchors (ohr) inside skull
 */
function buildMicroCirculationAndLandmarksFromGLB(
  boxes: Map<string, THREE.Box3>,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
) {
  // === A. CAPILLARY BEDS (Micro-circulation: arteriole red -> capillary violet -> venule blue) ===
  const addCapillaryNetwork = (center: THREE.Vector3, radius: THREE.Vector3, meshKey: string, branchCount = 7) => {
    for (let i = 0; i < branchCount; i++) {
      const a = (i / branchCount) * Math.PI * 2;
      const frac = i / Math.max(1, branchCount - 1);
      // Gradient color from arterial crimson through capillary magenta to venous blue
      const color = frac < 0.35 ? '#e11d48' : frac < 0.68 ? '#9333ea' : '#2563eb';
      const p0 = center.clone().add(new THREE.Vector3(-radius.x * 0.8, Math.sin(a) * radius.y * 0.4, Math.cos(a) * radius.z * 0.5));
      const p1 = center.clone().add(new THREE.Vector3(0, Math.cos(a * 1.5) * radius.y * 0.75, Math.sin(a * 1.3) * radius.z * 0.75));
      const p2 = center.clone().add(new THREE.Vector3(radius.x * 0.8, -Math.sin(a) * radius.y * 0.4, -Math.cos(a) * radius.z * 0.5));
      const curve = new THREE.CatmullRomCurve3([p0, p1, p2]);
      const geo = new THREE.TubeGeometry(curve, 10, 0.0016, 5, false);
      const meta: MeshMeta = { layer: 'vessels', organId: 'kapillaren', color, roughness: 0.28, clearcoat: 0.42 };
      const mat = buildRealisticMaterial(meta, clippingPlanes, undefined, undefined, undefined, false);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.name = meshKey;
      registerMesh(entries, parent, mesh, meshKey, meta);
    }
  };

  // Hand capillary beds (aligned to GLB hands)
  (['l', 'r'] as const).forEach((side) => {
    const hb = boxes.get(`hand_${side}`);
    if (hb) {
      addCapillaryNetwork(hb.getCenter(new THREE.Vector3()), new THREE.Vector3(0.022, 0.042, 0.018), `capillary_bed_hand_${side}`, 6);
    }
    const fb = boxes.get(`foot_${side}`);
    if (fb) {
      addCapillaryNetwork(fb.getCenter(new THREE.Vector3()), new THREE.Vector3(0.024, 0.016, 0.052), `capillary_bed_foot_${side}`, 6);
    }
    const lb = boxes.get(`lung_${side}`);
    if (lb) {
      addCapillaryNetwork(lb.getCenter(new THREE.Vector3()), new THREE.Vector3(0.036, 0.068, 0.036), `capillary_bed_lung_${side}`, 8);
    }
  });
  const siBox = boxes.get('small_intestine');
  if (siBox) {
    addCapillaryNetwork(siBox.getCenter(new THREE.Vector3()), new THREE.Vector3(0.055, 0.048, 0.024), 'capillary_bed_abdomen', 8);
  }

  // === B. THYROID GLAND (Glandula thyroidea — butterfly lobes hugging anterior GLB trachea) ===
  const trachBox = boxes.get('trachea');
  if (trachBox) {
    const tc = trachBox.getCenter(new THREE.Vector3());
    const thyY = trachBox.max.y - (trachBox.max.y - trachBox.min.y) * 0.28;
    const thyZ = trachBox.max.z + 0.004;
    const meta: MeshMeta = {
      layer: 'lymphEndocrine',
      organId: 'schilddruese',
      color: '#c06c84',
      roughness: 0.40,
      clearcoat: 0.28,
      sheen: 0.24,
      sheenColor: '#f5b8c8'
    };
    [-1, 1].forEach((s) => {
      const lobe = new THREE.Mesh(
        new THREE.SphereGeometry(0.014, 16, 14),
        buildRealisticMaterial(meta, clippingPlanes, undefined, undefined, undefined, false)
      );
      lobe.scale.set(0.75, 1.48, 0.72);
      lobe.position.set(tc.x + s * 0.016, thyY, thyZ);
      lobe.rotation.z = s * -0.14;
      registerMesh(entries, parent, lobe, 'thyroid_gland', meta);
    });
    const isthmus = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.0055, 0.020, 6, 10),
      buildRealisticMaterial(meta, clippingPlanes, undefined, undefined, undefined, false)
    );
    isthmus.rotation.z = Math.PI / 2;
    isthmus.position.set(tc.x, thyY - 0.003, thyZ + 0.005);
    registerMesh(entries, parent, isthmus, 'thyroid_gland', meta);
  }

  // === C. LYMPHATIC SYSTEM (Nodes + Thoracic duct aligned to GLB neck, axilla, chest, pelvis) ===
  const spineT = boxes.get('spine_thoracic');
  const clavL = boxes.get('clavicle_l');
  const clavR = boxes.get('clavicle_r');
  const pelv = boxes.get('pelvis');
  if (spineT && pelv) {
    const lymphMeta: MeshMeta = {
      layer: 'lymphEndocrine',
      organId: 'lymphknoten',
      color: '#10b981',
      roughness: 0.34,
      clearcoat: 0.28
    };
    const tc = spineT.getCenter(new THREE.Vector3());
    const pc = pelv.getCenter(new THREE.Vector3());

    // Ductus thoracicus
    const ductCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.004, pelv.max.y + 0.04, pc.z + 0.012),
      new THREE.Vector3(0.005, tc.y, tc.z + 0.022),
      new THREE.Vector3(0.024, spineT.max.y + 0.02, tc.z + 0.040)
    ]);
    const ductMesh = new THREE.Mesh(
      new THREE.TubeGeometry(ductCurve, 16, 0.0028, 6, false),
      buildRealisticMaterial(lymphMeta, clippingPlanes, undefined, undefined, undefined, false)
    );
    registerMesh(entries, parent, ductMesh, 'lymph_nodes_system', lymphMeta);

    const nodeGeo = new THREE.SphereGeometry(0.0072, 10, 8);
    const nodePositions: THREE.Vector3[] = [];
    // Cervical chain
    if (trachBox) {
      const trC = trachBox.getCenter(new THREE.Vector3());
      [-1, 1].forEach((s) => {
        for (let i = 0; i < 3; i++) {
          nodePositions.push(new THREE.Vector3(s * 0.036, trC.y + 0.035 - i * 0.024, trC.z + 0.006));
        }
      });
    }
    // Axillary clusters
    if (clavL && clavR) {
      [clavL, clavR].forEach((cb, idx) => {
        const s = idx === 0 ? 1 : -1;
        const cc = cb.getCenter(new THREE.Vector3());
        for (let i = 0; i < 3; i++) {
          nodePositions.push(new THREE.Vector3(cc.x + s * 0.038, cc.y - 0.048 - i * 0.018, cc.z - 0.008));
        }
      });
    }
    // Inguinal clusters
    [-1, 1].forEach((s) => {
      for (let i = 0; i < 3; i++) {
        nodePositions.push(new THREE.Vector3(s * (0.056 + i * 0.014), pelv.min.y + 0.042 + i * 0.010, pelv.max.z - 0.010));
      }
    });

    nodePositions.forEach((np) => {
      const m = new THREE.Mesh(nodeGeo, buildRealisticMaterial(lymphMeta, clippingPlanes, undefined, undefined, undefined, false));
      m.position.copy(np);
      registerMesh(entries, parent, m, 'lymph_nodes_system', lymphMeta);
    });
  }

  // === D. NASAL CAVITY (nase) & INNER EAR (ohr) LANDMARKS aligned to GLB skull ===
  const skullBox = boxes.get('skull');
  const eyeLBox = boxes.get('eye_l');
  if (skullBox) {
    const sc = skullBox.getCenter(new THREE.Vector3());
    const ss = skullBox.getSize(new THREE.Vector3());
    const eyeY = eyeLBox ? eyeLBox.getCenter(new THREE.Vector3()).y : sc.y - ss.y * 0.14;

    // Sculpted nasal cavity & turbinates inside piriform aperture
    const noseMeta: MeshMeta = {
      layer: 'organs',
      organId: 'nase',
      color: '#d98a84',
      roughness: 0.42,
      clearcoat: 0.24
    };
    const noseMesh = new THREE.Mesh(
      new THREE.ConeGeometry(0.014, 0.036, 12),
      buildRealisticMaterial(noseMeta, clippingPlanes, undefined, undefined, undefined, false)
    );
    noseMesh.position.set(0, eyeY - 0.018, skullBox.max.z - 0.016);
    noseMesh.rotation.x = 0.28;
    registerMesh(entries, parent, noseMesh, 'nasal_cavity_sculpt', noseMeta);

    // Bilateral inner-ear cochlea & semicircular canal markers at temporal bones
    const earMeta: MeshMeta = {
      layer: 'organs',
      organId: 'ohr',
      color: '#e5b887',
      roughness: 0.34,
      clearcoat: 0.26
    };
    [-1, 1].forEach((s) => {
      const ear = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.0085, 0.0026, 24, 6, 2, 3),
        buildRealisticMaterial(earMeta, clippingPlanes, undefined, undefined, undefined, false)
      );
      ear.position.set(s * (ss.x * 0.44), eyeY - 0.014, sc.z - ss.z * 0.02);
      registerMesh(entries, parent, ear, s > 0 ? 'ear_inner_l' : 'ear_inner_r', earMeta);
    });
  }
}

/**
 * Master augmentation builder: inspects the loaded GLB scene and creates all aligned
 * anatomical augmentations (full 3D lungs, facial muscles, vessel-aligned peripheral nerves,
 * capillary beds, thyroid, lymph nodes, nose & inner ear) for both Male and Female models.
 */
export function buildAnatomicalAugmentsFromGLB(
  glbScene: THREE.Object3D,
  clippingPlanes: THREE.Plane[]
): AnatomicalAugmentsResult {
  const { meshes, boxes } = indexGLBMeshes(glbScene);
  const group = new THREE.Group();
  group.name = 'anatomical_augments';
  const entries: AugmentedMeshEntry[] = [];

  buildSculptedLungsFromGLB(boxes, clippingPlanes, group, entries);
  buildFacialMusclesFromGLB(boxes, clippingPlanes, group, entries);
  const { nerveGroup, impulses } = buildAlignedNervousSystemFromGLB(
    meshes,
    boxes,
    clippingPlanes,
    group,
    entries
  );
  buildMicroCirculationAndLandmarksFromGLB(boxes, clippingPlanes, group, entries);

  return { group, entries, nerveGroup, impulses };
}
