import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Expand, Eye, Layers, Loader2, Minimize2 } from 'lucide-react';
import { loadAnatomyGLTF } from '../../three/anatomyModelCache';
import { buildRealisticMaterial, getAssemblyMeshKeys, resolveMeshMeta } from '../../three/anatomyMeshMap';
import { createTissueMaterials, makeBrainTextures, makeMuscleTextures } from '../../three/tissueMaterials';
import type { BiologicalSex, KnowledgeLevel, PlateId } from '../../types/anatomy';
import { getAssemblySpec } from './assemblyBuilders';

interface Exploded3DViewerProps {
  plateId: PlateId;
  level: KnowledgeLevel;
  organId?: string;
  sex?: BiologicalSex;
}

interface PartInfo {
  id: string;
  label: string;
  latin: string;
  color: string;
  desc: Record<KnowledgeLevel, string>;
}

export const Exploded3DViewer: React.FC<Exploded3DViewerProps> = ({
  plateId,
  level,
  organId,
  sex = 'male'
}) => {
  const realKeys = useMemo(() => getAssemblyMeshKeys(plateId, organId), [plateId, organId]);
  const fallbackSpec = useMemo(() => getAssemblySpec(plateId, organId), [plateId, organId]);
  const useRealMeshes = realKeys.length > 0;

  const [parts, setParts] = useState<PartInfo[]>([]);
  const [explode, setExplode] = useState<number>(0.62);
  const [selectedPartId, setSelectedPartId] = useState<string>('');
  const [soloMode, setSoloMode] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const partsObjRef = useRef<
    { id: string; obj: THREE.Object3D; base: THREE.Vector3; offset: THREE.Vector3; line: THREE.Line }[]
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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 380, 290);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, (container.clientWidth || 380) / 290, 0.05, 20);
    camera.position.set(1.15, 0.35, 2.55);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.65;
    controls.maxDistance = 5.5;

    scene.add(new THREE.HemisphereLight(0xffffff, 0x1e293b, 1.15));
    const key = new THREE.DirectionalLight(0xfff7ed, 2.2);
    key.position.set(2.5, 3.0, 2.8);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x60a5fa, 1.0);
    rim.position.set(-2.5, 1.5, -2.0);
    scene.add(rim);

    const entries: typeof partsObjRef.current = [];
    const mats = createTissueMaterials();
    const muscleTex = makeMuscleTextures();
    const brainTex = makeBrainTextures();

    const setupLinesAndSelection = (built: typeof entries, partInfos: PartInfo[]) => {
      partsObjRef.current = built;
      setParts(partInfos);
      setSelectedPartId(partInfos[0]?.id ?? '');
      setSoloMode(false);
    };

    const loadScene = async () => {
      if (useRealMeshes) {
        setLoading(true);
        try {
          const modelSex: BiologicalSex =
            organId === 'fortpflanzung-w' ? 'female' : organId === 'fortpflanzung-m' ? 'male' : sex;
          const gltf = await loadAnatomyGLTF(modelSex);
          if (cancelled) return;

          // Ensure world matrices are computed before extracting real MRI organ meshes
          gltf.scene.updateMatrixWorld(true);
          const extracted: { key: string; label: string; latin: string; color: string; group: THREE.Group; center: THREE.Vector3 }[] = [];
          const totalBox = new THREE.Box3();

          realKeys.forEach((rk) => {
            const group = new THREE.Group();
            let found = false;
            gltf.scene.traverse((node) => {
              if (!(node instanceof THREE.Mesh)) return;
              const matches = node.name === rk.key || node.parent?.name === rk.key;
              if (!matches) return;
              found = true;
              const meta = resolveMeshMeta(rk.key) ?? {
                layer: 'organs',
                organId: organId ?? 'herz',
                color: rk.color,
                roughness: 0.4
              };
              // Clone geometry with baked world transform so quantized GLB scales never drift!
              const geo = node.geometry.clone();
              geo.applyMatrix4(node.matrixWorld);
              const m = new THREE.Mesh(geo, buildRealisticMaterial(meta, [], muscleTex, brainTex));
              m.userData.partId = rk.key;
              m.userData.origOpacity = (m.material as THREE.MeshPhysicalMaterial).opacity;
              m.userData.origTransparent = (m.material as THREE.MeshPhysicalMaterial).transparent;
              group.add(m);
            });
            if (found) {
              const b = new THREE.Box3().setFromObject(group);
              if (!b.isEmpty()) {
                totalBox.union(b);
                extracted.push({ ...rk, group, center: b.getCenter(new THREE.Vector3()) });
              }
            }
          });

          if (extracted.length > 0 && !totalBox.isEmpty()) {
            // Frame around the heart core (avoiding full-torso aorta/IVC making the heart tiny)
            const focusBox = new THREE.Box3();
            const heartCore = extracted.filter((ex) => ex.key === 'heart' || ex.key === 'coronary_arteries');
            if (plateId === 'heart' && heartCore.length > 0) {
              heartCore.forEach((ex) => focusBox.union(new THREE.Box3().setFromObject(ex.group)));
            } else {
              focusBox.copy(totalBox);
            }
            const assemblyCenter = focusBox.getCenter(new THREE.Vector3());
            const size = focusBox.getSize(new THREE.Vector3());
            const maxDim = Math.max(0.02, size.x, size.y, size.z);
            const normScale = (plateId === 'heart' ? 0.92 : 1.45) / maxDim;

            // Wrapper centers and normalizes the real MRI assembly cleanly at the origin
            const asmRoot = new THREE.Group();
            asmRoot.scale.setScalar(normScale);
            asmRoot.position.copy(assemblyCenter).multiplyScalar(-normScale);
            scene.add(asmRoot);

            const infos: PartInfo[] = [];
            extracted.forEach((ex, idx) => {
              const localCenter = ex.center.clone().sub(assemblyCenter);
              const dir = localCenter.length() > 0.005
                ? localCenter.clone().normalize()
                : new THREE.Vector3(Math.cos(idx * 1.4), Math.sin(idx * 1.2) * 0.4, Math.sin(idx * 1.4));
              // Explosion offset in world units divided by normScale so it explodes smoothly inside asmRoot
              const worldOffsetLen = 0.58;
              const offset = dir.multiplyScalar(worldOffsetLen / normScale);

              ex.group.position.copy(offset).multiplyScalar(explodeRef.current);
              asmRoot.add(ex.group);

              const lineGeo = new THREE.BufferGeometry().setFromPoints([
                ex.center.clone(),
                ex.center.clone().addScaledVector(offset, explodeRef.current)
              ]);
              const line = new THREE.Line(
                lineGeo,
                new THREE.LineDashedMaterial({ color: 0x94a3b8, dashSize: 0.04 / normScale, gapSize: 0.03 / normScale, transparent: true, opacity: 0.72 })
              );
              line.computeLineDistances();
              asmRoot.add(line);

              entries.push({ id: ex.key, obj: ex.group, base: new THREE.Vector3(0, 0, 0), offset, line });
              infos.push({
                id: ex.key,
                label: ex.label,
                latin: ex.latin,
                color: ex.color,
                desc: {
                  grundschule: `Echtes 3D-Bauteil (${ex.label}). Drehe und zoome, um es von allen Seiten zu entdecken!`,
                  matura: `${ex.label} (${ex.latin}) – direkt aus dem realen 3D-Anatomiemodell (BodyParts3D) herausgelöst.`,
                  uni: `Segmentiertes Originalmesh: ${ex.latin} (TA2-orientiert, BodyParts3D / HuBMAP). Nutze „Teil isolieren“ für die 360°-Begutachtung.`
                }
              });
            });

            if (plateId === 'heart' && heartCore.length > 0) {
              camera.position.set(0.75, 0.25, 2.25);
            } else {
              camera.position.set(0.95, 0.32, 2.55);
            }
            controls.target.set(0, 0, 0);
            controls.update();
            setupLinesAndSelection(entries, infos);
            setLoading(false);
            return;
          }
        } catch {
          // Fall back gracefully to sculpted CAD assembly
        }
        setLoading(false);
      }

      if (cancelled) return;
      // Sculpted CAD assembly fallback (used for internal Eye optics, Ear ossicles/cochlea, Skin block)
      camera.position.set(...fallbackSpec.cameraPos);
      const infos: PartInfo[] = [];
      fallbackSpec.parts.forEach((p) => {
        const obj = p.buildObject(mats);
        const base = new THREE.Vector3(...p.assembledPos);
        const offset = new THREE.Vector3(...p.explodedOffset);
        obj.position.copy(base).addScaledVector(offset, explodeRef.current);
        obj.traverse((child) => {
          child.userData.partId = p.id;
          if (child instanceof THREE.Mesh && child.material instanceof THREE.Material) {
            child.material = child.material.clone();
            child.userData.origOpacity = child.material.opacity ?? 1;
            child.userData.origTransparent = child.material.transparent;
          }
        });
        scene.add(obj);

        const lineGeo = new THREE.BufferGeometry().setFromPoints([base.clone(), obj.position.clone()]);
        const line = new THREE.Line(
          lineGeo,
          new THREE.LineDashedMaterial({ color: 0x94a3b8, dashSize: 0.04, gapSize: 0.03, transparent: true, opacity: 0.65 })
        );
        line.computeLineDistances();
        scene.add(line);

        entries.push({ id: p.id, obj, base, offset, line });
        infos.push({ id: p.id, label: p.label, latin: p.latin, color: p.color, desc: p.desc });
      });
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
    };
    const onUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - dx, e.clientY - dy) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(partsObjRef.current.map((en) => en.obj), true);
      if (hits.length > 0 && hits[0].object.userData?.partId) {
        setSelectedPartId(hits[0].object.userData.partId as string);
      }
    };
    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointerup', onUp);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 290;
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
          const p0x = lp.getX(0);
          const p0y = lp.getY(0);
          const p0z = lp.getZ(0);
          lp.setXYZ(1, p0x + en.offset.x * ex, p0y + en.offset.y * ex, p0z + en.offset.z * ex);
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
              child.material.emissiveIntensity = isSel ? 0.45 : 0;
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
      muscleTex.map.dispose();
      muscleTex.bumpMap.dispose();
      brainTex.map.dispose();
      brainTex.bumpMap.dispose();
      renderer.dispose();
    };
  }, [plateId, organId, sex, useRealMeshes, realKeys, fallbackSpec]);

  const animateExplode = (target: number) => {
    cancelAnimationFrame(animRef.current);
    const start = explode;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - t0) / 560));
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      setExplode(start + (target - start) * e);
      if (p < 1) animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  const activePart = parts.find((p) => p.id === selectedPartId) ?? parts[0];

  return (
    <div className="sim-card plate-card">
      <div className="sim-header">
        <div>
          <h4>{useRealMeshes ? `${fallbackSpec.title} (Echt-Scan-Meshes)` : fallbackSpec.title}</h4>
          <span>{fallbackSpec.subtitle[level]}</span>
        </div>
        <button
          type="button"
          className="sim-btn primary"
          onClick={() => animateExplode(explode > 0.5 ? 0 : 1)}
        >
          {explode > 0.5 ? <Minimize2 size={14} /> : <Expand size={14} />}
          {explode > 0.5 ? 'Zusammensetzen' : 'Explodieren'}
        </button>
      </div>

      <div className="sim-stage plate-stage" style={{ height: 290, padding: 0, position: 'relative' }}>
        <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
        {loading && (
          <div className="model-loading-overlay">
            <Loader2 size={20} className="spin-icon" />
            <span>Extrahiere 3D-Originalmeshes…</span>
          </div>
        )}
        <div className="hint-badge-3d" style={{ bottom: 6, fontSize: '0.67rem' }}>
          360° drehen · Bauteil anklicken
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
