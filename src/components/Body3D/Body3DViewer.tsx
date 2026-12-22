import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Check, Layers, RotateCcw, Scissors } from 'lucide-react';
import { LAYER_META, REGION_META, SYSTEM_MAP } from '../../data/systemsMeta';
import { createTissueMaterials, type TissueMaterialSet } from '../../three/tissueMaterials';
import type { BiologicalSex, BodyRegion, KnowledgeLevel, LayerKey, OrganData, ThemeMode } from '../../types/anatomy';
import { buildSkinAndFatGroups } from './builders/buildBodyAndFat';
import { buildMuscles3D } from './builders/buildMuscles3D';
import { buildOrgans3D } from './builders/buildOrgans3D';
import { buildSkeleton3D } from './builders/buildSkeleton3D';
import { buildVesselsNervesLymph3D } from './builders/buildVesselsAndNerves3D';

interface Body3DViewerProps {
  organs: OrganData[];
  selectedOrganId: string;
  onSelectOrgan: (id: string) => void;
  level: KnowledgeLevel;
  theme: ThemeMode;
  sex: BiologicalSex;
  activeRegion: BodyRegion;
  onRegionChange: (region: BodyRegion) => void;
  discoveredIds: string[];
  activeLayers: Record<LayerKey, boolean>;
  onToggleLayer: (key: LayerKey) => void;
}

type SliceAxis = 'none' | 'y' | 'x' | 'z';

const REGION_KEYS: BodyRegion[] = [
  'ganzkoerper',
  'kopf-hals',
  'brustkorb',
  'bauch-becken',
  'arme-haende',
  'beine-fuesse'
];

const REGION_CAMERA: Record<BodyRegion, { pos: [number, number, number]; target: [number, number, number] }> = {
  ganzkoerper: { pos: [0, 0.02, 3.45], target: [0, -0.02, 0] },
  'kopf-hals': { pos: [0.16, 0.84, 0.72], target: [0, 0.78, 0] },
  brustkorb: { pos: [0.16, 0.48, 0.88], target: [0, 0.46, 0.02] },
  'bauch-becken': { pos: [0.14, 0.22, 0.94], target: [0, 0.20, 0.01] },
  'arme-haende': { pos: [0.42, 0.34, 1.44], target: [0, 0.30, 0] },
  'beine-fuesse': { pos: [0.24, -0.44, 1.62], target: [0, -0.44, 0] }
};

export const Body3DViewer: React.FC<Body3DViewerProps> = ({
  organs,
  selectedOrganId,
  onSelectOrgan,
  level,
  theme,
  sex,
  activeRegion,
  onRegionChange,
  discoveredIds,
  activeLayers,
  onToggleLayer
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliceAxis, setSliceAxis] = useState<SliceAxis>('none');
  const [sliceValue, setSliceValue] = useState<number>(0); // -1..1
  const [hoveredOrgan, setHoveredOrgan] = useState<OrganData | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);

  // Refs to live Three.js objects so prop toggles never rebuild the whole scene unnecessarily
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const bodyRootRef = useRef<THREE.Group | null>(null);
  const layersRef = useRef<Partial<Record<LayerKey, THREE.Group>>>({});
  const matsRef = useRef<TissueMaterialSet | null>(null);
  const clipPlaneRef = useRef<THREE.Plane>(new THREE.Plane(new THREE.Vector3(0, -1, 0), 5));
  const heartRef = useRef<THREE.Group | null>(null);
  const impulseRef = useRef<{ mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; speed: number; offset: number }[]>([]);
  const hotspotGroupRef = useRef<THREE.Group | null>(null);
  const camAnimRef = useRef<{
    start: number;
    duration: number;
    pullback: boolean;
    fromPos: THREE.Vector3;
    fromTarget: THREE.Vector3;
    midPos: THREE.Vector3;
    toPos: THREE.Vector3;
    toTarget: THREE.Vector3;
  } | null>(null);

  const selectedOrgan = useMemo(
    () => organs.find((o) => o.id === selectedOrganId) ?? organs[0],
    [organs, selectedOrganId]
  );

  // Keep latest callbacks in refs for event handlers
  const onSelectRef = useRef(onSelectOrgan);
  onSelectRef.current = onSelectOrgan;
  const organsRef = useRef(organs);
  organsRef.current = organs;

  // === Initialize WebGL Scene once ===
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError('WebGL konnte nicht gestartet werden. Bitte nutze die 2D-Atlas-Ansicht.');
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 620);
    renderer.localClippingEnabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 640) / (container.clientHeight || 620),
      0.04,
      30
    );
    camera.position.set(0, 0.02, 3.45);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.minDistance = 0.28;
    controls.maxDistance = 4.6;
    controls.target.set(0, -0.02, 0);
    controls.update();

    // Cancel camera fly animation if user starts orbiting/zooming manually
    controls.addEventListener('start', () => {
      camAnimRef.current = null;
    });

    // Medical Studio 3-Point Lighting
    scene.add(new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 1.05));
    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(2.4, 3.2, 2.8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.1);
    rimLight.position.set(-2.6, 1.8, -2.4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xe2e8f0, 0.9);
    fillLight.position.set(-2.0, -0.4, 2.2);
    scene.add(fillLight);

    // Subtle anatomical pedestal ring
    const pedestal = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.36, 48),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.22 })
    );
    pedestal.rotation.x = -Math.PI / 2;
    pedestal.position.y = -0.975;
    scene.add(pedestal);

    const root = new THREE.Group();
    scene.add(root);

    const hotspotGroup = new THREE.Group();
    scene.add(hotspotGroup);

    sceneRef.current = scene;
    rendererRef.current = renderer;
    cameraRef.current = camera;
    controlsRef.current = controls;
    bodyRootRef.current = root;
    hotspotGroupRef.current = hotspotGroup;

    // Raycasting for click & hover on 3D organs and pins
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const getHitOrganId = (clientX: number, clientY: number): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const candidates: THREE.Object3D[] = [];
      hotspotGroup.children.forEach((c) => {
        if (c.visible) candidates.push(c);
      });
      if (layersRef.current.organs?.visible) candidates.push(layersRef.current.organs);
      if (layersRef.current.lymphEndocrine?.visible) candidates.push(layersRef.current.lymphEndocrine);

      const hits = raycaster.intersectObjects(candidates, true);
      for (const hit of hits) {
        let obj: THREE.Object3D | null = hit.object;
        while (obj) {
          if (obj.userData?.organId) return obj.userData.organId as string;
          obj = obj.parent;
        }
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return; // drag, not click
      const id = getHitOrganId(e.clientX, e.clientY);
      if (id) onSelectRef.current(id);
    };

    const onPointerMove = (e: PointerEvent) => {
      const id = getHitOrganId(e.clientX, e.clientY);
      renderer.domElement.style.cursor = id ? 'pointer' : 'grab';
      setHoveredOrgan(id ? organsRef.current.find((o) => o.id === id) ?? null : null);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const resizeObserver = new ResizeObserver(() => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Render loop (heartbeat + neural impulses + smooth camera fly-to)
    let raf = 0;
    const t0 = performance.now();
    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      const sec = (now - t0) / 1000;

      // Subtle physiological 3D heartbeat
      if (heartRef.current) {
        const beatPhase = (sec * 1.18) % 1;
        const pulse = beatPhase < 0.14 ? 1 + Math.sin((beatPhase / 0.14) * Math.PI) * 0.065 : beatPhase < 0.28 ? 1 + Math.sin(((beatPhase - 0.14) / 0.14) * Math.PI) * 0.032 : 1;
        heartRef.current.scale.setScalar(pulse);
      }

      // Neural impulse particles traveling along spinal cord, arms, and sciatic nerves
      if (layersRef.current.nerves?.visible) {
        impulseRef.current.forEach((p) => {
          const raw = (sec * p.speed + p.offset) % 1;
          const u = Number.isFinite(raw) ? Math.max(0, Math.min(1, raw < 0 ? raw + 1 : raw)) : 0;
          p.curve.getPointAt(u, p.mesh.position);
        });
      }

      // Smooth 2-stage Zoom-Out -> Move -> Zoom-In camera transition
      const anim = camAnimRef.current;
      if (anim) {
        const t = Math.max(0, Math.min(1, (now - anim.start) / anim.duration));
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        if (anim.pullback) {
          if (t < 0.42) {
            const k = easeInOut(t / 0.42);
            camera.position.lerpVectors(anim.fromPos, anim.midPos, k);
          } else {
            const k = easeInOut((t - 0.42) / 0.58);
            camera.position.lerpVectors(anim.midPos, anim.toPos, k);
          }
        } else {
          camera.position.lerpVectors(anim.fromPos, anim.toPos, ease);
        }
        controls.target.lerpVectors(anim.fromTarget, anim.toTarget, ease);
        if (t >= 1) camAnimRef.current = null;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      controls.dispose();
      matsRef.current?.dispose();
      renderer.dispose();
    };
  }, []);

  // === Rebuild 3D Body when Sex changes ===
  useEffect(() => {
    const root = bodyRootRef.current;
    if (!root) return;

    while (root.children.length > 0) root.remove(root.children[0]);
    matsRef.current?.dispose();

    const mats = createTissueMaterials([clipPlaneRef.current]);
    matsRef.current = mats;

    const { skinGroup, fatGroup } = buildSkinAndFatGroups(sex, mats);
    const skeletonGroup = buildSkeleton3D(sex, mats);
    const musclesGroup = buildMuscles3D(sex, mats);
    const { organsGroup, heartMesh } = buildOrgans3D(sex, mats);
    const { vesselsGroup, nervesGroup, lymphEndocrineGroup, impulseParticles } = buildVesselsNervesLymph3D(sex, mats);

    root.add(skinGroup, fatGroup, musclesGroup, skeletonGroup, organsGroup, vesselsGroup, nervesGroup, lymphEndocrineGroup);

    layersRef.current = {
      skin: skinGroup,
      fat: fatGroup,
      muscles: musclesGroup,
      skeleton: skeletonGroup,
      organs: organsGroup,
      vessels: vesselsGroup,
      nerves: nervesGroup,
      lymphEndocrine: lymphEndocrineGroup
    };
    heartRef.current = heartMesh;
    impulseRef.current = impulseParticles;

    // Apply current visibility
    (Object.keys(activeLayers) as LayerKey[]).forEach((k) => {
      if (layersRef.current[k]) layersRef.current[k]!.visible = activeLayers[k];
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sex]);

  // === Sync layer toggles ===
  useEffect(() => {
    (Object.keys(activeLayers) as LayerKey[]).forEach((k) => {
      const grp = layersRef.current[k];
      if (grp) grp.visible = activeLayers[k];
    });
  }, [activeLayers]);

  // === Sync 3D Anatomical Clipping Plane ===
  useEffect(() => {
    const plane = clipPlaneRef.current;
    if (sliceAxis === 'none') {
      plane.set(new THREE.Vector3(0, -1, 0), 10);
      return;
    }
    if (sliceAxis === 'y') plane.set(new THREE.Vector3(0, -1, 0), sliceValue * 0.95);
    if (sliceAxis === 'x') plane.set(new THREE.Vector3(-1, 0, 0), sliceValue * 0.36);
    if (sliceAxis === 'z') plane.set(new THREE.Vector3(0, 0, -1), sliceValue * 0.16);
  }, [sliceAxis, sliceValue]);

  // === Build / update 3D interactive hotspot pins ===
  useEffect(() => {
    const hg = hotspotGroupRef.current;
    if (!hg) return;
    while (hg.children.length > 0) hg.remove(hg.children[0]);

    organs.forEach((o) => {
      if (!o.pos3d) return;
      if (o.sexSpecific && o.sexSpecific !== sex && o.id !== selectedOrganId) return;
      const sys = SYSTEM_MAP[o.systemId];
      const isSelected = o.id === selectedOrganId;
      const isDiscovered = discoveredIds.includes(o.id);
      const color = new THREE.Color(theme === 'dark' ? sys.color : sys.colorLight);

      // Hide hotspot pins on the clipped side of the active 3D slicing plane
      if (sliceAxis !== 'none') {
        const plane = clipPlaneRef.current;
        const pVec = new THREE.Vector3(o.pos3d[0], o.pos3d[1], o.pos3d[2]);
        if (plane.distanceToPoint(pVec) < -0.01) return;
      }

      const pin = new THREE.Mesh(
        new THREE.SphereGeometry(isSelected ? 0.020 : 0.011, 12, 12),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: isSelected ? 0.95 : isDiscovered ? 0.72 : 0.48,
          depthTest: false
        })
      );
      pin.renderOrder = isSelected ? 10 : 5;
      pin.position.set(o.pos3d[0], o.pos3d[1], o.pos3d[2] + (isSelected ? 0.025 : 0.012));
      pin.userData.organId = o.id;
      hg.add(pin);
    });
  }, [organs, selectedOrganId, discoveredIds, sex, theme, sliceAxis, sliceValue]);

  // === Fly-to Camera Animation helper ===
  const flyTo = (pos: [number, number, number], target: [number, number, number]) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    const fromPos = cam.position.clone();
    const fromTarget = ctrl.target.clone();
    const toPos = new THREE.Vector3(...pos);
    const toTarget = new THREE.Vector3(...target);
    const dist = fromTarget.distanceTo(toTarget);
    const pullback = dist > 0.25 && fromPos.distanceTo(fromTarget) < 1.8 && toPos.distanceTo(toTarget) < 1.8;
    const midTarget = fromTarget.clone().lerp(toTarget, 0.5);
    const midPos = midTarget.clone().add(new THREE.Vector3(0.25, 0.1, 2.25));

    camAnimRef.current = {
      start: performance.now(),
      duration: pullback ? 880 : 620,
      pullback,
      fromPos,
      fromTarget,
      midPos,
      toPos,
      toTarget
    };
  };

  // Trigger fly-to on region change
  useEffect(() => {
    const preset = REGION_CAMERA[activeRegion];
    flyTo(preset.pos, preset.target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeRegion]);

  // Focus gently toward selected organ when zoomed into a region
  useEffect(() => {
    if (!selectedOrgan.pos3d) return;
    if (activeRegion === 'ganzkoerper') return;
    const [x, y, z] = selectedOrgan.pos3d;
    flyTo([x + 0.16, y + 0.06, z + 0.72], [x, y, z]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedOrganId]);

  const setViewAngle = (angle: 'front' | 'back' | 'side') => {
    const preset = REGION_CAMERA[activeRegion];
    const dist = new THREE.Vector3(...preset.pos).distanceTo(new THREE.Vector3(...preset.target));
    const [tx, ty, tz] = preset.target;
    if (angle === 'front') flyTo([tx, ty + 0.06, tz + dist], [tx, ty, tz]);
    if (angle === 'back') flyTo([tx, ty + 0.06, tz - dist], [tx, ty, tz]);
    if (angle === 'side') flyTo([tx + dist, ty + 0.06, tz], [tx, ty, tz]);
  };

  return (
    <section className="map-stage" aria-label="Interaktiver 3D-Ganzkörper-Atlas">
      <div className="map-toolbar">
        <div className="region-pills">
          {REGION_KEYS.map((rk) => (
            <button
              key={rk}
              className={`pill-btn ${activeRegion === rk ? 'active' : ''}`}
              onClick={() => onRegionChange(rk)}
              type="button"
            >
              {REGION_META[rk].name}
            </button>
          ))}
        </div>

        <div className="zoom-controls">
          <button type="button" className="pill-btn" onClick={() => setViewAngle('front')}>Vorne</button>
          <button type="button" className="pill-btn" onClick={() => setViewAngle('side')}>Seite</button>
          <button type="button" className="pill-btn" onClick={() => setViewAngle('back')}>Hinten</button>
          <button
            className="zoom-btn"
            type="button"
            title="3D-Ansicht zurücksetzen"
            onClick={() => {
              onRegionChange('ganzkoerper');
              setSliceAxis('none');
              flyTo(REGION_CAMERA.ganzkoerper.pos, REGION_CAMERA.ganzkoerper.target);
            }}
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* 3D Anatomical Cross-Section Plane Bar */}
      <div className="cutaway-bar">
        <span className="cutaway-label">
          <Scissors size={13} /> 3D-Schnittebene ({sex === 'female' ? 'Frau' : 'Mann'}):
        </span>
        <div className="cutaway-steps">
          {([['none', 'Aus'], ['y', 'Transversal (Y)'], ['x', 'Sagittal (X)'], ['z', 'Frontal (Z)']] as [SliceAxis, string][]).map(([ax, label]) => (
            <button
              key={ax}
              type="button"
              className={`cutaway-step-btn ${sliceAxis === ax ? 'active' : ''}`}
              onClick={() => {
                setSliceAxis(ax);
                setSliceValue(0.15);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        {sliceAxis !== 'none' && (
          <input
            type="range"
            min={-100}
            max={100}
            value={Math.round(sliceValue * 100)}
            onChange={(e) => setSliceValue(Number(e.target.value) / 100)}
            style={{ width: 110, accentColor: '#f59e0b' }}
            aria-label="Schnittposition verschieben"
          />
        )}
      </div>

      <div className="map-canvas-wrap webgl-wrap">
        {webglError ? (
          <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-secondary)' }}>{webglError}</div>
        ) : (
          <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
        )}

        <div className="hint-badge-3d">
          360° drehen (Ziehen/Wischen) · Zoomen (Mausrad/Pinch) · Organ anklicken
        </div>

        {hoveredOrgan && (
          <div className="map-tooltip">
            <span
              className="color-dot"
              style={{
                background:
                  theme === 'dark'
                    ? SYSTEM_MAP[hoveredOrgan.systemId].color
                    : SYSTEM_MAP[hoveredOrgan.systemId].colorLight
              }}
            />
            <strong>{hoveredOrgan.name}</strong>
            <span>{level === 'grundschule' ? hoveredOrgan.everydayName : hoveredOrgan.latinName}</span>
          </div>
        )}
      </div>

      {/* 8-Layer Bar */}
      <div className="layer-bar" role="group" aria-label="Anatomische Schichten">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.73rem', color: 'var(--text-muted)', marginRight: 4 }}>
          <Layers size={14} /> Schichten:
        </span>
        {LAYER_META.map((layer) => {
          const isOn = activeLayers[layer.key];
          return (
            <button
              key={layer.key}
              type="button"
              className={`layer-chip ${isOn ? 'on' : ''}`}
              onClick={() => onToggleLayer(layer.key)}
            >
              <span
                className="color-dot"
                style={{ background: isOn ? layer.color : 'var(--text-muted)', opacity: isOn ? 1 : 0.4 }}
              />
              {layer.label}
              {isOn && <Check size={12} style={{ opacity: 0.7 }} />}
            </button>
          );
        })}
      </div>
    </section>
  );
};

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
