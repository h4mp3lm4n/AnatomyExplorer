import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Camera, Check, Eye, Layers, Loader2, RotateCcw, ScanEye, Scissors, X } from 'lucide-react';
import { LAYER_META, REGION_META, SYSTEM_MAP } from '../../data/systemsMeta';
import { loadAnatomyGLTF } from '../../three/anatomyModelCache';
import {
  buildRealisticMaterial,
  doesMeshMatchOrgan,
  getPrimaryLayerForOrgan,
  hasValidUVs,
  resolveMeshMeta
} from '../../three/anatomyMeshMap';
import {
  createLifelikeSkinMaterial,
  extractFacialLandmarks
} from '../../three/skinAndEyeShaders';
import { makeBrainTextures, makeFatTextures, makeMuscleTextures } from '../../three/tissueMaterials';
import { buildAnatomicalAugmentsFromGLB } from './builders/buildAnatomicalAugments';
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
type ViewAngle = 'front' | 'side' | 'back';
type ActivePopover = 'none' | 'view' | 'layers';

interface SceneMeshEntry {
  mesh: THREE.Mesh;
  meshKey: string;
  layer: LayerKey;
  organId: string;
  origOpacity: number;
  origTransparent: boolean;
  origColor: THREE.Color;
}

const REGION_KEYS: BodyRegion[] = [
  'ganzkoerper',
  'kopf-hals',
  'brustkorb',
  'bauch-becken',
  'arme-haende',
  'beine-fuesse'
];

/** Metric Y-up camera presets aligned to open-anatomy-3d GLBs (feet y=0, crown y≈1.62..1.72 m) */
const REGION_CAMERA: Record<BodyRegion, { pos: [number, number, number]; target: [number, number, number] }> = {
  ganzkoerper: { pos: [0, 0.90, 2.95], target: [0, 0.86, 0] },
  'kopf-hals': { pos: [0.12, 1.56, 0.52], target: [0, 1.54, 0.01] },
  brustkorb: { pos: [0.15, 1.26, 0.70], target: [0, 1.24, 0.02] },
  'bauch-becken': { pos: [0.14, 0.98, 0.76], target: [0, 0.96, 0.02] },
  'arme-haende': { pos: [0.42, 1.10, 1.16], target: [0, 1.06, 0] },
  'beine-fuesse': { pos: [0.22, 0.44, 1.36], target: [0, 0.44, 0] }
};

const POSTERIOR_ORGANS = new Set<string>(['nieren', 'nebennieren', 'wirbelsaeule', 'rueckenmark']);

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
  const overlayRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  // Controls how strongly the REST of the body stays visible in X-Ray/Focus mode (5%..100%, default 16%)
  const [xrayRestOpacity, setXrayRestOpacity] = useState<number>(0.16);
  const [isolateOrgan, setIsolateOrgan] = useState<boolean>(false);
  const [smartFocus, setSmartFocus] = useState<boolean>(true);
  const [focusActive, setFocusActive] = useState<boolean>(false);
  const [openPopover, setOpenPopover] = useState<ActivePopover>('none');
  const [viewAngle, setViewAngleState] = useState<ViewAngle>('front');
  const [sliceAxis, setSliceAxis] = useState<SliceAxis>('none');
  const [sliceValue, setSliceValue] = useState<number>(0.1);
  const [hoveredOrgan, setHoveredOrgan] = useState<OrganData | null>(null);

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const modelRootRef = useRef<THREE.Group | null>(null);
  const meshEntriesRef = useRef<SceneMeshEntry[]>([]);
  const extraNervesRef = useRef<THREE.Group | null>(null);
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
  const onToggleLayerRef = useRef(onToggleLayer);
  onToggleLayerRef.current = onToggleLayer;
  const organsRef = useRef(organs);
  organsRef.current = organs;
  const activeLayersRef = useRef(activeLayers);
  activeLayersRef.current = activeLayers;
  const xrayRestOpacityRef = useRef(xrayRestOpacity);
  xrayRestOpacityRef.current = xrayRestOpacity;
  const selectedIdRef = useRef(selectedOrganId);
  selectedIdRef.current = selectedOrganId;
  const isolateRef = useRef(isolateOrgan);
  isolateRef.current = isolateOrgan;
  const smartFocusRef = useRef(smartFocus);
  smartFocusRef.current = smartFocus;
  const focusActiveRef = useRef(focusActive);
  focusActiveRef.current = focusActive;
  const prevSelectedIdRef = useRef<string>(selectedOrganId);
  const lastOrganSelectTimeRef = useRef<number>(0);
  const pendingFlyOrganRef = useRef<string | null>(null);

  const selectedOrgan = useMemo(
    () => organs.find((o) => o.id === selectedOrganId) ?? organs[0],
    [organs, selectedOrganId]
  );

  const activeLayerCount = useMemo(
    () => LAYER_META.filter((l) => activeLayers[l.key]).length,
    [activeLayers]
  );

  void discoveredIds;

  // Close floating icon popovers on outside click or Escape
  useEffect(() => {
    if (openPopover === 'none') return;
    const onPointerDown = (e: PointerEvent) => {
      if (overlayRef.current && !overlayRef.current.contains(e.target as Node)) {
        setOpenPopover('none');
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPopover('none');
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openPopover]);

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
    renderer.toneMappingExposure = 1.08;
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
    controls.minDistance = 0.22;
    controls.maxDistance = 5.2;
    controls.target.set(...REGION_CAMERA.ganzkoerper.target);
    controls.update();
    controls.addEventListener('start', () => {
      camAnimRef.current = null;
      setOpenPopover('none');
    });

    // Natural Human Portrait Studio 3-Point Lighting
    scene.add(new THREE.HemisphereLight(0xfff6ec, 0x2d3544, 1.15));
    const key = new THREE.DirectionalLight(0xfff3e4, 2.15);
    key.position.set(1.9, 3.1, 2.9);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xdce8fa, 0.95);
    fill.position.set(-2.3, 1.2, 2.2);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffedd5, 0.85);
    rim.position.set(-1.6, 2.4, -2.5);
    scene.add(rim);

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
        .filter((e) => {
          if (!e.mesh.visible) return false;
          const mat = e.mesh.material as THREE.MeshPhysicalMaterial;
          if (mat.transparent && mat.opacity < 0.26) return false;
          return true;
        })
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

      // Subtle physiological heartbeat scaling preserving quantized baseScale
      const beatPhase = (sec * 1.18) % 1;
      const beatScale =
        beatPhase < 0.14
          ? 1 + Math.sin((beatPhase / 0.14) * Math.PI) * 0.045
          : beatPhase < 0.28
          ? 1 + Math.sin(((beatPhase - 0.14) / 0.14) * Math.PI) * 0.02
          : 1;
      heartNodesRef.current.forEach((entry) => entry.node.scale.copy(entry.baseScale).multiplyScalar(beatScale));

      // Gentle highlight breathing pulse on selected organ meshes
      const selId = selectedIdRef.current;
      const pulseGlow = 0.44 + Math.sin(sec * 3.4) * 0.12;
      meshEntriesRef.current.forEach((entry) => {
        if (!entry.mesh.visible || entry.layer === 'skin') return;
        if (doesMeshMatchOrgan(entry.meshKey, selId, entry.organId)) {
          const mat = entry.mesh.material as THREE.MeshPhysicalMaterial;
          mat.emissiveIntensity = pulseGlow;
        }
      });

      // Smooth 2-stage Zoom-Out -> Pan -> Zoom-In camera transition
      const anim = camAnimRef.current;
      if (anim) {
        const t = Math.max(0, Math.min(1, (now - anim.start) / anim.duration));
        const ease = easeInOut(t);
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

  // === Load real open-anatomy-3d GLB + Wave-5 real medical 3D scan augmentations whenever Sex changes ===
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(null);

    const muscleTex = makeMuscleTextures();
    const brainTex = makeBrainTextures();
    const fatTex = makeFatTextures();

    loadAnatomyGLTF(sex)
      .then(async (gltf) => {
        if (cancelled) return;
        const root = modelRootRef.current;
        if (!root) return;
        while (root.children.length > 0) root.remove(root.children[0]);

        const clone = gltf.scene.clone(true);
        const entries: SceneMeshEntry[] = [];
        const heartNodes: { node: THREE.Object3D; baseScale: THREE.Vector3 }[] = [];

        // Base GLB nodes cleanly replaced by Wave-5 high-precision medical scans
        const REPLACED_BASE_NODES = new Set<string>(
          sex === 'female'
            ? [
                'larynx',
                'pharynx',
                'spinal_cord',
                'eye_l',
                'eye_r',
                'mandible',
                'teeth',
                'quadriceps_l',
                'quadriceps_r',
                'gluteal_l',
                'gluteal_r'
              ]
            : ['larynx', 'pharynx', 'spinal_cord', 'eye_l', 'eye_r', 'mandible', 'teeth']
        );

        // Pre-tag meshKey on base nodes before extractFacialLandmarks
        clone.traverse((node) => {
          if (!(node instanceof THREE.Mesh)) return;
          let metaKey = node.name;
          let p: THREE.Object3D | null = node.parent;
          while (p && p !== clone) {
            if (metaKey.startsWith('Mesh') || metaKey === '' || metaKey.includes('Object_')) {
              metaKey = p.name;
            }
            p = p.parent;
          }
          node.userData.meshKey = metaKey;
        });

        const facialLandmarks = extractFacialLandmarks(clone);

        clone.traverse((node) => {
          if (!(node instanceof THREE.Mesh)) return;
          const metaKey = (node.userData.meshKey as string) || node.name;
          let p: THREE.Object3D | null = node.parent;
          let parentGroupName = '';
          while (p && p !== clone) {
            if (
              !parentGroupName &&
              ['skin', 'muscles', 'skeleton', 'organs', 'vessels', 'nerves', 'joints'].includes(p.name)
            ) {
              parentGroupName = p.name;
            }
            p = p.parent;
          }
          const meta =
            resolveMeshMeta(metaKey, parentGroupName) ??
            resolveMeshMeta(node.parent?.name ?? '', parentGroupName);
          if (!meta || parentGroupName === 'joints' || REPLACED_BASE_NODES.has(metaKey)) {
            node.visible = false;
            return;
          }

          const mat =
            meta.layer === 'skin'
              ? createLifelikeSkinMaterial(facialLandmarks, [clipPlaneRef.current])
              : buildRealisticMaterial(
                  meta,
                  [clipPlaneRef.current],
                  muscleTex,
                  brainTex,
                  fatTex,
                  hasValidUVs(node.geometry)
                );

          node.material = mat;
          node.userData.organId = meta.organId;
          node.userData.layer = meta.layer;
          node.userData.meshKey = metaKey;

          if (metaKey === 'heart') heartNodes.push({ node, baseScale: node.scale.clone() });

          entries.push({
            mesh: node,
            meshKey: metaKey,
            layer: meta.layer,
            organId: meta.organId,
            origOpacity: mat.opacity,
            origTransparent: mat.transparent,
            origColor: mat.color.clone()
          });
        });

        // Subtle golden subcutaneous fat shell inside harmonized skin mesh
        const skinEntry = entries.find((e) => e.layer === 'skin');
        if (skinEntry) {
          const fatClone = skinEntry.mesh.clone();
          const fatMat = buildRealisticMaterial(
            { layer: 'fat', organId: 'haut', color: '#e8ae46', roughness: 0.62, sheen: 0.36, sheenColor: '#fef08a' },
            [clipPlaneRef.current],
            undefined,
            undefined,
            fatTex,
            hasValidUVs(fatClone.geometry)
          );
          fatClone.material = fatMat;
          fatClone.scale.multiplyScalar(0.986);
          fatClone.userData.layer = 'fat';
          fatClone.userData.organId = 'haut';
          fatClone.userData.meshKey = 'subcutaneous_fat';
          clone.add(fatClone);
          entries.push({
            mesh: fatClone,
            meshKey: 'subcutaneous_fat',
            layer: 'fat',
            organId: 'haut',
            origOpacity: 0.50,
            origTransparent: true,
            origColor: fatMat.color.clone()
          });
        }

        // Load and register ALL real medical 3D scan augmentations (Wave 5)
        const augments = await buildAnatomicalAugmentsFromGLB(clone, sex, facialLandmarks, [clipPlaneRef.current]);
        if (cancelled) return;
        clone.add(augments.group);
        entries.push(...augments.entries);
        extraNervesRef.current = augments.nerveGroup;

        root.add(clone);
        meshEntriesRef.current = entries;
        heartNodesRef.current = heartNodes;
        applyVisualState();

        const targetFlyId = pendingFlyOrganRef.current ?? (focusActiveRef.current ? selectedIdRef.current : null);
        if (targetFlyId) {
          pendingFlyOrganRef.current = null;
          flyToSelectedOrgan(targetFlyId);
        }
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

  // === Apply 9-Layer Visibility, Highlight, Isolate & Whole-Body X-Ray Transparency ===
  const applyVisualState = () => {
    const layers = activeLayersRef.current;
    const selId = selectedIdRef.current;
    const solo = isolateRef.current;
    const restAlpha = xrayRestOpacityRef.current;
    const xrayFocus = smartFocusRef.current && focusActiveRef.current && !solo && selId !== 'haut';
    const selPrimaryLayer = getPrimaryLayerForOrgan(selId);

    // When skin is toggled ON in normal non-X-Ray overview (without slicing), show crisp natural surface + eyes!
    // Wait: if user turns Haut ON with other layers, skin renders softly translucent at restAlpha when Röntgen is on,
    // or clean lifelike natural human surface (100% opaque) when Haut is ON and Röntgen is off!
    const naturalSkinCovering =
      layers.skin && !xrayFocus && !solo && sliceAxis === 'none' && (selId === 'haut' || restAlpha >= 0.96);

    if (extraNervesRef.current) {
      const nerveNeeded = layers.nerves || selId === 'rueckenmark' || selId === 'periphere-nerven';
      extraNervesRef.current.visible = nerveNeeded && !naturalSkinCovering;
    }

    meshEntriesRef.current.forEach((entry) => {
      const { mesh, meshKey, layer, organId, origOpacity, origTransparent, origColor } = entry;
      const mat = mesh.material as THREE.MeshPhysicalMaterial;

      const isSelected = doesMeshMatchOrgan(meshKey, selId, organId);
      const layerOn = Boolean(layers[layer]);

      // === Mode 1: Strict Isolate Mode ===
      if (solo) {
        if (isSelected) {
          mesh.visible = true;
          const keepTranslucent = meshKey.startsWith('lung_parenchyma_');
          mat.transparent = keepTranslucent;
          mat.opacity = keepTranslucent ? 0.92 : 1;
          mat.depthWrite = true;
          mat.color.copy(origColor);
          mat.emissive.setHex(layer === 'skin' ? 0x35220a : 0x523904);
          mat.emissiveIntensity = layer === 'skin' ? 0.20 : 0.45;
          mesh.renderOrder = 2;
        } else {
          mesh.visible = layer !== 'skin' && layer !== 'fat' && layerOn;
          mat.transparent = true;
          mat.opacity = Math.min(0.08, restAlpha * 0.4);
          mat.depthWrite = false;
          mat.color.setHex(0x94a3b8);
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
          mesh.renderOrder = 0;
        }
        return;
      }

      // === Skin Layer (clean normal toggle! Opaque lifelike surface when Haut is selected or no inner focus,
      //     or driven smoothly by `xrayRestOpacity` when inspecting inner anatomy!) ===
      if (layer === 'skin') {
        if (!layerOn) {
          mesh.visible = false;
          return;
        }
        const alpha =
          selId === 'haut'
            ? 1.0
            : xrayFocus
              ? Math.min(0.75, restAlpha * 0.72)
              : Math.max(0.16, restAlpha);
        mesh.visible = alpha > 0.02;
        mat.transparent = alpha < 0.99;
        mat.opacity = alpha;
        mat.depthWrite = alpha >= 0.96;
        mat.polygonOffset = true;
        mat.polygonOffsetFactor = -1;
        mat.color.copy(origColor);
        mat.emissive.setHex(selId === 'haut' ? 0x261706 : 0x000000);
        mat.emissiveIntensity = selId === 'haut' ? 0.08 : 0;
        mesh.renderOrder = 0;
        return;
      }

      // Keep symmetric eyeballs visible even when viewing opaque natural human skin!
      const isEyeball = meshKey === 'eyeball_l' || meshKey === 'eyeball_r';
      if (naturalSkinCovering && !isEyeball) {
        mesh.visible = false;
        return;
      }

      // === Selected Organ Meshes: ALWAYS visible, crisp, brightly highlighted ===
      if (isSelected) {
        mesh.visible = true;
        const keepPleuraHint = meshKey.startsWith('lung_parenchyma_');
        mat.transparent = keepPleuraHint;
        mat.opacity = keepPleuraHint ? 0.92 : 1.0;
        mat.depthWrite = true;
        mat.color.copy(origColor);
        mat.emissive.setHex(isEyeball ? 0x201500 : 0x614206);
        mat.emissiveIntensity = isEyeball ? 0.14 : 0.48;
        mesh.renderOrder = 3;
        return;
      }

      // === Mode 2: Whole-Body Smart X-Ray Focus (controlled smoothly by `xrayRestOpacity` 5%..100%!) ===
      if (xrayFocus) {
        if (!layerOn || layer === 'fat') {
          mesh.visible = false;
          return;
        }

        // Scale non-selected rest-body visibility smoothly from user's `xrayRestOpacity` slider!
        let factor = 1.0;
        if (selPrimaryLayer === 'musclesOuter' || selPrimaryLayer === 'musclesDeep') {
          factor = layer === 'skeleton' ? 1.45 : 0.95;
        } else if (selPrimaryLayer === 'skeleton') {
          if (layer === 'musclesOuter' || layer === 'musclesDeep') factor = 0.65;
          else if (layer === 'skeleton') factor = 1.65;
          else factor = 0.80;
        } else if (selPrimaryLayer === 'vessels' || selPrimaryLayer === 'nerves') {
          if (layer === 'musclesOuter' || layer === 'musclesDeep') factor = 0.55;
          else if (layer === 'skeleton') factor = 1.25;
          else factor = 0.90;
        } else {
          if (layer === 'musclesOuter' || layer === 'musclesDeep') factor = 0.60;
          else if (layer === 'skeleton') factor = 1.15;
          else if (layer === 'organs' && selId === 'lunge' && (meshKey === 'trachea' || meshKey === 'bronchi')) {
            factor = 2.4;
          } else {
            factor = 1.05;
          }
        }

        const ghostOpacity = Math.max(0.03, Math.min(1.0, restAlpha * factor));
        mesh.visible = true;
        mat.transparent = ghostOpacity < 0.98;
        mat.opacity = ghostOpacity;
        mat.depthWrite = ghostOpacity >= 0.95;
        mat.color.copy(origColor);
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
        mesh.renderOrder = ghostOpacity >= 0.95 ? 1 : 0;
        return;
      }

      // === Mode 3: Standard Full-Body View ===
      mesh.visible = layerOn || (naturalSkinCovering && isEyeball);
      mat.transparent = origTransparent;
      mat.opacity = origOpacity;
      mat.depthWrite = !origTransparent || origOpacity >= 0.88;
      mat.color.copy(origColor);
      mesh.renderOrder = origTransparent ? 1 : 0;

      if (layer === 'nerves') {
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
  }, [activeLayers, xrayRestOpacity, selectedOrganId, isolateOrgan, smartFocus, focusActive, sliceAxis]);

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
      duration: pullback ? 840 : 580,
      pullback,
      fromPos,
      fromTarget,
      midPos,
      toPos,
      toTarget
    };
  };

  const flyToSelectedOrgan = (organId: string) => {
    const matching = meshEntriesRef.current.filter(
      (e) => doesMeshMatchOrgan(e.meshKey, organId, e.organId) && e.layer !== 'fat'
    );
    if (matching.length === 0) return false;

    const box = new THREE.Box3();
    matching.forEach((e) => box.expandByObject(e.mesh));
    if (box.isEmpty()) return false;

    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const radius = Math.max(0.18, Math.min(0.88, size.length() * 1.05));
    const isPosterior = POSTERIOR_ORGANS.has(organId);
    const zSign = isPosterior ? -1 : 1;

    flyTo(
      [center.x + radius * 0.28, center.y + radius * 0.10, center.z + zSign * radius * 2.05],
      [center.x, center.y, center.z]
    );
    return true;
  };

  useEffect(() => {
    if (prevSelectedIdRef.current === selectedOrganId) return;
    prevSelectedIdRef.current = selectedOrganId;
    lastOrganSelectTimeRef.current = performance.now();

    const requiredLayer = getPrimaryLayerForOrgan(selectedOrganId);
    if (!activeLayersRef.current[requiredLayer]) {
      onToggleLayerRef.current(requiredLayer);
    }

    setFocusActive(selectedOrganId !== 'haut');

    const flew = flyToSelectedOrgan(selectedOrganId);
    pendingFlyOrganRef.current = flew ? null : selectedOrganId;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedOrganId]);

  useEffect(() => {
    if (performance.now() - lastOrganSelectTimeRef.current < 120) return;
    const preset = REGION_CAMERA[activeRegion];
    if (activeRegion === 'ganzkoerper') {
      setFocusActive(false);
    }
    flyTo(preset.pos, preset.target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeRegion]);

  const setViewAngle = (angle: ViewAngle) => {
    setViewAngleState(angle);
    const ctrl = controlsRef.current;
    const cam = cameraRef.current;
    if (ctrl && cam) {
      const target = ctrl.target.clone();
      const dist = Math.max(0.42, cam.position.distanceTo(target));
      if (angle === 'front') flyTo([target.x, target.y + 0.04, target.z + dist], [target.x, target.y, target.z]);
      if (angle === 'back') flyTo([target.x, target.y + 0.04, target.z - dist], [target.x, target.y, target.z]);
      if (angle === 'side') flyTo([target.x + dist, target.y + 0.04, target.z], [target.x, target.y, target.z]);
      return;
    }
    const preset = REGION_CAMERA[activeRegion];
    const dist = new THREE.Vector3(...preset.pos).distanceTo(new THREE.Vector3(...preset.target));
    const [tx, ty, tz] = preset.target;
    if (angle === 'front') flyTo([tx, ty + 0.04, tz + dist], [tx, ty, tz]);
    if (angle === 'back') flyTo([tx, ty + 0.04, tz - dist], [tx, ty, tz]);
    if (angle === 'side') flyTo([tx + dist, ty + 0.04, tz], [tx, ty, tz]);
  };

  const resetView = () => {
    setViewAngleState('front');
    onRegionChange('ganzkoerper');
    setSliceAxis('none');
    setIsolateOrgan(false);
    setFocusActive(false);
    setOpenPopover('none');
    flyTo(REGION_CAMERA.ganzkoerper.pos, REGION_CAMERA.ganzkoerper.target);
  };

  const isXrayActive = smartFocus && focusActive && !isolateOrgan && selectedOrganId !== 'haut';

  return (
    <section className="map-stage" aria-label="Interaktiver 3D-Ganzkörper-Atlas">
      {/* Full-Bleed 3D Viewport with Translucent Floating Glass Overlay Icon Controls */}
      <div className="map-canvas-wrap webgl-wrap" style={{ padding: 0 }}>
        <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

        {/* Floating Glass Overlay Top Bar (Camera / Röntgen / Isolieren / Layers) */}
        <div className="canvas-overlay-top" ref={overlayRef}>
          {/* Top-Left: Camera & View Popover Trigger */}
          <div className="canvas-overlay-cluster">
            <button
              type="button"
              className={`canvas-icon-btn ${openPopover === 'view' ? 'active' : ''}`}
              aria-expanded={openPopover === 'view'}
              aria-label="Ansicht und Region wählen"
              title="Region & Kameraperspektive"
              onClick={() => setOpenPopover((p) => (p === 'view' ? 'none' : 'view'))}
            >
              <Camera size={15} />
              <span>{REGION_META[activeRegion].name}</span>
            </button>
          </div>

          {/* Top-Right: Röntgen, Isolieren, Schichten & Schnitt */}
          <div className="canvas-overlay-cluster">
            <button
              type="button"
              className={`canvas-icon-btn ${isXrayActive ? 'active' : ''}`}
              aria-label="Röntgen-Fokus umschalten"
              title="Röntgen-Fokus (Restkörper halbtransparent)"
              onClick={() => {
                if (isXrayActive) {
                  setSmartFocus(false);
                  setFocusActive(false);
                } else {
                  setIsolateOrgan(false);
                  setSmartFocus(true);
                  setFocusActive(true);
                }
              }}
            >
              <ScanEye size={15} />
              <span>Röntgen</span>
            </button>

            <button
              type="button"
              className={`canvas-icon-btn icon-square ${isolateOrgan ? 'active' : ''}`}
              aria-label={isolateOrgan ? 'Alle Organe zeigen' : 'Organ isolieren'}
              title={isolateOrgan ? 'Alle Organe zeigen' : 'Ausgewähltes Organ isolieren'}
              onClick={() => setIsolateOrgan((v) => !v)}
            >
              <Eye size={15} />
            </button>

            <button
              type="button"
              className={`canvas-icon-btn ${openPopover === 'layers' || sliceAxis !== 'none' ? 'active' : ''}`}
              aria-expanded={openPopover === 'layers'}
              aria-label="Körperschichten, Röntgen-Transparenz und 3D-Schnitt öffnen"
              title="Schichten, Transparenz & 3D-Schnitt"
              onClick={() => setOpenPopover((p) => (p === 'layers' ? 'none' : 'layers'))}
            >
              <Layers size={15} />
              <span>{activeLayerCount}/9</span>
            </button>
          </div>

          {/* Floating Popover 1: Ansicht (Region + Perspektive + Reset) */}
          {openPopover === 'view' && (
            <div className="canvas-popover left" role="dialog" aria-label="Region und Perspektive">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                <span className="stage-popover-title" style={{ margin: 0 }}>Ansicht &amp; Region</span>
                <button
                  type="button"
                  className="zoom-btn"
                  style={{ width: 24, height: 24 }}
                  aria-label="Ansicht-Menü schließen"
                  onClick={() => setOpenPopover('none')}
                >
                  <X size={13} />
                </button>
              </div>

              <div className="stage-popover-section">
                <div className="stage-popover-title">Körperregion</div>
                <div className="stage-popover-grid">
                  {REGION_KEYS.map((rk) => (
                    <button
                      key={rk}
                      type="button"
                      className={`layer-chip ${activeRegion === rk ? 'on' : ''}`}
                      onClick={() => {
                        if (rk === 'ganzkoerper') setFocusActive(false);
                        onRegionChange(rk);
                        setOpenPopover('none');
                      }}
                    >
                      <span>{REGION_META[rk].name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="stage-popover-section">
                <div className="stage-popover-title">Perspektive</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
                  {([['front', 'Vorne'], ['side', 'Seite'], ['back', 'Hinten']] as [ViewAngle, string][]).map(([ang, lbl]) => (
                    <button
                      key={ang}
                      type="button"
                      className={`cutaway-step-btn ${viewAngle === ang ? 'active' : ''}`}
                      onClick={() => {
                        setViewAngle(ang);
                        setOpenPopover('none');
                      }}
                    >
                      {lbl}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="cutaway-step-btn"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginLeft: 'auto' }}
                    onClick={resetView}
                  >
                    <RotateCcw size={12} /> Reset
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Floating Popover 2: 9 Körperschichten + Whole-Body X-Ray Transparency + 3D-Schnitt */}
          {openPopover === 'layers' && (
            <div className="canvas-popover" role="dialog" aria-label="Körperschichten, Röntgen-Transparenz und 3D-Schnitt">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                <span className="stage-popover-title" style={{ margin: 0 }}>Schichten &amp; Transparenz</span>
                <button
                  type="button"
                  className="zoom-btn"
                  style={{ width: 24, height: 24 }}
                  aria-label="Schichten-Menü schließen"
                  onClick={() => setOpenPopover('none')}
                >
                  <X size={13} />
                </button>
              </div>

              {/* All 9 Anatomical Layers */}
              <div className="stage-popover-section">
                <div className="stage-popover-title">Körperschichten (9)</div>
                <div className="stage-popover-grid" role="group" aria-label="Anatomische Schichten">
                  {LAYER_META.map((layer) => {
                    const isOn = Boolean(activeLayers[layer.key]);
                    return (
                      <button
                        key={layer.key}
                        type="button"
                        className={`layer-chip ${isOn ? 'on' : ''}`}
                        title={layer.description}
                        onClick={() => onToggleLayer(layer.key)}
                      >
                        <span
                          className="color-dot"
                          style={{ background: isOn ? layer.color : 'var(--text-muted)', opacity: isOn ? 1 : 0.4 }}
                        />
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {layer.label}
                        </span>
                        {isOn && <Check size={12} style={{ marginLeft: 'auto', opacity: 0.75, flexShrink: 0 }} />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Whole-Body X-Ray Rest Transparency Slider (5%–100%) */}
              <div className="stage-popover-section">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span className="stage-popover-title" style={{ margin: 0 }}>Körper-Transparenz (Röntgen)</span>
                  <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                    {Math.round(xrayRestOpacity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={Math.round(xrayRestOpacity * 100)}
                  onChange={(e) => setXrayRestOpacity(Number(e.target.value) / 100)}
                  style={{ width: '100%', accentColor: '#38bdf8' }}
                  aria-label="Körper-Transparenz im Röntgen-Fokus"
                />
              </div>

              {/* 3D-Schnittebene */}
              <div className="stage-popover-section">
                <div className="stage-popover-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Scissors size={12} /> 3D-Schnitt
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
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
                      style={{ flex: 1, minWidth: 84, accentColor: '#f59e0b' }}
                      aria-label="Schnittposition"
                    />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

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
          BodyParts3D © DBCLS · Z-Anatomy · OrganUI · open-anatomy-3d · Fokus: {selectedOrgan.name}
          {isXrayActive ? ` (Röntgen ${Math.round(xrayRestOpacity * 100)}%)` : ''}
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
    </section>
  );
};

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
