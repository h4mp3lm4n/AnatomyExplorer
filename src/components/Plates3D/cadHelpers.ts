import * as THREE from 'three';
import type { KnowledgeLevel } from '../../types/anatomy';
import type { TissueMaterialSet } from '../../three/tissueMaterials';

export interface AssemblyPartSpec {
  id: string;
  label: string;
  latin: string;
  color: string;
  assembledPos: [number, number, number];
  explodedOffset: [number, number, number];
  desc: Record<KnowledgeLevel, string>;
  buildObject: (mats: TissueMaterialSet) => THREE.Object3D;
}

export interface AssemblySpec {
  title: string;
  subtitle: Record<KnowledgeLevel, string>;
  cameraPos: [number, number, number];
  parts: AssemblyPartSpec[];
}

export function mkMesh(
  geo: THREE.BufferGeometry,
  color: string | number,
  rough = 0.44,
  extra?: Partial<THREE.MeshPhysicalMaterialParameters>
): THREE.Mesh {
  const mat = new THREE.MeshPhysicalMaterial({
    color,
    roughness: rough,
    metalness: 0.03,
    side: THREE.DoubleSide,
    ...extra
  });
  return new THREE.Mesh(geo, mat);
}

/** Creates a smooth tapered tube along a 3D curve (ideal for cochlea, vessels, fallopian tubes, nerves) */
export function createTaperedTubeGeometry(
  curve: THREE.Curve<THREE.Vector3>,
  tubularSegments: number,
  radiusStart: number,
  radiusEnd: number,
  radialSegments = 14,
  radiusFn?: (t: number) => number
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const P = new THREE.Vector3();
  const N = new THREE.Vector3();
  const B = new THREE.Vector3();
  const v = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    curve.getPointAt(t, P);
    N.copy(frames.normals[i]);
    B.copy(frames.binormals[i]);
    const r = radiusFn ? radiusFn(t) : THREE.MathUtils.lerp(radiusStart, radiusEnd, t);

    for (let j = 0; j <= radialSegments; j++) {
      const u = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(u);
      const cos = -Math.cos(u);

      v.x = cos * N.x + sin * B.x;
      v.y = cos * N.y + sin * B.y;
      v.z = cos * N.z + sin * B.z;
      v.normalize();

      normals.push(v.x, v.y, v.z);
      positions.push(P.x + r * v.x, P.y + r * v.y, P.z + r * v.z);
      uvs.push(t, j / radialSegments);
    }
  }

  for (let i = 1; i <= tubularSegments; i++) {
    for (let j = 1; j <= radialSegments; j++) {
      const a = (radialSegments + 1) * (i - 1) + (j - 1);
      const b = (radialSegments + 1) * i + (j - 1);
      const c = (radialSegments + 1) * i + j;
      const d = (radialSegments + 1) * (i - 1) + j;
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/** Organic sculpted ellipsoid with subtle anatomical surface undulation */
export function createOrganicSphere(
  radius: number,
  scale: [number, number, number],
  widthSegs = 28,
  heightSegs = 20,
  rippleAmp = 0.025,
  rippleFreq = 5
): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(radius, widthSegs, heightSegs);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ripple =
      1 +
      rippleAmp *
        Math.sin(x * rippleFreq * 4 + y * rippleFreq * 3) *
        Math.cos(z * rippleFreq * 4);
    pos.setXYZ(i, x * scale[0] * ripple, y * scale[1] * ripple, z * scale[2] * ripple);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Generates a realistic radial iris texture with crypts, collarette, and limbal ring */
export function makeIrisTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  const base = ctx.createRadialGradient(cx, cy, 24, cx, cy, size * 0.5);
  base.addColorStop(0.0, '#070b14');
  base.addColorStop(0.32, '#070b14');
  base.addColorStop(0.35, '#854d0e'); // pupillary ruff / amber collarette
  base.addColorStop(0.46, '#2563eb'); // stroma inner blue
  base.addColorStop(0.74, '#1d4ed8'); // mid stroma
  base.addColorStop(0.92, '#1e3a8a'); // outer iris
  base.addColorStop(1.0, '#0f172a'); // dark limbal ring
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Radial stromal fibers
  for (let i = 0; i < 160; i++) {
    const ang = (i / 160) * Math.PI * 2;
    const r0 = 44 + (i % 5) * 2;
    const r1 = 114 + (i % 4) * 3;
    ctx.strokeStyle =
      i % 4 === 0
        ? 'rgba(147, 197, 253, 0.42)'
        : i % 3 === 0
          ? 'rgba(251, 191, 36, 0.25)'
          : 'rgba(15, 23, 42, 0.35)';
    ctx.lineWidth = i % 5 === 0 ? 1.8 : 1.0;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    ctx.lineTo(
      cx + Math.cos(ang + 0.025 * Math.sin(i)) * r1,
      cy + Math.sin(ang + 0.025 * Math.sin(i)) * r1
    );
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Generates a procedural retina texture with orange-red fundus, fovea macula, optic disc & vessels */
export function makeRetinaTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createRadialGradient(128, 128, 15, 128, 128, 145);
  bg.addColorStop(0, '#e8684a');
  bg.addColorStop(0.6, '#d9483b');
  bg.addColorStop(1, '#991b1b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Optic disc (papilla) slightly medial
  const discX = 166;
  const discY = 128;
  const disc = ctx.createRadialGradient(discX, discY, 2, discX, discY, 18);
  disc.addColorStop(0, '#fef08a');
  disc.addColorStop(0.7, '#fde047');
  disc.addColorStop(1, 'rgba(234, 88, 12, 0)');
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(discX, discY, 18, 0, Math.PI * 2);
  ctx.fill();

  // Fovea centralis / Macula lutea
  const fovX = 114;
  const fovY = 128;
  const mac = ctx.createRadialGradient(fovX, fovY, 2, fovX, fovY, 20);
  mac.addColorStop(0, '#7c2d12');
  mac.addColorStop(0.45, '#b45309');
  mac.addColorStop(1, 'rgba(217, 72, 59, 0)');
  ctx.fillStyle = mac;
  ctx.beginPath();
  ctx.arc(fovX, fovY, 20, 0, Math.PI * 2);
  ctx.fill();

  // Retinal vessels arching from optic disc around the fovea
  ctx.strokeStyle = 'rgba(127, 29, 29, 0.72)';
  ctx.lineWidth = 2.2;
  const branches: [number, number, number, number, number, number][] = [
    [discX, discY, 140, 75, 78, 68],
    [discX, discY, 140, 180, 78, 188],
    [discX, discY, 198, 90, 232, 74],
    [discX, discY, 198, 166, 232, 182],
    [discX, discY, 152, 95, 118, 92],
    [discX, discY, 152, 160, 118, 164]
  ];
  branches.forEach(([x0, y0, cx1, cy1, x1, y1]) => {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cx1, cy1, x1, y1);
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
