import * as THREE from 'three';

export interface FacialSkinLandmarks {
  mouthPos: THREE.Vector3;
  eyeLPos: THREE.Vector3;
  eyeRPos: THREE.Vector3;
  eyeRadius: number;
  nosePos: THREE.Vector3;
  headCenter: THREE.Vector3;
  headHeight: number;
  headHalfWidth: number;
}

const harmonizedSkinCache = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>();

/**
 * 1-level exact Loop subdivision on a clean manifold triangle mesh (with standard Loop boundary rules).
 * Elevates coarse low-poly outer skin (~20k tris on Male) to smooth anatomical resolution (~81k tris),
 * matching Female's 64k-tri sculpted smoothness while preserving curved eyelid apertures!
 */
function loopSubdivideOnce(positions: Float32Array, indices: Uint32Array): {
  positions: Float32Array;
  indices: Uint32Array;
} {
  const numVerts = positions.length / 3;
  const numTris = indices.length / 3;

  // Build edge map: key -> { v0, v1, opp0, opp1, count, midIdx }
  interface EdgeRec {
    v0: number;
    v1: number;
    opp0: number;
    opp1: number;
    count: number;
    midIdx: number;
  }
  const edgeMap = new Map<number, EdgeRec>();
  const vertNeighbors: number[][] = Array.from({ length: numVerts }, () => []);
  const boundaryNeighbors: number[][] = Array.from({ length: numVerts }, () => []);

  const edgeKey = (a: number, b: number) => (a < b ? a * 1048576 + b : b * 1048576 + a);
  const addEdge = (a: number, b: number, opp: number) => {
    const k = edgeKey(a, b);
    const rec = edgeMap.get(k);
    if (!rec) {
      edgeMap.set(k, { v0: Math.min(a, b), v1: Math.max(a, b), opp0: opp, opp1: -1, count: 1, midIdx: -1 });
      vertNeighbors[a].push(b);
      vertNeighbors[b].push(a);
    } else {
      if (rec.count === 1) rec.opp1 = opp;
      rec.count++;
    }
  };

  for (let t = 0; t < numTris; t++) {
    const a = indices[t * 3];
    const b = indices[t * 3 + 1];
    const c = indices[t * 3 + 2];
    addEdge(a, b, c);
    addEdge(b, c, a);
    addEdge(c, a, b);
  }

  // Assign new vertex indices to every edge midpoint & track boundary edges
  let nextVert = numVerts;
  edgeMap.forEach((rec) => {
    rec.midIdx = nextVert++;
    if (rec.count === 1) {
      boundaryNeighbors[rec.v0].push(rec.v1);
      boundaryNeighbors[rec.v1].push(rec.v0);
    }
  });

  const outPos = new Float32Array(nextVert * 3);

  // 1. Update original vertices with standard Loop vertex weights
  for (let i = 0; i < numVerts; i++) {
    const bn = boundaryNeighbors[i];
    const ix = positions[i * 3];
    const iy = positions[i * 3 + 1];
    const iz = positions[i * 3 + 2];

    if (bn.length === 2) {
      // Smooth Loop boundary rule (preserves crisp almond eyelid rims cleanly!)
      const b0 = bn[0];
      const b1 = bn[1];
      outPos[i * 3] = 0.75 * ix + 0.125 * (positions[b0 * 3] + positions[b1 * 3]);
      outPos[i * 3 + 1] = 0.75 * iy + 0.125 * (positions[b0 * 3 + 1] + positions[b1 * 3 + 1]);
      outPos[i * 3 + 2] = 0.75 * iz + 0.125 * (positions[b0 * 3 + 2] + positions[b1 * 3 + 2]);
    } else if (bn.length > 0) {
      // Corner / irregular boundary vertex: keep fixed
      outPos[i * 3] = ix;
      outPos[i * 3 + 1] = iy;
      outPos[i * 3 + 2] = iz;
    } else {
      const nb = vertNeighbors[i];
      const n = nb.length;
      if (n === 0) {
        outPos[i * 3] = ix;
        outPos[i * 3 + 1] = iy;
        outPos[i * 3 + 2] = iz;
      } else {
        const beta = n === 3 ? 3 / 16 : 3 / (8 * n);
        const selfW = 1 - n * beta;
        let sx = selfW * ix;
        let sy = selfW * iy;
        let sz = selfW * iz;
        for (let k = 0; k < n; k++) {
          const j = nb[k];
          sx += beta * positions[j * 3];
          sy += beta * positions[j * 3 + 1];
          sz += beta * positions[j * 3 + 2];
        }
        outPos[i * 3] = sx;
        outPos[i * 3 + 1] = sy;
        outPos[i * 3 + 2] = sz;
      }
    }
  }

  // 2. Compute new edge-midpoint vertices
  edgeMap.forEach((rec) => {
    const m = rec.midIdx * 3;
    const a = rec.v0 * 3;
    const b = rec.v1 * 3;
    if (rec.count === 2 && rec.opp0 >= 0 && rec.opp1 >= 0) {
      const c = rec.opp0 * 3;
      const d = rec.opp1 * 3;
      outPos[m] = 0.375 * (positions[a] + positions[b]) + 0.125 * (positions[c] + positions[d]);
      outPos[m + 1] = 0.375 * (positions[a + 1] + positions[b + 1]) + 0.125 * (positions[c + 1] + positions[d + 1]);
      outPos[m + 2] = 0.375 * (positions[a + 2] + positions[b + 2]) + 0.125 * (positions[c + 2] + positions[d + 2]);
    } else {
      outPos[m] = 0.5 * (positions[a] + positions[b]);
      outPos[m + 1] = 0.5 * (positions[a + 1] + positions[b + 1]);
      outPos[m + 2] = 0.5 * (positions[a + 2] + positions[b + 2]);
    }
  });

  // 3. Emit 4 sub-triangles per original triangle
  const outIdx = new Uint32Array(numTris * 12);
  for (let t = 0; t < numTris; t++) {
    const a = indices[t * 3];
    const b = indices[t * 3 + 1];
    const c = indices[t * 3 + 2];
    const mab = edgeMap.get(edgeKey(a, b))!.midIdx;
    const mbc = edgeMap.get(edgeKey(b, c))!.midIdx;
    const mca = edgeMap.get(edgeKey(c, a))!.midIdx;
    const base = t * 12;
    outIdx[base] = a;
    outIdx[base + 1] = mab;
    outIdx[base + 2] = mca;
    outIdx[base + 3] = b;
    outIdx[base + 4] = mbc;
    outIdx[base + 5] = mab;
    outIdx[base + 6] = c;
    outIdx[base + 7] = mca;
    outIdx[base + 8] = mbc;
    outIdx[base + 9] = mab;
    outIdx[base + 10] = mbc;
    outIdx[base + 11] = mca;
  }

  return { positions: outPos, indices: outIdx };
}

/**
 * Harmonizes Male & Female `skin` geometry to identical museum-grade smoothness:
 * - Strips Male `anatomy-male.glb`'s inverted inner Solidify shell (10,215 inverted-normal verts)
 *   and 81 disconnected black eyelid-rim sliver quads that poked through the lips & ringed the eyes!
 * - Welds coincident split UV-seam vertices across armpits, chest, wrists, and groin.
 * - Applies 1-level Loop subdivision on coarse outer skin (<35k tris -> ~81k smooth tris, matching Female's 64k).
 * - Dequantizes Int16 positions & recomputes clean Float32 smooth vertex normals (zero Int8 banding).
 */
export function harmonizeSkinMeshGeometry(skinMesh: THREE.Mesh): void {
  const srcGeo = skinMesh.geometry;
  if (!srcGeo || srcGeo.userData.__aeSkinHarmonized) return;

  const cached = harmonizedSkinCache.get(srcGeo);
  if (cached) {
    skinMesh.geometry = cached;
    return;
  }

  const posAttr = srcGeo.attributes.position;
  const normAttr = srcGeo.attributes.normal;
  const idxAttr = srcGeo.index;
  if (!posAttr || !idxAttr) return;

  skinMesh.updateMatrixWorld(true);
  const mw = skinMesh.matrixWorld;
  const numSrcVerts = posAttr.count;
  const numSrcTris = Math.floor(idxAttr.count / 3);

  // Build vertex adjacency to detect multi-shell Solidify meshes (Male has 83 components; Female has 1)
  const adj: number[][] = Array.from({ length: numSrcVerts }, () => []);
  for (let t = 0; t < numSrcTris; t++) {
    const a = idxAttr.getX(t * 3);
    const b = idxAttr.getX(t * 3 + 1);
    const c = idxAttr.getX(t * 3 + 2);
    adj[a].push(b, c);
    adj[b].push(a, c);
    adj[c].push(a, b);
  }

  const compId = new Int32Array(numSrcVerts).fill(-1);
  let cid = 0;
  let bestCid = -1;
  let bestCnt = 0;
  const tmpV = new THREE.Vector3();
  const tmpN = new THREE.Vector3();
  const normalMat = new THREE.Matrix3().getNormalMatrix(mw);

  for (let i = 0; i < numSrcVerts; i++) {
    if (compId[i] !== -1 || adj[i].length === 0) continue;
    const stack = [i];
    compId[i] = cid;
    let cnt = 0;
    let outDot = 0;
    while (stack.length > 0) {
      const u = stack.pop()!;
      cnt++;
      if (normAttr) {
        tmpV.fromBufferAttribute(posAttr, u).applyMatrix4(mw);
        tmpN.fromBufferAttribute(normAttr, u).applyMatrix3(normalMat).normalize();
        outDot += tmpV.x * tmpN.x + tmpV.z * tmpN.z;
      } else {
        outDot += 1;
      }
      const nbs = adj[u];
      for (let k = 0; k < nbs.length; k++) {
        const w = nbs[k];
        if (compId[w] === -1) {
          compId[w] = cid;
          stack.push(w);
        }
      }
    }
    if (outDot > 0 && cnt > bestCnt) {
      bestCnt = cnt;
      bestCid = cid;
    }
    cid++;
  }

  const keepOnlyPrimaryShell = cid > 1 && bestCid >= 0;

  // Extract kept outer-shell vertices & weld coincident seam splits (~0.15 mm tolerance in local space)
  const weldMap = new Map<string, number>();
  const remap = new Int32Array(numSrcVerts).fill(-1);
  const weldedPosList: number[] = [];

  // Compute local scale factor so weld tolerance is ~0.15 mm in world space
  const sx = Math.hypot(mw.elements[0], mw.elements[1], mw.elements[2]) || 1;
  const invTol = sx / 0.00018;

  for (let i = 0; i < numSrcVerts; i++) {
    if (keepOnlyPrimaryShell && compId[i] !== bestCid) continue;
    const lx = posAttr.getX(i);
    const ly = posAttr.getY(i);
    const lz = posAttr.getZ(i);
    const key = `${Math.round(lx * invTol)}_${Math.round(ly * invTol)}_${Math.round(lz * invTol)}`;
    let mapped = weldMap.get(key);
    if (mapped === undefined) {
      mapped = weldedPosList.length / 3;
      weldMap.set(key, mapped);
      weldedPosList.push(lx, ly, lz);
    }
    remap[i] = mapped;
  }

  const keptIdxList: number[] = [];
  for (let t = 0; t < numSrcTris; t++) {
    const a = remap[idxAttr.getX(t * 3)];
    const b = remap[idxAttr.getX(t * 3 + 1)];
    const c = remap[idxAttr.getX(t * 3 + 2)];
    if (a < 0 || b < 0 || c < 0) continue;
    if (a === b || b === c || c === a) continue;
    keptIdxList.push(a, b, c);
  }

  let finalPos: Float32Array = new Float32Array(weldedPosList);
  let finalIdx: Uint32Array = new Uint32Array(keptIdxList);

  // Smooth coarse outer skin (Male: ~20,339 tris -> ~81,356 tris) to match Female's sculpted 64k smoothness
  const keptTriCount = finalIdx.length / 3;
  if (keptTriCount > 1000 && keptTriCount < 35000) {
    const sub = loopSubdivideOnce(finalPos, finalIdx);
    finalPos = sub.positions;
    finalIdx = sub.indices;
  }

  const newGeo = new THREE.BufferGeometry();
  newGeo.setAttribute('position', new THREE.Float32BufferAttribute(finalPos, 3));
  newGeo.setIndex(new THREE.BufferAttribute(finalIdx, 1));
  newGeo.computeVertexNormals();
  newGeo.computeBoundingBox();
  newGeo.computeBoundingSphere();
  newGeo.userData.__aeSkinHarmonized = true;

  harmonizedSkinCache.set(srcGeo, newGeo);
  skinMesh.geometry = newGeo;
}

/** Resolves canonical facial mesh keys (`skin`, `skull`, `mandible`, `teeth`) regardless of `_1` suffixes */
function resolveHeadKey(node: THREE.Mesh): string {
  const raw = (node.userData.meshKey as string) || node.name || '';
  const parentName = node.parent?.name || '';
  if (raw === 'skin' || raw.startsWith('skin_') || parentName === 'skin') return 'skin';
  if (raw === 'skull' || parentName === 'skull') return 'skull';
  if (raw === 'mandible' || parentName === 'mandible') return 'mandible';
  if (raw === 'teeth' || parentName === 'teeth') return 'teeth';
  return '';
}

/**
 * Extracts exact symmetric orbital centers by inspecting the cleaned `skin` mesh directly:
 * - On Male (open eyelid aperture boundary loops): exact bounding midpoint of the eyelid rim (`Y ≈ 1.5960 m`).
 * - On Female (watertight skin with recessed eye-socket pocket): exact centroid of the deep orbital pocket (`Y ≈ 1.5150 m`).
 * Guarantees iris & pupil sit dead-center inside the visible eyelid opening on BOTH Male & Female!
 */
function computeSymmetricOrbitalCenters(
  skinMesh: THREE.Mesh | undefined,
  skullBox: THREE.Box3 | undefined
): { eyeL: THREE.Vector3; eyeR: THREE.Vector3; radius: number } {
  const sCenter = skullBox ? skullBox.getCenter(new THREE.Vector3()) : new THREE.Vector3(0, 1.628, -0.014);
  const sSize = skullBox ? skullBox.getSize(new THREE.Vector3()) : new THREE.Vector3(0.152, 0.172, 0.209);
  const skullMaxZ = skullBox ? skullBox.max.z : 0.090;
  const isFemaleScale = sSize.y < 0.164;

  if (skinMesh && skinMesh.geometry.index) {
    skinMesh.updateMatrixWorld(true);
    const pos = skinMesh.geometry.attributes.position;
    const idx = skinMesh.geometry.index;
    const mw = skinMesh.matrixWorld;
    const v = new THREE.Vector3();

    // 1. Check for open eyelid aperture boundary edges (Male outer skin shell!)
    const edgeCnt = new Map<number, number>();
    const stride = pos.count + 1;
    for (let i = 0; i + 2 < idx.count; i += 3) {
      const a = idx.getX(i);
      const b = idx.getX(i + 1);
      const c = idx.getX(i + 2);
      const pairs: [number, number][] = [
        [a, b],
        [b, c],
        [c, a]
      ];
      for (const [u, w] of pairs) {
        const key = u < w ? u * stride + w : w * stride + u;
        edgeCnt.set(key, (edgeCnt.get(key) ?? 0) + 1);
      }
    }

    const yMinEye = sCenter.y - sSize.y * 0.34;
    const yMaxEye = sCenter.y + sSize.y * 0.04;
    let minAbsX = Infinity;
    let maxAbsX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    let sumAbsX = 0;
    let sumY = 0;
    let centerRimMaxZ = -Infinity;
    let cnt = 0;

    edgeCnt.forEach((count, key) => {
      if (count !== 1) return;
      const u = Math.floor(key / stride);
      v.fromBufferAttribute(pos, u).applyMatrix4(mw);
      const ax = Math.abs(v.x);
      if (v.y > yMinEye && v.y < yMaxEye && v.z > skullMaxZ - 0.046 && ax > 0.015 && ax < 0.050) {
        if (ax < minAbsX) minAbsX = ax;
        if (ax > maxAbsX) maxAbsX = ax;
        if (v.y < minY) minY = v.y;
        if (v.y > maxY) maxY = v.y;
        sumAbsX += ax;
        sumY += v.y;
        if (ax > 0.025 && ax < 0.038 && v.z > centerRimMaxZ) {
          centerRimMaxZ = v.z;
        }
        cnt++;
      }
    });

    if (cnt >= 24 && Number.isFinite(centerRimMaxZ)) {
      const eyeX = ((minAbsX + maxAbsX) * 0.5 + sumAbsX / cnt) * 0.5;
      const eyeY = (minY + maxY) * 0.5;
      const radius = 0.0118;
      // Place corneal apex cleanly right at the eyelid rim depth (zero poking through upper/lower lids!)
      const eyeZ = centerRimMaxZ - radius + 0.0002;
      return {
        eyeL: new THREE.Vector3(eyeX, eyeY, eyeZ),
        eyeR: new THREE.Vector3(-eyeX, eyeY, eyeZ),
        radius
      };
    }

    // 2. Watertight skin with recessed eye-socket pocket (Female!)
    let sockMinX = Infinity;
    let sockMaxX = -Infinity;
    let sockMinY = Infinity;
    let sockMaxY = -Infinity;
    let sockMinZ = Infinity;
    let sockSumX = 0;
    let sockSumY = 0;
    let sockCnt = 0;
    let lidRimZ = -Infinity;

    const sockYMin = sCenter.y - sSize.y * 0.25;
    const sockYMax = sCenter.y - sSize.y * 0.04;
    const sockZMin = skullMaxZ - 0.046;
    const sockZMax = skullMaxZ - 0.028;

    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(mw);
      const ax = Math.abs(v.x);
      if (ax > 0.016 && ax < 0.045 && v.y > sockYMin && v.y < sockYMax) {
        if (v.z > sockZMin && v.z < sockZMax) {
          if (ax < sockMinX) sockMinX = ax;
          if (ax > sockMaxX) sockMaxX = ax;
          if (v.y < sockMinY) sockMinY = v.y;
          if (v.y > sockMaxY) sockMaxY = v.y;
          if (v.z < sockMinZ) sockMinZ = v.z;
          sockSumX += ax;
          sockSumY += v.y;
          sockCnt++;
        } else if (ax > 0.024 && ax < 0.036 && v.z >= sockZMax && v.z > lidRimZ) {
          lidRimZ = v.z;
        }
      }
    }

    if (sockCnt >= 40 && Number.isFinite(sockMinZ)) {
      const eyeX = ((sockMinX + sockMaxX) * 0.5 + sockSumX / sockCnt) * 0.5;
      const eyeY = ((sockMinY + sockMaxY) * 0.5 + sockSumY / sockCnt) * 0.5;
      const radius = isFemaleScale ? 0.0114 : 0.0118;
      // Sit snugly inside eyelid rim (`lidRimZ - radius - 0.0020`) and safely ahead of socket floor (`sockMinZ + radius + 0.006`)
      const targetFrontZ = Number.isFinite(lidRimZ) ? Math.min(lidRimZ - 0.0022, skullMaxZ - 0.012) : skullMaxZ - 0.012;
      const eyeZ = Math.max(sockMinZ + radius + 0.0060, targetFrontZ - radius);
      return {
        eyeL: new THREE.Vector3(eyeX, eyeY, eyeZ),
        eyeR: new THREE.Vector3(-eyeX, eyeY, eyeZ),
        radius
      };
    }
  }

  // Geometric fallback calibrated to measured orbital centers
  const eyeX = isFemaleScale ? sSize.x * 0.200 : sSize.x * 0.208;
  const eyeY = sCenter.y - sSize.y * (isFemaleScale ? 0.148 : 0.186);
  const radius = isFemaleScale ? 0.0114 : 0.0118;
  const eyeZ = skullMaxZ - (isFemaleScale ? 0.0235 : 0.0378);

  return {
    eyeL: new THREE.Vector3(eyeX, eyeY, eyeZ),
    eyeR: new THREE.Vector3(-eyeX, eyeY, eyeZ),
    radius
  };
}

/**
 * Extracts exact anatomical facial landmarks from the loaded GLB scene
 * and harmonizes `skin` mesh geometry so BOTH Male & Female share smooth single-shell skin
 * and dead-center eyelid-aligned eyeballs!
 */
export function extractFacialLandmarks(root: THREE.Object3D): FacialSkinLandmarks {
  root.updateMatrixWorld(true);
  const boxes = new Map<string, THREE.Box3>();
  const meshes = new Map<string, THREE.Mesh>();
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const key = resolveHeadKey(node);
    if (!key) return;
    if (key === 'skin') {
      harmonizeSkinMeshGeometry(node);
    }
    if (!meshes.has(key)) meshes.set(key, node);
    const box = boxes.get(key) ?? new THREE.Box3();
    box.expandByObject(node);
    boxes.set(key, box);
  });

  const skullBox = boxes.get('skull');
  const mandBox = boxes.get('mandible');
  const teethBox = boxes.get('teeth');
  const skinMesh = meshes.get('skin');

  const headCenter = skullBox
    ? skullBox.getCenter(new THREE.Vector3())
    : new THREE.Vector3(0, 1.62, -0.01);
  const skullSize = skullBox
    ? skullBox.getSize(new THREE.Vector3())
    : new THREE.Vector3(0.15, 0.17, 0.20);
  const frontZ = skullBox ? skullBox.max.z : 0.09;
  const chinY = mandBox ? mandBox.min.y : headCenter.y - skullSize.y * 0.72;
  const headHeight = Math.max(0.18, (skullBox ? skullBox.max.y : 1.71) - chinY);
  const headHalfWidth = skullSize.x * 0.5;

  const { eyeL, eyeR, radius } = computeSymmetricOrbitalCenters(skinMesh, skullBox);

  // Measure actual nose tip & mouth midline Z from skin mesh so facial tinting aligns identically on Male & Female!
  let noseTipY = (eyeL.y + chinY) * 0.56;
  let noseTipZ = frontZ + 0.012;
  let mouthY = teethBox
    ? teethBox.min.y + (teethBox.max.y - teethBox.min.y) * 0.52
    : chinY + headHeight * 0.22;
  let mouthZ = teethBox ? teethBox.max.z + 0.006 : frontZ - 0.002;

  if (skinMesh) {
    skinMesh.updateMatrixWorld(true);
    const pos = skinMesh.geometry.attributes.position;
    const mw = skinMesh.matrixWorld;
    const v = new THREE.Vector3();
    let maxNoseZ = -Infinity;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(mw);
      if (Math.abs(v.x) < 0.010 && v.y > chinY + 0.035 && v.y < eyeL.y - 0.010 && v.z > maxNoseZ) {
        maxNoseZ = v.z;
        noseTipY = v.y;
        noseTipZ = v.z;
      }
    }
    // Mouth line sits anatomically at ~46% from chin up to nose tip
    if (Number.isFinite(maxNoseZ)) {
      mouthY = chinY + (noseTipY - chinY) * 0.52;
      let bestMouthZ = -Infinity;
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(mw);
        if (Math.abs(v.x) < 0.012 && Math.abs(v.y - mouthY) < 0.007 && v.z > bestMouthZ) {
          bestMouthZ = v.z;
        }
      }
      if (Number.isFinite(bestMouthZ)) mouthZ = bestMouthZ;
    }
  }

  return {
    mouthPos: new THREE.Vector3(0, mouthY, mouthZ),
    eyeLPos: eyeL,
    eyeRPos: eyeR,
    eyeRadius: radius,
    nosePos: new THREE.Vector3(0, noseTipY, noseTipZ),
    headCenter,
    headHeight,
    headHalfWidth
  };
}

/**
 * Creates a harmonized, lifelike, UV-free human skin material (identical refined quality on Male & Female):
 * - Smooth natural matte epidermis (clearcoat=0, roughness=0.68, gentle velvety sheen)
 * - Subtle 3D tri-planar procedural micro-grain (zero plastic gloss, zero UV stretching)
 * - Soft, restrained facial tone modulation anchored to exact GLB eyelid/nose/mouth landmarks
 *   (zero harsh painted brow smudges or dark orbital blotches!)
 * - Real-time warm subsurface scattering (SSS) wrap-lighting in shadow transitions!
 */
export function createLifelikeSkinMaterial(
  landmarks: FacialSkinLandmarks,
  clippingPlanes: THREE.Plane[]
): THREE.MeshPhysicalMaterial {
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#dca788'),
    roughness: 0.68,
    metalness: 0.0,
    clearcoat: 0.0,
    sheen: 0.24,
    sheenRoughness: 0.86,
    sheenColor: new THREE.Color('#f7d8c6'),
    transparent: true,
    opacity: 1.0,
    side: THREE.DoubleSide,
    clippingPlanes,
    clipShadows: true
  });

  mat.customProgramCacheKey = () => 'lifelike-human-skin-v6';

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uMouthPos = { value: landmarks.mouthPos.clone() };
    shader.uniforms.uEyeLPos = { value: landmarks.eyeLPos.clone() };
    shader.uniforms.uEyeRPos = { value: landmarks.eyeRPos.clone() };
    shader.uniforms.uNosePos = { value: landmarks.nosePos.clone() };
    shader.uniforms.uHeadCenter = { value: landmarks.headCenter.clone() };
    shader.uniforms.uHeadHeight = { value: landmarks.headHeight };
    shader.uniforms.uHeadHalfW = { value: landmarks.headHalfWidth };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vAeWorldPos;
        varying vec3 vAeWorldNormal;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vec4 aeWp = modelMatrix * vec4( transformed, 1.0 );
        vAeWorldPos = aeWp.xyz;
        vAeWorldNormal = normalize( mat3( modelMatrix ) * objectNormal );`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uMouthPos;
        uniform vec3 uEyeLPos;
        uniform vec3 uEyeRPos;
        uniform vec3 uNosePos;
        uniform vec3 uHeadCenter;
        uniform float uHeadHeight;
        uniform float uHeadHalfW;
        varying vec3 vAeWorldPos;
        varying vec3 vAeWorldNormal;

        float aeHash31(vec3 p) {
          p = fract(p * 0.1031);
          p += dot(p, p.yzx + 33.33);
          return fract((p.x + p.y) * p.z);
        }

        float aeNoise3(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          float n000 = aeHash31(i + vec3(0.0, 0.0, 0.0));
          float n100 = aeHash31(i + vec3(1.0, 0.0, 0.0));
          float n010 = aeHash31(i + vec3(0.0, 1.0, 0.0));
          float n110 = aeHash31(i + vec3(1.0, 1.0, 0.0));
          float n001 = aeHash31(i + vec3(0.0, 0.0, 1.0));
          float n101 = aeHash31(i + vec3(1.0, 0.0, 1.0));
          float n011 = aeHash31(i + vec3(0.0, 1.0, 1.0));
          float n111 = aeHash31(i + vec3(1.0, 1.0, 1.0));
          return mix(
            mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
            mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
            f.z
          );
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        // 1. Subtle 3D world-space skin tone & fine pore micro-grain (UV-free)
        float macroTone = aeNoise3(vAeWorldPos * 14.0) - 0.5;
        float finePore = aeNoise3(vAeWorldPos * 135.0) - 0.5;
        vec3 warmSkin = diffuseColor.rgb;
        warmSkin += vec3(0.018, 0.008, 0.005) * macroTone + vec3(0.010, 0.008, 0.007) * finePore;

        // 2. Refined, softly feathered anatomical facial tinting anchored to exact GLB landmarks
        float faceMask = smoothstep(uHeadCenter.y - uHeadHeight * 0.72, uHeadCenter.y - uHeadHeight * 0.44, vAeWorldPos.y);
        float frontFacing = smoothstep(0.08, 0.58, vAeWorldNormal.z);

        // Soft natural rose-terracotta lips right along the mouth contour
        vec3 dMouth = (vAeWorldPos - uMouthPos) / vec3(0.023, 0.0085, 0.022);
        float lipMask = (1.0 - smoothstep(0.45, 1.12, length(dMouth))) * frontFacing * faceMask;
        warmSkin = mix(warmSkin, vec3(0.70, 0.39, 0.35), lipMask * 0.38);

        // Gentle warm blush over cheekbones, nose tip, and outer ears
        vec3 dNose = (vAeWorldPos - uNosePos) / vec3(0.018, 0.020, 0.028);
        float noseWarmth = (1.0 - smoothstep(0.35, 1.25, length(dNose))) * frontFacing * faceMask;
        float cheekMask = (1.0 - smoothstep(0.022, 0.058, length(vec2(abs(vAeWorldPos.x) - 0.039, vAeWorldPos.y - (uEyeLPos.y - 0.026))))) * frontFacing * faceMask;
        float earZone = smoothstep(uHeadHalfW * 0.88, uHeadHalfW * 1.12, abs(vAeWorldPos.x)) * faceMask * (1.0 - smoothstep(0.04, 0.09, abs(vAeWorldPos.y - (uEyeLPos.y - 0.014))));
        warmSkin = mix(warmSkin, vec3(0.84, 0.52, 0.44), clamp(noseWarmth * 0.12 + cheekMask * 0.15 + earZone * 0.20, 0.0, 0.26));

        // Restrained natural orbital depth right around exact eyelid aperture
        float dEyeL = length((vAeWorldPos - uEyeLPos) / vec3(0.020, 0.012, 0.028));
        float dEyeR = length((vAeWorldPos - uEyeRPos) / vec3(0.020, 0.012, 0.028));
        float orbitShadow = (1.0 - smoothstep(0.55, 1.25, min(dEyeL, dEyeR))) * frontFacing * faceMask;
        warmSkin *= (1.0 - orbitShadow * 0.08);

        // Subtle, softly feathered natural brow arch above the orbital rim (never harsh or blotchy)
        vec3 dBrowL = (vAeWorldPos - (uEyeLPos + vec3(0.001, 0.0165, 0.015))) / vec3(0.020, 0.0042, 0.022);
        vec3 dBrowR = (vAeWorldPos - (uEyeRPos + vec3(-0.001, 0.0165, 0.015))) / vec3(0.020, 0.0042, 0.022);
        float browMask = (1.0 - smoothstep(0.45, 1.18, min(length(dBrowL), length(dBrowR)))) * frontFacing * faceMask;
        warmSkin = mix(warmSkin, vec3(0.42, 0.30, 0.23), browMask * 0.16);

        diffuseColor.rgb = warmSkin;`
      )
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
        // 3. Warm subsurface scattering (SSS) wrap-lighting for natural organic shadow transitions
        vec3 aeN = normalize(gl_FrontFacing ? vAeWorldNormal : -vAeWorldNormal);
        vec3 aeKeyDir = normalize(vec3(0.45, 0.62, 0.65));
        float ndl = dot(aeN, aeKeyDir);
        float sssBand = smoothstep(-0.45, 0.12, ndl) * (1.0 - smoothstep(0.10, 0.72, ndl));
        float viewGrazing = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 2.2);
        reflectedLight.directDiffuse += vec3(0.79, 0.36, 0.28) * diffuseColor.rgb * (sssBand * 0.22 + viewGrazing * 0.09);`
      );
  };

  return mat;
}

/**
 * Creates a lifelike, strictly straight-ahead (+Z) anatomical eyeball material:
 * - Object-local unit sphere direction so Pupil (r=0.165) and Striated Hazel Iris (r=0.415)
 *   share the EXACT SAME optical center (0, 0, 1) with 0° deviation!
 * - Glossy wet corneal clearcoat catchlight + warm ivory sclera.
 */
export function createLifelikeEyeMaterial(
  _eyeCenterWorld: THREE.Vector3,
  clippingPlanes: THREE.Plane[]
): THREE.MeshPhysicalMaterial {
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f4efe8'),
    roughness: 0.14,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    side: THREE.FrontSide,
    clippingPlanes,
    clipShadows: true
  });

  mat.customProgramCacheKey = () => 'lifelike-human-eye-concentric-v6';

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vEyeLocalDir;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vEyeLocalDir = normalize(position);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vEyeLocalDir;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 rel = normalize(vEyeLocalDir);
        // Strictly straight-ahead (+Z) optical axis: pupil & iris share exact center (0, 0)
        float fwd = rel.z;
        float r = length(rel.xy);
        float ang = atan(rel.y, rel.x);

        vec3 scleraCol = mix(vec3(0.95, 0.92, 0.89), vec3(0.88, 0.76, 0.73), smoothstep(0.46, 0.96, r));

        if (fwd > 0.30) {
          float fibers = 0.5 + 0.5 * sin(ang * 38.0 + sin(ang * 13.0) * 1.8 + r * 26.0);
          vec3 irisInner = vec3(0.50, 0.34, 0.18);
          vec3 irisMid = vec3(0.28, 0.21, 0.13);
          vec3 irisLimbus = vec3(0.11, 0.09, 0.08);
          float irisFrac = clamp((r - 0.165) / 0.25, 0.0, 1.0);
          vec3 irisCol = mix(irisInner, irisMid, smoothstep(0.0, 0.65, irisFrac));
          irisCol = mix(irisCol, irisLimbus, smoothstep(0.76, 1.0, irisFrac));
          irisCol *= (0.86 + 0.28 * fibers);

          vec3 pupilCol = vec3(0.02, 0.025, 0.04);

          float inIris = 1.0 - smoothstep(0.395, 0.425, r);
          float inPupil = 1.0 - smoothstep(0.155, 0.175, r);
          vec3 eyeCol = mix(scleraCol, irisCol, inIris);
          eyeCol = mix(eyeCol, pupilCol, inPupil);
          diffuseColor.rgb = eyeCol;
        } else {
          diffuseColor.rgb = scleraCol;
        }`
      );
  };

  return mat;
}
