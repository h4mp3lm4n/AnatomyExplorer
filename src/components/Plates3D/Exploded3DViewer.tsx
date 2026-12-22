import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Expand, Eye, Layers, Minimize2 } from 'lucide-react';
import { createTissueMaterials } from '../../three/tissueMaterials';
import type { KnowledgeLevel, PlateId } from '../../types/anatomy';
import { getAssemblySpec } from './assemblyBuilders';

interface Exploded3DViewerProps {
  plateId: PlateId;
  level: KnowledgeLevel;
  organId?: string;
}

export const Exploded3DViewer: React.FC<Exploded3DViewerProps> = ({ plateId, level, organId }) => {
  const spec = useMemo(() => getAssemblySpec(plateId, organId), [plateId, organId]);
  const [explode, setExplode] = useState<number>(0.65);
  const [selectedPartId, setSelectedPartId] = useState<string>(spec.parts[0]?.id ?? '');
  const [soloMode, setSoloMode] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const partsObjRef = useRef<{ id: string; obj: THREE.Object3D; base: THREE.Vector3; offset: THREE.Vector3; line: THREE.Line }[]>([]);
  const animRef = useRef<number>(0);

  // Keep selectedPartId valid when plate changes
  useEffect(() => {
    setSelectedPartId(spec.parts[0]?.id ?? '');
    setSoloMode(false);
    setExplode(0.65);
  }, [spec]);

  // Refs synced into render loop without re-initializing WebGL
  const explodeRef = useRef(explode);
  explodeRef.current = explode;
  const selectedRef = useRef(selectedPartId);
  selectedRef.current = selectedPartId;
  const soloRef = useRef(soloMode);
  soloRef.current = soloMode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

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
    camera.position.set(...spec.cameraPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.8;
    controls.maxDistance = 5.5;

    // Studio 3-point CAD lighting
    scene.add(new THREE.HemisphereLight(0xffffff, 0x1e293b, 1.1));
    const key = new THREE.DirectionalLight(0xfff7ed, 2.0);
    key.position.set(2.5, 3.0, 2.8);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x38bdf8, 1.0);
    rim.position.set(-2.5, 1.5, -2.0);
    scene.add(rim);

    const mats = createTissueMaterials();
    const entries: typeof partsObjRef.current = [];

    spec.parts.forEach((p) => {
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

      // Dashed CAD assembly guide line
      const lineGeo = new THREE.BufferGeometry().setFromPoints([base.clone(), obj.position.clone()]);
      const lineMat = new THREE.LineDashedMaterial({
        color: 0x94a3b8,
        dashSize: 0.04,
        gapSize: 0.03,
        transparent: true,
        opacity: 0.65
      });
      const line = new THREE.Line(lineGeo, lineMat);
      line.computeLineDistances();
      scene.add(line);

      entries.push({ id: p.id, obj, base, offset, line });
    });
    partsObjRef.current = entries;

    // Click to select any 3D component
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
      const hits = raycaster.intersectObjects(entries.map((en) => en.obj), true);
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

      entries.forEach((en) => {
        en.obj.position.copy(en.base).addScaledVector(en.offset, ex);
        // Update dashed guide line
        const lp = en.line.geometry.attributes.position as THREE.BufferAttribute;
        lp.setXYZ(1, en.obj.position.x, en.obj.position.y, en.obj.position.z);
        lp.needsUpdate = true;
        en.line.computeLineDistances();
        en.line.visible = ex > 0.04 && !solo;

        const isSel = en.id === sel;
        en.obj.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
            if (solo) {
              child.material.transparent = !isSel || Boolean(child.userData.origTransparent);
              child.material.opacity = isSel ? (child.userData.origOpacity as number) : 0.08;
              child.material.wireframe = !isSel;
            } else {
              child.material.wireframe = false;
              child.material.transparent = Boolean(child.userData.origTransparent);
              child.material.opacity = child.userData.origOpacity as number;
            }
            if ('emissive' in child.material) {
              child.material.emissive.setHex(isSel ? 0x3b2f00 : 0x000000);
              child.material.emissiveIntensity = isSel ? 0.5 : 0;
            }
          }
        });
      });

      controls.update();
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointerup', onUp);
      controls.dispose();
      mats.dispose();
      renderer.dispose();
    };
  }, [spec]);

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

  const activePart = spec.parts.find((p) => p.id === selectedPartId) ?? spec.parts[0];

  return (
    <div className="sim-card plate-card">
      <div className="sim-header">
        <div>
          <h4>{spec.title}</h4>
          <span>{spec.subtitle[level]}</span>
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
        <div className="hint-badge-3d" style={{ bottom: 6, fontSize: '0.67rem' }}>
          360° drehen · Teil anklicken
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
          title="Ausgewähltes Bauteil in 3D isoliert betrachten"
        >
          {soloMode ? <Layers size={14} /> : <Eye size={14} />}
          {soloMode ? 'Alle zeigen' : 'Teil isolieren'}
        </button>
      </div>

      <div className="plate-parts-list">
        {spec.parts.map((part) => (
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
