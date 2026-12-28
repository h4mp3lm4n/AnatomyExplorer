import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import type { BiologicalSex } from '../types/anatomy';

const wholeBodyCache = new Map<BiologicalSex, Promise<GLTF>>();
const medicalCache = new Map<string, Promise<GLTF>>();

let sharedDracoLoader: DRACOLoader | null = null;

function getNormalizedBaseUrl(): string {
  const base = import.meta.env.BASE_URL ?? './';
  return base.endsWith('/') ? base : `${base}/`;
}

function getDracoLoader(): DRACOLoader {
  if (!sharedDracoLoader) {
    sharedDracoLoader = new DRACOLoader();
    sharedDracoLoader.setDecoderPath(`${getNormalizedBaseUrl()}draco/`);
  }
  return sharedDracoLoader;
}

function createConfiguredLoader(): GLTFLoader {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  loader.setDRACOLoader(getDracoLoader());
  return loader;
}

/**
 * Resolves the relative GLB URL using Vite's BASE_URL so both local dev
 * and GitHub Pages sub-path deployments (/AnatomyExplorer/) load reliably.
 */
export function getAnatomyModelUrl(sex: BiologicalSex): string {
  return `${getNormalizedBaseUrl()}models/anatomy-${sex}.glb`;
}

/** Resolves a real medical 3D scan GLB URL under public/models/medical/ */
export function getMedicalModelUrl(filename: string): string {
  return `${getNormalizedBaseUrl()}models/medical/${filename}`;
}

/**
 * Loads and caches the decoded ~1M-triangle open-anatomy-3d GLB for the requested sex.
 * Subsequent callers (Body3DViewer, Exploded3DViewer) reuse the cached scene instantaneously.
 */
export function loadAnatomyGLTF(sex: BiologicalSex): Promise<GLTF> {
  const existing = wholeBodyCache.get(sex);
  if (existing) return existing;

  const url = getAnatomyModelUrl(sex);
  const loader = createConfiguredLoader();

  const promise = new Promise<GLTF>((resolve, reject) => {
    loader.load(
      url,
      (gltf) => resolve(gltf),
      undefined,
      (err) => {
        wholeBodyCache.delete(sex);
        reject(err);
      }
    );
  });

  wholeBodyCache.set(sex, promise);
  return promise;
}

/**
 * Loads and caches a raw medical 3D scan GLTF from public/models/medical/ (supports both
 * Meshopt-compressed BodyParts3D/OrganUI GLBs and Draco-compressed Z-Anatomy GLBs).
 */
export function loadMedicalGLTF(filename: string): Promise<GLTF> {
  const existing = medicalCache.get(filename);
  if (existing) return existing;

  const url = getMedicalModelUrl(filename);
  const loader = createConfiguredLoader();

  const promise = new Promise<GLTF>((resolve, reject) => {
    loader.load(
      url,
      (gltf) => resolve(gltf),
      undefined,
      (err) => {
        medicalCache.delete(filename);
        reject(err);
      }
    );
  });

  medicalCache.set(filename, promise);
  return promise;
}

/**
 * Loads a cached real medical 3D scan GLB and returns an independent cloned THREE.Group
 * safe for per-caller transforms, materials, and clipping planes.
 */
export async function loadMedicalGLB(filename: string): Promise<THREE.Group> {
  const gltf = await loadMedicalGLTF(filename);
  return gltf.scene.clone(true);
}
