import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Check, Eye, Layers, Loader2, RotateCcw, Scissors } from 'lucide-react';
import { LAYER_META, REGION_META, SYSTEM_MAP } from '../../data/systemsMeta';
import { loadAnatomyGLTF } from '../../three/anatomyModelCache';
import { buildRealisticMaterial, resolveMeshMeta } from '../../three/anatomyMeshMap';
import { makeBrainTextures, makeFatTextures, makeMuscleTextures } from '../../three/tissueMaterials';
import type { BiologicalSex, BodyRegion, KnowledgeLevel, LayerKey, OrganData, ThemeMode } from '../../types/anatomy';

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

/** Metric Y-up camera presets aligned to open-anatomy-3d GLBs (feet y=0, crown y≈1.76 m) */
const REGION_CAMERA: Record<BodyRegion, { pos: [number, number, number]; target: [number, number, number] }> = {
  ganzkoerper: { pos: [0, 0.92, 3.05], target: [0, 0.88, 0] },
  'kopf-hals': { pos: [0.14, 1.60, 0.56], target: [0, 1.56, 0.01] },
  brustkorb: { pos: [0.16, 1.28, 0.72], target: [0, 1.26, 0.02] },
  'bauch-becken': { pos: [0.14, 1.00, 0.78], target: [0, 0.98, 0.02] },
  'arme-haende': { pos: [0.42, 1.12, 1.18], target: [0, 1.08, 0] },
  'beine-fuesse': { pos: [0.22, 0.44, 1.38], target: [0, 0.44, 0] }
};

function buildPeripheralNervesOverlay(
  sex: BiologicalSex,
  clippingPlanes: THREE.Plane[]
): { group: THREE.Group; impulses: { mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; speed: number; offset: number }[] } {
  const g = new THREE.Group();
  const isF = sex === 'female';
  const shX = isF ? 0.175 : 0.195;
  const hipX = isF ? 0.095 : 0.088;
  const nerveMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0x713f12,
    emissiveIntensity: 0.42,
    roughness: 0.32,
    clippingPlanes
  });

  const makeCurve = (pts: [number, number, number][], r: number) => {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 18, r, 6, false), nerveMat));
    return c;
  };

  const mainCurves: THREE.CatmullRomCurve3[] = [];
  [-1, 1].forEach((s) => {
    // Brachial plexus -> median / radial -> hand
    const arm = makeCurve(
      [
        [s * 0.015, 1.44, -0.025],
        [s * shX, 1.36, -0.004],
        [s * (shX + 0.068), 1.12, 0.004],
        [s * (shX + 0.125), 0.88, 0.022],
        [s * (shX + 0.145), 0.78, 0.032]
      ],
      0.0032
    );
    mainCurves.push(arm);
    // Ulnar parallel branch
    makeCurve(
      [
        [s * 0.015, 1.41, -0.025],
        [s * (shX - 0.015), 1.34, -0.022],
        [s * (shX + 0.056), 1.10, -0.018],
        [s * (shX + 0.118), 0.88, 0.012]
      ],
      0.0022
    );
    // Sciatic / Tibial nerve
    const leg = makeCurve(
      [
        [s * 0.014, 0.96, -0.038],
        [s * (hipX * 0.9), 0.82, -0.048],
        [s * hipX, 0.56, -0.036],
        [s * (hipX - 0.006), 0.34, -0.028],
        [s * (hipX - 0.010), 0.06, -0.012]
      ],
      0.0036
    );
    mainCurves.push(leg);
    // Femoral nerve
    makeCurve(
      [
        [s * 0.014, 1.02, -0.030],
        [s * (hipX * 0.78), 0.84, 0.028],
        [s * (hipX - 0.004), 0.52, 0.032]
      ],
      0.0024
    );
    // Fine intercostal ribs wiring
    for (let i = 0; i < 8; i++) {
      const y = 1.36 - i * 0.028;
      const w = 0.092 + Math.sin((i / 7) * Math.PI * 0.85) * 0.048;
      makeCurve(
        [
          [0, y, -0.044],
          [s * w, y - 0.014, 0.004],
          [s * (w * 0.62), y - 0.024, 0.068]
        ],
        0.0014
      );
    }
  });

  const pulseGeo = new THREE.SphereGeometry(0.007, 8, 8);
  const pulseMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, clippingPlanes });
  const impulses = mainCurves.map((curve, idx) => {
    const mesh = new THREE.Mesh(pulseGeo, pulseMat);
    g.add(mesh);
    return { mesh, curve, speed: 0.42 + (idx % 3) * 0.1, offset: idx * 0.25 };
  });

  return { group: g, impulses };
}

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
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [skinOpacity, setSkinOpacity] = useState<number>(0.26); // start translucent so anatomy shines immediately, 100% preset gives natural human!
  const [isolateOrgan, setIsolateOrgan] = useState<boolean>(false);
  const [sliceAxis, setSliceAxis] = useState<SliceAxis>('none');
  const [sliceValue, setSliceValue] = useState<number>(0.1);
  const [hoveredOrgan, setHoveredOrgan] = useState<OrganData | null>(null);

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const modelRootRef = useRef<THREE.Group | null>(null);
  const meshEntriesRef = useRef<
    {
      mesh: THREE.Mesh;
      layer: LayerKey;
      organId: string;
      origOpacity: number;
      origTransparent: boolean;
      origColor: THREE.Color;
    }[]
  >([]);
  const extraNervesRef = useRef<THREE.Group | null>(null);
  const impulseRef = useRef<{ mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; speed: number; offset: number }[]>([]);
  const heartNodesRef = useRef<{ node: THREE.Object3D; baseScale: THREE.Vector3 }[]>([]);
  const clipPlaneRef = useRef<THREE.Plane>(new THREE.Plane(new THREE.Vector3(0, -1, 0), 10));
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

  const onSelectRef = useRef(onSelectOrgan);
  onSelectRef.current = onSelectOrgan;
  const organsRef = useRef(organs);
  organsRef.current = organs;
  const activeLayersRef = useRef(activeLayers);
  activeLayersRef.current = activeLayers;
  const skinOpacityRef = useRef(skinOpacity);
  skinOpacityRef.current = skinOpacity;
  const selectedIdRef = useRef(selectedOrganId);
  selectedIdRef.current = selectedOrganId;
  const isolateRef = useRef(isolateOrgan);
  isolateRef.current = isolateOrgan;

  const selectedOrgan = useMemo(
    () => organs.find((o) => o.id === selectedOrganId) ?? organs[0],
    [organs, selectedOrganId]
  );

  // Unused prop kept for interface compatibility
  void discoveredIds;
  void theme;

  // === Initialize WebGL scene once ===
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setLoadError('WebGL konnte nicht gestartet werden. Bitte nutze die 2D-Tafel.');
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 620);
    renderer.localClippingEnabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      (container.clientWidth || 640) / (container.clientHeight || 620),
      0.03,
      25
    );
    camera.position.set(...REGION_CAMERA.ganzkoerper.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.24;
    controls.maxDistance = 5.2;
    controls.target.set(...REGION_CAMERA.ganzkoerper.target);
    controls.update();
    controls.addEventListener('start', () => {
      camAnimRef.current = null;
    });

    // Medical Studio 3-Point Lighting
    scene.add(new THREE.HemisphereLight(0xfffaf5, 0x1e293b, 1.15));
    const key = new THREE.DirectionalLight(0xfff7ed, 2.3);
    key.position.set(2.2, 3.4, 2.8);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x60a5fa, 1.0);
    rim.position.set(-2.5, 2.0, -2.2);
    scene.add(rim);
    const fill = new THREE.DirectionalLight(0xe2e8f0, 0.95);
    fill.position.set(-2.2, 0.6, 2.4);
    scene.add(fill);

    // Subtle floor ring at feet (y = 0)
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.34, 64),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.25 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.002;
    scene.add(ring);

    const modelRoot = new THREE.Group();
    scene.add(modelRoot);

    sceneRef.current = scene;
    rendererRef.current = renderer;
    cameraRef.current = camera;
    controlsRef.current = controls;
    modelRootRef.current = modelRoot;

    // Raycasting direct hits on real 1M-triangle anatomical meshes
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dx = 0;
    let dy = 0;

    const pickOrgan = (clientX: number, clientY: number): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const candidates = meshEntriesRef.current
        .filter((e) => e.mesh.visible && (e.layer !== 'skin' || skinOpacityRef.current > 0.72))
        .map((e) => e.mesh);
      const hits = raycaster.intersectObjects(candidates, false);
      for (const h of hits) {
        if (clipPlaneRef.current.distanceToPoint(h.point) < -0.005) continue;
        const organId = h.object.userData?.organId as string | undefined;
        if (organId) return organId;
      }
      return null;
    };

    const onDown = (e: PointerEvent) => {
      dx = e.clientX;
      dy = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - dx, e.clientY - dy) > 6) return;
      const id = pickOrgan(e.clientX, e.clientY);
      if (id) onSelectRef.current(id);
    };
    const onMove = (e: PointerEvent) => {
      const id = pickOrgan(e.clientX, e.clientY);
      renderer.domElement.style.cursor = id ? 'pointer' : 'grab';
      setHoveredOrgan(id ? organsRef.current.find((o) => o.id === id) ?? null : null);
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('pointermove', onMove);

    const ro = new ResizeObserver(() => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    });
    ro.observe(container);

    let raf = 0;
    const t0 = performance.now();
    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      const sec = Math.max(0, (now - t0) / 1000);

      // Subtle physiological heartbeat scaling preserving the GLB's quantized baseScale!
      const beatPhase = (sec * 1.18) % 1;
      const beatScale =
        beatPhase < 0.14
          ? 1 + Math.sin((beatPhase / 0.14) * Math.PI) * 0.045
          : beatPhase < 0.28
          ? 1 + Math.sin(((beatPhase - 0.14) / 0.14) * Math.PI) * 0.02
          : 1;
      heartNodesRef.current.forEach((entry) => entry.node.scale.copy(entry.baseScale).multiplyScalar(beatScale));

      // Neural impulse sparks with clamped 0..1 parameter
      if (extraNervesRef.current?.visible) {
        impulseRef.current.forEach((p) => {
          const raw = (sec * p.speed + p.offset) % 1;
          const u = Number.isFinite(raw) ? Math.max(0, Math.min(1, raw < 0 ? raw + 1 : raw)) : 0;
          p.curve.getPointAt(u, p.mesh.position);
        });
      }

      // Smooth 2-stage Zoom-Out -> Pan -> Zoom-In camera transition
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
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('pointermove', onMove);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  // === Load real open-anatomy-3d GLB whenever Sex changes ===
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(null);

    const muscleTex = makeMuscleTextures();
    const brainTex = makeBrainTextures();
    const fatTex = makeFatTextures();

    loadAnatomyGLTF(sex)
      .then((gltf) => {
        if (cancelled) return;
        const root = modelRootRef.current;
        if (!root) return;
        while (root.children.length > 0) root.remove(root.children[0]);

        const clone = gltf.scene.clone(true);
        const entries: typeof meshEntriesRef.current = [];
        const heartNodes: { node: THREE.Object3D; baseScale: THREE.Vector3 }[] = [];

        clone.traverse((node) => {
          if (!(node instanceof THREE.Mesh)) return;
          // Resolve anatomical identity from node name or parent chain
          let metaKey = node.name;
          let p: THREE.Object3D | null = node.parent;
          let parentGroupName = '';
          while (p && p !== clone) {
            if (!parentGroupName && ['skin', 'muscles', 'skeleton', 'organs', 'vessels', 'nerves', 'joints'].includes(p.name)) {
              parentGroupName = p.name;
            }
            if (metaKey.startsWith('Mesh') || metaKey === '' || metaKey.includes('Object_')) {
              metaKey = p.name;
            }
            p = p.parent;
          }
          const meta = resolveMeshMeta(metaKey, parentGroupName) ?? resolveMeshMeta(node.parent?.name ?? '', parentGroupName);
          if (!meta || parentGroupName === 'joints') {
            node.visible = false;
            return;
          }

          const mat = buildRealisticMaterial(meta, [clipPlaneRef.current], muscleTex, brainTex, fatTex);
          node.material = mat;
          node.userData.organId = meta.organId;
          node.userData.layer = meta.layer;
          node.userData.meshKey = metaKey;

          if (metaKey === 'heart') heartNodes.push({ node, baseScale: node.scale.clone() });

          entries.push({
            mesh: node,
            layer: meta.layer,
            organId: meta.organId,
            origOpacity: meta.layer === 'skin' ? skinOpacityRef.current : mat.opacity,
            origTransparent: mat.transparent,
            origColor: mat.color.clone()
          });
        });

        // Add subtle golden fat shell inside skin mesh for subcutaneous fat toggle
        const skinEntry = entries.find((e) => e.layer === 'skin');
        if (skinEntry) {
          const fatClone = skinEntry.mesh.clone();
          const fatMat = buildRealisticMaterial(
            { layer: 'fat', organId: 'haut', color: '#f5b642', roughness: 0.68 },
            [clipPlaneRef.current],
            undefined,
            undefined,
            fatTex
          );
          fatClone.material = fatMat;
          fatClone.scale.multiplyScalar(0.986);
          fatClone.userData.layer = 'fat';
          fatClone.userData.organId = 'haut';
          clone.add(fatClone);
          entries.push({
            mesh: fatClone,
            layer: 'fat',
            organId: 'haut',
            origOpacity: 0.52,
            origTransparent: true,
            origColor: fatMat.color.clone()
          });
        }

        // Enriched ultra-fine peripheral nerves overlay
        const extra = buildPeripheralNervesOverlay(sex, [clipPlaneRef.current]);
        clone.add(extra.group);
        extraNervesRef.current = extra.group;
        impulseRef.current = extra.impulses;

        root.add(clone);
        meshEntriesRef.current = entries;
        heartNodesRef.current = heartNodes;
        applyVisualState();
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError('3D-Modell konnte nicht geladen werden.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
      muscleTex.map.dispose();
      muscleTex.bumpMap.dispose();
      brainTex.map.dispose();
      brainTex.bumpMap.dispose();
      fatTex.map.dispose();
      fatTex.bumpMap.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sex]);

  // === Apply Layer Visibility, Skin Opacity, Highlight & Isolate Mode ===
  const applyVisualState = () => {
    const layers = activeLayersRef.current;
    const selId = selectedIdRef.current;
    const solo = isolateRef.current;
    const skinAlpha = skinOpacityRef.current;

    if (extraNervesRef.current) {
      const hiddenUnderNaturalSkin = layers.skin && skinAlpha >= 0.96 && sliceAxis === 'none';
      extraNervesRef.current.visible = layers.nerves && !solo && !hiddenUnderNaturalSkin;
    }

    meshEntriesRef.current.forEach((entry) => {
      const { mesh, layer, organId, origOpacity, origTransparent, origColor } = entry;
      const mat = mesh.material as THREE.MeshPhysicalMaterial;

      const isSelected = organId === selId;
      const layerOn = layers[layer];

      if (solo) {
        mesh.visible = layer !== 'skin' && layer !== 'fat';
        if (isSelected) {
          mesh.visible = true;
          mat.transparent = false;
          mat.opacity = 1;
          mat.depthWrite = true;
          mat.color.copy(origColor);
          mat.emissive.setHex(0x281e04);
          mat.emissiveIntensity = 0.25;
        } else {
          mat.transparent = true;
          mat.opacity = 0.07;
          mat.depthWrite = false;
          mat.color.setHex(0x94a3b8);
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
        }
        return;
      }

      // Keep natural opaque skin clean (zero muscle/nerve poke-through) unless slicing
      if (layer === 'skin') {
        mesh.visible = layerOn && skinAlpha > 0.02;
        mat.transparent = skinAlpha < 0.99;
        mat.opacity = skinAlpha;
        mat.depthWrite = skinAlpha >= 0.96;
        mat.polygonOffset = true;
        mat.polygonOffsetFactor = -1;
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
        return;
      }

      if (layers.skin && skinAlpha >= 0.96 && sliceAxis === 'none') {
        mesh.visible = false;
        return;
      }

      mesh.visible = layerOn || (isSelected && layer !== 'fat');
      mat.transparent = origTransparent;
      mat.opacity = origOpacity;
      mat.depthWrite = !origTransparent;
      mat.color.copy(origColor);
      if (isSelected) {
        mat.emissive.setHex(0x4a3405);
        mat.emissiveIntensity = 0.36;
      } else if (layer === 'nerves') {
        mat.emissive.setHex(0x713f12);
        mat.emissiveIntensity = 0.35;
      } else {
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
      }
    });
  };

  useEffect(() => {
    applyVisualState();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLayers, skinOpacity, selectedOrganId, isolateOrgan, sliceAxis]);

  // === Sync 3D Anatomical Clipping Plane ===
  useEffect(() => {
    const plane = clipPlaneRef.current;
    if (sliceAxis === 'none') {
      plane.set(new THREE.Vector3(0, -1, 0), 10);
      return;
    }
    if (sliceAxis === 'y') plane.set(new THREE.Vector3(0, -1, 0), (sliceValue * 0.5 + 0.5) * 1.78);
    if (sliceAxis === 'x') plane.set(new THREE.Vector3(-1, 0, 0), sliceValue * 0.34);
    if (sliceAxis === 'z') plane.set(new THREE.Vector3(0, 0, -1), sliceValue * 0.16);
  }, [sliceAxis, sliceValue]);

  // === Cinematic 3D Fly-To Camera Helper ===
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
    const midPos = midTarget.clone().add(new THREE.Vector3(0.22, 0.08, 2.25));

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

  useEffect(() => {
    const preset = REGION_CAMERA[activeRegion];
    flyTo(preset.pos, preset.target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeRegion]);

  // Fly directly to the real 3D bounding box of the selected organ meshes
  useEffect(() => {
    if (activeRegion === 'ganzkoerper') return;
    const matching = meshEntriesRef.current.filter((e) => e.organId === selectedOrganId && e.layer !== 'fat');
    if (matching.length === 0) return;
    const box = new THREE.Box3();
    matching.forEach((e) => box.expandByObject(e.mesh));
    if (box.isEmpty()) return;
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const radius = Math.max(0.18, Math.min(0.62, size.length() * 1.15));
    flyTo([center.x + radius * 0.24, center.y + radius * 0.08, center.z + radius * 2.15], [center.x, center.y, center.z]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedOrganId]);

  const setViewAngle = (angle: 'front' | 'back' | 'side') => {
    const preset = REGION_CAMERA[activeRegion];
    const dist = new THREE.Vector3(...preset.pos).distanceTo(new THREE.Vector3(...preset.target));
    const [tx, ty, tz] = preset.target;
    if (angle === 'front') flyTo([tx, ty + 0.04, tz + dist], [tx, ty, tz]);
    if (angle === 'back') flyTo([tx, ty + 0.04, tz - dist], [tx, ty, tz]);
    if (angle === 'side') flyTo([tx + dist, ty + 0.04, tz], [tx, ty, tz]);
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
            className={`pill-btn ${isolateOrgan ? 'active' : ''}`}
            type="button"
            onClick={() => setIsolateOrgan((v) => !v)}
            title="Ausgewähltes Organ isoliert im 3D-Körper zeigen"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            <Eye size={13} /> {isolateOrgan ? 'Alle' : 'Isolieren'}
          </button>
          <button
            className="zoom-btn"
            type="button"
            title="3D-Ansicht zurücksetzen"
            onClick={() => {
              onRegionChange('ganzkoerper');
              setSliceAxis('none');
              setIsolateOrgan(false);
              flyTo(REGION_CAMERA.ganzkoerper.pos, REGION_CAMERA.ganzkoerper.target);
            }}
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Dissection Bar: Natural Skin Opacity + Real 3D Slicing Plane */}
      <div className="cutaway-bar" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span className="cutaway-label">Haut:</span>
          <button type="button" className={`cutaway-step-btn ${skinOpacity >= 0.95 ? 'active' : ''}`} onClick={() => setSkinOpacity(1)}>Natürlich</button>
          <button type="button" className={`cutaway-step-btn ${skinOpacity > 0.05 && skinOpacity < 0.95 ? 'active' : ''}`} onClick={() => setSkinOpacity(0.26)}>Transp.</button>
          <button type="button" className={`cutaway-step-btn ${skinOpacity <= 0.05 ? 'active' : ''}`} onClick={() => setSkinOpacity(0)}>Aus</button>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(skinOpacity * 100)}
            onChange={(e) => setSkinOpacity(Number(e.target.value) / 100)}
            style={{ width: 70, accentColor: '#e5b899' }}
            aria-label="Haut-Deckkraft"
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span className="cutaway-label">
            <Scissors size={12} /> Schnitt:
          </span>
          {([['none', 'Aus'], ['y', 'Y'], ['x', 'X'], ['z', 'Z']] as [SliceAxis, string][]).map(([ax, label]) => (
            <button
              key={ax}
              type="button"
              className={`cutaway-step-btn ${sliceAxis === ax ? 'active' : ''}`}
              onClick={() => {
                setSliceAxis(ax);
                setSliceValue(ax === 'y' ? 0.35 : 0.0);
              }}
            >
              {label}
            </button>
          ))}
          {sliceAxis !== 'none' && (
            <input
              type="range"
              min={-100}
              max={100}
              value={Math.round(sliceValue * 100)}
              onChange={(e) => setSliceValue(Number(e.target.value) / 100)}
              style={{ width: 84, accentColor: '#f59e0b' }}
              aria-label="Schnittposition"
            />
          )}
        </div>
      </div>

      <div className="map-canvas-wrap webgl-wrap">
        <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

        {loading && (
          <div className="model-loading-overlay">
            <Loader2 size={24} className="spin-icon" />
            <span>Lade hochauflösendes 3D-Anatomiemodell ({sex === 'female' ? 'Frau' : 'Mann'})…</span>
          </div>
        )}

        {loadError && (
          <div className="model-loading-overlay">
            <span>{loadError}</span>
          </div>
        )}

        <div className="hint-badge-3d">
          BodyParts3D © DBCLS · HuBMAP · MakeHuman / open-anatomy-3d (CC BY 4.0) · {selectedOrgan.name}
        </div>

        {hoveredOrgan && (
          <div className="map-tooltip" style={{ bottom: 42 }}>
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
