import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Check, ChevronDown, Eye, Layers, Loader2, RotateCcw, ScanEye, Scissors, X } from 'lucide-react';
import { LAYER_META, REGION_META, SYSTEM_MAP } from '../../data/systemsMeta';
import { loadAnatomyGLTF } from '../../three/anatomyModelCache';
import {
  buildRealisticMaterial,
  doesMeshMatchOrgan,
  getMuscleSubLayer,
  getPrimaryLayerForOrgan,
  hasValidUVs,
  MUSCLE_SUBLAYER_META,
  resolveMeshMeta,
  type MuscleSubLayer
} from '../../three/anatomyMeshMap';
import {
  createLifelikeEyeMaterial,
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

interface SceneMeshEntry {
  mesh: THREE.Mesh;
  meshKey: string;
  layer: LayerKey;
  organId: string;
  muscleSubLayer?: MuscleSubLayer;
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
  const toolbarRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [skinOpacity, setSkinOpacity] = useState<number>(0.18);
  const [isolateOrgan, setIsolateOrgan] = useState<boolean>(false);
  const [smartFocus, setSmartFocus] = useState<boolean>(true);
  const [focusActive, setFocusActive] = useState<boolean>(false);
  const [controlsOpen, setControlsOpen] = useState<boolean>(false);
  const [viewAngle, setViewAngleState] = useState<ViewAngle>('front');
  const [muscleSubLayers, setMuscleSubLayers] = useState<Record<MuscleSubLayer, boolean>>({
    superficial: true,
    deep: true,
    facial: true
  });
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
  const muscleSubLayersRef = useRef(muscleSubLayers);
  muscleSubLayersRef.current = muscleSubLayers;
  const skinOpacityRef = useRef(skinOpacity);
  skinOpacityRef.current = skinOpacity;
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

  // Unused prop kept for interface compatibility
  void discoveredIds;

  // Close floating Schichten & Schnitt popover on outside click or Escape
  useEffect(() => {
    if (!controlsOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target as Node)) {
        setControlsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setControlsOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [controlsOpen]);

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
    });

    // Natural Human Portrait Studio 3-Point Lighting (warm key, soft neutral fill, gentle warm rim)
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

    // Raycasting direct hits on real anatomical meshes + augmentations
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
          if (e.layer === 'skin' && skinOpacityRef.current < 0.72) return false;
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

      // Subtle physiological heartbeat scaling preserving the GLB's quantized baseScale!
      const beatPhase = (sec * 1.18) % 1;
      const beatScale =
        beatPhase < 0.14
          ? 1 + Math.sin((beatPhase / 0.14) * Math.PI) * 0.045
          : beatPhase < 0.28
          ? 1 + Math.sin(((beatPhase - 0.14) / 0.14) * Math.PI) * 0.02
          : 1;
      heartNodesRef.current.forEach((entry) => entry.node.scale.copy(entry.baseScale).multiplyScalar(beatScale));

      // Gentle highlight breathing pulse on currently selected organ meshes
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

  // === Load real open-anatomy-3d GLB + real medical 3D scan augmentations whenever Sex changes ===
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

        // Hide corrupted open-anatomy-3d larynx (stray chest triangles y=1.18..1.52),
        // pharynx, tiny 3.5cm spinal_cord stub, and corrupted female thigh-hand spike muscles!
        const REPLACED_BASE_NODES = new Set<string>(
          sex === 'female'
            ? ['larynx', 'pharynx', 'spinal_cord', 'quadriceps_l', 'quadriceps_r', 'gluteal_l', 'gluteal_r']
            : ['larynx', 'pharynx', 'spinal_cord']
        );

        // Pre-tag meshKey on base nodes so extractFacialLandmarks reads exact skull/eye/teeth boxes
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
          let metaKey = (node.userData.meshKey as string) || node.name;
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

          let mat: THREE.MeshPhysicalMaterial;
          if (meta.layer === 'skin') {
            // Lifelike human skin with world-space SSS, micro-grain & subtle facial warmth
            mat = createLifelikeSkinMaterial(facialLandmarks, [clipPlaneRef.current]);
          } else if (metaKey === 'eye_l' || metaKey === 'eye_r') {
            // Slightly inset eyeballs 1.5mm on Z so they sit naturally within the eyelids
            node.position.z -= 0.0015;
            const eyeCtr = (metaKey === 'eye_l' ? facialLandmarks.eyeLPos : facialLandmarks.eyeRPos).clone();
            eyeCtr.z -= 0.0015;
            mat = createLifelikeEyeMaterial(eyeCtr, [clipPlaneRef.current]);
          } else {
            const meshHasUVs = hasValidUVs(node.geometry);
            mat = buildRealisticMaterial(
              meta,
              [clipPlaneRef.current],
              muscleTex,
              brainTex,
              fatTex,
              meshHasUVs
            );
          }

          node.material = mat;
          node.userData.organId = meta.organId;
          node.userData.layer = meta.layer;
          node.userData.meshKey = metaKey;

          const muscleSubLayer =
            meta.layer === 'muscles' ? meta.muscleSubLayer ?? getMuscleSubLayer(metaKey) : undefined;
          if (muscleSubLayer) node.userData.muscleSubLayer = muscleSubLayer;

          if (metaKey === 'heart') heartNodes.push({ node, baseScale: node.scale.clone() });

          entries.push({
            mesh: node,
            meshKey: metaKey,
            layer: meta.layer,
            organId: meta.organId,
            muscleSubLayer,
            origOpacity: meta.layer === 'skin' ? skinOpacityRef.current : mat.opacity,
            origTransparent: mat.transparent,
            origColor: mat.color.clone()
          });
        });

        // Subtle golden subcutaneous fat shell inside skin mesh (UV-safe!)
        const skinEntry = entries.find((e) => e.meshKey === 'skin');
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

        // Load and register ALL real medical 3D scan augmentations (BodyParts3D & Z-Anatomy)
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

  // === Apply Layer Visibility, Muscle Sub-Layers, Skin Opacity, Highlight, Smart X-Ray Focus & Isolate Mode ===
  const applyVisualState = () => {
    const layers = activeLayersRef.current;
    const subMuscles = muscleSubLayersRef.current;
    const selId = selectedIdRef.current;
    const solo = isolateRef.current;
    const skinAlpha = skinOpacityRef.current;
    const xrayFocus = smartFocusRef.current && focusActiveRef.current && !solo && selId !== 'haut';
    const selPrimaryLayer = getPrimaryLayerForOrgan(selId);

    const hiddenUnderNaturalSkin = layers.skin && skinAlpha >= 0.96 && sliceAxis === 'none' && !xrayFocus && !solo;

    if (extraNervesRef.current) {
      const nerveNeeded = layers.nerves || selId === 'rueckenmark' || selId === 'periphere-nerven';
      extraNervesRef.current.visible = nerveNeeded && !hiddenUnderNaturalSkin;
    }

    meshEntriesRef.current.forEach((entry) => {
      const { mesh, meshKey, layer, organId, muscleSubLayer, origOpacity, origTransparent, origColor } = entry;
      const mat = mesh.material as THREE.MeshPhysicalMaterial;

      const isSelected = doesMeshMatchOrgan(meshKey, selId, organId);
      const isMuscleSubOn = layer !== 'muscles' || subMuscles[muscleSubLayer ?? 'superficial'];
      const layerOn = layers[layer] && isMuscleSubOn;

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
          mat.opacity = 0.06;
          mat.depthWrite = false;
          mat.color.setHex(0x94a3b8);
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
          mesh.renderOrder = 0;
        }
        return;
      }

      // === Skin Layer (body skin AND outer ear auricles share exact skin visibility & opacity!) ===
      if (layer === 'skin') {
        const isAuricle = meshKey.startsWith('ear_auricle_');
        if (selId === 'haut') {
          mesh.visible = layerOn && skinAlpha > 0.02;
          mat.transparent = skinAlpha < 0.99;
          mat.opacity = Math.max(skinAlpha, 0.45);
          mat.depthWrite = mat.opacity >= 0.96;
          mat.color.copy(origColor);
          mat.emissive.setHex(0x2e1d08);
          mat.emissiveIntensity = 0.14;
          mesh.renderOrder = 0;
          return;
        }
        // When Ohr is selected and skin layer is on, keep auricles softly visible around inner ear
        if (isAuricle && selId === 'ohr' && layerOn) {
          const earAlpha = xrayFocus ? Math.max(skinAlpha, 0.34) : Math.max(skinAlpha, 0.45);
          mesh.visible = earAlpha > 0.02;
          mat.transparent = earAlpha < 0.99;
          mat.opacity = earAlpha;
          mat.depthWrite = earAlpha >= 0.96;
          mat.color.copy(origColor);
          mat.emissive.setHex(0x3a250a);
          mat.emissiveIntensity = 0.18;
          mesh.renderOrder = 1;
          return;
        }
        const effectiveSkinAlpha = xrayFocus ? Math.min(skinAlpha, 0.10) : skinAlpha;
        mesh.visible = layerOn && effectiveSkinAlpha > 0.02;
        mat.transparent = effectiveSkinAlpha < 0.99;
        mat.opacity = effectiveSkinAlpha;
        mat.depthWrite = effectiveSkinAlpha >= 0.96;
        mat.polygonOffset = !isAuricle;
        mat.polygonOffsetFactor = -1;
        mat.color.copy(origColor);
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
        mesh.renderOrder = 0;
        return;
      }

      // Keep natural eyes visible even when skin is fully opaque so the human face looks genuinely alive!
      if (hiddenUnderNaturalSkin && meshKey !== 'eye_l' && meshKey !== 'eye_r') {
        mesh.visible = false;
        return;
      }

      // === Selected Organ Meshes: ALWAYS visible, crisp, brightly highlighted ===
      if (isSelected && (layer !== 'muscles' || isMuscleSubOn || selId === 'zwerchfell')) {
        mesh.visible = true;
        const keepPleuraHint = meshKey.startsWith('lung_parenchyma_');
        mat.transparent = keepPleuraHint;
        mat.opacity = keepPleuraHint ? 0.92 : 1.0;
        mat.depthWrite = true;
        mat.color.copy(origColor);
        mat.emissive.setHex(0x614206);
        mat.emissiveIntensity = 0.48;
        mesh.renderOrder = 3;
        return;
      }

      // === Mode 2: Smart X-Ray Focus ===
      if (xrayFocus) {
        if (!layerOn || layer === 'fat') {
          mesh.visible = false;
          return;
        }

        let ghostOpacity = 0.18;
        if (selPrimaryLayer === 'muscles') {
          ghostOpacity = layer === 'skeleton' ? 0.55 : 0.22;
        } else if (selPrimaryLayer === 'skeleton') {
          if (layer === 'muscles') ghostOpacity = 0.10;
          else if (layer === 'skeleton') ghostOpacity = 0.36;
          else ghostOpacity = 0.14;
        } else if (selPrimaryLayer === 'vessels' || selPrimaryLayer === 'nerves') {
          if (layer === 'muscles') ghostOpacity = 0.08;
          else if (layer === 'skeleton') ghostOpacity = 0.24;
          else if (layer === 'organs') ghostOpacity = 0.16;
          else ghostOpacity = 0.20;
        } else {
          if (layer === 'muscles') ghostOpacity = 0.10;
          else if (layer === 'skeleton') ghostOpacity = 0.20;
          else if (layer === 'organs') {
            ghostOpacity = selId === 'lunge' && (meshKey === 'trachea' || meshKey === 'bronchi') ? 0.52 : 0.20;
          } else if (layer === 'vessels') ghostOpacity = 0.18;
          else ghostOpacity = 0.16;
        }

        mesh.visible = true;
        mat.transparent = true;
        mat.opacity = ghostOpacity;
        mat.depthWrite = false;
        mat.color.copy(origColor);
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
        mesh.renderOrder = 0;
        return;
      }

      // === Mode 3: Standard Full-Body View ===
      mesh.visible = layerOn || (hiddenUnderNaturalSkin && (meshKey === 'eye_l' || meshKey === 'eye_r'));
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
  }, [activeLayers, muscleSubLayers, skinOpacity, selectedOrganId, isolateOrgan, smartFocus, focusActive, sliceAxis]);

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
      duration: pullback ? 840 : 580,
      pullback,
      fromPos,
      fromTarget,
      midPos,
      toPos,
      toTarget
    };
  };

  // === Auto-Reveal Layer + Activate Smart Focus + Fly to Organ Bounding Box on Organ Selection ===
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
    if (selectedOrganId === 'zwerchfell' && !muscleSubLayersRef.current.deep) {
      setMuscleSubLayers((prev) => ({ ...prev, deep: true }));
    } else if (
      selectedOrganId === 'skelettmuskulatur' &&
      !muscleSubLayersRef.current.superficial &&
      !muscleSubLayersRef.current.deep &&
      !muscleSubLayersRef.current.facial
    ) {
      setMuscleSubLayers({ superficial: true, deep: true, facial: true });
    }
    if (selectedOrganId !== 'haut' && skinOpacityRef.current >= 0.92) {
      setSkinOpacity(0.18);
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
    flyTo(REGION_CAMERA.ganzkoerper.pos, REGION_CAMERA.ganzkoerper.target);
  };

  const toggleMuscleSubLayer = (sub: MuscleSubLayer) => {
    setMuscleSubLayers((prev) => ({ ...prev, [sub]: !prev[sub] }));
  };

  const isXrayActive = smartFocus && focusActive && !isolateOrgan && selectedOrganId !== 'haut';

  return (
    <section className="map-stage" aria-label="Interaktiver 3D-Ganzkörper-Atlas">
      {/* Compact Single-Row Mobile-Friendly 3D Toolbar */}
      <div className="stage-compact-bar" ref={toolbarRef}>
        <div className="stage-compact-group">
          <select
            className="stage-select"
            aria-label="Körperregion wählen"
            value={activeRegion}
            onChange={(e) => {
              const rk = e.target.value as BodyRegion;
              if (rk === 'ganzkoerper') setFocusActive(false);
              onRegionChange(rk);
            }}
          >
            {REGION_KEYS.map((rk) => (
              <option key={rk} value={rk}>
                {REGION_META[rk].name}
              </option>
            ))}
          </select>

          <select
            className="stage-select"
            aria-label="Kameraperspektive wählen"
            value={viewAngle}
            onChange={(e) => {
              const val = e.target.value;
              if (val === 'reset') {
                resetView();
              } else {
                setViewAngle(val as ViewAngle);
              }
            }}
          >
            <option value="front">Vorne</option>
            <option value="side">Seite</option>
            <option value="back">Hinten</option>
            <option value="reset">Zurücksetzen</option>
          </select>
        </div>

        <div className="stage-compact-group">
          <button
            className={`pill-btn ${isXrayActive ? 'active' : ''}`}
            type="button"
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
            title="Störende Schichten automatisch halbtransparent machen (Fokus-Röntgen)"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            <ScanEye size={13} /> Röntgen
          </button>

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
            className={`pill-btn ${controlsOpen || sliceAxis !== 'none' ? 'active' : ''}`}
            type="button"
            aria-expanded={controlsOpen}
            aria-label="Schichten und Schnitt öffnen"
            onClick={() => setControlsOpen((v) => !v)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            <Layers size={13} />
            <span>Schichten &amp; Schnitt ({activeLayerCount})</span>
            <ChevronDown size={13} style={{ transform: controlsOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.16s ease' }} />
          </button>

          <button
            className="zoom-btn"
            type="button"
            title="3D-Ansicht zurücksetzen"
            onClick={resetView}
          >
            <RotateCcw size={14} />
          </button>
        </div>

        {/* Collapsible Schichten & Schnitt Popover (desktop dropdown / mobile bottom sheet) */}
        {controlsOpen && (
          <div className="stage-popover-panel" role="dialog" aria-label="Schichten, Haut, Muskeln und 3D-Schnitt">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
              <span className="stage-popover-title" style={{ margin: 0 }}>Schichten &amp; Schnitt</span>
              <button
                type="button"
                className="zoom-btn"
                style={{ width: 24, height: 24 }}
                aria-label="Menü schließen"
                onClick={() => setControlsOpen(false)}
              >
                <X size={13} />
              </button>
            </div>

            {/* Haut (inkl. Ohrmuscheln) */}
            <div className="stage-popover-section">
              <div className="stage-popover-title">Haut &amp; Oberfläche (inkl. Ohrmuscheln)</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`cutaway-step-btn ${skinOpacity >= 0.95 ? 'active' : ''}`}
                  onClick={() => {
                    if (!activeLayers.skin) onToggleLayer('skin');
                    setFocusActive(false);
                    setSkinOpacity(1);
                  }}
                >
                  Natürlich
                </button>
                <button
                  type="button"
                  className={`cutaway-step-btn ${skinOpacity > 0.05 && skinOpacity < 0.95 ? 'active' : ''}`}
                  onClick={() => {
                    if (!activeLayers.skin) onToggleLayer('skin');
                    setSkinOpacity(0.18);
                  }}
                >
                  Transp.
                </button>
                <button
                  type="button"
                  className={`cutaway-step-btn ${skinOpacity <= 0.05 ? 'active' : ''}`}
                  onClick={() => setSkinOpacity(0)}
                >
                  Aus
                </button>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(skinOpacity * 100)}
                  onChange={(e) => {
                    const val = Number(e.target.value) / 100;
                    if (val > 0.02 && !activeLayers.skin) onToggleLayer('skin');
                    setSkinOpacity(val);
                  }}
                  style={{ flex: 1, minWidth: 72, accentColor: '#dda889' }}
                  aria-label="Haut-Deckkraft"
                />
              </div>
            </div>

            {/* Muskel-Ebenen */}
            <div className="stage-popover-section">
              <div className="stage-popover-title">Muskel-Ebenen</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }} role="group" aria-label="Muskel-Ebenen">
                {MUSCLE_SUBLAYER_META.map((sub) => {
                  const isOn = activeLayers.muscles && muscleSubLayers[sub.key];
                  return (
                    <button
                      key={sub.key}
                      type="button"
                      className={`cutaway-step-btn ${isOn ? 'active' : ''}`}
                      title={sub.description}
                      onClick={() => {
                        if (!activeLayers.muscles) {
                          onToggleLayer('muscles');
                          setMuscleSubLayers((prev) => ({ ...prev, [sub.key]: true }));
                        } else {
                          toggleMuscleSubLayer(sub.key);
                        }
                      }}
                    >
                      {sub.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 8 Körperschichten (2-column compact grid) */}
            <div className="stage-popover-section">
              <div className="stage-popover-title">Körperschichten</div>
              <div className="stage-popover-grid" role="group" aria-label="Anatomische Schichten">
                {LAYER_META.map((layer) => {
                  const isOn = activeLayers[layer.key];
                  return (
                    <button
                      key={layer.key}
                      type="button"
                      className={`layer-chip ${isOn ? 'on' : ''}`}
                      title={layer.key === 'skin' ? 'Haut inkl. äußere Ohrmuscheln' : layer.label}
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

      {/* Maximized 3D Viewport (~90% of stage!) */}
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
          BodyParts3D © DBCLS · Z-Anatomy · OrganUI · open-anatomy-3d · Fokus: {selectedOrgan.name}
          {isXrayActive ? ' (Röntgen-Fokus)' : ''}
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
