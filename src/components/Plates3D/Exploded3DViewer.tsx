import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Box, Expand, Eye, Layers, Loader2, Minimize2, RotateCcw, X } from 'lucide-react';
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
  structure: Record<KnowledgeLevel, string>;
  func: Record<KnowledgeLevel, string>;
  clinical: Record<KnowledgeLevel, string>;
}

interface ExtractedPart {
  id: string;
  label: string;
  latin: string;
  color: string;
  structure: Record<KnowledgeLevel, string>;
  func: Record<KnowledgeLevel, string>;
  clinical: Record<KnowledgeLevel, string>;
  group: THREE.Group;
  center: THREE.Vector3;
  axialRole?: 'axial' | 'radial';
  axialOrder?: number;
}

const MUTED_SLATE = new THREE.Color('#64748b');
const HIGHLIGHT_GLOW = new THREE.Color('#38bdf8');
const HOVER_GLOW = new THREE.Color('#fbbf24');

function matchesRule(name: string, matcher: string[] | RegExp): boolean {
  if (Array.isArray(matcher)) {
    return matcher.includes(name);
  }
  return matcher.test(name) || matcher.test(name.replace(/_/g, ' '));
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

/** Deterministic golden-angle outward unit vector on the sphere for centered cores */
function goldenSphereDir(index: number, total: number): THREE.Vector3 {
  const n = Math.max(1, total);
  const y = 1 - ((index + 0.5) / n) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = Math.PI * (1 + Math.sqrt(5)) * index;
  return new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).normalize();
}

/**
 * Computes clean, symmetric, uniform outward explosion trajectories from ONE common
 * geometric center `C`:
 * - Standard organs & systems: radial vector `v_i = P_i - C`, normalized (with deterministic
 *   golden-angle fallback only when `|v_i|` is tiny), gentle angular-only separation keeping
 *   each part strictly in its natural outward quadrant (`dot >= 0.78`), and uniform radial
 *   travel distance `uniformDist * clamp(0.85 + 0.30 * normR, 0.75, 1.15)`.
 * - Strictly stacked planar/optical models (`eye` Z-axis, `skin` Y-axis): smooth centered
 *   axial staging around `C` for stack slabs + uniform radial fan-out for muscles/appendages.
 */
function solveUniformCenterOffsets(
  parts: ExtractedPart[],
  commonCenter: THREE.Vector3,
  normScale: number,
  explodeAxis: 'radial' | 'z-axis' | 'y-axis'
): THREE.Vector3[] {
  const n = parts.length;
  const uniformDist = n > 12 ? 0.44 : n > 7 ? 0.48 : 0.52;

  // Normalized radial vectors from the ONE common center C
  const radialVecs = parts.map((p) =>
    p.center.clone().sub(commonCenter).multiplyScalar(normScale)
  );
  const radialLens = radialVecs.map((v) => v.length());
  const maxR = Math.max(0.08, ...radialLens);

  // Check if strictly planar/optical axial staging applies (eye Z-optics or skin Y-layers)
  const isStrictAxial = explodeAxis === 'z-axis' || explodeAxis === 'y-axis';
  const axialParts = parts.filter((p) => p.axialRole === 'axial');
  const maxAxialOrder = Math.max(
    1,
    ...axialParts.map((p) => Math.abs(p.axialOrder ?? 0))
  );

  // 1. Seed unit directions from the single common center C
  const origDirs: THREE.Vector3[] = [];
  const dirs: THREE.Vector3[] = [];
  const isAxialFlags: boolean[] = [];

  parts.forEach((p, idx) => {
    if (isStrictAxial && p.axialRole === 'axial') {
      const order = p.axialOrder ?? 0;
      const sign = order >= 0 ? 1 : -1;
      const d =
        explodeAxis === 'z-axis'
          ? new THREE.Vector3(0, 0, sign)
          : new THREE.Vector3(0, sign, 0);
      origDirs.push(d.clone());
      dirs.push(d);
      isAxialFlags.push(true);
      return;
    }

    const v = radialVecs[idx];
    let d: THREE.Vector3;
    if (radialLens[idx] > 0.045) {
      d = v.clone().normalize();
    } else {
      d = goldenSphereDir(idx, n);
    }

    // For radial appendages around an axial stack (e.g. eye muscles or skin glands), project cleanly outward
    if (isStrictAxial && p.axialRole === 'radial') {
      if (explodeAxis === 'z-axis') d.z *= 0.28;
      if (explodeAxis === 'y-axis') d.y *= 0.35;
      if (d.lengthSq() < 0.01) d.copy(goldenSphereDir(idx, n));
      d.normalize();
    }

    origDirs.push(d.clone());
    dirs.push(d);
    isAxialFlags.push(false);
  });

  // 2. Gentle angular-only separation pass on radial parts so adjacent rays don't coincide,
  //    while strictly preserving each part's natural outward quadrant (dot(dir, origDir) >= 0.78)
  const sepVec = new THREE.Vector3();
  const minDot = 0.90; // ~25.8° minimum cone separation between radial rays
  for (let iter = 0; iter < 12; iter++) {
    for (let i = 0; i < n; i++) {
      if (isAxialFlags[i]) continue;
      for (let j = i + 1; j < n; j++) {
        if (isAxialFlags[j]) continue;
        const dot = dirs[i].dot(dirs[j]);
        if (dot > minDot) {
          sepVec.subVectors(dirs[j], dirs[i]);
          if (sepVec.lengthSq() < 0.0001) {
            sepVec.crossVectors(dirs[i], new THREE.Vector3(0, 1, 0));
            if (sepVec.lengthSq() < 0.0001) sepVec.set(1, 0, 0);
          }
          sepVec.normalize();
          const nudge = (dot - minDot) * 0.45;
          dirs[i].addScaledVector(sepVec, -nudge).normalize();
          dirs[j].addScaledVector(sepVec, nudge).normalize();

          // Clamp strictly to original outward quadrant (never twist across common center C!)
          if (dirs[i].dot(origDirs[i]) < 0.78) {
            dirs[i].lerp(origDirs[i], 0.5).normalize();
          }
          if (dirs[j].dot(origDirs[j]) < 0.78) {
            dirs[j].lerp(origDirs[j], 0.5).normalize();
          }
        }
      }
    }
  }

  // 3. Assign uniform, harmonious travel distances around C
  const safeNorm = Math.max(0.0001, normScale);
  return parts.map((p, idx) => {
    if (isAxialFlags[idx]) {
      const order = Math.abs(p.axialOrder ?? 0);
      const frac = order / maxAxialOrder; // 0..1 symmetrically around center C
      const axialMax = explodeAxis === 'z-axis' ? 0.68 : 0.58;
      const dist = Math.max(0.08, frac * axialMax);
      return dirs[idx].clone().multiplyScalar(dist / safeNorm);
    }

    const normalizedRadius = THREE.MathUtils.clamp(radialLens[idx] / maxR, 0, 1);
    const factor = THREE.MathUtils.clamp(0.85 + 0.30 * normalizedRadius, 0.75, 1.15);
    const dist = uniformDist * factor;
    return dirs[idx].clone().multiplyScalar(dist / safeNorm);
  });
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

  // DEFAULT STATE = ASSEMBLED (0%) & intact vivid view (no pre-dimmed parts!)
  const [parts, setParts] = useState<PartInfo[]>([]);
  const [explode, setExplode] = useState<number>(0);
  const [selectedPartId, setSelectedPartId] = useState<string>('');
  const [soloMode, setSoloMode] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const defaultCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(1.0, 0.35, 2.35));
  const lastCamExplodeRef = useRef<number>(0);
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

  // Reset back to cleanly assembled (0%) whenever organ/plate/scope changes
  useEffect(() => {
    cancelAnimationFrame(animRef.current);
    setExplode(0);
    explodeRef.current = 0;
    lastCamExplodeRef.current = 0;
    setSelectedPartId('');
    setSoloMode(false);
  }, [plateId, organId, effectiveScope]);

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
    const initH = container.clientHeight || 360;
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
    const camera = new THREE.PerspectiveCamera(36, initW / initH, 0.012, 40);
    camera.position.set(1.0, 0.35, 2.35);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.zoomSpeed = 1.05;
    controls.minDistance = 0.16;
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

              const mat = createMedicalScanMaterial(rk.color, {
                roughness: rk.roughness ?? 0.44,
                clearcoat: rk.clearcoat ?? 0.2
              });
              disposableMats.push(mat);

              // CRITICAL: Decompose world matrix instead of mutating quantized Int16Array geometry!
              const mesh = new THREE.Mesh(node.geometry, mat);
              node.matrixWorld.decompose(mesh.position, mesh.quaternion, mesh.scale);
              mesh.updateMatrixWorld(true);
              mesh.userData.partId = rk.key;
              mesh.userData.origColor = mat.color.clone();
              mesh.userData.origOpacity = mat.opacity;
              mesh.userData.origTransparent = mat.transparent;
              mesh.userData.origDepthWrite = mat.depthWrite;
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
                  structure: meta.structure,
                  func: meta.func,
                  clinical: meta.clinical,
                  group,
                  center: b.getCenter(new THREE.Vector3())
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

              const cloneMesh = new THREE.Mesh(srcMesh.geometry, mat);
              srcMesh.matrixWorld.decompose(
                cloneMesh.position,
                cloneMesh.quaternion,
                cloneMesh.scale
              );
              cloneMesh.updateMatrixWorld(true);
              cloneMesh.userData.partId = bucketId;
              cloneMesh.userData.origColor = mat.color.clone();
              cloneMesh.userData.origOpacity = mat.opacity;
              cloneMesh.userData.origTransparent = mat.transparent;
              cloneMesh.userData.origDepthWrite = mat.depthWrite;
              group.add(cloneMesh);
            });

            group.updateMatrixWorld(true);
            const b = new THREE.Box3().setFromObject(group);
            if (!b.isEmpty()) {
              totalBox.union(b);
              extracted.push({
                id: bucketId,
                label: meta.label,
                latin: meta.latin,
                color: finalColor,
                structure: meta.structure,
                func: meta.func,
                clinical: meta.clinical,
                group,
                center: b.getCenter(new THREE.Vector3()),
                axialRole: bucket.rule?.axialRole,
                axialOrder: bucket.rule?.axialOrder
              });
            }
          });
        }

        if (cancelled) return;

        if (extracted.length === 0 || totalBox.isEmpty()) {
          setParts([]);
          setSelectedPartId('');
          setLoadError('3D-Strukturdaten konnten nicht extrahiert werden.');
          setLoading(false);
          return;
        }

        // Normalize and center the entire scanned organ cleanly around ONE common geometric center C
        const commonCenter = totalBox.getCenter(new THREE.Vector3());
        const size = totalBox.getSize(new THREE.Vector3());
        const maxDim = Math.max(0.01, size.x, size.y, size.z);
        const normScale = 1.24 / maxDim;

        const asmRoot = new THREE.Group();
        asmRoot.scale.setScalar(normScale);
        asmRoot.position.copy(commonCenter).multiplyScalar(-normScale);
        scene.add(asmRoot);

        // Compute uniform, harmonious outward trajectories from the single common center C
        const solvedOffsets = solveUniformCenterOffsets(
          extracted,
          commonCenter,
          normScale,
          spec.explodeAxis ?? 'radial'
        );

        const dotGeo = new THREE.SphereGeometry(0.014 / normScale, 10, 8);
        disposableGeos.push(dotGeo);

        const entries: typeof partsObjRef.current = [];
        const infos: PartInfo[] = [];

        extracted.forEach((ex, idx) => {
          const offset = solvedOffsets[idx];
          ex.group.position.copy(offset).multiplyScalar(explodeRef.current);
          asmRoot.add(ex.group);

          const tintColor = new THREE.Color(ex.color).lerp(new THREE.Color('#f1f5f9'), 0.28);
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
            opacity: 0.45
          });
          disposableMats.push(lineMat);
          const line = new THREE.Line(lineGeo, lineMat);
          line.computeLineDistances();
          asmRoot.add(line);

          const dotMat = new THREE.MeshBasicMaterial({
            color: tintColor,
            transparent: true,
            opacity: 0.62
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
            structure: ex.structure,
            func: ex.func,
            clinical: ex.clinical
          });
        });

        // Frame camera generously around the intact assembled (0%) bounding sphere
        asmRoot.updateMatrixWorld(true);
        const framedBox = new THREE.Box3().setFromObject(asmRoot);
        const sphere = framedBox.getBoundingSphere(new THREE.Sphere());
        const fovRad = THREE.MathUtils.degToRad(camera.fov);
        const fitDist = Math.max(1.55, Math.min(3.8, (sphere.radius / Math.sin(fovRad / 2)) * 1.24));
        const camDir = new THREE.Vector3(...spec.cameraDir).normalize();
        const camPos = camDir.multiplyScalar(fitDist);
        camera.position.copy(camPos);
        defaultCamPosRef.current.copy(camPos);
        lastCamExplodeRef.current = explodeRef.current;
        controls.target.set(0, 0, 0);
        controls.update();

        partsObjRef.current = entries;
        setParts(infos);
        setLoading(false);
      } catch {
        if (!cancelled) {
          setLoadError('3D-Scan konnte nicht geladen werden.');
          setLoading(false);
        }
      }
    };

    loadScene();

    // Raycast click & hover detection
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
      const hitId =
        hits.length > 0 && hits[0].object.userData?.partId
          ? (hits[0].object.userData.partId as string)
          : '';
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
        const hitId = hits[0].object.userData.partId as string;
        setSelectedPartId((prev) => (prev === hitId ? '' : hitId));
      }
    };
    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerleave', onLeave);
    renderer.domElement.addEventListener('pointerup', onUp);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const camOffsetVec = new THREE.Vector3();
    const tmpColor = new THREE.Color();
    let raf = 0;
    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      const ex = explodeRef.current;
      const sel = selectedRef.current;
      const hov = hoveredPartIdRef.current;
      const solo = soloRef.current;
      const hasSelection = sel !== '';
      const pulse = 0.72 + 0.23 * (0.5 + 0.5 * Math.sin(now * 0.0045)); // 0.72..0.95 luminous pulse

      // Proportional camera pull-back along user's current orbit ray when exploding (never fights orbit!)
      if (Math.abs(ex - lastCamExplodeRef.current) > 0.0005 && partsObjRef.current.length > 0) {
        const prevScale = 1 + lastCamExplodeRef.current * 0.36;
        const nextScale = 1 + ex * 0.36;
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
        // Strictly linear uniform outward motion from common center C
        en.obj.position.copy(en.offset).multiplyScalar(ex);

        const isSel = hasSelection && en.id === sel;
        const isHov = en.id === hov;
        const showGuide = ex > 0.03 && (!solo || isSel || !hasSelection);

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
          en.lineMat.opacity = isSel ? 1.0 : isHov ? 0.85 : hasSelection ? 0.16 : 0.48;
          en.dotMat.opacity = isSel ? 1.0 : isHov ? 0.92 : hasSelection ? 0.2 : 0.62;
        }

        en.obj.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
            const origColor = child.userData.origColor as THREE.Color | undefined;
            const origOpacity = (child.userData.origOpacity as number) ?? 1;
            const origTransparent = Boolean(child.userData.origTransparent);
            const origDepthWrite =
              child.userData.origDepthWrite !== undefined ? Boolean(child.userData.origDepthWrite) : !origTransparent;

            if (hasSelection) {
              if (isSel) {
                // UNMISTAKABLE LUMINOUS SELECTION HIGHLIGHT
                if (origColor) child.material.color.copy(origColor);
                child.material.wireframe = false;
                child.material.transparent = origTransparent;
                child.material.opacity = origTransparent ? Math.max(0.78, origOpacity) : 1.0;
                child.material.depthWrite = origDepthWrite;
                child.material.emissive.copy(HIGHLIGHT_GLOW);
                child.material.emissiveIntensity = pulse;
              } else {
                // DRAMATIC DIMMING + SUBTLE DESATURATION OF NON-SELECTED PARTS
                if (origColor) {
                  tmpColor.copy(origColor).lerp(MUTED_SLATE, 0.55);
                  child.material.color.copy(tmpColor);
                }
                child.material.wireframe = solo;
                child.material.transparent = true;
                child.material.opacity = solo ? 0.06 : 0.22;
                child.material.depthWrite = false;
                child.material.emissive.setHex(0x000000);
                child.material.emissiveIntensity = 0;
              }
            } else {
              // No active selection: intact vivid anatomical view
              if (origColor) child.material.color.copy(origColor);
              child.material.wireframe = false;
              child.material.transparent = origTransparent;
              child.material.opacity = origOpacity;
              child.material.depthWrite = origDepthWrite;
              if (isHov) {
                child.material.emissive.copy(HOVER_GLOW);
                child.material.emissiveIntensity = 0.28;
              } else {
                child.material.emissive.setHex(0x000000);
                child.material.emissiveIntensity = 0;
              }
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
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      setExplode(start + (target - start) * e);
      if (p < 1) animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
  };

  const resetCamera = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    const scaleRatio = 1 + explodeRef.current * 0.36;
    cameraRef.current.position.copy(defaultCamPosRef.current).multiplyScalar(scaleRatio);
    lastCamExplodeRef.current = explodeRef.current;
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  };

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  const activePart = selectedPartId ? parts.find((p) => p.id === selectedPartId) : undefined;

  return (
    <div className="sim-card plate-card">
      <div className="sim-header" style={{ marginBottom: 4 }}>
        <div>
          <h4>{spec.title}</h4>
          <span>{spec.subtitle[level]}</span>
        </div>
      </div>

      {/* Tall unobstructed 3D viewport with sleek translucent glass overlay controls inside! */}
      <div
        className="sim-stage plate-stage"
        style={{
          height: 'clamp(290px, 46vh, 360px)',
          padding: 0,
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

        {/* Top floating glass overlay bar */}
        <div className="canvas-overlay-top">
          <div className="canvas-overlay-cluster">
            {controlledScope === undefined && canToggleScope && (
              <>
                <button
                  type="button"
                  className={`canvas-icon-btn ${effectiveScope === 'organ' ? 'active' : ''}`}
                  onClick={() => handleScopeSelect('organ')}
                  title="Einzelorgan-Ansicht"
                >
                  <Box size={13} />
                  <span>Einzelorgan</span>
                </button>
                <button
                  type="button"
                  className={`canvas-icon-btn ${effectiveScope === 'system' ? 'active' : ''}`}
                  onClick={() => handleScopeSelect('system')}
                  title="Gesamtsystem-Ansicht"
                >
                  <Layers size={13} />
                  <span>System</span>
                </button>
              </>
            )}
          </div>

          <div className="canvas-overlay-cluster">
            <button
              type="button"
              className={`canvas-icon-btn ${explode > 0.5 ? 'active' : ''}`}
              onClick={() => animateExplode(explode > 0.5 ? 0 : 1)}
              title={explode > 0.5 ? 'Modell zusammensetzen' : 'Modell gleichmäßig zerlegen'}
            >
              {explode > 0.5 ? <Minimize2 size={14} /> : <Expand size={14} />}
              <span>{explode > 0.5 ? 'Zusammen' : 'Zerlegen'}</span>
            </button>
            <button
              type="button"
              className={`canvas-icon-btn icon-square ${soloMode ? 'active' : ''}`}
              onClick={() => {
                if (!selectedPartId && parts[0]) {
                  setSelectedPartId(parts[0].id);
                }
                setSoloMode((v) => !v);
              }}
              title={soloMode ? 'Alle Teile sichtbar machen' : 'Gewähltes Teil isolieren'}
              aria-label={soloMode ? 'Alle Teile zeigen' : 'Teil isolieren'}
            >
              {soloMode ? <Layers size={15} /> : <Eye size={15} />}
            </button>
            {selectedPartId && (
              <button
                type="button"
                className="canvas-icon-btn icon-square"
                onClick={() => {
                  setSelectedPartId('');
                  setSoloMode(false);
                }}
                title="Auswahl aufheben"
                aria-label="Auswahl aufheben"
              >
                <X size={15} />
              </button>
            )}
            <button
              type="button"
              className="canvas-icon-btn icon-square"
              onClick={resetCamera}
              title="Ansicht zurücksetzen"
              aria-label="Ansicht zurücksetzen"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        {/* Bottom floating translucent glass slider bar */}
        <div className="canvas-overlay-bottom" style={{ zIndex: 25 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              flex: 1,
              minWidth: 165
            }}
          >
            <span style={{ fontSize: '0.72rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
              Zerlegung
            </span>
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
              style={{ flex: 1, accentColor: 'var(--accent-primary)', margin: 0 }}
            />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                fontWeight: 700,
                minWidth: 34,
                textAlign: 'right'
              }}
            >
              {Math.round(explode * 100)}%
            </span>
          </div>
          <span
            style={{
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
              whiteSpace: 'nowrap'
            }}
          >
            {spec.attribution}
          </span>
        </div>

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
      </div>

      {/* Clickable anatomical part chips (click again to clear selection) */}
      <div className="plate-parts-list">
        {parts.map((part) => {
          const isSel = part.id === selectedPartId;
          return (
            <button
              key={part.id}
              type="button"
              className={`plate-part-chip ${isSel ? 'active' : ''}`}
              onClick={() => setSelectedPartId((prev) => (prev === part.id ? '' : part.id))}
            >
              <span className="color-dot" style={{ background: part.color }} />
              <span>{part.label}</span>
            </button>
          );
        })}
      </div>

      {/* Rich Structured Selected-Part Info Card (Aufbau & Lage, Funktion, Hinweis) */}
      {activePart ? (
        <div
          className="sim-note plate-note"
          style={{
            borderLeft: `3px solid ${activePart.color}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            padding: '12px 14px'
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 8
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 8 }}>
              <strong style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                {activePart.label}
              </strong>
              {level !== 'grundschule' && (
                <span
                  style={{
                    fontSize: '0.74rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-muted)'
                  }}
                >
                  {activePart.latin}
                </span>
              )}
            </div>
            <button
              type="button"
              className="sim-btn"
              onClick={() => {
                setSelectedPartId('');
                setSoloMode(false);
              }}
              style={{ padding: '2px 7px', fontSize: '0.72rem' }}
              title="Hervorhebung aufheben"
            >
              <X size={12} /> Alle zeigen
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 8
            }}
          >
            <div
              style={{
                background: 'var(--bg-input)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '8px 10px'
              }}
            >
              <div
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  color: 'var(--accent-primary)',
                  marginBottom: 3
                }}
              >
                Aufbau & Lage
              </div>
              <div style={{ fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                {activePart.structure[level]}
              </div>
            </div>

            <div
              style={{
                background: 'var(--bg-input)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '8px 10px'
              }}
            >
              <div
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  color: 'var(--accent-secondary)',
                  marginBottom: 3
                }}
              >
                Konkrete Funktion
              </div>
              <div style={{ fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                {activePart.func[level]}
              </div>
            </div>
          </div>

          <div
            style={{
              background: 'var(--accent-warning-soft)',
              borderLeft: '3px solid var(--accent-warning)',
              borderRadius: 'var(--radius-sm)',
              padding: '7px 10px',
              fontSize: '0.79rem',
              lineHeight: 1.48,
              color: 'var(--text-secondary)'
            }}
          >
            <strong style={{ color: 'var(--text-primary)', marginRight: 6 }}>
              {level === 'grundschule' ? 'Wissenswert:' : 'Klinischer / Physiologischer Hinweis:'}
            </strong>
            {activePart.clinical[level]}
          </div>
        </div>
      ) : (
        <div
          className="sim-note plate-note"
          style={{
            fontSize: '0.79rem',
            color: 'var(--text-muted)',
            padding: '8px 12px'
          }}
        >
          Tipp: Klicke ein Bauteil direkt im 3D-Modell oder einen der Bausteine oben an, um es leuchtend
          hervorzuheben und Details zu <strong>Aufbau & Lage</strong>, <strong>Funktion</strong> und{' '}
          <strong>Klinik</strong> anzuzeigen.
        </div>
      )}
    </div>
  );
};
