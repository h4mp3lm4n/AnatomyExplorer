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
  const [explode, setExplode] = useState<number>(0.48);
  const [selectedPartId, setSelectedPartId] = useState<string>('');
  const [soloMode, setSoloMode] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const defaultCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(1.0, 0.35, 2.35));
  const partsObjRef = useRef<
    {
      id: string;
      obj: THREE.Object3D;
      offset: THREE.Vector3;
      anchor: THREE.Vector3;
      line: THREE.Line;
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
    controls.maxDistance = 6.5;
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
        const extracted: {
          id: string;
          label: string;
          latin: string;
          color: string;
          desc: Record<KnowledgeLevel, string>;
          group: THREE.Group;
          center: THREE.Vector3;
        }[] = [];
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
                  center: b.getCenter(new THREE.Vector3())
                });
              }
            }
          });
        } else if (spec.filename) {
          const gltf = await loadMedicalGLTF(spec.filename);
          if (cancelled) return;
          gltf.scene.updateMatrixWorld(true);

          // Bucket meshes by grouping rules (or 1-to-1 by node name)
          const bucketMap = new Map<
            string,
            {
              rule?: MedicalPartRule;
              meshes: { mesh: THREE.Mesh; origColor: string | null }[];
            }
          >();

          // Pre-initialize ordered buckets when groupRules exist so chips stay in clean anatomical order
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
              if (!matchedRule) {
                // Skip ungrouped stray helper meshes if explicit rules cover the anatomy
                return;
              }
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
              // Preserve subtle per-mesh tint when ungrouped or use clean anatomical group color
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
              extracted.push({
                id: bucketId,
                label: meta.label,
                latin: meta.latin,
                color: finalColor,
                desc: meta.desc,
                group,
                center: b.getCenter(new THREE.Vector3())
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

        const entries: typeof partsObjRef.current = [];
        const infos: PartInfo[] = [];

        // Axis-aware or clean radial explosion vector per scanned component
        const axis = spec.explodeAxis ?? 'radial';
        const sortedAxisScores = extracted.map((ex) => {
          const lc = ex.center.clone().sub(assemblyCenter);
          if (axis === 'x-axis') return lc.x;
          if (axis === 'y-axis') return lc.y;
          if (axis === 'z-axis') return lc.z;
          return 0;
        });
        const axisSpan = Math.max(
          0.001,
          Math.max(...sortedAxisScores) - Math.min(...sortedAxisScores)
        );

        extracted.forEach((ex, idx) => {
          const localCenter = ex.center.clone().sub(assemblyCenter);
          let dir: THREE.Vector3;

          if (axis === 'x-axis' || axis === 'y-axis' || axis === 'z-axis') {
            const primary =
              axis === 'x-axis' ? localCenter.x : axis === 'y-axis' ? localCenter.y : localCenter.z;
            const normPrimary = primary / (axisSpan * 0.5);
            dir = new THREE.Vector3(
              axis === 'x-axis' ? normPrimary * 1.15 : localCenter.x / maxDim * 0.65,
              axis === 'y-axis' ? normPrimary * 1.15 : localCenter.y / maxDim * 0.65,
              axis === 'z-axis' ? normPrimary * 1.15 : localCenter.z / maxDim * 0.65
            );
            if (dir.length() < 0.08) {
              const ang = (idx / Math.max(1, extracted.length)) * Math.PI * 2;
              dir.set(Math.cos(ang) * 0.35, Math.sin(ang) * 0.35, 0.25);
            }
          } else {
            if (localCenter.length() > maxDim * 0.025) {
              dir = localCenter.clone().normalize();
            } else {
              const ang = (idx / Math.max(1, extracted.length)) * Math.PI * 2;
              dir = new THREE.Vector3(Math.cos(ang), Math.sin(ang) * 0.45, Math.sin(ang)).normalize();
            }
          }

          // Clamped explosion distance in normalized world units so ZERO parts fly out of frame
          const maxWorldShift = extracted.length > 10 ? 0.32 : 0.36;
          const worldShift =
            axis === 'radial'
              ? maxWorldShift
              : Math.min(maxWorldShift * 1.25, Math.max(0.10, dir.length() * 0.28));
          const offset = dir.clone().normalize().multiplyScalar(worldShift / normScale);

          ex.group.position.copy(offset).multiplyScalar(explodeRef.current);
          asmRoot.add(ex.group);

          const lineGeo = new THREE.BufferGeometry().setFromPoints([
            ex.center.clone(),
            ex.center.clone().addScaledVector(offset, explodeRef.current)
          ]);
          disposableGeos.push(lineGeo);
          const lineMat = new THREE.LineDashedMaterial({
            color: 0x94a3b8,
            dashSize: 0.032 / normScale,
            gapSize: 0.026 / normScale,
            transparent: true,
            opacity: 0.58
          });
          disposableMats.push(lineMat);
          const line = new THREE.Line(lineGeo, lineMat);
          line.computeLineDistances();
          asmRoot.add(line);

          entries.push({
            id: ex.id,
            obj: ex.group,
            offset,
            anchor: ex.center.clone(),
            line
          });
          infos.push({
            id: ex.id,
            label: ex.label,
            latin: ex.latin,
            color: ex.color,
            desc: ex.desc
          });
        });

        // Auto-frame camera cleanly to the normalized exploded bounding sphere
        asmRoot.updateMatrixWorld(true);
        const framedBox = new THREE.Box3().setFromObject(asmRoot);
        const sphere = framedBox.getBoundingSphere(new THREE.Sphere());
        const fovRad = THREE.MathUtils.degToRad(camera.fov);
        const fitDist = Math.max(1.45, Math.min(3.85, (sphere.radius / Math.sin(fovRad / 2)) * 1.2));
        const camDir = new THREE.Vector3(...spec.cameraDir).normalize();
        const camPos = camDir.multiplyScalar(fitDist);
        camera.position.copy(camPos);
        defaultCamPosRef.current.copy(camPos);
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

    // Raycast click to select any scanned 3D component
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dx = 0;
    let dy = 0;
    const onDown = (e: PointerEvent) => {
      dx = e.clientX;
      dy = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onUp = (e: PointerEvent) => {
      renderer.domElement.style.cursor = 'grab';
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

    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      const ex = explodeRef.current;
      const sel = selectedRef.current;
      const solo = soloRef.current;

      partsObjRef.current.forEach((en) => {
        en.obj.position.copy(en.offset).multiplyScalar(ex);
        en.line.visible = ex > 0.04 && !solo;
        if (en.line.visible) {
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
        }

        const isSel = en.id === sel;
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
              child.material.emissive.setHex(isSel ? 0x453400 : 0x000000);
              child.material.emissiveIntensity = isSel ? 0.42 : 0;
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
      renderer.domElement.removeEventListener('pointerup', onUp);
      controls.dispose();
      disposableMats.forEach((m) => m.dispose());
      disposableGeos.forEach((g) => g.dispose());
      renderer.dispose();
    };
  }, [plateId, organId, sex, effectiveScope, spec]);

  const animateExplode = (target: number) => {
    cancelAnimationFrame(animRef.current);
    const start = explode;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - t0) / 500));
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      setExplode(start + (target - start) * e);
      if (p < 1) animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
  };

  const resetCamera = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.copy(defaultCamPosRef.current);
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
            onChange={(e) => setExplode(Number(e.target.value) / 100)}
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
