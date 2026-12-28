import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchMedicalModels } from './fetch-medical-models.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// 1. Copy open-anatomy-3d whole-body GLBs
const srcDir = resolve(root, 'node_modules/open-anatomy-3d/models');
const destDir = resolve(root, 'public/models');

if (!existsSync(srcDir)) {
  console.warn('[copy-models] open-anatomy-3d/models not found, skipping base GLB copy.');
} else {
  mkdirSync(destDir, { recursive: true });
  for (const file of ['anatomy-male.glb', 'anatomy-female.glb']) {
    const from = resolve(srcDir, file);
    const to = resolve(destDir, file);
    if (existsSync(from)) {
      copyFileSync(from, to);
      console.log(`[copy-models] Copied ${file} -> public/models/${file}`);
    }
  }
}

// 2. Copy Three.js Draco glTF decoder assets for 100% offline/Pages Draco GLB loading
const dracoSrcDir = resolve(root, 'node_modules/three/examples/jsm/libs/draco/gltf');
const dracoDestDir = resolve(root, 'public/draco');

if (!existsSync(dracoSrcDir)) {
  console.warn('[copy-models] three Draco decoder directory not found, skipping Draco copy.');
} else {
  mkdirSync(dracoDestDir, { recursive: true });
  for (const file of ['draco_decoder.js', 'draco_decoder.wasm', 'draco_wasm_wrapper.js']) {
    const from = resolve(dracoSrcDir, file);
    const to = resolve(dracoDestDir, file);
    if (existsSync(from)) {
      copyFileSync(from, to);
      console.log(`[copy-models] Copied ${file} -> public/draco/${file}`);
    }
  }
}

// 3. Fetch real medical 3D scan GLBs (BodyParts3D / Z-Anatomy via OrganUI & nqwrc/3d-anatomy)
try {
  await fetchMedicalModels({ concurrency: 6 });
} catch (err) {
  console.warn(`[copy-models] Warning: ${err instanceof Error ? err.message : String(err)}`);
  if (process.env.CI === 'true') {
    process.exit(1);
  }
}
