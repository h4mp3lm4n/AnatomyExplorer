import * as THREE from 'three';

export interface FacialSkinLandmarks {
  mouthPos: THREE.Vector3;
  eyeLPos: THREE.Vector3;
  eyeRPos: THREE.Vector3;
  eyeRadius: number;
  nosePos: THREE.Vector3;
  headCenter: THREE.Vector3;
  headHeight: number;
  headHalfWidth: number;
}

/**
 * Extracts exact symmetric orbital centers by inspecting the open eyelid boundary loop of `skin`
 * (on Male where eyelid openings are mesh boundary edges) or the concave orbital recess + skull
 * orbital socket (on Female), guaranteeing strictly symmetric `(±eyeX, eyeY, eyeZ)` placement!
 */
function computeSymmetricOrbitalCenters(
  skinMesh: THREE.Mesh | undefined,
  skullBox: THREE.Box3 | undefined
): { eyeL: THREE.Vector3; eyeR: THREE.Vector3; radius: number } {
  const sCenter = skullBox ? skullBox.getCenter(new THREE.Vector3()) : new THREE.Vector3(0, 1.628, -0.014);
  const sSize = skullBox ? skullBox.getSize(new THREE.Vector3()) : new THREE.Vector3(0.152, 0.172, 0.209);
  const skullMaxZ = skullBox ? skullBox.max.z : 0.090;
  const isFemaleScale = sSize.y < 0.164;

  // Try exact eyelid aperture boundary detection on skin mesh (open-edge loop around eyes!)
  if (skinMesh && skinMesh.geometry.index) {
    skinMesh.updateMatrixWorld(true);
    const pos = skinMesh.geometry.attributes.position;
    const idx = skinMesh.geometry.index;
    const mw = skinMesh.matrixWorld;
    const v = new THREE.Vector3();

    const edgeCnt = new Map<string, number>();
    for (let i = 0; i + 2 < idx.count; i += 3) {
      const a = idx.getX(i);
      const b = idx.getX(i + 1);
      const c = idx.getX(i + 2);
      const pairs: [number, number][] = [
        [a, b],
        [b, c],
        [c, a]
      ];
      for (const [u, w] of pairs) {
        const key = u < w ? `${u}_${w}` : `${w}_${u}`;
        edgeCnt.set(key, (edgeCnt.get(key) ?? 0) + 1);
      }
    }

    const yMinEye = sCenter.y - sSize.y * 0.36;
    const yMaxEye = sCenter.y + sSize.y * 0.06;
    let sumAbsX = 0;
    let sumY = 0;
    let maxZ = -Infinity;
    let cnt = 0;

    edgeCnt.forEach((count, key) => {
      if (count !== 1) return;
      const u = Number(key.split('_')[0]);
      v.fromBufferAttribute(pos, u).applyMatrix4(mw);
      if (v.y > yMinEye && v.y < yMaxEye && v.z > skullMaxZ - 0.048 && Math.abs(v.x) > 0.014 && Math.abs(v.x) < 0.052) {
        sumAbsX += Math.abs(v.x);
        sumY += v.y;
        if (v.z > maxZ) maxZ = v.z;
        cnt++;
      }
    });

    if (cnt >= 24 && Number.isFinite(maxZ)) {
      const eyeX = sumAbsX / cnt;
      const eyeY = sumY / cnt;
      const radius = 0.0118;
      // Place corneal front ~1.5 mm behind outermost eyelid rim so eyeball sits snugly behind lids
      const eyeZ = maxZ - radius - 0.0018;
      return {
        eyeL: new THREE.Vector3(eyeX, eyeY, eyeZ),
        eyeR: new THREE.Vector3(-eyeX, eyeY, eyeZ),
        radius
      };
    }
  }

  // Fallback for watertight skin (female): exact orbital socket geometry derived from skull bounds
  const eyeX = isFemaleScale ? sSize.x * 0.194 : sSize.x * 0.208;
  const eyeY = sCenter.y - sSize.y * 0.105;
  const radius = isFemaleScale ? 0.0114 : 0.0118;
  const eyeZ = skullMaxZ - (isFemaleScale ? 0.0245 : 0.0365);

  return {
    eyeL: new THREE.Vector3(eyeX, eyeY, eyeZ),
    eyeR: new THREE.Vector3(-eyeX, eyeY, eyeZ),
    radius
  };
}

/**
 * Extracts exact anatomical facial landmarks from the loaded GLB scene
 * so our UV-free world-space skin & symmetric eyeball shaders align accurately on BOTH Male and Female!
 */
export function extractFacialLandmarks(root: THREE.Object3D): FacialSkinLandmarks {
  root.updateMatrixWorld(true);
  const boxes = new Map<string, THREE.Box3>();
  const meshes = new Map<string, THREE.Mesh>();
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const key = node.userData.meshKey || node.name || node.parent?.name || '';
    if (!['skull', 'mandible', 'teeth', 'skin'].includes(key)) return;
    if (!meshes.has(key)) meshes.set(key, node);
    const box = boxes.get(key) ?? new THREE.Box3();
    box.expandByObject(node);
    boxes.set(key, box);
  });

  const skullBox = boxes.get('skull');
  const mandBox = boxes.get('mandible');
  const teethBox = boxes.get('teeth');

  const headCenter = skullBox
    ? skullBox.getCenter(new THREE.Vector3())
    : new THREE.Vector3(0, 1.62, -0.01);
  const skullSize = skullBox
    ? skullBox.getSize(new THREE.Vector3())
    : new THREE.Vector3(0.15, 0.17, 0.20);
  const frontZ = skullBox ? skullBox.max.z : 0.09;
  const chinY = mandBox ? mandBox.min.y : headCenter.y - skullSize.y * 0.72;
  const headHeight = Math.max(0.18, (skullBox ? skullBox.max.y : 1.71) - chinY);
  const headHalfWidth = skullSize.x * 0.5;

  const { eyeL, eyeR, radius } = computeSymmetricOrbitalCenters(meshes.get('skin'), skullBox);

  const mouthY = teethBox
    ? teethBox.min.y + (teethBox.max.y - teethBox.min.y) * 0.58
    : chinY + headHeight * 0.24;
  const mouthZ = teethBox ? teethBox.max.z + 0.008 : frontZ - 0.002;
  const mouthPos = new THREE.Vector3(0, mouthY, mouthZ);

  const nosePos = new THREE.Vector3(0, (eyeL.y + mouthY) * 0.52, frontZ + 0.012);

  return {
    mouthPos,
    eyeLPos: eyeL,
    eyeRPos: eyeR,
    eyeRadius: radius,
    nosePos,
    headCenter,
    headHeight,
    headHalfWidth
  };
}

/**
 * Creates a lifelike, UV-free human skin material:
 * - Natural matte epidermis (clearcoat=0, roughness=0.68, soft velvety sheen)
 * - 3D tri-planar procedural micro-grain (subtle pore & tone variation, zero plastic look)
 * - Soft feathered anatomical facial shading (natural lips, cheek/nose/ear warmth, subtle orbital depth)
 * - Real-time warm subsurface scattering (SSS) wrap-lighting tint in shadow transitions!
 */
export function createLifelikeSkinMaterial(
  landmarks: FacialSkinLandmarks,
  clippingPlanes: THREE.Plane[]
): THREE.MeshPhysicalMaterial {
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#dda889'),
    roughness: 0.68,
    metalness: 0.0,
    clearcoat: 0.0,
    sheen: 0.26,
    sheenRoughness: 0.85,
    sheenColor: new THREE.Color('#f7d5c2'),
    transparent: true,
    opacity: 1.0,
    side: THREE.DoubleSide,
    clippingPlanes,
    clipShadows: true
  });

  mat.customProgramCacheKey = () => 'lifelike-human-skin-v5';

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uMouthPos = { value: landmarks.mouthPos.clone() };
    shader.uniforms.uEyeLPos = { value: landmarks.eyeLPos.clone() };
    shader.uniforms.uEyeRPos = { value: landmarks.eyeRPos.clone() };
    shader.uniforms.uNosePos = { value: landmarks.nosePos.clone() };
    shader.uniforms.uHeadCenter = { value: landmarks.headCenter.clone() };
    shader.uniforms.uHeadHeight = { value: landmarks.headHeight };
    shader.uniforms.uHeadHalfW = { value: landmarks.headHalfWidth };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vAeWorldPos;
        varying vec3 vAeWorldNormal;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vec4 aeWp = modelMatrix * vec4( transformed, 1.0 );
        vAeWorldPos = aeWp.xyz;
        vAeWorldNormal = normalize( mat3( modelMatrix ) * objectNormal );`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uMouthPos;
        uniform vec3 uEyeLPos;
        uniform vec3 uEyeRPos;
        uniform vec3 uNosePos;
        uniform vec3 uHeadCenter;
        uniform float uHeadHeight;
        uniform float uHeadHalfW;
        varying vec3 vAeWorldPos;
        varying vec3 vAeWorldNormal;

        float aeHash31(vec3 p) {
          p = fract(p * 0.1031);
          p += dot(p, p.yzx + 33.33);
          return fract((p.x + p.y) * p.z);
        }

        float aeNoise3(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          float n000 = aeHash31(i + vec3(0.0, 0.0, 0.0));
          float n100 = aeHash31(i + vec3(1.0, 0.0, 0.0));
          float n010 = aeHash31(i + vec3(0.0, 1.0, 0.0));
          float n110 = aeHash31(i + vec3(1.0, 1.0, 0.0));
          float n001 = aeHash31(i + vec3(0.0, 0.0, 1.0));
          float n101 = aeHash31(i + vec3(1.0, 0.0, 1.0));
          float n011 = aeHash31(i + vec3(0.0, 1.0, 1.0));
          float n111 = aeHash31(i + vec3(1.0, 1.0, 1.0));
          return mix(
            mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
            mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
            f.z
          );
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        // 1. Subtle 3D world-space skin tone & pore micro-grain (UV-free)
        float macroTone = aeNoise3(vAeWorldPos * 14.0) - 0.5;
        float finePore = aeNoise3(vAeWorldPos * 125.0) - 0.5;
        vec3 warmSkin = diffuseColor.rgb;
        warmSkin += vec3(0.022, 0.010, 0.006) * macroTone + vec3(0.012, 0.009, 0.008) * finePore;

        // 2. Soft anatomical facial tinting anchored to exact GLB landmarks (front-facing only)
        float faceMask = smoothstep(uHeadCenter.y - uHeadHeight * 0.72, uHeadCenter.y - uHeadHeight * 0.42, vAeWorldPos.y);
        float frontFacing = smoothstep(0.05, 0.55, vAeWorldNormal.z);

        // Natural rose-terracotta lips around mouth fissure
        vec3 dMouth = (vAeWorldPos - uMouthPos) / vec3(0.026, 0.011, 0.028);
        float lipMask = (1.0 - smoothstep(0.55, 1.15, length(dMouth))) * frontFacing * faceMask;
        warmSkin = mix(warmSkin, vec3(0.68, 0.34, 0.31), lipMask * 0.58);

        // Subtle warm blush over cheekbones, nose tip, and outer ear rims
        vec3 dNose = (vAeWorldPos - uNosePos) / vec3(0.022, 0.024, 0.032);
        float noseWarmth = (1.0 - smoothstep(0.35, 1.25, length(dNose))) * frontFacing * faceMask;
        float cheekMask = (1.0 - smoothstep(0.022, 0.062, length(vec2(abs(vAeWorldPos.x) - 0.040, vAeWorldPos.y - (uEyeLPos.y - 0.026))))) * frontFacing * faceMask;
        float earZone = smoothstep(uHeadHalfW * 0.86, uHeadHalfW * 1.12, abs(vAeWorldPos.x)) * faceMask * (1.0 - smoothstep(0.04, 0.09, abs(vAeWorldPos.y - (uEyeLPos.y - 0.015))));
        warmSkin = mix(warmSkin, vec3(0.84, 0.51, 0.43), clamp(noseWarmth * 0.16 + cheekMask * 0.18 + earZone * 0.24, 0.0, 0.32));

        // Gentle orbital shadow & natural brow arch depth
        float dEyeL = length((vAeWorldPos - uEyeLPos) / vec3(0.023, 0.015, 0.030));
        float dEyeR = length((vAeWorldPos - uEyeRPos) / vec3(0.023, 0.015, 0.030));
        float orbitShadow = (1.0 - smoothstep(0.55, 1.28, min(dEyeL, dEyeR))) * frontFacing * faceMask;
        warmSkin *= (1.0 - orbitShadow * 0.14);

        // Soft natural brow line subtly above orbits
        vec3 dBrowL = (vAeWorldPos - (uEyeLPos + vec3(0.0, 0.018, 0.012))) / vec3(0.023, 0.0050, 0.024);
        vec3 dBrowR = (vAeWorldPos - (uEyeRPos + vec3(0.0, 0.018, 0.012))) / vec3(0.023, 0.0050, 0.024);
        float browMask = (1.0 - smoothstep(0.55, 1.18, min(length(dBrowL), length(dBrowR)))) * frontFacing * faceMask;
        warmSkin = mix(warmSkin, vec3(0.30, 0.21, 0.16), browMask * 0.32);

        diffuseColor.rgb = warmSkin;`
      )
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
        // 3. Warm subsurface scattering (SSS) wrap-lighting for alive organic shadow transitions
        vec3 aeN = normalize(vAeWorldNormal);
        vec3 aeKeyDir = normalize(vec3(0.45, 0.62, 0.65));
        float ndl = dot(aeN, aeKeyDir);
        float sssBand = smoothstep(-0.45, 0.12, ndl) * (1.0 - smoothstep(0.10, 0.72, ndl));
        float viewGrazing = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 2.2);
        reflectedLight.directDiffuse += vec3(0.79, 0.36, 0.28) * diffuseColor.rgb * (sssBand * 0.24 + viewGrazing * 0.10);`
      );
  };

  return mat;
}

/**
 * Creates a lifelike, strictly straight-ahead (+Z) anatomical eyeball material:
 * - Uses object-local coordinates on a unit-centered SphereGeometry so Pupil (r=0.145)
 *   and Striated Hazel Iris (r=0.355) share the EXACT SAME optical center (0, 0, 1) with 0° deviation!
 * - Glossy wet corneal clearcoat catchlight + warm ivory sclera.
 */
export function createLifelikeEyeMaterial(
  _eyeCenterWorld: THREE.Vector3,
  clippingPlanes: THREE.Plane[]
): THREE.MeshPhysicalMaterial {
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f2ece4'),
    roughness: 0.14,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    side: THREE.FrontSide,
    clippingPlanes,
    clipShadows: true
  });

  mat.customProgramCacheKey = () => 'lifelike-human-eye-concentric-v5';

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vEyeLocalDir;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        // Exact object-space unit sphere direction -> strictly concentric pupil & iris along +Z!
        vEyeLocalDir = normalize(position);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vEyeLocalDir;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 rel = normalize(vEyeLocalDir);
        // Strictly straight-ahead (+Z) optical axis: pupil & iris share exact center (0, 0)
        float fwd = rel.z;
        float r = length(rel.xy);
        float ang = atan(rel.y, rel.x);

        vec3 scleraCol = mix(vec3(0.95, 0.92, 0.89), vec3(0.87, 0.74, 0.71), smoothstep(0.42, 0.96, r));

        if (fwd > 0.35) {
          float fibers = 0.5 + 0.5 * sin(ang * 38.0 + sin(ang * 13.0) * 1.8 + r * 26.0);
          vec3 irisInner = vec3(0.50, 0.33, 0.17);
          vec3 irisMid = vec3(0.27, 0.19, 0.11);
          vec3 irisLimbus = vec3(0.10, 0.08, 0.07);
          float irisFrac = clamp((r - 0.145) / 0.21, 0.0, 1.0);
          vec3 irisCol = mix(irisInner, irisMid, smoothstep(0.0, 0.65, irisFrac));
          irisCol = mix(irisCol, irisLimbus, smoothstep(0.76, 1.0, irisFrac));
          irisCol *= (0.86 + 0.28 * fibers);

          vec3 pupilCol = vec3(0.02, 0.025, 0.04);

          float inIris = 1.0 - smoothstep(0.335, 0.365, r);
          float inPupil = 1.0 - smoothstep(0.135, 0.155, r);
          vec3 eyeCol = mix(scleraCol, irisCol, inIris);
          eyeCol = mix(eyeCol, pupilCol, inPupil);
          diffuseColor.rgb = eyeCol;
        } else {
          diffuseColor.rgb = scleraCol;
        }`
      );
  };

  return mat;
}
