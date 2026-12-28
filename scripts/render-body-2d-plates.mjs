import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const TEMP_HTML = path.join(ROOT, 'render-body-2d-temp.html');
const OUT_DIR = path.join(ROOT, 'public', 'plates');
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = 9231;
const USER_DATA = 'C:\\Users\\stefa\\AppData\\Local\\Temp\\edge-body2d-cdp';
const DEV_URL = 'http://localhost:5173/render-body-2d-temp.html';

const HTML_CONTENT = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>html, body { margin: 0; padding: 0; background: #f7f5f0; overflow: hidden; }</style>
  </head>
  <body>
    <script type="module">
      import * as THREE from 'three';
      import { loadAnatomyGLTF } from '/src/three/anatomyModelCache.ts';
      import { buildRealisticMaterial, hasValidUVs, resolveMeshMeta } from '/src/three/anatomyMeshMap.ts';
      import { createLifelikeEyeMaterial, createLifelikeSkinMaterial, extractFacialLandmarks } from '/src/three/skinAndEyeShaders.ts';
      import { buildAnatomicalAugmentsFromGLB } from '/src/components/Body3D/builders/buildAnatomicalAugments.ts';

      const W = 1200, H = 1600;
      const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(1);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      document.body.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#f7f5f0');

      // Warm portrait medical-atlas studio lighting
      scene.add(new THREE.HemisphereLight('#fffbf5', '#9c9288', 1.15));
      const key = new THREE.DirectionalLight('#fff4e6', 1.48);
      key.position.set(2.2, 3.2, 4.2);
      scene.add(key);
      const fill = new THREE.DirectionalLight('#e2ecff', 0.72);
      fill.position.set(-2.6, 1.8, 2.8);
      scene.add(fill);
      const rim = new THREE.DirectionalLight('#ffedd5', 0.56);
      rim.position.set(0.2, 2.2, -4.0);
      scene.add(rim);

      function setupOrtho(rootBox, pad = 1.08) {
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        rootBox.getSize(size);
        rootBox.getCenter(center);
        const aspect = W / H;
        const halfH = Math.max(size.y * 0.5, (size.x * 0.5) / aspect) * pad;
        const halfW = halfH * aspect;
        const cam = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, -10, 10);
        cam.position.set(center.x, center.y, center.z + 3);
        cam.lookAt(center);
        return cam;
      }

      async function prepareSex(sex) {
        const gltf = await loadAnatomyGLTF(sex);
        const root = gltf.scene.clone(true);
        root.updateMatrixWorld(true);
        const landmarks = extractFacialLandmarks(root);
        const clippingPlanes = [];
        const baseSkinMat = createLifelikeSkinMaterial(landmarks, clippingPlanes);
        baseSkinMat.opacity = 1.0;

        const ghostSkinMat = new THREE.MeshPhysicalMaterial({
          color: '#dcc7b7',
          roughness: 0.72,
          metalness: 0,
          transparent: true,
          opacity: 0.14,
          depthWrite: false,
          side: THREE.DoubleSide
        });

        const ghostBoneMat = new THREE.MeshPhysicalMaterial({
          color: '#d8ceb8',
          roughness: 0.65,
          metalness: 0,
          transparent: true,
          opacity: 0.16,
          depthWrite: false,
          side: THREE.DoubleSide
        });

        const items = [];
        root.traverse((obj) => {
          if (!obj.isMesh) return;
          obj.visible = false;
          const origKey = obj.parent?.name && obj.parent.name !== 'skin' && obj.parent.name !== 'skeleton' && obj.parent.name !== 'muscles' && obj.parent.name !== 'organs' && obj.parent.name !== 'vessels' && obj.parent.name !== 'nerves' && obj.name.startsWith('mesh') ? obj.parent.name : (obj.name || obj.parent?.name || '');
          const isSkinRaw = origKey.toLowerCase().includes('skin') || obj.parent?.name?.toLowerCase() === 'skin';
          const meta = resolveMeshMeta(obj.name, obj.parent?.name);
          if (!meta && !isSkinRaw) return;
          const isSkin = isSkinRaw || meta?.layer === 'skin';
          const isEye = meta?.organId === 'auge' || origKey.includes('eye_');
          // Hide corrupted GLB meshes replaced by real scans
          if (origKey === 'larynx' || origKey === 'pharynx' || origKey === 'spinal_cord' || meta?.organId === 'kehlkopf' || meta?.organId === 'rachen') {
            obj.visible = false;
            return;
          }
          let mat;
          if (isSkin) {
            mat = baseSkinMat;
          } else if (isEye) {
            obj.position.z -= 0.0015;
            const isLeft = origKey.includes('eye_l') || (obj.parent?.name || '').includes('eye_l');
            const eyeCenter = (isLeft ? landmarks.eyeLPos : landmarks.eyeRPos).clone();
            eyeCenter.z -= 0.0015;
            mat = createLifelikeEyeMaterial(eyeCenter, clippingPlanes);
          } else {
            mat = buildRealisticMaterial(meta, clippingPlanes);
            mat.side = THREE.DoubleSide;
          }
          obj.material = mat;
          items.push({
            mesh: obj,
            key: origKey,
            layer: isSkin ? 'skin' : meta.layer,
            organId: isSkin ? 'haut' : meta.organId,
            origMat: mat,
            origOpacity: mat.opacity ?? 1,
            origTransparent: mat.transparent ?? false,
            isAugmented: false,
            isSkinMesh: isSkin
          });
        });

        const aug = await buildAnatomicalAugmentsFromGLB(root, sex, landmarks, clippingPlanes);
        for (const e of aug.entries) {
          if (e.layer === 'skin') {
            e.mesh.material = baseSkinMat;
          }
          items.push({
            mesh: e.mesh,
            key: e.meshKey,
            layer: e.layer,
            organId: e.organId,
            origMat: e.mesh.material,
            origOpacity: e.origOpacity,
            origTransparent: e.origTransparent,
            isAugmented: true,
            isSkinMesh: e.layer === 'skin'
          });
        }

        const wrapper = new THREE.Group();
        wrapper.add(root);
        wrapper.add(aug.group);
        wrapper.updateMatrixWorld(true);
        const bodyBox = new THREE.Box3().setFromObject(root.getObjectByName('skin') || root);
        return { wrapper, items, bodyBox, baseSkinMat, ghostSkinMat, ghostBoneMat, sex };
      }

      function applyMode(prep, mode) {
        const { items, baseSkinMat, ghostSkinMat, ghostBoneMat, sex } = prep;
        baseSkinMat.opacity = 1.0;
        baseSkinMat.transparent = false;
        baseSkinMat.depthWrite = true;
        baseSkinMat.needsUpdate = true;

        for (const it of items) {
          const isAugmented = it.isAugmented;
          it.mesh.material = it.origMat;
          it.mesh.visible = false;
          if (it.origMat !== baseSkinMat && it.origMat !== ghostSkinMat && it.origMat !== ghostBoneMat) {
            it.origMat.opacity = it.origOpacity;
            it.origMat.transparent = it.origTransparent;
            it.origMat.depthWrite = !it.origTransparent;
          }

          if (!isAugmented && sex === 'female' && (it.key === 'quadriceps_l' || it.key === 'quadriceps_r' || it.key === 'gluteal_l' || it.key === 'gluteal_r')) {
            continue;
          }
          if (mode === 'skin') {
            if (it.isSkinMesh || it.organId === 'auge') {
              it.mesh.visible = true;
            }
          } else if (mode === 'muscles') {
            if (it.layer === 'muscles' || it.organId === 'auge' || it.key === 'teeth' || it.key === 'skull' || it.key === 'clavicle_l' || it.key === 'clavicle_r' || it.key === 'patella_l' || it.key === 'patella_r') {
              it.mesh.visible = true;
            }
          } else if (mode === 'organs') {
            if (it.layer === 'organs') {
              it.mesh.visible = true;
            }
            if (it.key === 'lung_l' || it.key === 'lung_r') {
              it.mesh.visible = false; // show solid sculpted lungs.glb instead
            }
            if (it.isSkinMesh && !it.isAugmented) {
              it.mesh.material = ghostSkinMat;
              it.mesh.visible = true;
            }
            if (it.key === 'ribs_l' || it.key === 'ribs_r' || it.key === 'pelvis' || it.key === 'skull') {
              it.mesh.material = ghostBoneMat;
              it.mesh.visible = true;
            }
          } else if (mode === 'vessels') {
            if (it.layer === 'vessels' || it.organId === 'herz') {
              it.mesh.visible = true;
            }
            if (it.isSkinMesh && !it.isAugmented) {
              it.mesh.material = ghostSkinMat;
              it.mesh.visible = true;
            }
          } else if (mode === 'nerves') {
            if (it.layer === 'nerves' || it.organId === 'grosshirn' || it.organId === 'kleinhirn' || it.organId === 'hirnstamm') {
              it.mesh.visible = true;
            }
            if (it.isSkinMesh && !it.isAugmented) {
              it.mesh.material = ghostSkinMat;
              it.mesh.visible = true;
            }
          } else if (mode === 'lymph') {
            if (
              it.layer === 'lymphEndocrine' ||
              it.organId === 'thymus' ||
              it.organId === 'milz' ||
              it.organId === 'schilddruese' ||
              it.organId === 'nebennieren' ||
              it.organId === 'hypothalamus-hypophyse'
            ) {
              it.mesh.visible = true;
            }
            if (it.isSkinMesh && !it.isAugmented) {
              it.mesh.material = ghostSkinMat;
              it.mesh.visible = true;
            }
            if (it.key === 'ribs_l' || it.key === 'ribs_r' || it.key === 'pelvis' || it.key === 'skull') {
              it.mesh.material = ghostBoneMat;
              it.mesh.visible = true;
            }
          }
        }
      }

      window.__RESULTS__ = {};
      window.__DONE__ = false;

      async function run() {
        try {
          const male = await prepareSex('male');
          const maleCam = setupOrtho(male.bodyBox, 1.07);
          scene.add(male.wrapper);
          for (const [mode, fname] of [
            ['skin', 'body-skin-male.jpg'],
            ['muscles', 'body-muscles-male.jpg'],
            ['organs', 'body-organs-male.jpg'],
            ['vessels', 'body-vessels.jpg'],
            ['nerves', 'body-nerves.jpg'],
            ['lymph', 'body-lymph.jpg']
          ]) {
            applyMode(male, mode);
            renderer.render(scene, maleCam);
            window.__RESULTS__[fname] = renderer.domElement.toDataURL('image/jpeg', 0.90);
          }
          scene.remove(male.wrapper);

          const female = await prepareSex('female');
          const femaleCam = setupOrtho(female.bodyBox, 1.07);
          scene.add(female.wrapper);
          for (const [mode, fname] of [
            ['skin', 'body-skin-female.jpg'],
            ['muscles', 'body-muscles-female.jpg'],
            ['organs', 'body-organs-female.jpg']
          ]) {
            applyMode(female, mode);
            renderer.render(scene, femaleCam);
            window.__RESULTS__[fname] = renderer.domElement.toDataURL('image/jpeg', 0.90);
          }
          scene.remove(female.wrapper);
        } catch (err) {
          window.__ERROR__ = String(err && err.stack ? err.stack : err);
        } finally {
          window.__DONE__ = true;
        }
      }
      run();
    </script>
  </body>
</html>
`;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(USER_DATA, { recursive: true });
fs.writeFileSync(TEMP_HTML, HTML_CONTENT, 'utf8');

const proc = spawn(
  EDGE,
  [
    '--headless=new',
    '--disable-gpu-sandbox',
    '--enable-webgl',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${USER_DATA}`,
    '--window-size=1200,1600',
    'about:blank'
  ],
  { stdio: 'ignore' }
);

async function waitJson(url) {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return await r.json();
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Timed out waiting for Edge CDP');
}

try {
  const targets = await waitJson(`http://127.0.0.1:${PORT}/json/list`);
  const page = targets.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.onopen = res;
    ws.onerror = rej;
  });

  let seq = 1;
  const send = (method, params = {}) =>
    new Promise((res, rej) => {
      const cid = seq++;
      const handler = (ev) => {
        const msg = JSON.parse(ev.data);
        if (msg.id === cid) {
          ws.removeEventListener('message', handler);
          msg.error ? rej(msg.error) : res(msg.result);
        }
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id: cid, method, params }));
    });

  await send('Page.navigate', { url: DEV_URL });

  let done = false;
  for (let i = 0; i < 240; i++) {
    await new Promise((r) => setTimeout(r, 500));
    const check = await send('Runtime.evaluate', {
      expression: 'window.__DONE__ === true',
      returnByValue: true
    });
    if (check.result?.value === true) {
      done = true;
      break;
    }
  }
  if (!done) throw new Error('Timed out waiting for renders');

  const errRes = await send('Runtime.evaluate', {
    expression: 'window.__ERROR__ || null',
    returnByValue: true
  });
  if (errRes.result?.value) throw new Error('Page error: ' + errRes.result.value);

  const keysRes = await send('Runtime.evaluate', {
    expression: 'Object.keys(window.__RESULTS__)',
    returnByValue: true
  });
  const keys = keysRes.result?.value || [];

  for (const fname of keys) {
    const dataRes = await send('Runtime.evaluate', {
      expression: `window.__RESULTS__[${JSON.stringify(fname)}]`,
      returnByValue: true
    });
    const dataUrl = dataRes.result?.value;
    const b64 = dataUrl.replace(/^data:image\/jpeg;base64,/, '');
    const outPath = path.join(OUT_DIR, fname);
    fs.writeFileSync(outPath, Buffer.from(b64, 'base64'));
    console.log(`SAVED ${fname} (${fs.statSync(outPath).size} B)`);
  }

  ws.close();
} finally {
  try {
    proc.kill();
  } catch {}
  try {
    fs.unlinkSync(TEMP_HTML);
  } catch {}
}
