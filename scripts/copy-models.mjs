import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = resolve(root, 'node_modules/open-anatomy-3d/models');
const destDir = resolve(root, 'public/models');

if (!existsSync(srcDir)) {
  console.warn('[copy-models] open-anatomy-3d/models not found, skipping copy.');
  process.exit(0);
}

mkdirSync(destDir, { recursive: true });
for (const file of ['anatomy-male.glb', 'anatomy-female.glb']) {
  const from = resolve(srcDir, file);
  const to = resolve(destDir, file);
  if (existsSync(from)) {
    copyFileSync(from, to);
    console.log(`[copy-models] Copied ${file} -> public/models/${file}`);
  }
}
