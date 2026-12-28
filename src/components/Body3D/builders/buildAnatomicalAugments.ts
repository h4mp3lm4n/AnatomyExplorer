import * as THREE from 'three';
import {
  buildRealisticMaterial,
  hasValidUVs,
  type MeshMeta,
  type MuscleSubLayer
} from '../../../three/anatomyMeshMap';
import { loadMedicalGLB } from '../../../three/anatomyModelCache';
import type { BiologicalSex, LayerKey } from '../../../types/anatomy';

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

export interface AnatomicalAugmentsResult {
  group: THREE.Group;
  entries: AugmentedMeshEntry[];
  nerveGroup: THREE.Group;
  metrics: Record<string, { meshCount: number; bounds: string }>;
}

/** Collects world bounding boxes keyed by GLB node name */
function indexGLBBoxes(root: THREE.Object3D): Map<string, THREE.Box3> {
  root.updateMatrixWorld(true);
  const boxes = new Map<string, THREE.Box3>();
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const key = node.userData.meshKey || node.name || node.parent?.name || '';
    if (!key) return;
    const box = boxes.get(key) ?? new THREE.Box3();
    box.expandByObject(node);
    boxes.set(key, box);
  });
  return boxes;
}

/** Computes a tight Box3 across an explicit list of meshes in their current scene graph */
function computeMeshesBox(root: THREE.Object3D, meshes: THREE.Mesh[]): THREE.Box3 {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3();
  meshes.forEach((m) => box.expandByObject(m));
  return box;
}

function formatBox(b: THREE.Box3): string {
  if (b.isEmpty()) return 'empty';
  const f = (n: number) => n.toFixed(3);
  return `X[${f(b.min.x)},${f(b.max.x)}] Y[${f(b.min.y)},${f(b.max.y)}] Z[${f(b.min.z)},${f(b.max.z)}]`;
}

/**
 * Fits a wrapper Group via affine scale + translation so `srcBox` maps cleanly onto `dstBox`
 * WITHOUT mutating quantized/Draco buffer geometries!
 */
function applyAffineBoxFit(
  wrapper: THREE.Group,
  srcBox: THREE.Box3,
  dstBox: THREE.Box3,
  uniformScale = false
) {
  const srcSize = srcBox.getSize(new THREE.Vector3());
  const dstSize = dstBox.getSize(new THREE.Vector3());
  const sx = srcSize.x > 1e-5 ? dstSize.x / srcSize.x : 1;
  const sy = srcSize.y > 1e-5 ? dstSize.y / srcSize.y : 1;
  const sz = srcSize.z > 1e-5 ? dstSize.z / srcSize.z : 1;

  const finalSx = uniformScale ? Math.min(sx, sy, sz) : sx;
  const finalSy = uniformScale ? Math.min(sx, sy, sz) : sy;
  const finalSz = uniformScale ? Math.min(sx, sy, sz) : sz;

  const srcCenter = srcBox.getCenter(new THREE.Vector3());
  const dstCenter = dstBox.getCenter(new THREE.Vector3());

  wrapper.scale.set(finalSx, finalSy, finalSz);
  wrapper.position.set(
    dstCenter.x - srcCenter.x * finalSx,
    dstCenter.y - srcCenter.y * finalSy,
    dstCenter.z - srcCenter.z * finalSz
  );
  wrapper.updateMatrixWorld(true);
}

/** Removes any meshes not in `keepSet` from a cloned GLB scene without disturbing parent transforms */
function pruneUnkeptMeshes(scene: THREE.Object3D, keepSet: Set<THREE.Mesh>) {
  const toRemove: THREE.Object3D[] = [];
  scene.traverse((node) => {
    if (node instanceof THREE.Mesh && !keepSet.has(node)) {
      toRemove.push(node);
    }
  });
  toRemove.forEach((n) => n.parent?.remove(n));
}

function resolveNodeName(mesh: THREE.Mesh): string {
  if (mesh.name && !/^Mesh(_\d+)?$/i.test(mesh.name) && !/^Object_\d+$/i.test(mesh.name)) {
    return mesh.name;
  }
  return mesh.parent?.name || mesh.name || '';
}

function registerScanMesh(
  entries: AugmentedMeshEntry[],
  mesh: THREE.Mesh,
  meshKey: string,
  meta: MeshMeta,
  clippingPlanes: THREE.Plane[],
  customOpacity?: number
) {
  const mat = buildRealisticMaterial(meta, clippingPlanes, undefined, undefined, undefined, hasValidUVs(mesh.geometry));
  if (customOpacity !== undefined && customOpacity < 0.99) {
    mat.transparent = true;
    mat.opacity = customOpacity;
  }
  mesh.material = mat;
  mesh.userData.organId = meta.organId;
  mesh.userData.layer = meta.layer;
  mesh.userData.meshKey = meshKey;
  if (meta.muscleSubLayer) mesh.userData.muscleSubLayer = meta.muscleSubLayer;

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

// === 1. REAL FACIAL & CRANIAL MUSCULATURE (25 BodyParts3D meshes from muscles.glb) ===
const STRICT_HEAD_FACE_MUSCLES = new Set<string>([
  'frontalis',
  'occipitalis',
  'epicranial-aponeurosis',
  'temporoparietalis',
  'orbicularis-oculi',
  'corrugator-supercilii',
  'procerus',
  'nasalis',
  'depressor-septi-nasi',
  'levator-labii-superioris-alaeque-nasi',
  'levator-labii-superioris',
  'zygomaticus-minor',
  'zygomaticus-major',
  'levator-anguli-oris',
  'risorius',
  'orbicularis-oris',
  'buccinator',
  'depressor-anguli-oris',
  'depressor-labii-inferioris',
  'mentalis',
  'masseter',
  'temporalis',
  'medial-pterygoid',
  'lateral-pterygoid'
]);

const ALL_FACIAL_MUSCLES = new Set<string>([...STRICT_HEAD_FACE_MUSCLES, 'platysma']);

async function mountRealFacialMuscles(
  boxes: Map<string, THREE.Box3>,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
): Promise<{ meshCount: number; bounds: string }> {
  const skullBox = boxes.get('skull');
  if (!skullBox) return { meshCount: 0, bounds: 'missing skull' };
  const mandBox = boxes.get('mandible');

  const scene = await loadMedicalGLB('muscles.glb');
  const kept = new Set<THREE.Mesh>();
  const strictHeadMeshes: THREE.Mesh[] = [];
  const namedKept: { mesh: THREE.Mesh; name: string }[] = [];

  scene.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const name = resolveNodeName(node);
    if (!ALL_FACIAL_MUSCLES.has(name)) return;
    kept.add(node);
    namedKept.push({ mesh: node, name });
    if (STRICT_HEAD_FACE_MUSCLES.has(name)) {
      strictHeadMeshes.push(node);
    }
  });
  pruneUnkeptMeshes(scene, kept);
  if (strictHeadMeshes.length === 0) return { meshCount: 0, bounds: 'empty' };

  // Compute source bbox strictly from the 24 head/face muscles so platysma drapes naturally down to clavicles
  const srcHeadBox = computeMeshesBox(scene, strictHeadMeshes);

  // Target head/face bbox from GLB skull + mandible (with subtle 4-5mm soft-tissue margin)
  const skullW = skullBox.max.x - skullBox.min.x;
  const skullCx = (skullBox.min.x + skullBox.max.x) * 0.5;
  const chinY = mandBox ? mandBox.min.y : skullBox.min.y - (skullBox.max.y - skullBox.min.y) * 0.24;
  const dstHeadBox = new THREE.Box3(
    new THREE.Vector3(skullCx - skullW * 0.535, chinY, skullBox.min.z - 0.004),
    new THREE.Vector3(skullCx + skullW * 0.535, skullBox.max.y + 0.005, skullBox.max.z + 0.004)
  );

  const wrapper = new THREE.Group();
  wrapper.name = 'real_facial_muscles';
  wrapper.add(scene);
  applyAffineBoxFit(wrapper, srcHeadBox, dstHeadBox, false);
  parent.add(wrapper);

  namedKept.forEach(({ mesh, name }) => {
    const isAponeurosis = name === 'epicranial-aponeurosis';
    const isChewing = name === 'masseter' || name === 'temporalis' || name.includes('pterygoid');
    const isPlatysma = name === 'platysma';
    const color = isAponeurosis
      ? '#dcd4c6'
      : isChewing
        ? '#9e2e3a'
        : isPlatysma
          ? '#b63c46'
          : '#c44650';
    const meta: MeshMeta = {
      layer: 'muscles',
      organId: 'skelettmuskulatur',
      color,
      roughness: isAponeurosis ? 0.50 : 0.45,
      clearcoat: isAponeurosis ? 0.08 : 0.16,
      sheen: 0.46,
      sheenColor: isAponeurosis ? '#f5efe6' : '#f8beb8',
      muscleSubLayer: 'facial'
    };
    const key = `facial_${name.replace(/-/g, '_')}`;
    registerScanMesh(entries, mesh, key, meta, clippingPlanes);
  });

  const finalBox = computeMeshesBox(wrapper, namedKept.map((x) => x.mesh));
  return { meshCount: namedKept.length, bounds: formatBox(finalBox) };
}

// === 2. REAL 3D EARS (Z-Anatomy ear.glb — bilateral left + right mirrored on skull temporal bones) ===
const AURICLE_EAR_PARTS = new Set<string>([
  'helix',
  'antihelix',
  'scapha-and-fossa',
  'concha',
  'tragus',
  'lobule',
  'back-of-auricle'
]);
const NERVE_EAR_PARTS = new Set<string>(['vestibulocochlear-nerve', 'chorda-tympani']);

async function mountRealEars(
  boxes: Map<string, THREE.Box3>,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
): Promise<{ meshCount: number; bounds: string }> {
  const skullBox = boxes.get('skull');
  if (!skullBox) return { meshCount: 0, bounds: 'missing skull' };
  const eyeLBox = boxes.get('eye_l');

  const skullCenter = skullBox.getCenter(new THREE.Vector3());
  const skullSize = skullBox.getSize(new THREE.Vector3());
  const eyeY = eyeLBox ? eyeLBox.getCenter(new THREE.Vector3()).y : skullCenter.y - skullSize.y * 0.14;
  // Ear auricle height ≈ 35% of cranial height (~6.0 cm male, ~5.5 cm female)
  // ear.glb auricle vertical span is ~2.79 units (lobule -1.395 .. helix +1.395)
  const earScale = (skullSize.y * 0.355) / 2.79;
  const earY = eyeY - skullSize.y * 0.095;
  const earZ = skullCenter.z + skullSize.z * 0.04;
  const skullHalfW = skullSize.x * 0.5;

  // In ear.glb (anatomical RIGHT ear, -X side):
  // concha/tragus sits near x = -1.05, outer helix reaches -2.155, inner cochlea/nerve extends to +2.155.
  // Align x = -1.00 in ear space flush with the lateral temporal wall (±skullHalfW).
  const anchorEarX = -1.0;

  let totalMeshes = 0;
  const allMeshes: THREE.Mesh[] = [];
  const earsContainer = new THREE.Group();
  earsContainer.name = 'real_ears_bilateral';
  parent.add(earsContainer);

  for (const side of ['r', 'l'] as const) {
    const isLeft = side === 'l';
    const sideSign = isLeft ? 1 : -1;
    const earScene = await loadMedicalGLB('ear.glb');

    const wrapper = new THREE.Group();
    wrapper.name = `real_ear_${side}`;
    wrapper.add(earScene);
    // Mirror X for left ear (+X side); DoubleSide on materials ensures clean lighting on mirrored normals
    const sx = isLeft ? -earScale : earScale;
    wrapper.scale.set(sx, earScale, earScale);
    const targetWallX = sideSign * (skullHalfW + 0.002);
    wrapper.position.set(targetWallX - anchorEarX * sx, earY, earZ);
    wrapper.updateMatrixWorld(true);
    earsContainer.add(wrapper);

    earScene.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      const name = resolveNodeName(node);
      const isAuricle = AURICLE_EAR_PARTS.has(name);
      const isNerve = NERVE_EAR_PARTS.has(name);
      const isOssicle = name === 'malleus' || name === 'incus' || name === 'stapes';
      const isLabyrinth = name === 'cochlea' || name === 'vestibule';
      const color = isAuricle
        ? '#dfb294'
        : isNerve
          ? '#facc15'
          : isOssicle
            ? '#f0e6d2'
            : isLabyrinth
              ? '#e2b27c'
              : '#d99e84';
      const meta: MeshMeta = {
        layer: 'organs',
        organId: 'ohr',
        color,
        roughness: isAuricle ? 0.52 : 0.34,
        clearcoat: isAuricle ? 0.08 : 0.28,
        sheen: isAuricle ? 0.30 : 0.14,
        sheenColor: isAuricle ? '#ffe0cc' : '#fff7ed'
      };
      registerScanMesh(entries, node, `ear_${side}`, meta, clippingPlanes);
      allMeshes.push(node);
      totalMeshes++;
    });
  }

  return { meshCount: totalMeshes, bounds: formatBox(computeMeshesBox(earsContainer, allMeshes)) };
}

// === 3. REAL SOLID 3D LUNGS (BodyParts3D lungs.glb — 17 solid bronchopulmonary segments) ===
const EXCLUDED_LUNG_NODES = new Set<string>(['FMA7394', 'FMA26661', 'FMA26662']);
const LUNG_SEGMENT_PALETTE = ['#df858b', '#da7f86', '#e38c91', '#d67b82', '#e0898f'];

async function mountRealSolidLungs(
  boxes: Map<string, THREE.Box3>,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
): Promise<{ meshCount: number; bounds: string }> {
  const lungRBox = boxes.get('lung_r');
  const lungLBox = boxes.get('lung_l');
  const ribsRBox = boxes.get('ribs_r');
  const ribsLBox = boxes.get('ribs_l');
  if (!lungRBox || !lungLBox) return { meshCount: 0, bounds: 'missing lung bounds' };

  const scene = await loadMedicalGLB('lungs.glb');
  const kept = new Set<THREE.Mesh>();
  const segMeshes: { mesh: THREE.Mesh; name: string }[] = [];

  scene.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const name = resolveNodeName(node);
    if (EXCLUDED_LUNG_NODES.has(name)) return;
    kept.add(node);
    segMeshes.push({ mesh: node, name });
  });
  pruneUnkeptMeshes(scene, kept);
  if (segMeshes.length === 0) return { meshCount: 0, bounds: 'empty' };

  const srcBox = computeMeshesBox(scene, segMeshes.map((x) => x.mesh));

  // Target thoracic lung space: cleanly inside ribs_l/r and enveloping lung_l/r bronchial trees
  const dstMinX = ribsRBox ? Math.max(lungRBox.min.x - 0.008, ribsRBox.min.x + 0.015) : lungRBox.min.x;
  const dstMaxX = ribsLBox ? Math.min(lungLBox.max.x + 0.008, ribsLBox.max.x - 0.015) : lungLBox.max.x;
  const ribMinY = ribsRBox && ribsLBox ? Math.min(ribsRBox.min.y, ribsLBox.min.y) : lungRBox.min.y;
  const ribMaxY = ribsRBox && ribsLBox ? Math.max(ribsRBox.max.y, ribsLBox.max.y) : lungRBox.max.y;
  const dstMinY = Math.max(lungRBox.min.y, ribMinY + (ribMaxY - ribMinY) * 0.14);
  const dstMaxY = Math.min(Math.max(lungRBox.max.y, lungLBox.max.y), ribMaxY - 0.010);
  const dstMinZ = ribsRBox ? Math.max(Math.min(lungRBox.min.z, lungLBox.min.z), ribsRBox.min.z + 0.016) : lungRBox.min.z;
  const dstMaxZ = ribsRBox ? Math.min(Math.max(lungRBox.max.z, lungLBox.max.z), ribsRBox.max.z - 0.020) : lungRBox.max.z;

  const dstBox = new THREE.Box3(
    new THREE.Vector3(dstMinX, dstMinY, dstMinZ),
    new THREE.Vector3(dstMaxX, dstMaxY, dstMaxZ)
  );

  const wrapper = new THREE.Group();
  wrapper.name = 'real_lungs_parenchyma';
  wrapper.add(scene);
  applyAffineBoxFit(wrapper, srcBox, dstBox, false);
  parent.add(wrapper);

  const tmpBox = new THREE.Box3();
  const tmpCtr = new THREE.Vector3();
  segMeshes.forEach(({ mesh }, idx) => {
    tmpBox.setFromObject(mesh);
    tmpBox.getCenter(tmpCtr);
    const isLeft = tmpCtr.x >= 0;
    const color = LUNG_SEGMENT_PALETTE[idx % LUNG_SEGMENT_PALETTE.length];
    const meta: MeshMeta = {
      layer: 'organs',
      organId: 'lunge',
      color,
      roughness: 0.48,
      clearcoat: 0.22,
      sheen: 0.44,
      sheenColor: '#ffd4d8'
    };
    registerScanMesh(entries, mesh, isLeft ? 'lung_parenchyma_l' : 'lung_parenchyma_r', meta, clippingPlanes, 0.92);
  });

  return { meshCount: segMeshes.length, bounds: formatBox(computeMeshesBox(wrapper, segMeshes.map((x) => x.mesh))) };
}

// === 4. REAL CLEAN LARYNX + THYROID GLAND (BodyParts3D larynx.glb — strictly in neck, ZERO chest artifacts!) ===
async function mountRealLarynxAndThyroid(
  boxes: Map<string, THREE.Box3>,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
): Promise<{ meshCount: number; bounds: string }> {
  const trachBox = boxes.get('trachea');
  const mandBox = boxes.get('mandible');
  const clavLBox = boxes.get('clavicle_l');
  if (!trachBox) return { meshCount: 0, bounds: 'missing trachea' };

  const scene = await loadMedicalGLB('larynx.glb');
  const kept = new Set<THREE.Mesh>();
  const namedKept: { mesh: THREE.Mesh; name: string }[] = [];

  scene.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const name = resolveNodeName(node);
    // Skip trachea from larynx.glb so we never duplicate open-anatomy-3d trachea or protrude into chest
    if (name === 'trachea') return;
    kept.add(node);
    namedKept.push({ mesh: node, name });
  });
  pruneUnkeptMeshes(scene, kept);
  if (namedKept.length === 0) return { meshCount: 0, bounds: 'empty' };

  const srcBox = computeMeshesBox(scene, namedKept.map((x) => x.mesh));

  // Strictly anchor larynx + thyroid in the anterior neck ABOVE the clavicles and BELOW mandible!
  const trachCtr = trachBox.getCenter(new THREE.Vector3());
  const clavTopY = clavLBox ? clavLBox.max.y + 0.008 : trachBox.min.y + 0.03;
  const minNeckY = Math.max(clavTopY, trachBox.max.y - 0.045);
  const maxNeckY = mandBox ? Math.min(mandBox.min.y + 0.025, trachBox.max.y + 0.048) : trachBox.max.y + 0.045;
  const neckH = Math.max(0.068, maxNeckY - minNeckY);
  const targetW = 0.056;
  const targetD = 0.048;

  const dstBox = new THREE.Box3(
    new THREE.Vector3(trachCtr.x - targetW * 0.5, minNeckY, trachCtr.z - targetD * 0.35),
    new THREE.Vector3(trachCtr.x + targetW * 0.5, minNeckY + neckH, trachCtr.z + targetD * 0.65)
  );

  const wrapper = new THREE.Group();
  wrapper.name = 'real_larynx_thyroid';
  wrapper.add(scene);
  applyAffineBoxFit(wrapper, srcBox, dstBox, true);
  parent.add(wrapper);

  namedKept.forEach(({ mesh, name }) => {
    const isThyroid = name === 'thyroid-gland';
    const isCartilage = /cartilage|hyoid/.test(name);
    const isMuscle = /muscle|vocalis|arytenoid|cricothyroid/.test(name);
    const meta: MeshMeta = isThyroid
      ? {
          layer: 'lymphEndocrine',
          organId: 'schilddruese',
          color: '#c06c84',
          roughness: 0.38,
          clearcoat: 0.28,
          sheen: 0.24,
          sheenColor: '#f5b8c8'
        }
      : {
          layer: 'organs',
          organId: 'kehlkopf',
          color: isCartilage ? '#b7cde0' : isMuscle ? '#c25b60' : '#d6c6b2',
          roughness: isCartilage ? 0.34 : 0.44,
          clearcoat: isCartilage ? 0.24 : 0.16
        };
    registerScanMesh(entries, mesh, isThyroid ? 'thyroid_gland' : 'larynx_real', meta, clippingPlanes);
  });

  return { meshCount: namedKept.length, bounds: formatBox(computeMeshesBox(wrapper, namedKept.map((x) => x.mesh))) };
}

// === 5. REAL CLEAN PHARYNX (BodyParts3D pharynx.glb — strictly in throat/neck, ZERO chest artifacts!) ===
const PHARYNX_SKIP = new Set<string>(['tongue', 'hyoid-bone', 'thyroid-cartilage', 'cricoid-cartilage']);

async function mountRealPharynx(
  boxes: Map<string, THREE.Box3>,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
): Promise<{ meshCount: number; bounds: string }> {
  const trachBox = boxes.get('trachea');
  const skullBox = boxes.get('skull');
  const tongueBox = boxes.get('tongue');
  if (!trachBox || !skullBox) return { meshCount: 0, bounds: 'missing skull/trachea' };

  const scene = await loadMedicalGLB('pharynx.glb');
  const kept = new Set<THREE.Mesh>();
  const namedKept: { mesh: THREE.Mesh; name: string }[] = [];

  scene.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const name = resolveNodeName(node);
    if (PHARYNX_SKIP.has(name)) return;
    kept.add(node);
    namedKept.push({ mesh: node, name });
  });
  pruneUnkeptMeshes(scene, kept);
  if (namedKept.length === 0) return { meshCount: 0, bounds: 'empty' };

  const srcBox = computeMeshesBox(scene, namedKept.map((x) => x.mesh));

  // Strictly positioned in posterior throat: from top of trachea up behind tongue to skull base
  const minY = trachBox.max.y - 0.008;
  const maxY = Math.max(minY + 0.095, skullBox.min.y + 0.038);
  const ctrX = tongueBox ? tongueBox.getCenter(new THREE.Vector3()).x : 0;
  const frontZ = tongueBox ? tongueBox.min.z + 0.018 : trachBox.max.z + 0.010;
  const backZ = trachBox.min.z - 0.018;

  const dstBox = new THREE.Box3(
    new THREE.Vector3(ctrX - 0.032, minY, backZ),
    new THREE.Vector3(ctrX + 0.032, maxY, frontZ)
  );

  const wrapper = new THREE.Group();
  wrapper.name = 'real_pharynx';
  wrapper.add(scene);
  applyAffineBoxFit(wrapper, srcBox, dstBox, true);
  parent.add(wrapper);

  namedKept.forEach(({ mesh, name }) => {
    const isArtery = /artery/.test(name);
    const isVein = /venous/.test(name);
    const isNerve = /nerve/.test(name);
    const color = isArtery ? '#dc2626' : isVein ? '#2563eb' : isNerve ? '#facc15' : '#ce7570';
    const meta: MeshMeta = {
      layer: 'organs',
      organId: 'rachen',
      color,
      roughness: 0.44,
      clearcoat: 0.24,
      sheen: 0.22,
      sheenColor: '#f2b8b4'
    };
    registerScanMesh(entries, mesh, 'pharynx_real', meta, clippingPlanes);
  });

  return { meshCount: namedKept.length, bounds: formatBox(computeMeshesBox(wrapper, namedKept.map((x) => x.mesh))) };
}

/**
 * Computes a clean whole-body affine transform mapping Z-Anatomy's 1.70m male meter-space
 * (`X[-0.333, 0.333] Y[0.000, 1.705] Z[-0.120, 0.132]`) onto the loaded open-anatomy-3d
 * Male OR Female body bounds!
 */
function buildZAnatomyBodyTransform(
  boxes: Map<string, THREE.Box3>,
  sex: BiologicalSex,
  fitMode: 'fullbody' | 'torso'
): { scale: THREE.Vector3; offset: THREE.Vector3 } {
  const skinBox = boxes.get('skin');
  const skullBox = boxes.get('skull');
  const refH = 1.712;
  const refHalfW = 0.333;
  const refD = 0.292;

  const targetH = skinBox ? skinBox.max.y - skinBox.min.y : sex === 'female' ? 1.62 : 1.719;
  const targetHalfW = skinBox ? (skinBox.max.x - skinBox.min.x) * 0.5 : sex === 'female' ? 0.238 : 0.333;
  const targetD = skinBox ? skinBox.max.z - skinBox.min.z : 0.292;

  const sy = targetH / refH;
  // Torso-only systems (z-lymphatic) match torso width (~0.88x on female);
  // Full-body systems with arms (z-nervous, z-cardiovascular) match exact arm span so zero arm nerves float outside!
  const sx =
    fitMode === 'torso'
      ? sex === 'female'
        ? 0.88
        : targetHalfW / refHalfW
      : targetHalfW / refHalfW;
  const sz = Math.max(0.84, Math.min(1.06, targetD / refD));

  const targetCx = skullBox ? skullBox.getCenter(new THREE.Vector3()).x : 0;
  const targetMinY = skinBox ? skinBox.min.y : 0;
  const zShift = sex === 'female' ? -0.006 : 0;

  return {
    scale: new THREE.Vector3(sx, sy, sz),
    offset: new THREE.Vector3(targetCx, targetMinY, zShift)
  };
}

// === 6. REAL WHOLE-BODY LYMPHATIC SYSTEM (Z-Anatomy z-lymphatic.glb — 158 real nodes & ducts!) ===
async function mountRealLymphatics(
  boxes: Map<string, THREE.Box3>,
  sex: BiologicalSex,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
): Promise<{ meshCount: number; bounds: string }> {
  const scene = await loadMedicalGLB('z-lymphatic.glb');
  const xform = buildZAnatomyBodyTransform(boxes, sex, 'torso');

  const wrapper = new THREE.Group();
  wrapper.name = 'real_lymphatic_system';
  wrapper.add(scene);
  wrapper.scale.copy(xform.scale);
  wrapper.position.copy(xform.offset);
  wrapper.updateMatrixWorld(true);
  parent.add(wrapper);

  const meshes: THREE.Mesh[] = [];
  scene.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const name = resolveNodeName(node);
    const isVessel = /duct|trunk|vessel|cisterna/i.test(name);
    const meta: MeshMeta = {
      layer: 'lymphEndocrine',
      organId: 'lymphknoten',
      color: isVessel ? '#34d399' : '#10b981',
      roughness: 0.34,
      clearcoat: 0.28,
      sheen: 0.20,
      sheenColor: '#a7f3d0'
    };
    registerScanMesh(entries, node, 'lymph_nodes_system', meta, clippingPlanes);
    meshes.push(node);
  });

  return { meshCount: meshes.length, bounds: formatBox(computeMeshesBox(wrapper, meshes)) };
}

// === 7. REAL WHOLE-BODY NERVOUS SYSTEM (Z-Anatomy z-nervous.glb — real spinal cord + PNS!) ===
const BRAIN_INTERNAL_EXCLUDE =
  /gyrus|lobe|cortex|cerebell|thalam|hippocamp|amygdala|ventricle|pons|medulla|midbrain|callosum|putamen|caudate|globus|fornix|pineal|pituitary|hypothalam|choroid|nucleus|olive|peduncle|lemniscus|collicul|fascicul|tract|substantia|pia mater|arachnoid|dura mater|falx|tentorium|aqueduct|cuneus|precuneus|insula|opercul|septum pellucidum|stria|habenula|mammillary|genicul|brachium|pyramid|vermis|floccul|tonsil|lingula|culmen|declive|folium|tuber|uvula|nodule/i;

const SPINAL_CORD_INCLUDE =
  /spinal cord|spinal dura|cauda equina|filum terminale|conus medullaris|horn of spinal|white matter of spinal|gray matter of spinal/i;

const PNS_INCLUDE =
  /nerve|plexus|ganglion|ganglia|trunk|ramus|rami|branch|sympathetic|vagus|sciatic|median|ulnar|radial|femoral|tibial|fibular|peroneal|intercostal|phrenic|obturator|pudendal|saphenous|sural|plantar|palmar|digital|brachial|cervical|lumbar|sacral|trigeminal|facial|optic|oculomotor|trochlear|abducens|glossopharyngeal|hypoglossal|accessory|vestibulocochlear|olfactory|root/i;

async function mountRealNervousSystem(
  boxes: Map<string, THREE.Box3>,
  sex: BiologicalSex,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
): Promise<{ nerveGroup: THREE.Group; meshCount: number; bounds: string }> {
  const scene = await loadMedicalGLB('z-nervous.glb');
  const xform = buildZAnatomyBodyTransform(boxes, sex, 'fullbody');

  const kept = new Set<THREE.Mesh>();
  const keptTagged: { mesh: THREE.Mesh; isSpinal: boolean }[] = [];

  scene.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const name = resolveNodeName(node);
    const isSpinal = SPINAL_CORD_INCLUDE.test(name) && !/caudate/i.test(name);
    if (isSpinal) {
      kept.add(node);
      keptTagged.push({ mesh: node, isSpinal: true });
      return;
    }
    if (BRAIN_INTERNAL_EXCLUDE.test(name)) return;
    if (PNS_INCLUDE.test(name)) {
      kept.add(node);
      keptTagged.push({ mesh: node, isSpinal: false });
    }
  });
  pruneUnkeptMeshes(scene, kept);

  const nerveGroup = new THREE.Group();
  nerveGroup.name = 'real_z_nervous_system';
  nerveGroup.add(scene);
  nerveGroup.scale.copy(xform.scale);
  nerveGroup.position.copy(xform.offset);
  nerveGroup.updateMatrixWorld(true);
  parent.add(nerveGroup);

  keptTagged.forEach(({ mesh, isSpinal }) => {
    const meta: MeshMeta = isSpinal
      ? { layer: 'nerves', organId: 'rueckenmark', color: '#fde047', roughness: 0.30, clearcoat: 0.16 }
      : { layer: 'nerves', organId: 'periphere-nerven', color: '#facc15', roughness: 0.32, clearcoat: 0.14 };
    registerScanMesh(entries, mesh, isSpinal ? 'spinal_cord_full' : 'peripheral_nerves', meta, clippingPlanes);
  });

  return {
    nerveGroup,
    meshCount: keptTagged.length,
    bounds: formatBox(computeMeshesBox(nerveGroup, keptTagged.map((x) => x.mesh)))
  };
}

// === 8. REAL FINE MICROVASCULATURE / DISTAL VESSEL BRANCHES (Z-Anatomy z-cardiovascular.glb) ===
const MAJOR_VESSEL_EXCLUDE =
  /aorta|aortic|vena cava|heart|atrium|ventricle|valve|leaflet|papillary|septum|pericard|coronary|pulmonary trunk|pulmonary artery|pulmonary vein|common carotid|subclavian|brachiocephalic|common iliac|external iliac|femoral artery|femoral vein|brachial artery|brachial vein|jugular vein|saphenous vein/i;

const FINE_VESSEL_INCLUDE =
  /digital|palmar|plantar|metatarsal|metacarpal|interosseous|intrarenal|mesenteric|colic|ileal|jejunal|gastric|splenic|hepatic|ophthalmic|perforating|intercostal|bronchial|cutaneous|capillar|plexus|arcuate|dorsalis|tarsal|carpal|facial|temporal|occipital|auricular|suprarenal|thyroid|phrenic|lumbar|spinal|epigastric|pudendal|gluteal|obturator|circumflex|genicular|malleolar|calcaneal|branch/i;

async function mountRealMicrovasculature(
  boxes: Map<string, THREE.Box3>,
  sex: BiologicalSex,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
): Promise<{ meshCount: number; bounds: string }> {
  const scene = await loadMedicalGLB('z-cardiovascular.glb');
  const xform = buildZAnatomyBodyTransform(boxes, sex, 'fullbody');

  const kept = new Set<THREE.Mesh>();
  const keptTagged: { mesh: THREE.Mesh; isVein: boolean }[] = [];

  scene.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const name = resolveNodeName(node);
    if (MAJOR_VESSEL_EXCLUDE.test(name)) return;
    if (!FINE_VESSEL_INCLUDE.test(name)) return;
    kept.add(node);
    keptTagged.push({ mesh: node, isVein: /vein|venous|sinus/i.test(name) });
  });
  pruneUnkeptMeshes(scene, kept);

  const wrapper = new THREE.Group();
  wrapper.name = 'real_microvasculature';
  wrapper.add(scene);
  wrapper.scale.copy(xform.scale);
  wrapper.position.copy(xform.offset);
  wrapper.updateMatrixWorld(true);
  parent.add(wrapper);

  keptTagged.forEach(({ mesh, isVein }) => {
    const meta: MeshMeta = {
      layer: 'vessels',
      organId: 'kapillaren',
      color: isVein ? '#4f5fd8' : '#c42466',
      roughness: 0.28,
      clearcoat: 0.44
    };
    registerScanMesh(entries, mesh, 'capillary_beds', meta, clippingPlanes);
  });

  return { meshCount: keptTagged.length, bounds: formatBox(computeMeshesBox(wrapper, keptTagged.map((x) => x.mesh))) };
}

/**
 * Master Wave 2 real-scan augmentation loader:
 * Replaces ALL procedural primitives with genuine BodyParts3D & Z-Anatomy medical 3D scans
 * registered accurately onto the loaded Male or Female open-anatomy-3d GLB landmarks!
 */
export async function buildAnatomicalAugmentsFromGLB(
  glbScene: THREE.Object3D,
  sex: BiologicalSex,
  clippingPlanes: THREE.Plane[]
): Promise<AnatomicalAugmentsResult> {
  const boxes = indexGLBBoxes(glbScene);
  const group = new THREE.Group();
  group.name = 'real_medical_scan_augments';
  const entries: AugmentedMeshEntry[] = [];
  const metrics: Record<string, { meshCount: number; bounds: string }> = {};
  let nerveGroup = new THREE.Group();

  const [
    facialRes,
    earsRes,
    lungsRes,
    larynxRes,
    pharynxRes,
    lymphRes,
    nerveRes,
    microRes
  ] = await Promise.allSettled([
    mountRealFacialMuscles(boxes, clippingPlanes, group, entries),
    mountRealEars(boxes, clippingPlanes, group, entries),
    mountRealSolidLungs(boxes, clippingPlanes, group, entries),
    mountRealLarynxAndThyroid(boxes, clippingPlanes, group, entries),
    mountRealPharynx(boxes, clippingPlanes, group, entries),
    mountRealLymphatics(boxes, sex, clippingPlanes, group, entries),
    mountRealNervousSystem(boxes, sex, clippingPlanes, group, entries),
    mountRealMicrovasculature(boxes, sex, clippingPlanes, group, entries)
  ]);

  if (facialRes.status === 'fulfilled') metrics.facialMuscles = facialRes.value;
  if (earsRes.status === 'fulfilled') metrics.ears = earsRes.value;
  if (lungsRes.status === 'fulfilled') metrics.lungs = lungsRes.value;
  if (larynxRes.status === 'fulfilled') metrics.larynxThyroid = larynxRes.value;
  if (pharynxRes.status === 'fulfilled') metrics.pharynx = pharynxRes.value;
  if (lymphRes.status === 'fulfilled') metrics.lymphatics = lymphRes.value;
  if (nerveRes.status === 'fulfilled') {
    nerveGroup = nerveRes.value.nerveGroup;
    metrics.nervousSystem = { meshCount: nerveRes.value.meshCount, bounds: nerveRes.value.bounds };
  }
  if (microRes.status === 'fulfilled') metrics.microvasculature = microRes.value;

  return { group, entries, nerveGroup, metrics };
}
