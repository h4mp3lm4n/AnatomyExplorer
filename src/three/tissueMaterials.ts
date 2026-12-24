import * as THREE from 'three';

export interface TissueMaterialSet {
  skin: THREE.MeshPhysicalMaterial;
  fat: THREE.MeshStandardMaterial;
  muscle: THREE.MeshStandardMaterial;
  tendon: THREE.MeshStandardMaterial;
  bone: THREE.MeshStandardMaterial;
  cartilage: THREE.MeshPhysicalMaterial;
  brain: THREE.MeshStandardMaterial;
  cerebellum: THREE.MeshStandardMaterial;
  lung: THREE.MeshStandardMaterial;
  heart: THREE.MeshPhysicalMaterial;
  liver: THREE.MeshStandardMaterial;
  gallbladder: THREE.MeshPhysicalMaterial;
  stomach: THREE.MeshStandardMaterial;
  spleen: THREE.MeshStandardMaterial;
  pancreas: THREE.MeshStandardMaterial;
  kidney: THREE.MeshStandardMaterial;
  colon: THREE.MeshStandardMaterial;
  smallIntestine: THREE.MeshStandardMaterial;
  bladder: THREE.MeshStandardMaterial;
  repro: THREE.MeshStandardMaterial;
  artery: THREE.MeshPhysicalMaterial;
  vein: THREE.MeshPhysicalMaterial;
  nerve: THREE.MeshStandardMaterial;
  lymph: THREE.MeshStandardMaterial;
  endocrine: THREE.MeshStandardMaterial;
  diaphragm: THREE.MeshStandardMaterial;
  trachea: THREE.MeshStandardMaterial;
  textures: THREE.CanvasTexture[];
  dispose: () => void;
}

function makeCanvas(size = 256): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

export function makeMuscleTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const [c, ctx] = makeCanvas(256);
  const [bc, bctx] = makeCanvas(256);

  ctx.fillStyle = '#991b26';
  ctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 3) {
    const shade = 130 + Math.sin(x * 0.45) * 35 + Math.cos(x * 0.13) * 18;
    ctx.fillStyle = `rgb(${Math.min(220, shade + 24)}, ${Math.max(18, shade * 0.24)}, ${Math.max(24, shade * 0.28)})`;
    ctx.fillRect(x, 0, 2, 256);

    const b = 110 + Math.sin(x * 0.45) * 70;
    bctx.fillStyle = `rgb(${b},${b},${b})`;
    bctx.fillRect(x, 0, 2, 256);
  }
  // Faint fascia streaks
  ctx.strokeStyle = 'rgba(245, 225, 215, 0.16)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    const x = (i * 17) % 256;
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + 6, 80, x - 6, 170, x, 256);
    ctx.stroke();
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bc);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);
  return { map, bumpMap };
}

export function makeFatTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const [c, ctx] = makeCanvas(256);
  const [bc, bctx] = makeCanvas(256);

  ctx.fillStyle = '#c27a12';
  ctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = '#404040';
  bctx.fillRect(0, 0, 256, 256);

  // Deterministic pseudo-random lobules
  for (let i = 0; i < 140; i++) {
    const x = (i * 73) % 256;
    const y = (i * 131 + (i % 7) * 19) % 256;
    const r = 10 + (i % 9) * 1.9;
    const grad = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
    grad.addColorStop(0, '#fde68a');
    grad.addColorStop(0.65, '#f59e0b');
    grad.addColorStop(1, '#92400e');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    const bg = bctx.createRadialGradient(x, y, r * 0.1, x, y, r);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(1, '#303030');
    bctx.fillStyle = bg;
    bctx.beginPath();
    bctx.arc(x, y, r, 0, Math.PI * 2);
    bctx.fill();
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 4);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bc);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 4);
  return { map, bumpMap };
}

export function makeBrainTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const [c, ctx] = makeCanvas(256);
  const [bc, bctx] = makeCanvas(256);

  ctx.fillStyle = '#dda399';
  ctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = '#d8d8d8';
  bctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 48; i++) {
    const x0 = (i * 53) % 256;
    const y0 = (i * 97) % 256;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(130, 58, 52, 0.72)' : 'rgba(165, 86, 78, 0.52)';
    ctx.lineWidth = 4 + (i % 4);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(
      (x0 + 38) % 256,
      (y0 - 24 + 256) % 256,
      (x0 + 62) % 256,
      (y0 + 36) % 256,
      (x0 + 96) % 256,
      (y0 + 10) % 256
    );
    ctx.stroke();

    bctx.strokeStyle = '#383838';
    bctx.lineWidth = 6 + (i % 3);
    bctx.lineCap = 'round';
    bctx.beginPath();
    bctx.moveTo(x0, y0);
    bctx.bezierCurveTo(
      (x0 + 38) % 256,
      (y0 - 24 + 256) % 256,
      (x0 + 62) % 256,
      (y0 + 36) % 256,
      (x0 + 96) % 256,
      (y0 + 10) % 256
    );
    bctx.stroke();
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(bc);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  return { map, bumpMap };
}

function makeBoneTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256);
  ctx.fillStyle = '#e5dcc8';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i++) {
    const x = (i * 41) % 256;
    const y = (i * 89) % 256;
    const a = 0.05 + (i % 5) * 0.02;
    ctx.fillStyle = i % 2 === 0 ? `rgba(120, 102, 78, ${a})` : `rgba(255, 252, 244, ${a})`;
    ctx.fillRect(x, y, 2 + (i % 4), 10 + (i % 20));
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createTissueMaterials(clippingPlanes: THREE.Plane[] = []): TissueMaterialSet {
  const muscleTex = makeMuscleTextures();
  const fatTex = makeFatTextures();
  const brainTex = makeBrainTextures();
  const boneTex = makeBoneTexture();
  const textures = [muscleTex.map, muscleTex.bumpMap, fatTex.map, fatTex.bumpMap, brainTex.map, brainTex.bumpMap, boneTex];

  const common = { clippingPlanes, clipShadows: true, side: THREE.DoubleSide as THREE.Side };

  const skin = new THREE.MeshPhysicalMaterial({
    color: 0xd9a88a,
    roughness: 0.62,
    metalness: 0.0,
    sheen: 0.28,
    sheenColor: new THREE.Color(0xffdfd0),
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    ...common
  });

  const fat = new THREE.MeshStandardMaterial({
    map: fatTex.map,
    bumpMap: fatTex.bumpMap,
    bumpScale: 0.014,
    roughness: 0.72,
    metalness: 0.02,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
    ...common
  });

  const muscle = new THREE.MeshStandardMaterial({
    map: muscleTex.map,
    bumpMap: muscleTex.bumpMap,
    bumpScale: 0.012,
    roughness: 0.46,
    metalness: 0.04,
    ...common
  });

  const tendon = new THREE.MeshStandardMaterial({
    color: 0xe6dfd0,
    roughness: 0.42,
    metalness: 0.04,
    ...common
  });

  const bone = new THREE.MeshStandardMaterial({
    map: boneTex,
    color: 0xf0e9d8,
    roughness: 0.48,
    metalness: 0.05,
    ...common
  });

  const cartilage = new THREE.MeshPhysicalMaterial({
    color: 0xbfd4e8,
    roughness: 0.28,
    metalness: 0.0,
    transparent: true,
    opacity: 0.85,
    ...common
  });

  const brain = new THREE.MeshStandardMaterial({
    map: brainTex.map,
    bumpMap: brainTex.bumpMap,
    bumpScale: 0.014,
    roughness: 0.58,
    metalness: 0.02,
    ...common
  });

  const cerebellum = new THREE.MeshStandardMaterial({
    color: 0xc9847a,
    bumpMap: muscleTex.bumpMap,
    bumpScale: 0.008,
    roughness: 0.62,
    ...common
  });

  const lung = new THREE.MeshStandardMaterial({
    color: 0xd98482,
    bumpMap: fatTex.bumpMap,
    bumpScale: 0.004,
    roughness: 0.56,
    transparent: true,
    opacity: 0.94,
    ...common
  });

  const heart = new THREE.MeshPhysicalMaterial({
    color: 0xa61e29,
    roughness: 0.34,
    metalness: 0.06,
    clearcoat: 0.38,
    clearcoatRoughness: 0.28,
    ...common
  });

  const liver = new THREE.MeshStandardMaterial({
    color: 0x7d2d1e,
    roughness: 0.36,
    metalness: 0.06,
    ...common
  });

  const gallbladder = new THREE.MeshPhysicalMaterial({
    color: 0x1ea355,
    roughness: 0.28,
    clearcoat: 0.4,
    ...common
  });

  const stomach = new THREE.MeshStandardMaterial({
    color: 0xc96b4d,
    roughness: 0.45,
    ...common
  });

  const spleen = new THREE.MeshStandardMaterial({
    color: 0x6b2862,
    roughness: 0.42,
    ...common
  });

  const pancreas = new THREE.MeshStandardMaterial({
    color: 0xdcb065,
    roughness: 0.58,
    ...common
  });

  const kidney = new THREE.MeshStandardMaterial({
    color: 0x803227,
    roughness: 0.38,
    ...common
  });

  const colon = new THREE.MeshStandardMaterial({
    color: 0xc78358,
    roughness: 0.48,
    ...common
  });

  const smallIntestine = new THREE.MeshStandardMaterial({
    color: 0xe39f79,
    roughness: 0.46,
    ...common
  });

  const bladder = new THREE.MeshStandardMaterial({
    color: 0xd68c69,
    roughness: 0.48,
    ...common
  });

  const repro = new THREE.MeshStandardMaterial({
    color: 0xdb4a76,
    roughness: 0.44,
    ...common
  });

  const artery = new THREE.MeshPhysicalMaterial({
    color: 0xe11d2f,
    emissive: 0x45060b,
    emissiveIntensity: 0.28,
    roughness: 0.28,
    clearcoat: 0.45,
    ...common
  });

  const vein = new THREE.MeshPhysicalMaterial({
    color: 0x2563eb,
    emissive: 0x0a1c4f,
    emissiveIntensity: 0.28,
    roughness: 0.3,
    clearcoat: 0.4,
    ...common
  });

  const nerve = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0x713f12,
    emissiveIntensity: 0.45,
    roughness: 0.32,
    ...common
  });

  const lymph = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x064e3b,
    emissiveIntensity: 0.32,
    roughness: 0.36,
    ...common
  });

  const endocrine = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0x3b0764,
    emissiveIntensity: 0.32,
    roughness: 0.38,
    ...common
  });

  const diaphragm = new THREE.MeshStandardMaterial({
    map: muscleTex.map,
    color: 0xb84049,
    roughness: 0.5,
    ...common
  });

  const trachea = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.4,
    ...common
  });

  const allMats: THREE.Material[] = [
    skin,
    fat,
    muscle,
    tendon,
    bone,
    cartilage,
    brain,
    cerebellum,
    lung,
    heart,
    liver,
    gallbladder,
    stomach,
    spleen,
    pancreas,
    kidney,
    colon,
    smallIntestine,
    bladder,
    repro,
    artery,
    vein,
    nerve,
    lymph,
    endocrine,
    diaphragm,
    trachea
  ];

  return {
    skin,
    fat,
    muscle,
    tendon,
    bone,
    cartilage,
    brain,
    cerebellum,
    lung,
    heart,
    liver,
    gallbladder,
    stomach,
    spleen,
    pancreas,
    kidney,
    colon,
    smallIntestine,
    bladder,
    repro,
    artery,
    vein,
    nerve,
    lymph,
    endocrine,
    diaphragm,
    trachea,
    textures,
    dispose: () => {
      allMats.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    }
  };
}
