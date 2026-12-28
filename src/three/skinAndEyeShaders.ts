import * as THREE from 'three';

export interface FacialSkinLandmarks {
  mouthPos: THREE.Vector3;
  eyeLPos: THREE.Vector3;
  eyeRPos: THREE.Vector3;
  nosePos: THREE.Vector3;
  headCenter: THREE.Vector3;
  headHeight: number;
  headHalfWidth: number;
}

/**
 * Extracts exact anatomical facial landmarks from the loaded GLB scene
 * so our UV-free world-space skin & eyeball shaders align accurately on BOTH Male and Female!
 */
export function extractFacialLandmarks(root: THREE.Object3D): FacialSkinLandmarks {
  root.updateMatrixWorld(true);
  const boxes = new Map<string, THREE.Box3>();
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const key = node.userData.meshKey || node.name || node.parent?.name || '';
    if (!['skull', 'mandible', 'teeth', 'eye_l', 'eye_r'].includes(key)) return;
    const box = boxes.get(key) ?? new THREE.Box3();
    box.expandByObject(node);
    boxes.set(key, box);
  });

  const skullBox = boxes.get('skull');
  const mandBox = boxes.get('mandible');
  const teethBox = boxes.get('teeth');
  const eyeLBox = boxes.get('eye_l');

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

  // Symmetric conjugate-gaze eye centers derived from clean eye_l (avoids GLB eye_r optic-tail skew)
  const eyeLPos = eyeLBox
    ? new THREE.Vector3(
        Math.max(0.024, eyeLBox.getCenter(new THREE.Vector3()).x),
        eyeLBox.getCenter(new THREE.Vector3()).y,
        eyeLBox.max.z - 0.012
      )
    : new THREE.Vector3(0.030, headCenter.y - skullSize.y * 0.14, frontZ - 0.025);
  const eyeRPos = new THREE.Vector3(-eyeLPos.x, eyeLPos.y, eyeLPos.z);

  const mouthY = teethBox
    ? teethBox.min.y + (teethBox.max.y - teethBox.min.y) * 0.58
    : chinY + headHeight * 0.24;
  const mouthZ = teethBox ? teethBox.max.z + 0.010 : frontZ - 0.002;
  const mouthPos = new THREE.Vector3(0, mouthY, mouthZ);

  const nosePos = new THREE.Vector3(0, (eyeLPos.y + mouthY) * 0.52, frontZ + 0.012);

  return {
    mouthPos,
    eyeLPos,
    eyeRPos,
    nosePos,
    headCenter,
    headHeight,
    headHalfWidth
  };
}

/**
 * Creates a lifelike, UV-free human skin material shared by body `skin` and outer `ear_auricle_l/r`:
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

  mat.customProgramCacheKey = () => 'lifelike-human-skin-v3';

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
        float dEyeL = length((vAeWorldPos - uEyeLPos) / vec3(0.024, 0.016, 0.032));
        float dEyeR = length((vAeWorldPos - uEyeRPos) / vec3(0.024, 0.016, 0.032));
        float orbitShadow = (1.0 - smoothstep(0.55, 1.28, min(dEyeL, dEyeR))) * frontFacing * faceMask;
        warmSkin *= (1.0 - orbitShadow * 0.14);

        // Soft natural brow line subtly above orbits
        vec3 dBrowL = (vAeWorldPos - (uEyeLPos + vec3(0.0, 0.019, 0.008))) / vec3(0.024, 0.0055, 0.024);
        vec3 dBrowR = (vAeWorldPos - (uEyeRPos + vec3(0.0, 0.019, 0.008))) / vec3(0.024, 0.0055, 0.024);
        float browMask = (1.0 - smoothstep(0.55, 1.18, min(length(dBrowL), length(dBrowR)))) * frontFacing * faceMask;
        warmSkin = mix(warmSkin, vec3(0.30, 0.21, 0.16), browMask * 0.34);

        diffuseColor.rgb = warmSkin;`
      )
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
        // 3. Warm subsurface scattering (SSS) wrap-lighting for alive organic shadow transitions
        vec3 aeN = normalize(vAeWorldNormal);
        vec3 aeKeyDir = normalize(vec3(0.45, 0.62, 0.65));
        float ndl = dot(aeN, aeKeyDir);
        // Peak warm red-peach subsurface scatter right across the shadow terminator (ndl ~ 0)
        float sssBand = smoothstep(-0.45, 0.12, ndl) * (1.0 - smoothstep(0.10, 0.72, ndl));
        float viewGrazing = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 2.2);
        reflectedLight.directDiffuse += vec3(0.79, 0.36, 0.28) * diffuseColor.rgb * (sssBand * 0.24 + viewGrazing * 0.10);`
      );
  };

  return mat;
}

/**
 * Creates a lifelike front-facing anatomical eyeball material for `eye_l` / `eye_r` (UV-free!):
 * - Warm natural ivory sclera with subtle equatorial warmth
 * - Dark limbal ring + striated warm hazel-brown iris + jet-black pupil centered along +Z gaze axis
 * - Glossy wet corneal clearcoat catchlight!
 */
export function createLifelikeEyeMaterial(
  eyeCenterWorld: THREE.Vector3,
  clippingPlanes: THREE.Plane[]
): THREE.MeshPhysicalMaterial {
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f2ece4'),
    roughness: 0.14,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    side: THREE.DoubleSide,
    clippingPlanes,
    clipShadows: true
  });

  mat.customProgramCacheKey = () => 'lifelike-human-eye-v3';

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uEyeCenter = { value: eyeCenterWorld.clone() };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vEyeWorldPos;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vEyeWorldPos = (modelMatrix * vec4( transformed, 1.0 )).xyz;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uEyeCenter;
        varying vec3 vEyeWorldPos;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 rel = normalize(vEyeWorldPos - uEyeCenter);
        // Front-facing (+Z) optical axis polar coordinates
        float fwd = rel.z;
        float r = length(rel.xy);
        float ang = atan(rel.y, rel.x);

        // Warm natural ivory sclera with subtle vascular periphery
        vec3 scleraCol = mix(vec3(0.94, 0.91, 0.88), vec3(0.86, 0.72, 0.69), smoothstep(0.45, 0.96, r));

        if (fwd > 0.25) {
          // Striated hazel-brown iris with collarette & dark limbal ring
          float fibers = 0.5 + 0.5 * sin(ang * 38.0 + sin(ang * 13.0) * 2.0 + r * 22.0);
          vec3 irisInner = vec3(0.49, 0.32, 0.17);
          vec3 irisMid = vec3(0.28, 0.19, 0.12);
          vec3 irisLimbus = vec3(0.12, 0.09, 0.08);
          float irisFrac = clamp((r - 0.16) / 0.28, 0.0, 1.0);
          vec3 irisCol = mix(irisInner, irisMid, smoothstep(0.0, 0.65, irisFrac));
          irisCol = mix(irisCol, irisLimbus, smoothstep(0.72, 1.0, irisFrac));
          irisCol *= (0.86 + 0.28 * fibers);

          vec3 pupilCol = vec3(0.025, 0.03, 0.045);

          float inIris = 1.0 - smoothstep(0.41, 0.46, r);
          float inPupil = 1.0 - smoothstep(0.155, 0.185, r);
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
