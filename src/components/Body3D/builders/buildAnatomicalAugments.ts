import * as THREE from 'three';
import {
  buildRealisticMaterial,
  hasValidUVs,
  type MeshMeta,
  type MuscleSubLayer
} from '../../../three/anatomyMeshMap';
import { loadMedicalGLB } from '../../../three/anatomyModelCache';
import {
  createLifelikeSkinMaterial,
  type FacialSkinLandmarks
} from '../../../three/skinAndEyeShaders';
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

interface GLBIndex {
  meshes: Map<string, THREE.Mesh>;
  boxes: Map<string, THREE.Box3>;
}

/** Collects world bounding boxes and mesh references keyed by GLB node name */
function indexGLB(root: THREE.Object3D): GLBIndex {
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

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-6, edge1 - edge0)));
  return t * t * (3 - 2 * t);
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
  customOpacity?: number,
  overrideMaterial?: THREE.MeshPhysicalMaterial
) {
  const mat =
    overrideMaterial ??
    buildRealisticMaterial(meta, clippingPlanes, undefined, undefined, undefined, hasValidUVs(mesh.geometry));
  if (!overrideMaterial && customOpacity !== undefined && customOpacity < 0.99) {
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

// === UPPER-LIMB VERTEX REGISTRATION (keeps EVERY arm/forearm/hand nerve & vessel strictly INSIDE GLB limbs/hands!) ===
interface LimbSliceEnvelope {
  cx: number;
  cz: number;
  hx: number;
  hz: number;
  valid: boolean;
}

const SLICE_COUNT = 12;

function sampleGLBArmProfile(
  glb: GLBIndex,
  side: 'l' | 'r'
): { topY: number; botY: number; slices: LimbSliceEnvelope[] } | null {
  const keys = [`humerus_${side}`, `forearm_${side}`, `hand_${side}`, `arteries_arm_${side}`, `hand_muscles_${side}`];
  const refMeshes: THREE.Mesh[] = [];
  const totalBox = new THREE.Box3();
  keys.forEach((k) => {
    const m = glb.meshes.get(k);
    const b = glb.boxes.get(k);
    if (m && b) {
      refMeshes.push(m);
      totalBox.union(b);
    }
  });
  if (refMeshes.length === 0 || totalBox.isEmpty()) return null;

  const topY = totalBox.max.y;
  const botY = totalBox.min.y;
  const spanY = Math.max(0.1, topY - botY);

  const minX = new Array<number>(SLICE_COUNT).fill(Infinity);
  const maxX = new Array<number>(SLICE_COUNT).fill(-Infinity);
  const minZ = new Array<number>(SLICE_COUNT).fill(Infinity);
  const maxZ = new Array<number>(SLICE_COUNT).fill(-Infinity);
  const counts = new Array<number>(SLICE_COUNT).fill(0);

  const v = new THREE.Vector3();
  for (const m of refMeshes) {
    const pos = m.geometry.attributes.position;
    if (!pos || pos.count === 0) continue;
    m.updateMatrixWorld(true);
    const mw = m.matrixWorld;
    const step = Math.max(1, Math.floor(pos.count / 1200));
    for (let i = 0; i < pos.count; i += step) {
      v.fromBufferAttribute(pos, i).applyMatrix4(mw);
      const u = Math.max(0, Math.min(0.9999, (topY - v.y) / spanY));
      const idx = Math.floor(u * SLICE_COUNT);
      if (v.x < minX[idx]) minX[idx] = v.x;
      if (v.x > maxX[idx]) maxX[idx] = v.x;
      if (v.z < minZ[idx]) minZ[idx] = v.z;
      if (v.z > maxZ[idx]) maxZ[idx] = v.z;
      counts[idx]++;
    }
  }

  const slices: LimbSliceEnvelope[] = [];
  for (let i = 0; i < SLICE_COUNT; i++) {
    if (counts[i] > 0) {
      slices.push({
        cx: (minX[i] + maxX[i]) * 0.5,
        cz: (minZ[i] + maxZ[i]) * 0.5,
        hx: Math.max(0.012, (maxX[i] - minX[i]) * 0.5),
        hz: Math.max(0.012, (maxZ[i] - minZ[i]) * 0.5),
        valid: true
      });
    } else {
      slices.push({ cx: 0, cz: 0, hx: 0.02, hz: 0.02, valid: false });
    }
  }
  // Fill any empty slices from nearest valid neighbor
  for (let i = 0; i < SLICE_COUNT; i++) {
    if (slices[i].valid) continue;
    let best = -1;
    let bestDist = 999;
    for (let j = 0; j < SLICE_COUNT; j++) {
      if (slices[j].valid && Math.abs(j - i) < bestDist) {
        best = j;
        bestDist = Math.abs(j - i);
      }
    }
    if (best >= 0) slices[i] = { ...slices[best] };
  }

  return { topY, botY, slices };
}

function interpolateSlice(slices: LimbSliceEnvelope[], u: number): LimbSliceEnvelope {
  const f = Math.max(0, Math.min(SLICE_COUNT - 1, u * (SLICE_COUNT - 1)));
  const i0 = Math.floor(f);
  const i1 = Math.min(SLICE_COUNT - 1, i0 + 1);
  const t = f - i0;
  const a = slices[i0];
  const b = slices[i1];
  return {
    cx: a.cx + (b.cx - a.cx) * t,
    cz: a.cz + (b.cz - a.cz) * t,
    hx: a.hx + (b.hx - a.hx) * t,
    hz: a.hz + (b.hz - a.hz) * t,
    valid: true
  };
}

/**
 * Smoothly conforms all upper-limb (shoulder -> arm -> forearm -> hand/fingers) vertices of a
 * Draco Z-Anatomy scan (`z-nervous.glb` or `z-cardiovascular.glb`) into the EXACT loaded Male/Female
 * GLB arm/hand bone & artery envelopes so ZERO nerve or vessel tips ever protrude outside the hands!
 */
function conformUpperLimbVerticesToGLB(
  wrapper: THREE.Group,
  meshes: THREE.Mesh[],
  glb: GLBIndex
): string {
  const ribsL = glb.boxes.get('ribs_l');
  const ribsR = glb.boxes.get('ribs_r');
  const pelvis = glb.boxes.get('pelvis');
  const handLBox = glb.boxes.get('hand_l');
  const handRBox = glb.boxes.get('hand_r');

  const profileL = sampleGLBArmProfile(glb, 'l');
  const profileR = sampleGLBArmProfile(glb, 'r');
  if (!profileL || !profileR || !handLBox || !handRBox) return 'skipped';

  const ribOuterL = ribsL ? ribsL.max.x : 0.135;
  const ribOuterR = ribsR ? Math.abs(ribsR.min.x) : 0.135;
  const pelvisMinY = pelvis ? pelvis.min.y : 0.78;
  // Minimum Y threshold that strictly separates upper-limb hand vertices from lower-leg/foot vertices
  const upperLimbMinYFloor = Math.min(profileL.botY, pelvisMinY) - 0.16;

  wrapper.updateMatrixWorld(true);

  const v = new THREE.Vector3();
  const meshBox = new THREE.Box3();
  const sideStats: Record<'l' | 'r', { minY: number; maxY: number; minX: number[]; maxX: number[]; minZ: number[]; maxZ: number[]; cnt: number[] }> = {
    l: {
      minY: Infinity,
      maxY: -Infinity,
      minX: new Array(SLICE_COUNT).fill(Infinity),
      maxX: new Array(SLICE_COUNT).fill(-Infinity),
      minZ: new Array(SLICE_COUNT).fill(Infinity),
      maxZ: new Array(SLICE_COUNT).fill(-Infinity),
      cnt: new Array(SLICE_COUNT).fill(0)
    },
    r: {
      minY: Infinity,
      maxY: -Infinity,
      minX: new Array(SLICE_COUNT).fill(Infinity),
      maxX: new Array(SLICE_COUNT).fill(-Infinity),
      minZ: new Array(SLICE_COUNT).fill(Infinity),
      maxZ: new Array(SLICE_COUNT).fill(-Infinity),
      cnt: new Array(SLICE_COUNT).fill(0)
    }
  };

  const NON_ARM_EXCLUDE =
    /femoral|sciatic|gluteal|pudendal|obturator|tibial|fibular|peroneal|saphenous|sural|plantar|iliac|inguinal|genitofemoral|iliohypogastric|sacral|lumbar|intercostal|subcostal|thoracic|splanchnic|vagus|phrenic|renal|mesenteric|colic|hepatic|splenic|gastric|gonadal|uterine|vesical|prostatic|foot|toe|tarsal|metatarsal|calcaneal|malleolar|genicular|popliteal|pelvi/i;

  // Identify candidate upper-limb meshes strictly (never touch leg, hip, pelvis, or intercostal meshes!)
  const limbMeshes: { mesh: THREE.Mesh; side: 'l' | 'r' }[] = [];
  for (const m of meshes) {
    const name = resolveNodeName(m);
    if (NON_ARM_EXCLUDE.test(name)) continue;
    meshBox.setFromObject(m);
    if (meshBox.isEmpty()) continue;
    if (meshBox.max.y < upperLimbMinYFloor) continue;
    if (meshBox.min.y > Math.max(profileL.topY, profileR.topY) + 0.08) continue;
    if (meshBox.max.x > ribOuterL + 0.040) {
      limbMeshes.push({ mesh: m, side: 'l' });
    } else if (meshBox.min.x < -(ribOuterR + 0.040)) {
      limbMeshes.push({ mesh: m, side: 'r' });
    }
  }
  if (limbMeshes.length === 0) return 'no-limb-meshes';

  // Pass 1: find true source Y span of upper-limb vertices on each side
  for (const { mesh, side } of limbMeshes) {
    const pos = mesh.geometry.attributes.position;
    if (!pos) continue;
    const mw = mesh.matrixWorld;
    const ribOuter = side === 'l' ? ribOuterL : ribOuterR;
    const sign = side === 'l' ? 1 : -1;
    const st = sideStats[side];
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(mw);
      if (v.x * sign > ribOuter + 0.012 && v.y >= upperLimbMinYFloor) {
        if (v.y < st.minY) st.minY = v.y;
        if (v.y > st.maxY) st.maxY = v.y;
      }
    }
  }

  // Pass 2: sample source arm/hand slice envelopes
  for (const { mesh, side } of limbMeshes) {
    const pos = mesh.geometry.attributes.position;
    if (!pos) continue;
    const mw = mesh.matrixWorld;
    const ribOuter = side === 'l' ? ribOuterL : ribOuterR;
    const sign = side === 'l' ? 1 : -1;
    const st = sideStats[side];
    if (!Number.isFinite(st.minY) || st.maxY - st.minY < 0.05) continue;
    const span = st.maxY - st.minY;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(mw);
      if (v.x * sign > ribOuter + 0.012 && v.y >= st.minY && v.y <= st.maxY) {
        const u = Math.max(0, Math.min(0.9999, (st.maxY - v.y) / span));
        const idx = Math.floor(u * SLICE_COUNT);
        if (v.x < st.minX[idx]) st.minX[idx] = v.x;
        if (v.x > st.maxX[idx]) st.maxX[idx] = v.x;
        if (v.z < st.minZ[idx]) st.minZ[idx] = v.z;
        if (v.z > st.maxZ[idx]) st.maxZ[idx] = v.z;
        st.cnt[idx]++;
      }
    }
  }

  const buildSrcSlices = (side: 'l' | 'r'): LimbSliceEnvelope[] => {
    const st = sideStats[side];
    const slices: LimbSliceEnvelope[] = [];
    for (let i = 0; i < SLICE_COUNT; i++) {
      if (st.cnt[i] > 0) {
        slices.push({
          cx: (st.minX[i] + st.maxX[i]) * 0.5,
          cz: (st.minZ[i] + st.maxZ[i]) * 0.5,
          hx: Math.max(0.015, (st.maxX[i] - st.minX[i]) * 0.5),
          hz: Math.max(0.015, (st.maxZ[i] - st.minZ[i]) * 0.5),
          valid: true
        });
      } else {
        slices.push({ cx: 0, cz: 0, hx: 0.025, hz: 0.025, valid: false });
      }
    }
    for (let i = 0; i < SLICE_COUNT; i++) {
      if (slices[i].valid) continue;
      let best = -1;
      let bestD = 999;
      for (let j = 0; j < SLICE_COUNT; j++) {
        if (slices[j].valid && Math.abs(j - i) < bestD) {
          best = j;
          bestD = Math.abs(j - i);
        }
      }
      if (best >= 0) slices[i] = { ...slices[best] };
    }
    return slices;
  };

  const srcSlicesL = buildSrcSlices('l');
  const srcSlicesR = buildSrcSlices('r');

  // Pass 3: warp upper-limb vertices smoothly into target GLB arm/hand envelope
  const invMw = new THREE.Matrix4();
  const handVerifyL = new THREE.Box3();
  const handVerifyR = new THREE.Box3();

  for (const { mesh, side } of limbMeshes) {
    const posAttr = mesh.geometry.attributes.position;
    if (!posAttr || !(posAttr instanceof THREE.BufferAttribute)) continue;
    const st = sideStats[side];
    if (!Number.isFinite(st.minY) || st.maxY - st.minY < 0.05) continue;

    // Clone geometry so cached GLTF buffer is never mutated across male/female switches
    mesh.geometry = mesh.geometry.clone();
    const pos = mesh.geometry.attributes.position as THREE.BufferAttribute;

    const dstProfile = side === 'l' ? profileL : profileR;
    const srcSlices = side === 'l' ? srcSlicesL : srcSlicesR;
    const handBox = side === 'l' ? handLBox : handRBox;
    const ribOuter = side === 'l' ? ribOuterL : ribOuterR;
    const sign = side === 'l' ? 1 : -1;

    const mw = mesh.matrixWorld;
    invMw.copy(mw).invert();

    const srcSpanY = st.maxY - st.minY;
    // Leave 8mm safety inset above fingertips so digital nerves stay strictly INSIDE the hand!
    const dstTopY = dstProfile.topY - 0.008;
    const dstBotY = handBox.min.y + 0.010;
    const dstSpanY = Math.max(0.1, dstTopY - dstBotY);

    let modified = false;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(mw);
      const lat = v.x * sign;
      if (lat <= ribOuter || v.y < upperLimbMinYFloor) continue;

      // Smooth blend from torso/axilla into shoulder so plexus roots never kink
      const w = smoothstep(ribOuter, ribOuter + 0.042, lat);
      if (w <= 0.001) continue;

      const u = Math.max(0, Math.min(1, (st.maxY - v.y) / srcSpanY));
      const srcEnv = interpolateSlice(srcSlices, u);
      const dstEnv = interpolateSlice(dstProfile.slices, u);

      const targetY = dstTopY - u * dstSpanY;
      // Map local cross-section offsets cleanly into 78% of target limb/hand envelope
      const normDx = Math.max(-1, Math.min(1, (v.x - srcEnv.cx) / Math.max(0.014, srcEnv.hx)));
      const normDz = Math.max(-1, Math.min(1, (v.z - srcEnv.cz) / Math.max(0.014, srcEnv.hz)));

      let targetX = dstEnv.cx + normDx * (dstEnv.hx * 0.78);
      let targetZ = dstEnv.cz + normDz * (dstEnv.hz * 0.78);

      // Extra strict interior clamp inside hand_l / hand_r box when in wrist/hand zone!
      if (targetY <= handBox.max.y + 0.01) {
        const handMarginX = Math.min(0.008, (handBox.max.x - handBox.min.x) * 0.14);
        const handMarginZ = Math.min(0.008, (handBox.max.z - handBox.min.z) * 0.14);
        targetX = Math.max(handBox.min.x + handMarginX, Math.min(handBox.max.x - handMarginX, targetX));
        targetZ = Math.max(handBox.min.z + handMarginZ, Math.min(handBox.max.z - handMarginZ, targetZ));
      }

      const nx = v.x + (targetX - v.x) * w;
      const ny = v.y + (targetY - v.y) * w;
      const nz = v.z + (targetZ - v.z) * w;

      if (ny <= handBox.max.y) {
        (side === 'l' ? handVerifyL : handVerifyR).expandByPoint(new THREE.Vector3(nx, ny, nz));
      }

      v.set(nx, ny, nz).applyMatrix4(invMw);
      pos.setXYZ(i, v.x, v.y, v.z);
      modified = true;
    }
    if (modified) {
      pos.needsUpdate = true;
      mesh.geometry.computeBoundingBox();
      mesh.geometry.computeBoundingSphere();
    }
  }

  return `handL=${formatBox(handVerifyL)} (target ${formatBox(handLBox)})`;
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

  const srcHeadBox = computeMeshesBox(scene, strictHeadMeshes);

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

// === 2. REAL 3D EARS (Z-Anatomy ear.glb — outer auricles in SKIN layer, inner ear in ORGANS, nerves in NERVES!) ===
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
  landmarks: FacialSkinLandmarks,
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
  // Auricle height ≈ 35% of cranial height (~5.8 cm male, ~5.3 cm female)
  const earScale = (skullSize.y * 0.345) / 2.79;
  const earY = eyeY - skullSize.y * 0.095;
  const earZ = skullCenter.z + skullSize.z * 0.035;
  const skullHalfW = skullSize.x * 0.5;

  // Slightly tuck auricle medial root flush into head skin contour with natural 11° inward angle
  const anchorEarX = -1.16;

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
    const sx = isLeft ? -earScale : earScale;
    wrapper.scale.set(sx, earScale, earScale);
    // Natural ~11° anatomical tuck so posterior helix lies close to temporal head with zero gap
    wrapper.rotation.y = sideSign * -0.19;
    const targetWallX = sideSign * (skullHalfW - 0.001);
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

      if (isAuricle) {
        // Outer ear auricle belongs to the SKIN (`haut`) layer with the EXACT lifelike human skin shader!
        const auricleMeta: MeshMeta = {
          layer: 'skin',
          organId: 'ohr',
          color: '#dda889',
          roughness: 0.68,
          clearcoat: 0.0,
          sheen: 0.26,
          sheenColor: '#f7d5c2'
        };
        const skinMat = createLifelikeSkinMaterial(landmarks, clippingPlanes);
        registerScanMesh(entries, node, `ear_auricle_${side}`, auricleMeta, clippingPlanes, undefined, skinMat);
      } else if (isNerve) {
        const nerveMeta: MeshMeta = {
          layer: 'nerves',
          organId: 'ohr',
          color: '#facc15',
          roughness: 0.32,
          clearcoat: 0.14
        };
        registerScanMesh(entries, node, `ear_nerve_${side}`, nerveMeta, clippingPlanes);
      } else {
        const innerMeta: MeshMeta = {
          layer: 'organs',
          organId: 'ohr',
          color: isOssicle ? '#f0e6d2' : isLabyrinth ? '#e2b27c' : '#d99e84',
          roughness: 0.34,
          clearcoat: 0.28,
          sheen: 0.14,
          sheenColor: '#fff7ed'
        };
        registerScanMesh(entries, node, `ear_inner_${side}`, innerMeta, clippingPlanes);
      }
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
    if (name === 'trachea') return;
    kept.add(node);
    namedKept.push({ mesh: node, name });
  });
  pruneUnkeptMeshes(scene, kept);
  if (namedKept.length === 0) return { meshCount: 0, bounds: 'empty' };

  const srcBox = computeMeshesBox(scene, namedKept.map((x) => x.mesh));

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

// === 7. REAL WHOLE-BODY NERVOUS SYSTEM (Z-Anatomy z-nervous.glb — with exact hand/arm limb registration!) ===
const BRAIN_INTERNAL_EXCLUDE =
  /gyrus|lobe|cortex|cerebell|thalam|hippocamp|amygdala|ventricle|pons|medulla|midbrain|callosum|putamen|caudate|globus|fornix|pineal|pituitary|hypothalam|choroid|nucleus|olive|peduncle|lemniscus|collicul|fascicul|tract|substantia|pia mater|arachnoid|dura mater|falx|tentorium|aqueduct|cuneus|precuneus|insula|opercul|septum pellucidum|stria|habenula|mammillary|genicul|brachium|pyramid|vermis|floccul|tonsil|lingula|culmen|declive|folium|tuber|uvula|nodule/i;

const SPINAL_CORD_INCLUDE =
  /spinal cord|spinal dura|cauda equina|filum terminale|conus medullaris|horn of spinal|white matter of spinal|gray matter of spinal/i;

const PNS_INCLUDE =
  /nerve|plexus|ganglion|ganglia|trunk|ramus|rami|branch|sympathetic|vagus|sciatic|median|ulnar|radial|femoral|tibial|fibular|peroneal|intercostal|phrenic|obturator|pudendal|saphenous|sural|plantar|palmar|digital|brachial|cervical|lumbar|sacral|trigeminal|facial|optic|oculomotor|trochlear|abducens|glossopharyngeal|hypoglossal|accessory|vestibulocochlear|olfactory|root/i;

async function mountRealNervousSystem(
  glb: GLBIndex,
  sex: BiologicalSex,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
): Promise<{ nerveGroup: THREE.Group; meshCount: number; bounds: string }> {
  const scene = await loadMedicalGLB('z-nervous.glb');
  const xform = buildZAnatomyBodyTransform(glb.boxes, sex, 'torso');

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

  // Smoothly conform upper-limb & hand nerve vertices strictly INSIDE GLB humerus/forearm/hand!
  const allMeshes = keptTagged.map((x) => x.mesh);
  const handFitInfo = conformUpperLimbVerticesToGLB(nerveGroup, allMeshes, glb);

  keptTagged.forEach(({ mesh, isSpinal }) => {
    const meta: MeshMeta = isSpinal
      ? { layer: 'nerves', organId: 'rueckenmark', color: '#fde047', roughness: 0.30, clearcoat: 0.16 }
      : { layer: 'nerves', organId: 'periphere-nerven', color: '#facc15', roughness: 0.32, clearcoat: 0.14 };
    registerScanMesh(entries, mesh, isSpinal ? 'spinal_cord_full' : 'peripheral_nerves', meta, clippingPlanes);
  });

  return {
    nerveGroup,
    meshCount: keptTagged.length,
    bounds: `${formatBox(computeMeshesBox(nerveGroup, allMeshes))} | ${handFitInfo}`
  };
}

// === 8. REAL FINE MICROVASCULATURE / DISTAL VESSEL BRANCHES (Z-Anatomy z-cardiovascular.glb) ===
const MAJOR_VESSEL_EXCLUDE =
  /aorta|aortic|vena cava|heart|atrium|ventricle|valve|leaflet|papillary|septum|pericard|coronary|pulmonary trunk|pulmonary artery|pulmonary vein|common carotid|subclavian|brachiocephalic|common iliac|external iliac|femoral artery|femoral vein|brachial artery|brachial vein|jugular vein|saphenous vein/i;

const FINE_VESSEL_INCLUDE =
  /digital|palmar|plantar|metatarsal|metacarpal|interosseous|intrarenal|mesenteric|colic|ileal|jejunal|gastric|splenic|hepatic|ophthalmic|perforating|intercostal|bronchial|cutaneous|capillar|plexus|arcuate|dorsalis|tarsal|carpal|facial|temporal|occipital|auricular|suprarenal|thyroid|phrenic|lumbar|spinal|epigastric|pudendal|gluteal|obturator|circumflex|genicular|malleolar|calcaneal|branch/i;

async function mountRealMicrovasculature(
  glb: GLBIndex,
  sex: BiologicalSex,
  clippingPlanes: THREE.Plane[],
  parent: THREE.Group,
  entries: AugmentedMeshEntry[]
): Promise<{ meshCount: number; bounds: string }> {
  const scene = await loadMedicalGLB('z-cardiovascular.glb');
  const xform = buildZAnatomyBodyTransform(glb.boxes, sex, 'torso');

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

  // Also conform fine arm/hand vessel branches strictly inside GLB arms & hands!
  const allMeshes = keptTagged.map((x) => x.mesh);
  const handFitInfo = conformUpperLimbVerticesToGLB(wrapper, allMeshes, glb);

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

  return {
    meshCount: keptTagged.length,
    bounds: `${formatBox(computeMeshesBox(wrapper, allMeshes))} | ${handFitInfo}`
  };
}

/**
 * Master real-scan augmentation loader:
 * Mounts genuine BodyParts3D & Z-Anatomy medical 3D scans registered accurately onto
 * the loaded Male or Female open-anatomy-3d GLB landmarks (with exact upper-limb vertex
 * registration for hand nerves/vessels and outer ear auricles in the lifelike skin layer).
 */
export async function buildAnatomicalAugmentsFromGLB(
  glbScene: THREE.Object3D,
  sex: BiologicalSex,
  landmarks: FacialSkinLandmarks,
  clippingPlanes: THREE.Plane[]
): Promise<AnatomicalAugmentsResult> {
  const glb = indexGLB(glbScene);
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
    mountRealFacialMuscles(glb.boxes, clippingPlanes, group, entries),
    mountRealEars(glb.boxes, landmarks, clippingPlanes, group, entries),
    mountRealSolidLungs(glb.boxes, clippingPlanes, group, entries),
    mountRealLarynxAndThyroid(glb.boxes, clippingPlanes, group, entries),
    mountRealPharynx(glb.boxes, clippingPlanes, group, entries),
    mountRealLymphatics(glb.boxes, sex, clippingPlanes, group, entries),
    mountRealNervousSystem(glb, sex, clippingPlanes, group, entries),
    mountRealMicrovasculature(glb, sex, clippingPlanes, group, entries)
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
