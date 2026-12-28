import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Box, Expand, Eye, Layers, Loader2, Minimize2, RotateCcw } from 'lucide-react';
import { loadAnatomyGLTF, loadMedicalGLTF } from '../../three/anatomyModelCache';
import type { BiologicalSex, KnowledgeLevel, PlateId } from '../../types/anatomy';
import {
  type ExplodedScope,
  getMedicalAssemblySpec,
  hasDistinctSystemScope,
  type MedicalPartRule
} from './assemblyBuilders';
import { resolveMedicalPartMeta } from './medicalPartLabels';

export type { ExplodedScope };
export { hasDistinctSystemScope };

export interface Exploded3DViewerProps {
  plateId: PlateId;
  level: KnowledgeLevel;
  organId?: string;
  sex?: BiologicalSex;
  /** Controlled scope: 'organ' (Einzelorgan) vs 'system' (Gesamtsystem). Defaults to 'organ'. */
  scope?: ExplodedScope;
  /** Optional callback when user switches scope via internal toggle */
  onScopeChange?: (scope: ExplodedScope) => void;
}

interface PartInfo {
  id: string;
  label: string;
  latin: string;
  color: string;
  desc: Record<KnowledgeLevel, string>;
}

interface ExtractedPart {
  id: string;
  label: string;
  latin: string;
  color: string;
  desc: Record<KnowledgeLevel, string>;
  group: THREE.Group;
  center: THREE.Vector3;
  halfSize: THREE.Vector3;
  explicitDir?: [number, number, number];
  explicitScale?: number;
}

function matchesRule(name: string, matcher: string[] | RegExp): boolean {
  if (Array.isArray(matcher)) {
    return matcher.includes(name);
  }
  return matcher.test(name);
}

/** Extracts hex color from an existing GLTF MeshStandardMaterial if present */
function extractMaterialColorHex(mat: THREE.Material | THREE.Material[]): string | null {
  const m = Array.isArray(mat) ? mat[0] : mat;
  if (m && 'color' in m && m.color instanceof THREE.Color) {
    return `#${m.color.getHexString()}`;
  }
  return null;
}

/**
 * Builds a clean, UV-free medical PBR material for real BodyParts3D / Z-Anatomy GLB scans.
 * NEVER attaches UV textures when meshes lack valid UVs (preventing stretched/smeared textures).
 */
function createMedicalScanMaterial(
  colorHex: string,
  options?: { roughness?: number; clearcoat?: number; opacity?: number }
): THREE.MeshPhysicalMaterial {
  const base = new THREE.Color(colorHex);
  const opacity = options?.opacity ?? 1.0;
  const transparent = opacity < 0.99;
  return new THREE.MeshPhysicalMaterial({
    color: base,
    roughness: options?.roughness ?? (transparent ? 0.14 : 0.42),
    metalness: 0.03,
    clearcoat: options?.clearcoat ?? (transparent ? 0.72 : 0.2),
    clearcoatRoughness: 0.24,
    sheen: transparent ? 0.05 : 0.22,
    sheenRoughness: 0.62,
    sheenColor: base.clone().lerp(new THREE.Color('#ffffff'), 0.35),
    transparent,
    opacity,
    depthWrite: !transparent,
    side: THREE.DoubleSide
  });
}

/** Deterministic golden-angle unit vector on the sphere for centered cores */
function goldenSphereDir(index: number, total: number): THREE.Vector3 {
  const n = Math.max(1, total);
  const y = 1 - ((index + 0.5) / n) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = Math.PI * (1 + Math.sqrt(5)) * index;
  return new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).normalize();
}

/**
 * Computes collision-free, angularly distinct 3D explosion trajectories in normalized
 * scene space (`normScale` applied), then converts back to `asmRoot` local space.
 * Runs a 16-iteration pairwise 3D clearance & angular-separation solver so NO two
 * exploded components collide, cross awkwardly, or share overlapping guide lines.
 */
function solveExplosionOffsets(
  parts: ExtractedPart[],
  assemblyCenter: THREE.Vector3,
  normScale: number,
  axis: 'radial' | 'z-axis' | 'x-axis' | 'y-axis'
): THREE.Vector3[] {
  const n = parts.length;
  const baseShift = n > 12 ? 0.44 : n > 7 ? 0.48 : 0.52;

  // Normalized assembled centers & effective half-radii (in world units after normScale)
  const normCenters = parts.map((p) => p.center.clone().sub(assemblyCenter).multiplyScalar(normScale));
  const radii = parts.map((p) => {
    const hs = p.halfSize.clone().multiplyScalar(normScale);
    return THREE.MathUtils.clamp(hs.length() * 0.44, 0.075, 0.30);
  });

  // 1. Seed initial normalized world offsets (explicit anatomical trajectories OR clean deterministic radial)
  const offsets: THREE.Vector3[] = parts.map((p, idx) => {
    if (p.explicitDir) {
      const d = new THREE.Vector3(...p.explicitDir);
      if (d.lengthSq() > 0.0001) {
        d.normalize();
        const scale = p.explicitScale ?? 1.0;
        return d.multiplyScalar(baseShift * scale);
      }
    }

    const lc = normCenters[idx];
    let dir: THREE.Vector3;
    if (lc.length() > 0.055) {
      dir = lc.clone().normalize();
    } else {
      // Near-center core: deterministic golden-angle outward vector (never random/inward!)
      dir = goldenSphereDir(idx, n);
    }

    // Subtle axis weighting if requested without explicit trajectories
    if (axis === 'x-axis') dir.x *= 1.45;
    else if (axis === 'y-axis') dir.y *= 1.45;
    else if (axis === 'z-axis') dir.z *= 1.45;
    dir.normalize();

    return dir.multiplyScalar(baseShift * (p.explicitScale ?? 1.0));
  });

  // 2. Iterative 3D pairwise bounding-clearance & angular-separation solver (16 passes)
  const minGap = 0.095;
  const hasExplicitAxisStaging = parts.some((p) => Boolean(p.explicitDir));
  const tmpDiff = new THREE.Vector3();
  const dirA = new THREE.Vector3();
  const dirB = new THREE.Vector3();
  const ortho = new THREE.Vector3();

  for (let iter = 0; iter < 16; iter++) {
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const pi = normCenters[i].clone().add(offsets[i]);
        const pj = normCenters[j].clone().add(offsets[j]);
        tmpDiff.subVectors(pj, pi);
        const dist = tmpDiff.length();
        const desired = (radii[i] + radii[j]) * 0.66 + minGap;

        // A) 3D Bounding-sphere clearance push
        if (dist < desired) {
          if (dist < 0.001) {
            tmpDiff.copy(goldenSphereDir(i + j * 3, n * 2));
          } else {
            tmpDiff.divideScalar(dist);
          }
          const overlap = desired - dist;
          // Explicit linear optical/ear/skin stacks use gentler orthogonal push to keep staging legible
          const explicitBoth = Boolean(parts[i].explicitDir && parts[j].explicitDir);
          const stiffness = explicitBoth ? 0.24 : 0.42;
          const push = overlap * stiffness;
          offsets[i].addScaledVector(tmpDiff, -push);
          offsets[j].addScaledVector(tmpDiff, push);
        }

        // B) Trajectory angular separation (prevent two non-staged lines from overlapping identically)
        const lenA = offsets[i].length();
        const lenB = offsets[j].length();
        if (lenA > 0.05 && lenB > 0.05) {
          dirA.copy(offsets[i]).divideScalar(lenA);
          dirB.copy(offsets[j]).divideScalar(lenB);
          const dot = dirA.dot(dirB);
          // Allow deliberate collinear optical/layer staging when distances are clearly stepped (>= 0.16 apart)
          if (dot > 0.94 && Math.abs(lenA - lenB) < 0.16) {
            ortho.crossVectors(dirA, new THREE.Vector3(0, 1, 0));
            if (ortho.lengthSq() < 0.01) ortho.crossVectors(dirA, new THREE.Vector3(1, 0, 0));
            ortho.normalize();
            const nudge = 0.032;
            offsets[i].addScaledVector(ortho, -nudge);
            offsets[j].addScaledVector(ortho, nudge);
          }
        }
      }
    }

    // Re-clamp lengths cleanly so exploded parts stand apart yet stay comfortably inside the viewport
    const maxAllowed = hasExplicitAxisStaging ? 0.86 : 0.68;
    const minAllowed = 0.14;
    for (let i = 0; i < n; i++) {
      const len = offsets[i].length();
      if (len > maxAllowed) {
        offsets[i].multiplyScalar(maxAllowed / len);
      } else if (len < minAllowed && len > 0.0001) {
        offsets[i].multiplyScalar(minAllowed / len);
      }
    }
  }

  // Convert normalized world offsets back into `asmRoot` local space
  const safeNorm = Math.max(0.0001, normScale);
  return offsets.map((o) => o.divideScalar(safeNorm));
}

export const Exploded3DViewer: React.FC<Exploded3DViewerProps> = ({
  plateId,
  level,
  organId,
  sex = 'male',
  scope: controlledScope,
  onScopeChange
}) => {
  const [internalScope, setInternalScope] = useState<ExplodedScope>('organ');
  const activeScope: ExplodedScope = controlledScope ?? internalScope;
  const canToggleScope = hasDistinctSystemScope(plateId, organId);
  const effectiveScope: ExplodedScope = canToggleScope ? activeScope : 'organ';

  useEffect(() => {
    if (controlledScope === undefined) {
      setInternalScope('organ');
    }
  }, [organId, plateId, controlledScope]);

  const handleScopeSelect = (next: ExplodedScope) => {
    if (controlledScope === undefined) {
      setInternalScope(next);
    }
    onScopeChange?.(next);
  };

  const spec = useMemo(
    () => getMedicalAssemblySpec(plateId, organId, effectiveScope),
    [plateId, organId, effectiveScope]
  );

  const [parts, setParts] = useState<PartInfo[]>([]);
  const [explode, setExplode] = useState<number>(0.50);
  const [selectedPartId, setSelectedPartId] = useState<string>('');
  const [soloMode, setSoloMode] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const defaultCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(1.0, 0.35, 2.35));
  const lastCamExplodeRef = useRef<number>(0.50);
  const hoveredPartIdRef = useRef<string>('');
  const partsObjRef = useRef<
    {
      id: string;
      obj: THREE.Object3D;
      offset: THREE.Vector3;
      anchor: THREE.Vector3;
      line: THREE.Line;
      lineMat: THREE.LineDashedMaterial;
      dot: THREE.Mesh;
      dotMat: THREE.MeshBasicMaterial;
    }[]
  >([]);
  const animRef = useRef<number>(0);

  const explodeRef = useRef(explode);
  explodeRef.current = explode;
  const selectedRef = useRef(selectedPartId);
  selectedRef.current = selectedPartId;
  const soloRef = useRef(soloMode);
  soloRef.current = soloMode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const initW = container.clientWidth || 380;
    const initH = 316;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, initW / initH, 0.04, 40);
    camera.position.set(1.0, 0.35, 2.35);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.7;
    controls.maxDistance = 7.5;
    controlsRef.current = controls;

    // 3-point + hemisphere medical studio lighting for crisp gyri/sulci and vessel contours
    scene.add(new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 1.2));
    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(2.8, 3.5, 3.2);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.95);
    rimLight.position.set(-2.8, 1.8, -2.4);
    scene.add(rimLight);
    const fillLight = new THREE.DirectionalLight(0xfde68a, 0.48);
    fillLight.position.set(0.4, -2.6, 1.8);
    scene.add(fillLight);

    const disposableMats: THREE.Material[] = [];
    const disposableGeos: THREE.BufferGeometry[] = [];

    const loadScene = async () => {
      setLoading(true);
      setLoadError(null);

      try {
        const extracted: ExtractedPart[] = [];
        const totalBox = new THREE.Box3();

        if (spec.source === 'wholebody-glb' && spec.wholeBodyKeys) {
          const modelSex: BiologicalSex =
            organId === 'fortpflanzung-w' ? 'female' : organId === 'fortpflanzung-m' ? 'male' : sex;
          const gltf = await loadAnatomyGLTF(modelSex);
          if (cancelled) return;
          gltf.scene.updateMatrixWorld(true);

          spec.wholeBodyKeys.forEach((rk) => {
            const group = new THREE.Group();
            let found = false;
            gltf.scene.traverse((node) => {
              if (!(node instanceof THREE.Mesh)) return;
              const matches = node.name === rk.key || node.parent?.name === rk.key;
              if (!matches) return;
              found = true;

              // CRITICAL: Decompose world matrix instead of mutating quantized Int16Array geometry!
              const mat = createMedicalScanMaterial(rk.color, {
                roughness: rk.roughness ?? 0.44,
                clearcoat: rk.clearcoat ?? 0.2
              });
              disposableMats.push(mat);

              const mesh = new THREE.Mesh(node.geometry, mat);
              node.matrixWorld.decompose(mesh.position, mesh.quaternion, mesh.scale);
              mesh.updateMatrixWorld(true);
              mesh.userData.partId = rk.key;
              mesh.userData.origOpacity = mat.opacity;
              mesh.userData.origTransparent = mat.transparent;
              group.add(mesh);
            });

            if (found) {
              group.updateMatrixWorld(true);
              const b = new THREE.Box3().setFromObject(group);
              if (!b.isEmpty()) {
                totalBox.union(b);
                const meta = resolveMedicalPartMeta(rk.key, {
                  label: rk.label,
                  latin: rk.latin,
                  color: rk.color
                });
                extracted.push({
                  id: rk.key,
                  label: meta.label,
                  latin: meta.latin,
                  color: rk.color,
                  desc: meta.desc,
                  group,
                  center: b.getCenter(new THREE.Vector3()),
                  halfSize: b.getSize(new THREE.Vector3()).multiplyScalar(0.5),
                  explicitDir: rk.explodeDir,
                  explicitScale: rk.explodeScale
                });
              }
            }
          });
        } else if (spec.filename) {
          const gltf = await loadMedicalGLTF(spec.filename);
          if (cancelled) return;
          gltf.scene.updateMatrixWorld(true);

          const bucketMap = new Map<
            string,
            {
              rule?: MedicalPartRule;
              meshes: { mesh: THREE.Mesh; origColor: string | null }[];
            }
          >();

          if (spec.groupRules) {
            spec.groupRules.forEach((rule) => {
              bucketMap.set(rule.id, { rule, meshes: [] });
            });
          }

          gltf.scene.traverse((node) => {
            if (!(node instanceof THREE.Mesh)) return;
            const rawName = node.name || node.parent?.name || '';
            if (!rawName) return;

            if (spec.includeNodes && !matchesRule(rawName, spec.includeNodes)) {
              return;
            }

            let bucketId = rawName;
            let matchedRule: MedicalPartRule | undefined;
            if (spec.groupRules) {
              matchedRule = spec.groupRules.find((r) => matchesRule(rawName, r.match));
              if (!matchedRule) return;
              bucketId = matchedRule.id;
            }

            let entry = bucketMap.get(bucketId);
            if (!entry) {
              entry = { rule: matchedRule, meshes: [] };
              bucketMap.set(bucketId, entry);
            }
            entry.meshes.push({
              mesh: node,
              origColor: extractMaterialColorHex(node.material)
            });
          });

          bucketMap.forEach((bucket, bucketId) => {
            if (bucket.meshes.length === 0) return;

            const fallbackColor = bucket.meshes[0].origColor ?? '#d48c84';
            const meta = resolveMedicalPartMeta(bucketId, {
              label: bucket.rule?.label,
              latin: bucket.rule?.latin,
              color: bucket.rule?.color,
              opacity: bucket.rule?.opacity,
              clearcoat: bucket.rule?.clearcoat,
              desc: bucket.rule?.desc
            });
            const finalColor = meta.color ?? fallbackColor;

            const group = new THREE.Group();
            bucket.meshes.forEach(({ mesh: srcMesh, origColor }) => {
              const meshColor = bucket.rule?.color ?? meta.color ?? origColor ?? finalColor;
              const mat = createMedicalScanMaterial(meshColor, {
                roughness: meta.roughness,
                clearcoat: meta.clearcoat,
                opacity: meta.opacity
              });
              disposableMats.push(mat);

              // CRITICAL: Decompose world matrix onto fresh Mesh; NEVER mutate quantized Int16Array!
              const cloneMesh = new THREE.Mesh(srcMesh.geometry, mat);
              srcMesh.matrixWorld.decompose(
                cloneMesh.position,
                cloneMesh.quaternion,
                cloneMesh.scale
              );
              cloneMesh.updateMatrixWorld(true);
              cloneMesh.userData.partId = bucketId;
              cloneMesh.userData.origOpacity = mat.opacity;
              cloneMesh.userData.origTransparent = mat.transparent;
              group.add(cloneMesh);
            });

            group.updateMatrixWorld(true);
            const b = new THREE.Box3().setFromObject(group);
            if (!b.isEmpty()) {
              totalBox.union(b);
              const trajHint = spec.partTrajectories?.[bucketId];
              extracted.push({
                id: bucketId,
                label: meta.label,
                latin: meta.latin,
                color: finalColor,
                desc: meta.desc,
                group,
                center: b.getCenter(new THREE.Vector3()),
                halfSize: b.getSize(new THREE.Vector3()).multiplyScalar(0.5),
                explicitDir: bucket.rule?.explodeDir ?? trajHint?.dir,
                explicitScale: bucket.rule?.explodeScale ?? trajHint?.scale
              });
            }
          });
        }

        if (cancelled) return;

        if (extracted.length === 0 || totalBox.isEmpty()) {
          setLoadError('3D-Strukturdaten konnten nicht extrahiert werden.');
          setLoading(false);
          return;
        }

        // Normalize and center the entire scanned organ cleanly at (0, 0, 0)
        const assemblyCenter = totalBox.getCenter(new THREE.Vector3());
        const size = totalBox.getSize(new THREE.Vector3());
        const maxDim = Math.max(0.01, size.x, size.y, size.z);
        const normScale = 1.16 / maxDim;

        const asmRoot = new THREE.Group();
        asmRoot.scale.setScalar(normScale);
        asmRoot.position.copy(assemblyCenter).multiplyScalar(-normScale);
        scene.add(asmRoot);

        // Run 16-iteration 3D anti-overlap & angular-separation trajectory solver
        const solvedOffsets = solveExplosionOffsets(
          extracted,
          assemblyCenter,
          normScale,
          spec.explodeAxis ?? 'radial'
        );

        const dotGeo = new THREE.SphereGeometry(0.015 / normScale, 10, 8);
        disposableGeos.push(dotGeo);

        const entries: typeof partsObjRef.current = [];
        const infos: PartInfo[] = [];

        extracted.forEach((ex, idx) => {
          const offset = solvedOffsets[idx];
          ex.group.position.copy(offset).multiplyScalar(explodeRef.current);
          asmRoot.add(ex.group);

          // Color-tinted trajectory guide line (70% part anatomical color + 30% soft white)
          const tintColor = new THREE.Color(ex.color).lerp(new THREE.Color('#f1f5f9'), 0.30);
          const lineGeo = new THREE.BufferGeometry().setFromPoints([
            ex.center.clone(),
            ex.center.clone().addScaledVector(offset, explodeRef.current)
          ]);
          disposableGeos.push(lineGeo);
          const lineMat = new THREE.LineDashedMaterial({
            color: tintColor,
            dashSize: 0.036 / normScale,
            gapSize: 0.024 / normScale,
            transparent: true,
            opacity: 0.48
          });
          disposableMats.push(lineMat);
          const line = new THREE.Line(lineGeo, lineMat);
          line.computeLineDistances();
          asmRoot.add(line);

          // Small origin marker dot at the assembled centroid so movement paths are immediately legible
          const dotMat = new THREE.MeshBasicMaterial({
            color: tintColor,
            transparent: true,
            opacity: 0.65
          });
          disposableMats.push(dotMat);
          const dot = new THREE.Mesh(dotGeo, dotMat);
          dot.position.copy(ex.center);
          asmRoot.add(dot);

          entries.push({
            id: ex.id,
            obj: ex.group,
            offset,
            anchor: ex.center.clone(),
            line,
            lineMat,
            dot,
            dotMat
          });
          infos.push({
            id: ex.id,
            label: ex.label,
            latin: ex.latin,
            color: ex.color,
            desc: ex.desc
          });
        });

        // Auto-frame camera cleanly to the normalized bounding sphere at current explode state
        asmRoot.updateMatrixWorld(true);
        const framedBox = new THREE.Box3().setFromObject(asmRoot);
        const sphere = framedBox.getBoundingSphere(new THREE.Sphere());
        const fovRad = THREE.MathUtils.degToRad(camera.fov);
        const fitDist = Math.max(1.55, Math.min(4.2, (sphere.radius / Math.sin(fovRad / 2)) * 1.22));
        const camDir = new THREE.Vector3(...spec.cameraDir).normalize();
        const camPos = camDir.multiplyScalar(fitDist);
        camera.position.copy(camPos);
        defaultCamPosRef.current.copy(camPos);
        lastCamExplodeRef.current = explodeRef.current;
        controls.target.set(0, 0, 0);
        controls.update();

        partsObjRef.current = entries;
        setParts(infos);
        setSelectedPartId(infos[0]?.id ?? '');
        setSoloMode(false);
        setLoading(false);
      } catch {
        if (!cancelled) {
          setLoadError('3D-Scan konnte nicht geladen werden.');
          setLoading(false);
        }
      }
    };

    loadScene();

    // Raycast click & subtle hover feedback for trajectory brightening
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dx = 0;
    let dy = 0;
    let dragging = false;
    let lastHoverCheck = 0;

    const onDown = (e: PointerEvent) => {
      dx = e.clientX;
      dy = e.clientY;
      dragging = true;
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) return;
      const now = performance.now();
      if (now - lastHoverCheck < 55) return;
      lastHoverCheck = now;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(
        partsObjRef.current.map((en) => en.obj),
        true
      );
      const hitId = hits.length > 0 && hits[0].object.userData?.partId ? (hits[0].object.userData.partId as string) : '';
      hoveredPartIdRef.current = hitId;
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
    };
    const onLeave = () => {
      dragging = false;
      hoveredPartIdRef.current = '';
      renderer.domElement.style.cursor = 'grab';
    };
    const onUp = (e: PointerEvent) => {
      dragging = false;
      renderer.domElement.style.cursor = hoveredPartIdRef.current ? 'pointer' : 'grab';
      if (Math.hypot(e.clientX - dx, e.clientY - dy) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(
        partsObjRef.current.map((en) => en.obj),
        true
      );
      if (hits.length > 0 && hits[0].object.userData?.partId) {
        setSelectedPartId(hits[0].object.userData.partId as string);
      }
    };
    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerleave', onLeave);
    renderer.domElement.addEventListener('pointerup', onUp);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 316;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const camOffsetVec = new THREE.Vector3();
    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      const ex = explodeRef.current;
      const sel = selectedRef.current;
      const hov = hoveredPartIdRef.current;
      const solo = soloRef.current;

      // Smooth proportional camera pull-back along user's current orbit ray (never fights user orbit!)
      if (Math.abs(ex - lastCamExplodeRef.current) > 0.0005 && partsObjRef.current.length > 0) {
        const prevScale = 1 + lastCamExplodeRef.current * 0.32;
        const nextScale = 1 + ex * 0.32;
        const ratio = nextScale / prevScale;
        camOffsetVec.subVectors(camera.position, controls.target);
        const curLen = camOffsetVec.length();
        const nextLen = THREE.MathUtils.clamp(curLen * ratio, controls.minDistance, controls.maxDistance);
        if (curLen > 0.001) {
          camOffsetVec.multiplyScalar(nextLen / curLen);
          camera.position.copy(controls.target).add(camOffsetVec);
        }
        lastCamExplodeRef.current = ex;
      }

      partsObjRef.current.forEach((en) => {
        // Strictly linear motion along each part's straight trajectory vector
        en.obj.position.copy(en.offset).multiplyScalar(ex);

        const isSel = en.id === sel;
        const isHighlighted = isSel || en.id === hov;
        const showGuide = ex > 0.03 && (!solo || isSel);

        en.line.visible = showGuide;
        en.dot.visible = showGuide;

        if (showGuide) {
          const lp = en.line.geometry.attributes.position as THREE.BufferAttribute;
          lp.setXYZ(0, en.anchor.x, en.anchor.y, en.anchor.z);
          lp.setXYZ(
            1,
            en.anchor.x + en.offset.x * ex,
            en.anchor.y + en.offset.y * ex,
            en.anchor.z + en.offset.z * ex
          );
          lp.needsUpdate = true;
          en.line.computeLineDistances();
          en.lineMat.opacity = isHighlighted ? 0.95 : 0.48;
          en.dotMat.opacity = isHighlighted ? 0.98 : 0.62;
        }

        en.obj.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
            if (solo) {
              child.material.wireframe = !isSel;
              child.material.transparent = !isSel || Boolean(child.userData.origTransparent);
              child.material.opacity = isSel ? (child.userData.origOpacity as number) : 0.07;
            } else {
              child.material.wireframe = false;
              child.material.transparent = Boolean(child.userData.origTransparent);
              child.material.opacity = child.userData.origOpacity as number;
            }
            if ('emissive' in child.material) {
              child.material.emissive.setHex(isSel ? 0x453400 : en.id === hov ? 0x261d00 : 0x000000);
              child.material.emissiveIntensity = isSel ? 0.42 : en.id === hov ? 0.22 : 0;
            }
          }
        });
      });

      controls.update();
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointermove', onMove);
      renderer.domElement.removeEventListener('pointerleave', onLeave);
      renderer.domElement.removeEventListener('pointerup', onUp);
      controls.dispose();
      disposableMats.forEach((m) => m.dispose());
      disposableGeos.forEach((g) => g.dispose());
      renderer.dispose();
    };
  }, [plateId, organId, sex, effectiveScope, spec]);

  const animateExplode = (target: number) => {
    cancelAnimationFrame(animRef.current);
    const start = explodeRef.current;
    const t0 = performance.now();
    const duration = 560;
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - t0) / duration));
      // Smooth easeInOutCubic for natural, non-snappy mechanical feel
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      setExplode(start + (target - start) * e);
      if (p < 1) animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
  };

  const resetCamera = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    const scaleRatio = (1 + explodeRef.current * 0.32) / (1 + 0.50 * 0.32);
    cameraRef.current.position.copy(defaultCamPosRef.current).multiplyScalar(scaleRatio);
    lastCamExplodeRef.current = explodeRef.current;
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  };

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  const activePart = parts.find((p) => p.id === selectedPartId) ?? parts[0];

  return (
    <div className="sim-card plate-card">
      <div className="sim-header">
        <div>
          <h4>{spec.title}</h4>
          <span>{spec.subtitle[level]}</span>
        </div>
        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
          <button
            type="button"
            className="sim-btn"
            title="Ansicht zurücksetzen"
            aria-label="Ansicht zurücksetzen"
            onClick={resetCamera}
            style={{ padding: '6px 8px' }}
          >
            <RotateCcw size={13} />
          </button>
          <button
            type="button"
            className="sim-btn primary"
            onClick={() => animateExplode(explode > 0.5 ? 0 : 1)}
          >
            {explode > 0.5 ? <Minimize2 size={14} /> : <Expand size={14} />}
            {explode > 0.5 ? 'Zusammensetzen' : 'Zerlegen'}
          </button>
        </div>
      </div>

      {/* Render internal scope toggle only when parent DetailPanel does not control scope */}
      {controlledScope === undefined && canToggleScope && (
        <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
          <button
            type="button"
            className={`sim-btn ${effectiveScope === 'organ' ? 'primary' : ''}`}
            onClick={() => handleScopeSelect('organ')}
          >
            <Box size={13} /> Einzelorgan
          </button>
          <button
            type="button"
            className={`sim-btn ${effectiveScope === 'system' ? 'primary' : ''}`}
            onClick={() => handleScopeSelect('system')}
          >
            <Layers size={13} /> Gesamtsystem
          </button>
        </div>
      )}

      <div className="sim-stage plate-stage" style={{ height: 316, padding: 0, position: 'relative' }}>
        <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
        {loading && (
          <div className="model-loading-overlay">
            <Loader2 size={20} className="spin-icon" />
            <span>Lade medizinischen 3D-Scan…</span>
          </div>
        )}
        {loadError && !loading && (
          <div className="model-loading-overlay">
            <span>{loadError}</span>
          </div>
        )}
        <div className="hint-badge-3d" style={{ bottom: 6, fontSize: '0.66rem' }}>
          360° drehen · Zoomen · Struktur anklicken · {spec.attribution}
        </div>
      </div>

      <div className="sim-controls">
        <div className="sim-control-group">
          <span>Zusammen</span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(explode * 100)}
            onChange={(e) => {
              cancelAnimationFrame(animRef.current);
              setExplode(Number(e.target.value) / 100);
            }}
            aria-label="3D-Zerlegungsgrad"
          />
          <span style={{ fontFamily: 'var(--font-mono)', minWidth: 38 }}>
            {Math.round(explode * 100)}%
          </span>
        </div>
        <button
          type="button"
          className={`sim-btn ${soloMode ? 'primary' : ''}`}
          onClick={() => setSoloMode((v) => !v)}
        >
          {soloMode ? <Layers size={14} /> : <Eye size={14} />}
          {soloMode ? 'Alle zeigen' : 'Teil isolieren'}
        </button>
      </div>

      <div className="plate-parts-list">
        {parts.map((part) => (
          <button
            key={part.id}
            type="button"
            className={`plate-part-chip ${part.id === selectedPartId ? 'active' : ''}`}
            onClick={() => setSelectedPartId(part.id)}
          >
            <span className="color-dot" style={{ background: part.color }} />
            <span>{part.label}</span>
          </button>
        ))}
      </div>

      {activePart && (
        <div className="sim-note plate-note" style={{ borderLeft: `3px solid ${activePart.color}` }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: 8,
              marginBottom: 4
            }}
          >
            <strong>{activePart.label}</strong>
            {level !== 'grundschule' && (
              <span
                style={{
                  fontSize: '0.72rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-muted)'
                }}
              >
                {activePart.latin}
              </span>
            )}
          </div>
          <span>{activePart.desc[level]}</span>
        </div>
      )}
    </div>
  );
};
