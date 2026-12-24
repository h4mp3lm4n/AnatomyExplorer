import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import type { BiologicalSex } from '../types/anatomy';

const cache = new Map<BiologicalSex, Promise<GLTF>>();

function getLoader(): GLTFLoader {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  return loader;
}

/**
 * Loads and caches the decoded ~1M-triangle open-anatomy-3d GLB for the requested sex.
 * Subsequent callers (Body3DViewer, Exploded3DViewer) reuse the cached scene instantaneously.
 */
export function loadAnatomyGLTF(sex: BiologicalSex): Promise<GLTF> {
  const existing = cache.get(sex);
  if (existing) return existing;

  const url = sex === 'female' ? '/models/anatomy-female.glb' : '/models/anatomy-male.glb';
  const loader = getLoader();

  const promise = new Promise<GLTF>((resolve, reject) => {
    loader.load(
      url,
      (gltf) => resolve(gltf),
      undefined,
      (err) => {
        cache.delete(sex);
        reject(err);
      }
    );
  });

  cache.set(sex, promise);
  return promise;
}
