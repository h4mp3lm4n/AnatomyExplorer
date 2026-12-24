import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Box, Expand, Eye, Layers, Loader2, Minimize2, RotateCcw } from 'lucide-react';
import { loadAnatomyGLTF } from '../../three/anatomyModelCache';
import { createTissueMaterials } from '../../three/tissueMaterials';
import type { BiologicalSex, KnowledgeLevel, PlateId } from '../../types/anatomy';
import {
  type ExplodedScope,
  getAssemblySpec,
  getSystemGLBKeys,
  hasDistinctSystemScope
} from './assemblyBuilders';

export type { ExplodedScope };
export { hasDistinctSystemScope };

export interface Exploded3DViewerProps {
  plateId: PlateId;
  level: KnowledgeLevel;
  organId?: string;
  sex?: BiologicalSex;
  /** Controlled scope: 'organ' (Einzelorgan CAD detail) vs 'system' (Gesamtsystem). Defaults to 'organ'. */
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

/**
 * Builds a clean, UV-free physically-based material for extracted GLB organ meshes.
 * GLB meshes in open-anatomy-3d have ZERO UV attributes, so we NEVER attach UV textures
 * (which previously caused smeared/stretched textures) and instead use organic PBR shading.
 */
function createCleanGLBMaterial(
  colorHex: string,
  roughness = 0.44,
  clearcoat = 0.16
): THREE.MeshPhysicalMaterial {
  const base = new THREE.Color(colorHex);
  return new THREE.MeshPhysicalMaterial({
    color: base,
    roughness,
    metalness: 0.03,
    clearcoat,
    clearcoatRoughness: 0.28,
    sheen: 0.22,
    sheenRoughness: 0.65,
    sheenColor: base.clone().lerp(new THREE.Color('#ffffff'), 0.35),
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

  // Reset internal scope to 'organ' when switching organ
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

  const systemGlbKeys = useMemo(
    () => (effectiveScope === 'system' ? getSystemGLBKeys(plateId, organId) : []),
    [effectiveScope, plateId, organId]
  );
  const cadSpec = useMemo(
    () => getAssemblySpec(plateId, organId, effectiveScope),
    [plateId, organId, effectiveScope]
  );
  const useRealMeshes = effectiveScope === 'system' && systemGlbKeys.length > 0;

  const [parts, setParts] = useState<PartInfo[]>([]);
  const [explode, setExplode] = useState<number>(0.55);
  const [selectedPartId, setSelectedPartId] = useState<string>('');
  const [soloMode, setSoloMode] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const defaultCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(1.15, 0.38, 2.4));
  const partsObjRef = useRef<
    {
      id: string;
      obj: THREE.Object3D;
      base: THREE.Vector3;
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
    const initH = 310;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, initW / initH, 0.05, 30);
    camera.position.set(1.15, 0.38, 2.4);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.75;
    controls.maxDistance = 6.5;
    controlsRef.current = controls;

    // Crisp 3-point medical studio lighting
    scene.add(new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 1.15));
    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.15);
    keyLight.position.set(2.8, 3.4, 3.0);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.95);
    rimLight.position.set(-2.8, 1.6, -2.2);
    scene.add(rimLight);
    const fillLight = new THREE.DirectionalLight(0xfde68a, 0.45);
    fillLight.position.set(0, -2.5, 1.8);
    scene.add(fillLight);

    const entries: typeof partsObjRef.current = [];
    const mats = createTissueMaterials();
    const disposableMats: THREE.Material[] = [];
    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableTex: THREE.Texture[] = [];

    const setupLinesAndSelection = (built: typeof entries, partInfos: PartInfo[]) => {
      partsObjRef.current = built;
      setParts(partInfos);
      setSelectedPartId(partInfos[0]?.id ?? '');
      setSoloMode(false);
    };

    const frameCameraToGroup = (root: THREE.Object3D, preferredDir: THREE.Vector3) => {
      root.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(root);
      if (box.isEmpty()) return;
      const sphere = box.getBoundingSphere(new THREE.Sphere());
      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      const fitDist = Math.max(1.55, Math.min(3.8, (sphere.radius / Math.sin(fovRad / 2)) * 1.24));
      const dir = preferredDir.lengthSq() > 0.001 ? preferredDir.clone().normalize() : new THREE.Vector3(0.45, 0.2, 0.87).normalize();
      const camPos = dir.multiplyScalar(fitDist);
      camera.position.copy(camPos);
      defaultCamPosRef.current.copy(camPos);
      controls.target.set(0, 0, 0);
      controls.update();
    };

    const loadScene = async () => {
      if (useRealMeshes) {
        setLoading(true);
        try {
          const modelSex: BiologicalSex =
            organId === 'fortpflanzung-w' ? 'female' : organId === 'fortpflanzung-m' ? 'male' : sex;
          const gltf = await loadAnatomyGLTF(modelSex);
          if (cancelled) return;

          gltf.scene.updateMatrixWorld(true);
          const extracted: {
            key: string;
            label: string;
            latin: string;
            color: string;
            group: THREE.Group;
            center: THREE.Vector3;
          }[] = [];
          const totalBox = new THREE.Box3();

          systemGlbKeys.forEach((rk) => {
            const group = new THREE.Group();
            let found = false;
            gltf.scene.traverse((node) => {
              if (!(node instanceof THREE.Mesh)) return;
              const matches = node.name === rk.key || node.parent?.name === rk.key;
              if (!matches) return;
              found = true;

              // CRITICAL FIX:
              // Never call `geometry.applyMatrix4(node.matrixWorld)` on KHR_mesh_quantization
              // Int16BufferAttribute geometries — that truncates floats to integer 0/1!
              // Instead, share the original geometry and decompose node.matrixWorld onto the Mesh!
              const cleanMat = createCleanGLBMaterial(
                rk.color,
                rk.roughness ?? 0.44,
                rk.clearcoat ?? 0.18
              );
              disposableMats.push(cleanMat);

              const m = new THREE.Mesh(node.geometry, cleanMat);
              node.matrixWorld.decompose(m.position, m.quaternion, m.scale);
              m.updateMatrixWorld(true);
              m.userData.partId = rk.key;
              m.userData.origOpacity = cleanMat.opacity;
              m.userData.origTransparent = cleanMat.transparent;
              group.add(m);
            });

            if (found) {
              group.updateMatrixWorld(true);
              const b = new THREE.Box3().setFromObject(group);
              if (!b.isEmpty()) {
                totalBox.union(b);
                extracted.push({ ...rk, group, center: b.getCenter(new THREE.Vector3()) });
              }
            }
          });

          if (extracted.length > 0 && !totalBox.isEmpty()) {
            const assemblyCenter = totalBox.getCenter(new THREE.Vector3());
            const size = totalBox.getSize(new THREE.Vector3());
            const maxDim = Math.max(0.02, size.x, size.y, size.z);
            // Normalize cleanly so the entire assembled system fits inside ~1.18 world units
            const normScale = 1.18 / maxDim;

            const asmRoot = new THREE.Group();
            asmRoot.scale.setScalar(normScale);
            asmRoot.position.copy(assemblyCenter).multiplyScalar(-normScale);
            scene.add(asmRoot);

            const infos: PartInfo[] = [];
            extracted.forEach((ex, idx) => {
              const localCenter = ex.center.clone().sub(assemblyCenter);
              const dir =
                localCenter.length() > 0.004
                  ? localCenter.clone().normalize()
                  : new THREE.Vector3(Math.cos(idx * 1.45), Math.sin(idx * 1.15) * 0.4, Math.sin(idx * 1.45)).normalize();

              // Clamped explosion distance in normalized scene space so parts NEVER fly out of frame
              const worldOffsetLen = 0.34;
              const offset = dir.multiplyScalar(worldOffsetLen / normScale);

              ex.group.position.copy(offset).multiplyScalar(explodeRef.current);
              asmRoot.add(ex.group);

              const lineGeo = new THREE.BufferGeometry().setFromPoints([
                ex.center.clone(),
                ex.center.clone().addScaledVector(offset, explodeRef.current)
              ]);
              disposableGeos.push(lineGeo);
              const lineMat = new THREE.LineDashedMaterial({
                color: 0x94a3b8,
                dashSize: 0.035 / normScale,
                gapSize: 0.028 / normScale,
                transparent: true,
                opacity: 0.65
              });
              disposableMats.push(lineMat);
              const line = new THREE.Line(lineGeo, lineMat);
              line.computeLineDistances();
              asmRoot.add(line);

              entries.push({
                id: ex.key,
                obj: ex.group,
                base: new THREE.Vector3(0, 0, 0),
                offset,
                anchor: ex.center.clone(),
                line
              });
              infos.push({
                id: ex.key,
                label: ex.label,
                latin: ex.latin,
                color: ex.color,
                desc: {
                  grundschule: `${ex.label} im Gesamtsystem. Drehe das 3D-Modell oder klicke auf „Teil isolieren“, um es rundum zu erkunden!`,
                  matura: `${ex.label} (${ex.latin}) – direkt aus dem anatomischen 3D-Referenzmodell herausgelöst.`,
                  uni: `Segmentierte Originalstruktur: ${ex.latin} (TA2-orientiert). Nutze „Teil isolieren“ für die 360°-Topografie.`
                }
              });
            });

            frameCameraToGroup(asmRoot, new THREE.Vector3(0.45, 0.22, 1.0));
            setupLinesAndSelection(entries, infos);
            setLoading(false);
            return;
          }
        } catch {
          // Gracefully fall back to sculpted CAD assembly
        }
        setLoading(false);
      }

      if (cancelled) return;

      // Sculpted Textbook 3D CAD Assembly (Einzelorgan detail & dedicated Heart/Lungs/Eye/Ear/Repro/Skeleton)
      const asmRoot = new THREE.Group();
      scene.add(asmRoot);

      const infos: PartInfo[] = [];
      const assembledBox = new THREE.Box3();
      const builtTemp: {
        id: string;
        obj: THREE.Object3D;
        base: THREE.Vector3;
        offset: THREE.Vector3;
      }[] = [];

      cadSpec.parts.forEach((p) => {
        const obj = p.buildObject(mats);
        const base = new THREE.Vector3(...p.assembledPos);
        const offset = new THREE.Vector3(...p.explodedOffset);
        // Place at assembled position first to measure true bounding box
        obj.position.copy(base);
        obj.traverse((child) => {
          child.userData.partId = p.id;
          if (child instanceof THREE.Mesh) {
            if (child.geometry) disposableGeos.push(child.geometry);
            if (child.material instanceof THREE.Material) {
              const cloned = child.material.clone();
              // Track any procedural maps created inside builders for clean disposal
              if ('map' in cloned && cloned.map instanceof THREE.Texture) {
                if (!mats.textures.includes(cloned.map as THREE.CanvasTexture)) {
                  disposableTex.push(cloned.map);
                }
              }
              child.material = cloned;
              disposableMats.push(cloned);
              child.userData.origOpacity = cloned.opacity ?? 1;
              child.userData.origTransparent = cloned.transparent;
            }
          }
        });
        asmRoot.add(obj);
        obj.updateMatrixWorld(true);
        assembledBox.expandByObject(obj);
        builtTemp.push({ id: p.id, obj, base, offset });
        infos.push({ id: p.id, label: p.label, latin: p.latin, color: p.color, desc: p.desc });
      });

      // Normalize and center the CAD assembly so every organ fills the frame evenly without clipping!
      const center = assembledBox.isEmpty() ? new THREE.Vector3() : assembledBox.getCenter(new THREE.Vector3());
      const size = assembledBox.isEmpty() ? new THREE.Vector3(1, 1, 1) : assembledBox.getSize(new THREE.Vector3());
      const maxDim = Math.max(0.25, size.x, size.y, size.z);
      const normScale = 1.08 / maxDim;
      asmRoot.scale.setScalar(normScale);
      asmRoot.position.copy(center).multiplyScalar(-normScale);

      // Clamp explosion offsets relative to assembly size so nothing ever flies off-screen at 100%
      const maxOffsetWorld = 0.44 / normScale;
      builtTemp.forEach((item) => {
        if (item.offset.length() > maxOffsetWorld) {
          item.offset.setLength(maxOffsetWorld);
        }
        item.obj.position.copy(item.base).addScaledVector(item.offset, explodeRef.current);

        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          item.base.clone(),
          item.base.clone().addScaledVector(item.offset, explodeRef.current)
        ]);
        disposableGeos.push(lineGeo);
        const lineMat = new THREE.LineDashedMaterial({
          color: 0x94a3b8,
          dashSize: 0.036 / normScale,
          gapSize: 0.028 / normScale,
          transparent: true,
          opacity: 0.62
        });
        disposableMats.push(lineMat);
        const line = new THREE.Line(lineGeo, lineMat);
        line.computeLineDistances();
        asmRoot.add(line);

        entries.push({
          id: item.id,
          obj: item.obj,
          base: item.base,
          offset: item.offset,
          anchor: item.base.clone(),
          line
        });
      });

      // Frame camera cleanly using the spec's preferred viewing direction
      frameCameraToGroup(asmRoot, new THREE.Vector3(...cadSpec.cameraPos));
      setupLinesAndSelection(entries, infos);
    };

    loadScene();

    // Raycast click to select any 3D component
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
      const h = container.clientHeight || 310;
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
        en.obj.position.copy(en.base).addScaledVector(en.offset, ex);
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
              child.material.opacity = isSel ? (child.userData.origOpacity as number) : 0.08;
            } else {
              child.material.wireframe = false;
              child.material.transparent = Boolean(child.userData.origTransparent);
              child.material.opacity = child.userData.origOpacity as number;
            }
            if ('emissive' in child.material) {
              child.material.emissive.setHex(isSel ? 0x3b2f00 : 0x000000);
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
      mats.dispose();
      disposableMats.forEach((m) => m.dispose());
      disposableGeos.forEach((g) => g.dispose());
      disposableTex.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [plateId, organId, sex, effectiveScope, useRealMeshes, systemGlbKeys, cadSpec]);

  const animateExplode = (target: number) => {
    cancelAnimationFrame(animRef.current);
    const start = explode;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - t0) / 520));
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
          <h4>{cadSpec.title}</h4>
          <span>{cadSpec.subtitle[level]}</span>
        </div>
        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
          <button
            type="button"
            className="sim-btn"
            title="Kamera zurücksetzen"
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
            {explode > 0.5 ? 'Zusammensetzen' : 'Explodieren'}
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
            <Box size={13} /> Einzelorgan (CAD)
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

      <div className="sim-stage plate-stage" style={{ height: 310, padding: 0, position: 'relative' }}>
        <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
        {loading && (
          <div className="model-loading-overlay">
            <Loader2 size={20} className="spin-icon" />
            <span>Lade 3D-Baugruppe…</span>
          </div>
        )}
        <div className="hint-badge-3d" style={{ bottom: 6, fontSize: '0.67rem' }}>
          360° drehen · Scrollen zum Zoomen · Bauteil anklicken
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
            <strong>{activePart.label}</strong>
            {level !== 'grundschule' && (
              <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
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
