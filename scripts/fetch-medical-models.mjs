import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const destDir = resolve(root, 'public/models/medical');

const ORGANUI_BASE = 'https://raw.githubusercontent.com/organui';
const Z_ANATOMY_BASE = 'https://raw.githubusercontent.com/nqwrc/3d-anatomy/master/public/models';

export const MEDICAL_MODELS = [
  // OrganUI (BodyParts3D & Z-Anatomy multi-part medical scans)
  { file: 'ear.glb', url: `${ORGANUI_BASE}/ear-3d/main/public/models/ear.glb` },
  { file: 'eye.glb', url: `${ORGANUI_BASE}/eye-3d/main/public/models/eye.glb` },
  { file: 'heart.glb', url: `${ORGANUI_BASE}/heart-3d/main/public/models/heart.glb` },
  { file: 'brain.glb', url: `${ORGANUI_BASE}/brain-3d/main/public/models/brain.glb` },
  { file: 'lungs.glb', url: `${ORGANUI_BASE}/lungs-3d/main/public/models/lungs.glb` },
  { file: 'liver.glb', url: `${ORGANUI_BASE}/liver-3d/main/public/models/liver.glb` },
  { file: 'gallbladder.glb', url: `${ORGANUI_BASE}/gallbladder-3d/main/public/models/gallbladder.glb` },
  { file: 'stomach.glb', url: `${ORGANUI_BASE}/stomach-3d/main/public/models/stomach.glb` },
  { file: 'pharynx.glb', url: `${ORGANUI_BASE}/pharynx-3d/main/public/models/pharynx.glb` },
  { file: 'larynx.glb', url: `${ORGANUI_BASE}/larynx-3d/main/public/models/larynx.glb` },
  { file: 'lymph-node.glb', url: `${ORGANUI_BASE}/lymph-3d/main/public/models/lymph-node.glb` },
  { file: 'skin.glb', url: `${ORGANUI_BASE}/skin-3d/main/public/models/skin.glb` },
  { file: 'reproductive.glb', url: `${ORGANUI_BASE}/uterus-3d/main/public/models/reproductive.glb` },
  { file: 'prostate.glb', url: `${ORGANUI_BASE}/prostate-3d/main/public/models/prostate.glb` },
  { file: 'kidneys.glb', url: `${ORGANUI_BASE}/kidneys-3d/main/public/models/kidneys.glb` },
  { file: 'bladder.glb', url: `${ORGANUI_BASE}/bladder-3d/main/public/models/bladder.glb` },
  { file: 'tongue.glb', url: `${ORGANUI_BASE}/tongue-3d/main/public/models/tongue.glb` },
  { file: 'teeth.glb', url: `${ORGANUI_BASE}/teeth-3d/main/public/models/teeth.glb` },
  { file: 'esophagus.glb', url: `${ORGANUI_BASE}/esophagus-3d/main/public/models/esophagus.glb` },
  { file: 'pancreas.glb', url: `${ORGANUI_BASE}/pancreas-3d/main/public/models/pancreas.glb` },
  { file: 'intestines.glb', url: `${ORGANUI_BASE}/intestines-3d/main/public/models/intestines.glb` },
  { file: 'thyroid.glb', url: `${ORGANUI_BASE}/thyroid-3d/main/public/models/thyroid.glb` },
  { file: 'spleen.glb', url: `${ORGANUI_BASE}/spleen-3d/main/public/models/spleen.glb` },
  { file: 'thymus.glb', url: `${ORGANUI_BASE}/thymus-3d/main/public/models/thymus.glb` },
  { file: 'adrenals.glb', url: `${ORGANUI_BASE}/adrenals-3d/main/public/models/adrenals.glb` },
  { file: 'spinal-cord.glb', url: `${ORGANUI_BASE}/spinal-cord-3d/main/public/models/spinal-cord.glb` },
  { file: 'skeleton.glb', url: `${ORGANUI_BASE}/skeleton-3d/main/public/models/skeleton.glb` },
  { file: 'vessels.glb', url: `${ORGANUI_BASE}/vessels-3d/main/public/models/vessels.glb` },
  { file: 'muscles.glb', url: `${ORGANUI_BASE}/muscles-3d/main/public/models/muscles.glb` },

  // Z-Anatomy whole-body fine systems (Draco-compressed GLBs)
  { file: 'z-lymphatic.glb', url: `${Z_ANATOMY_BASE}/lymphatic.glb` },
  { file: 'z-nervous.glb', url: `${Z_ANATOMY_BASE}/nervous.glb` },
  { file: 'z-cardiovascular.glb', url: `${Z_ANATOMY_BASE}/cardiovascular.glb` },
];

const GLB_MAGIC = 0x46546c67; // "glTF"

function isValidGLBFile(filePath) {
  if (!existsSync(filePath)) return false;
  try {
    const buf = readFileSync(filePath);
    if (buf.length < 20) return false;
    return buf.readUInt32LE(0) === GLB_MAGIC && buf.readUInt32LE(8) === buf.length;
  } catch {
    return false;
  }
}

async function downloadOne({ file, url }, attempt = 1) {
  const target = resolve(destDir, file);
  if (isValidGLBFile(target)) {
    return { file, status: 'skipped' };
  }

  const tmp = `${target}.tmp-${process.pid}`;
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(45_000),
      headers: { 'User-Agent': 'AnatomyExplorer/fetch-medical-models' },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    const arrayBuf = await res.arrayBuffer();
    const buf = Buffer.from(arrayBuf);
    if (buf.length < 20 || buf.readUInt32LE(0) !== GLB_MAGIC) {
      throw new Error(`Invalid GLB header (${buf.length} bytes)`);
    }
    writeFileSync(tmp, buf);
    renameSync(tmp, target);
    return { file, status: 'downloaded', bytes: buf.length };
  } catch (err) {
    if (existsSync(tmp)) rmSync(tmp, { force: true });
    if (attempt < 2) {
      return downloadOne({ file, url }, attempt + 1);
    }
    throw new Error(`${file}: ${err instanceof Error ? err.message : String(err)}`);
  }
}

export async function fetchMedicalModels({ concurrency = 6 } = {}) {
  mkdirSync(destDir, { recursive: true });
  const queue = [...MEDICAL_MODELS];
  const results = [];
  const errors = [];

  async function worker() {
    while (queue.length > 0) {
      const item = queue.shift();
      if (!item) break;
      try {
        const res = await downloadOne(item);
        results.push(res);
        if (res.status === 'downloaded') {
          console.log(`[fetch-medical-models] Downloaded ${res.file} (${(res.bytes / 1024).toFixed(1)} KB)`);
        }
      } catch (err) {
        errors.push(err instanceof Error ? err.message : String(err));
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, () => worker()));

  const downloaded = results.filter((r) => r.status === 'downloaded').length;
  const skipped = results.filter((r) => r.status === 'skipped').length;
  console.log(
    `[fetch-medical-models] Ready: ${downloaded} downloaded, ${skipped} cached, ${errors.length} failed (total ${MEDICAL_MODELS.length}).`
  );

  if (errors.length > 0) {
    throw new Error(`Failed to fetch ${errors.length} medical GLB(s):\n- ${errors.join('\n- ')}`);
  }
  return results;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  fetchMedicalModels().catch((err) => {
    console.error(`[fetch-medical-models] ERROR: ${err.message}`);
    process.exit(1);
  });
}
