import * as THREE from 'three';
import type { LayerKey, PlateId } from '../types/anatomy';

export type MuscleSubLayer = 'superficial' | 'deep' | 'facial';

export interface MuscleSubLayerMeta {
  key: MuscleSubLayer;
  label: string;
  color: string;
  description: string;
}

export const MUSCLE_SUBLAYER_META: MuscleSubLayerMeta[] = [
  {
    key: 'superficial',
    label: 'Oberflächlich',
    color: '#c2414b',
    description: 'Brust, Bauch, Rücken, Deltoid, Arme & Beine'
  },
  {
    key: 'deep',
    label: 'Tief',
    color: '#8f2532',
    description: 'Zwerchfell, Interkostal-, Rotatoren-, Hüftbeuger- & Beckenbodenmuskeln'
  },
  {
    key: 'facial',
    label: 'Gesicht & Kopf',
    color: '#d45a60',
    description: 'Mimische Muskulatur, Kaumuskeln (Masseter, Temporalis) & Platysma'
  }
];

export interface MeshMeta {
  layer: LayerKey;
  organId: string;
  color: string;
  roughness: number;
  clearcoat?: number;
  metalness?: number;
  sheen?: number;
  sheenColor?: string;
  muscleSubLayer?: MuscleSubLayer;
}

const DEEP_MUSCLE_KEYS = new Set<string>([
  'diaphragm',
  'intercostals_l',
  'intercostals_r',
  'iliopsoas_l',
  'iliopsoas_r',
  'rotator_cuff_l',
  'rotator_cuff_r',
  'pelvic_floor',
  'adductors_l',
  'adductors_r',
  'neck_muscles_l',
  'neck_muscles_r',
  'shoulder_muscles_l',
  'shoulder_muscles_r'
]);

/** Classifies any muscle mesh key into Superficial, Deep, or Facial & Head sub-layer */
export function getMuscleSubLayer(meshKey: string): MuscleSubLayer {
  if (meshKey.startsWith('facial_')) return 'facial';
  if (DEEP_MUSCLE_KEYS.has(meshKey)) return 'deep';
  return 'superficial';
}

/**
 * Checks whether a BufferGeometry actually has valid UV coordinates.
 * Quantized open-anatomy-3d GLB meshes contain ONLY [POSITION, NORMAL] and ZERO UVs,
 * so UV-mapped CanvasTextures MUST NOT be applied to them (otherwise textures smear/stretch).
 */
export function hasValidUVs(geometry?: THREE.BufferGeometry | null): boolean {
  if (!geometry) return false;
  const uv = geometry.attributes?.uv;
  return Boolean(uv && uv.count > 0);
}

/** Maps every single open-anatomy-3d mesh key (147 nodes) to our 8 layers, German organ IDs, and realistic PBR styling */
export const MESH_KEY_MAP: Record<string, MeshMeta> = {
  // === SKIN (Body surface + outer ear auricles) ===
  skin: { layer: 'skin', organId: 'haut', color: '#dda889', roughness: 0.68, clearcoat: 0.0, sheen: 0.26, sheenColor: '#f7d5c2' },
  ear_auricle_l: { layer: 'skin', organId: 'ohr', color: '#dda889', roughness: 0.68, clearcoat: 0.0, sheen: 0.26, sheenColor: '#f7d5c2' },
  ear_auricle_r: { layer: 'skin', organId: 'ohr', color: '#dda889', roughness: 0.68, clearcoat: 0.0, sheen: 0.26, sheenColor: '#f7d5c2' },

  // === NERVES ===
  spinal_cord: { layer: 'nerves', organId: 'rueckenmark', color: '#facc15', roughness: 0.32 },
  spinal_cord_full: { layer: 'nerves', organId: 'rueckenmark', color: '#facc15', roughness: 0.32 },
  cranial_nerves: { layer: 'nerves', organId: 'periphere-nerven', color: '#fde047', roughness: 0.32 },
  peripheral_nerves: { layer: 'nerves', organId: 'periphere-nerven', color: '#facc15', roughness: 0.32 },
  ear_nerve_l: { layer: 'nerves', organId: 'ohr', color: '#facc15', roughness: 0.32 },
  ear_nerve_r: { layer: 'nerves', organId: 'ohr', color: '#facc15', roughness: 0.32 },

  // === ORGANS (Brain, Sensory, Cardio, Resp, GI, Urinary, Endocrine, Immune, Repro) ===
  brain: { layer: 'organs', organId: 'grosshirn', color: '#dfa69b', roughness: 0.44, clearcoat: 0.24, sheen: 0.32, sheenColor: '#f7d8d0' },
  cerebellum: { layer: 'organs', organId: 'kleinhirn', color: '#c47e74', roughness: 0.50, clearcoat: 0.16, sheen: 0.24, sheenColor: '#eac2ba' },
  brainstem: { layer: 'organs', organId: 'hirnstamm', color: '#d4a398', roughness: 0.46, clearcoat: 0.18 },
  pituitary: { layer: 'lymphEndocrine', organId: 'hypothalamus-hypophyse', color: '#c084fc', roughness: 0.36, clearcoat: 0.28 },
  thyroid_gland: { layer: 'lymphEndocrine', organId: 'schilddruese', color: '#c06c84', roughness: 0.40, clearcoat: 0.26, sheen: 0.22, sheenColor: '#f5b8c8' },
  eye_l: { layer: 'organs', organId: 'auge', color: '#f2ece4', roughness: 0.14, clearcoat: 1.0 },
  eye_r: { layer: 'organs', organId: 'auge', color: '#f2ece4', roughness: 0.14, clearcoat: 1.0 },
  ear_inner_l: { layer: 'organs', organId: 'ohr', color: '#e2b27c', roughness: 0.34, clearcoat: 0.28 },
  ear_inner_r: { layer: 'organs', organId: 'ohr', color: '#e2b27c', roughness: 0.34, clearcoat: 0.28 },
  tongue: { layer: 'organs', organId: 'zunge', color: '#cf646d', roughness: 0.36, clearcoat: 0.34, sheen: 0.25, sheenColor: '#f6a8b0' },
  salivary_glands: { layer: 'organs', organId: 'mundhoehle', color: '#e3a588', roughness: 0.48, clearcoat: 0.18 },
  pharynx: { layer: 'organs', organId: 'rachen', color: '#ce7570', roughness: 0.44, clearcoat: 0.24, sheen: 0.22, sheenColor: '#f2b8b4' },
  pharynx_real: { layer: 'organs', organId: 'rachen', color: '#ce7570', roughness: 0.44, clearcoat: 0.24, sheen: 0.22, sheenColor: '#f2b8b4' },
  larynx: { layer: 'organs', organId: 'kehlkopf', color: '#b7cde0', roughness: 0.34, clearcoat: 0.22 },
  larynx_real: { layer: 'organs', organId: 'kehlkopf', color: '#b7cde0', roughness: 0.34, clearcoat: 0.22 },
  trachea: { layer: 'organs', organId: 'luftroehre', color: '#c2d3e0', roughness: 0.36, clearcoat: 0.18 },
  bronchi: { layer: 'organs', organId: 'luftroehre', color: '#adc5d4', roughness: 0.38, clearcoat: 0.16 },
  // Note: GLB lung_l / lung_r are intrapulmonary bronchial branches; lung_parenchyma_l/r are full sculpted lobes
  lung_l: { layer: 'organs', organId: 'lunge', color: '#c79796', roughness: 0.46, clearcoat: 0.14 },
  lung_r: { layer: 'organs', organId: 'lunge', color: '#c79796', roughness: 0.46, clearcoat: 0.14 },
  lung_parenchyma_l: { layer: 'organs', organId: 'lunge', color: '#df888e', roughness: 0.48, clearcoat: 0.22, sheen: 0.44, sheenColor: '#ffd4d8' },
  lung_parenchyma_r: { layer: 'organs', organId: 'lunge', color: '#e28d93', roughness: 0.48, clearcoat: 0.22, sheen: 0.44, sheenColor: '#ffd4d8' },
  heart: { layer: 'organs', organId: 'herz', color: '#a8222d', roughness: 0.28, clearcoat: 0.48, sheen: 0.24, sheenColor: '#f28b92' },
  esophagus: { layer: 'organs', organId: 'speiseroehre', color: '#c97666', roughness: 0.44, clearcoat: 0.24 },
  liver: { layer: 'organs', organId: 'leber', color: '#7d2f20', roughness: 0.30, clearcoat: 0.44, sheen: 0.16, sheenColor: '#c76d5b' },
  gallbladder: { layer: 'organs', organId: 'gallenblase', color: '#279e54', roughness: 0.26, clearcoat: 0.50 },
  stomach: { layer: 'organs', organId: 'magen', color: '#d47c62', roughness: 0.40, clearcoat: 0.30, sheen: 0.20, sheenColor: '#f4b5a0' },
  pancreas: { layer: 'organs', organId: 'bauchspeicheldruese', color: '#deb268', roughness: 0.54, clearcoat: 0.14 },
  spleen: { layer: 'lymphEndocrine', organId: 'milz', color: '#6e2860', roughness: 0.36, clearcoat: 0.30 },
  small_intestine: { layer: 'organs', organId: 'duenndarm', color: '#e2a382', roughness: 0.42, clearcoat: 0.26, sheen: 0.20, sheenColor: '#f8d2bc' },
  colon: { layer: 'organs', organId: 'dickdarm', color: '#c78862', roughness: 0.46, clearcoat: 0.20 },
  appendix: { layer: 'organs', organId: 'dickdarm', color: '#b57450', roughness: 0.46, clearcoat: 0.18 },
  kidney_l: { layer: 'organs', organId: 'nieren', color: '#873328', roughness: 0.32, clearcoat: 0.42 },
  kidney_r: { layer: 'organs', organId: 'nieren', color: '#873328', roughness: 0.32, clearcoat: 0.42 },
  adrenal_l: { layer: 'lymphEndocrine', organId: 'nebennieren', color: '#d99a26', roughness: 0.46, clearcoat: 0.18 },
  adrenal_r: { layer: 'lymphEndocrine', organId: 'nebennieren', color: '#d99a26', roughness: 0.46, clearcoat: 0.18 },
  ureter_l: { layer: 'organs', organId: 'harnleiter', color: '#e6cfa8', roughness: 0.40 },
  ureter_r: { layer: 'organs', organId: 'harnleiter', color: '#e6cfa8', roughness: 0.40 },
  bladder: { layer: 'organs', organId: 'harnblase', color: '#d98f71', roughness: 0.42, clearcoat: 0.28 },
  thymus: { layer: 'lymphEndocrine', organId: 'thymus', color: '#2eb886', roughness: 0.46, clearcoat: 0.18 },
  lymph_nodes_system: { layer: 'lymphEndocrine', organId: 'lymphknoten', color: '#10b981', roughness: 0.36, clearcoat: 0.26 },
  breast_l: { layer: 'fat', organId: 'haut', color: '#e8c48e', roughness: 0.60, sheen: 0.30, sheenColor: '#fef08a' },
  breast_r: { layer: 'fat', organId: 'haut', color: '#e8c48e', roughness: 0.60, sheen: 0.30, sheenColor: '#fef08a' },
  // Female reproductive
  uterus: { layer: 'organs', organId: 'fortpflanzung-w', color: '#c94c6f', roughness: 0.40, clearcoat: 0.30, sheen: 0.22, sheenColor: '#f4a8be' },
  fallopian_tubes: { layer: 'organs', organId: 'fortpflanzung-w', color: '#de7894', roughness: 0.40, clearcoat: 0.24 },
  ovary_l: { layer: 'organs', organId: 'fortpflanzung-w', color: '#ecc4cb', roughness: 0.44, clearcoat: 0.20 },
  ovary_r: { layer: 'organs', organId: 'fortpflanzung-w', color: '#ecc4cb', roughness: 0.44, clearcoat: 0.20 },
  vagina: { layer: 'organs', organId: 'fortpflanzung-w', color: '#cf6b86', roughness: 0.44, clearcoat: 0.24 },
  // Male reproductive
  prostate: { layer: 'organs', organId: 'fortpflanzung-m', color: '#d16b85', roughness: 0.42, clearcoat: 0.26 },
  reproductive: { layer: 'organs', organId: 'fortpflanzung-m', color: '#cf7484', roughness: 0.44, clearcoat: 0.24 },

  // === VESSELS (Bilateral Arteries = crimson clearcoat, Veins = deep blue clearcoat, Capillaries = dedicated beds) ===
  aorta: { layer: 'vessels', organId: 'arterien', color: '#dc2626', roughness: 0.26, clearcoat: 0.52 },
  coronary_arteries: { layer: 'vessels', organId: 'herz', color: '#ef4444', roughness: 0.26, clearcoat: 0.52 },
  carotid_l: { layer: 'vessels', organId: 'arterien', color: '#dc2626', roughness: 0.26, clearcoat: 0.48 },
  carotid_r: { layer: 'vessels', organId: 'arterien', color: '#dc2626', roughness: 0.26, clearcoat: 0.48 },
  arteries_head: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.28, clearcoat: 0.44 },
  arteries_thorax: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.28, clearcoat: 0.44 },
  arteries_abdomen: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.28, clearcoat: 0.44 },
  arteries_pelvis: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.28, clearcoat: 0.44 },
  arteries_arm_l: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.28, clearcoat: 0.44 },
  arteries_arm_r: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.28, clearcoat: 0.44 },
  arteries_leg_l: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.28, clearcoat: 0.44 },
  arteries_leg_r: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.28, clearcoat: 0.44 },
  pulmonary_vessels: { layer: 'vessels', organId: 'herz', color: '#4f6fd8', roughness: 0.28, clearcoat: 0.44 },
  vena_cava_superior: { layer: 'vessels', organId: 'venen', color: '#2558c4', roughness: 0.28, clearcoat: 0.44 },
  vena_cava_inferior: { layer: 'vessels', organId: 'venen', color: '#2558c4', roughness: 0.28, clearcoat: 0.44 },
  veins_thorax: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.28, clearcoat: 0.44 },
  veins_abdomen: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.28, clearcoat: 0.44 },
  veins_pelvis: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.28, clearcoat: 0.44 },
  veins_arm_l: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.28, clearcoat: 0.44 },
  veins_arm_r: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.28, clearcoat: 0.44 },
  veins_leg_l: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.28, clearcoat: 0.44 },
  veins_leg_r: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.28, clearcoat: 0.44 },
  capillary_beds: { layer: 'vessels', organId: 'kapillaren', color: '#a83878', roughness: 0.30, clearcoat: 0.42 },

  // === SKELETON (Bilateral femurs both belong to beine-fuesse; knochenmark uses many-to-many mapping!) ===
  skull: { layer: 'skeleton', organId: 'schaedel', color: '#ece3d0', roughness: 0.48, sheen: 0.14, sheenColor: '#fffaf0' },
  mandible: { layer: 'skeleton', organId: 'schaedel', color: '#ece3d0', roughness: 0.48, sheen: 0.14, sheenColor: '#fffaf0' },
  teeth: { layer: 'skeleton', organId: 'mundhoehle', color: '#f8fafc', roughness: 0.14, clearcoat: 0.85 },
  spine_cervical: { layer: 'skeleton', organId: 'wirbelsaeule', color: '#e6dcc6', roughness: 0.50 },
  spine_thoracic: { layer: 'skeleton', organId: 'wirbelsaeule', color: '#e6dcc6', roughness: 0.50 },
  spine_lumbar: { layer: 'skeleton', organId: 'wirbelsaeule', color: '#e6dcc6', roughness: 0.50 },
  clavicle_l: { layer: 'skeleton', organId: 'brustkorb', color: '#ece3d0', roughness: 0.48 },
  clavicle_r: { layer: 'skeleton', organId: 'brustkorb', color: '#ece3d0', roughness: 0.48 },
  scapula_l: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.48 },
  scapula_r: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.48 },
  sternum: { layer: 'skeleton', organId: 'brustkorb', color: '#e5dac4', roughness: 0.48 },
  ribs_l: { layer: 'skeleton', organId: 'brustkorb', color: '#eae0cb', roughness: 0.48 },
  ribs_r: { layer: 'skeleton', organId: 'brustkorb', color: '#eae0cb', roughness: 0.48 },
  pelvis: { layer: 'skeleton', organId: 'becken', color: '#e8dec8', roughness: 0.48 },
  humerus_l: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.48 },
  humerus_r: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.48 },
  forearm_l: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.48 },
  forearm_r: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.48 },
  hand_l: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.48 },
  hand_r: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.48 },
  femur_l: { layer: 'skeleton', organId: 'beine-fuesse', color: '#ece3d0', roughness: 0.48 },
  femur_r: { layer: 'skeleton', organId: 'beine-fuesse', color: '#ece3d0', roughness: 0.48 },
  patella_l: { layer: 'skeleton', organId: 'gelenke', color: '#ece3d0', roughness: 0.48 },
  patella_r: { layer: 'skeleton', organId: 'gelenke', color: '#ece3d0', roughness: 0.48 },
  lower_leg_l: { layer: 'skeleton', organId: 'beine-fuesse', color: '#ece3d0', roughness: 0.48 },
  lower_leg_r: { layer: 'skeleton', organId: 'beine-fuesse', color: '#ece3d0', roughness: 0.48 },
  foot_l: { layer: 'skeleton', organId: 'beine-fuesse', color: '#ece3d0', roughness: 0.48 },
  foot_r: { layer: 'skeleton', organId: 'beine-fuesse', color: '#ece3d0', roughness: 0.48 }
};

/**
 * Many-to-many mapping from German organId -> all mesh keys that represent or highlight for that organ.
 * Solves bilateral symmetry (arteries_arm_l/r, femur_l/r), focused heart (NO neck/hip vessels, NO aorta),
 * bone marrow (femur_l/r + pelvis + sternum + humerus_l/r), and dedicated capillary beds!
 */
export const ORGAN_TO_MESH_KEYS: Record<string, string[]> = {
  // Cardiovascular
  herz: ['heart', 'coronary_arteries', 'pulmonary_vessels'],
  arterien: [
    'aorta',
    'carotid_l',
    'carotid_r',
    'arteries_head',
    'arteries_thorax',
    'arteries_abdomen',
    'arteries_pelvis',
    'arteries_arm_l',
    'arteries_arm_r',
    'arteries_leg_l',
    'arteries_leg_r'
  ],
  venen: [
    'vena_cava_superior',
    'vena_cava_inferior',
    'veins_thorax',
    'veins_abdomen',
    'veins_pelvis',
    'veins_arm_l',
    'veins_arm_r',
    'veins_leg_l',
    'veins_leg_r'
  ],
  kapillaren: ['capillary_beds'],

  // Respiratory
  nase: ['facial_nasalis', 'facial_depressor_septi_nasi', 'facial_procerus', 'pharynx_real'],
  rachen: ['pharynx_real'],
  kehlkopf: ['larynx_real'],
  luftroehre: ['trachea', 'bronchi'],
  lunge: ['lung_parenchyma_l', 'lung_parenchyma_r', 'lung_l', 'lung_r'],
  zwerchfell: ['diaphragm'],

  // Nervous & Sensory
  grosshirn: ['brain'],
  kleinhirn: ['cerebellum'],
  hirnstamm: ['brainstem'],
  rueckenmark: ['spinal_cord_full'],
  'periphere-nerven': ['cranial_nerves', 'peripheral_nerves'],
  auge: ['eye_l', 'eye_r'],
  ohr: ['ear_auricle_l', 'ear_auricle_r', 'ear_inner_l', 'ear_inner_r', 'ear_nerve_l', 'ear_nerve_r'],
  zunge: ['tongue'],

  // Digestive & Urinary
  mundhoehle: ['teeth', 'salivary_glands', 'tongue'],
  speiseroehre: ['esophagus'],
  magen: ['stomach'],
  leber: ['liver'],
  gallenblase: ['gallbladder'],
  bauchspeicheldruese: ['pancreas'],
  duenndarm: ['small_intestine'],
  dickdarm: ['colon', 'appendix'],
  nieren: ['kidney_l', 'kidney_r'],
  harnleiter: ['ureter_l', 'ureter_r'],
  harnblase: ['bladder'],

  // Musculoskeletal (bilateral!)
  schaedel: ['skull', 'mandible'],
  wirbelsaeule: ['spine_cervical', 'spine_thoracic', 'spine_lumbar'],
  brustkorb: ['sternum', 'ribs_l', 'ribs_r', 'clavicle_l', 'clavicle_r'],
  becken: ['pelvis'],
  'arme-haende': ['scapula_l', 'scapula_r', 'humerus_l', 'humerus_r', 'forearm_l', 'forearm_r', 'hand_l', 'hand_r'],
  'beine-fuesse': ['femur_l', 'femur_r', 'patella_l', 'patella_r', 'lower_leg_l', 'lower_leg_r', 'foot_l', 'foot_r'],
  gelenke: ['patella_l', 'patella_r', 'shoulder_joint_l', 'shoulder_joint_r', 'knee_joint_l', 'knee_joint_r', 'hip_joint_l', 'hip_joint_r'],
  skelettmuskulatur: [
    'abdominal_muscles',
    'adductors_l',
    'adductors_r',
    'back_muscles_l',
    'back_muscles_r',
    'calf_l',
    'calf_r',
    'chest_muscles_l',
    'chest_muscles_r',
    'deltoid_l',
    'deltoid_r',
    'foot_muscles_l',
    'foot_muscles_r',
    'forearm_muscles_l',
    'forearm_muscles_r',
    'gluteal_l',
    'gluteal_r',
    'hamstrings_l',
    'hamstrings_r',
    'hand_muscles_l',
    'hand_muscles_r',
    'iliopsoas_l',
    'iliopsoas_r',
    'intercostals_l',
    'intercostals_r',
    'neck_muscles_l',
    'neck_muscles_r',
    'pelvic_floor',
    'quadriceps_l',
    'quadriceps_r',
    'rotator_cuff_l',
    'rotator_cuff_r',
    'shin_muscles_l',
    'shin_muscles_r',
    'shoulder_muscles_l',
    'shoulder_muscles_r',
    'trapezius_l',
    'trapezius_r',
    'upper_arm_muscles_l',
    'upper_arm_muscles_r',
    'facial_muscles'
  ],

  // Endocrine, Immune & Lymphatic
  'hypothalamus-hypophyse': ['pituitary'],
  schilddruese: ['thyroid_gland'],
  nebennieren: ['adrenal_l', 'adrenal_r'],
  knochenmark: ['femur_l', 'femur_r', 'pelvis', 'sternum', 'humerus_l', 'humerus_r'],
  thymus: ['thymus'],
  milz: ['spleen'],
  lymphknoten: ['lymph_nodes_system'],
  'immunsystem-abwehr': ['lymph_nodes_system', 'thymus', 'spleen'],
  'immunabwehr-mechanismen': ['lymph_nodes_system', 'thymus', 'spleen'],

  // Skin & Reproductive
  haut: ['skin', 'ear_auricle_l', 'ear_auricle_r'],
  'fortpflanzung-w': ['uterus', 'fallopian_tubes', 'ovary_l', 'ovary_r', 'vagina'],
  'fortpflanzung-m': ['prostate', 'reproductive']
};

/** Returns all mesh keys associated with a given organId (many-to-many aware) */
export function getMeshKeysForOrgan(organId: string): string[] {
  const mapped = ORGAN_TO_MESH_KEYS[organId];
  if (mapped && mapped.length > 0) return mapped;

  const fallback: string[] = [];
  for (const [key, meta] of Object.entries(MESH_KEY_MAP)) {
    if (meta.organId === organId) fallback.push(key);
  }
  return fallback;
}

/** Checks if a mesh (by meshKey and optional primaryOrganId) should highlight when targetOrganId is selected */
export function doesMeshMatchOrgan(meshKey: string, targetOrganId: string, primaryOrganId?: string): boolean {
  const keys = ORGAN_TO_MESH_KEYS[targetOrganId];
  if (keys) {
    if (keys.includes(meshKey)) return true;
    if (meshKey.startsWith('facial_') && keys.includes('facial_muscles')) return true;
    if (meshKey.startsWith('capillary_bed') && keys.includes('capillary_beds')) return true;
    if (meshKey.startsWith('lymph_') && keys.includes('lymph_nodes_system')) return true;
    return false;
  }
  return primaryOrganId === targetOrganId;
}

/** Returns the primary visual LayerKey that must be enabled to view an organ */
export function getPrimaryLayerForOrgan(organId: string): LayerKey {
  if (organId === 'haut') return 'skin';
  if (organId === 'knochenmark') return 'skeleton';
  if (organId === 'zwerchfell' || organId === 'skelettmuskulatur') return 'muscles';
  if (organId === 'rueckenmark' || organId === 'periphere-nerven') return 'nerves';
  if (organId === 'arterien' || organId === 'venen' || organId === 'kapillaren') return 'vessels';
  if (
    organId === 'hypothalamus-hypophyse' ||
    organId === 'schilddruese' ||
    organId === 'nebennieren' ||
    organId === 'thymus' ||
    organId === 'milz' ||
    organId === 'lymphknoten' ||
    organId === 'immunsystem-abwehr' ||
    organId === 'immunabwehr-mechanismen'
  ) {
    return 'lymphEndocrine';
  }
  if (
    organId === 'schaedel' ||
    organId === 'wirbelsaeule' ||
    organId === 'brustkorb' ||
    organId === 'becken' ||
    organId === 'arme-haende' ||
    organId === 'beine-fuesse' ||
    organId === 'gelenke'
  ) {
    return 'skeleton';
  }
  return 'organs';
}

/** Fallback for all 41 striated muscles and 12 joint hotspot nodes */
export function resolveMeshMeta(nodeName: string, parentName?: string): MeshMeta | null {
  const exact = MESH_KEY_MAP[nodeName];
  if (exact) return exact;

  if (nodeName === 'diaphragm') {
    return {
      layer: 'muscles',
      organId: 'zwerchfell',
      color: '#9e323d',
      roughness: 0.48,
      clearcoat: 0.16,
      sheen: 0.42,
      sheenColor: '#f2b2ae',
      muscleSubLayer: 'deep'
    };
  }
  if (nodeName.startsWith('facial_')) {
    return {
      layer: 'muscles',
      organId: 'skelettmuskulatur',
      color: '#bf454d',
      roughness: 0.46,
      clearcoat: 0.14,
      sheen: 0.45,
      sheenColor: '#f7bbb6',
      muscleSubLayer: 'facial'
    };
  }
  if (
    parentName === 'muscles' ||
    /_muscles|deltoid|trapezius|calf|quadriceps|hamstrings|gluteal|adductors|iliopsoas|intercostals|rotator_cuff|pelvic_floor/.test(
      nodeName
    )
  ) {
    const sub = getMuscleSubLayer(nodeName);
    const isDeep = sub === 'deep';
    return {
      layer: 'muscles',
      organId: 'skelettmuskulatur',
      color: isDeep ? '#8d2733' : '#b63d46',
      roughness: isDeep ? 0.50 : 0.46,
      clearcoat: 0.15,
      sheen: 0.46,
      sheenColor: isDeep ? '#e59a9c' : '#f7bcb8',
      muscleSubLayer: sub
    };
  }
  if (parentName === 'skeleton') {
    return { layer: 'skeleton', organId: 'wirbelsaeule', color: '#ece3d0', roughness: 0.48 };
  }
  if (parentName === 'vessels') {
    const isVein = /vein|cava|pulmonary/.test(nodeName);
    return {
      layer: 'vessels',
      organId: isVein ? 'venen' : 'arterien',
      color: isVein ? '#2563eb' : '#dc2626',
      roughness: 0.28,
      clearcoat: 0.44
    };
  }
  if (parentName === 'nerves') {
    return { layer: 'nerves', organId: 'periphere-nerven', color: '#facc15', roughness: 0.32 };
  }
  if (parentName === 'organs') {
    return { layer: 'organs', organId: 'herz', color: '#c4746a', roughness: 0.44, clearcoat: 0.22 };
  }
  return null;
}

/** Extracts real MRI-segmented GLB node names for each anatomical 3D exploded assembly */
export function getAssemblyMeshKeys(plateId: PlateId, organId?: string): { key: string; label: string; latin: string; color: string }[] {
  switch (plateId) {
    case 'heart':
      return [
        { key: 'heart', label: 'Herzmuskel (Myokard)', latin: 'Cor / Myocardium', color: '#a8222d' },
        { key: 'coronary_arteries', label: 'Herzkranzgefäße', latin: 'Aa. coronariae', color: '#ef4444' },
        { key: 'pulmonary_vessels', label: 'Lungengefäße', latin: 'Vasa pulmonalia', color: '#4f6fd8' }
      ];
    case 'brain':
      return [
        { key: 'brain', label: 'Großhirn (Hemisphären)', latin: 'Cerebrum', color: '#dba095' },
        { key: 'cerebellum', label: 'Kleinhirn', latin: 'Cerebellum', color: '#c47e74' },
        { key: 'brainstem', label: 'Hirnstamm', latin: 'Truncus encephali', color: '#d4a398' },
        { key: 'pituitary', label: 'Hypophyse', latin: 'Hypophysis', color: '#c084fc' },
        { key: 'cranial_nerves', label: 'Hirnnerven', latin: 'Nn. craniales', color: '#facc15' },
        { key: 'eye_l', label: 'Linkes Auge', latin: 'Oculus sinister', color: '#e8eef5' },
        { key: 'eye_r', label: 'Rechtes Auge', latin: 'Oculus dexter', color: '#e8eef5' }
      ];
    case 'lungs':
      return [
        { key: 'larynx', label: 'Kehlkopf', latin: 'Larynx', color: '#b7cde0' },
        { key: 'trachea', label: 'Luftröhre', latin: 'Trachea', color: '#c2d3e0' },
        { key: 'bronchi', label: 'Bronchialbaum', latin: 'Bronchi', color: '#9ab7c7' },
        { key: 'lung_r', label: 'Rechter Lungenflügel', latin: 'Pulmo dexter', color: '#d98889' },
        { key: 'lung_l', label: 'Linker Lungenflügel', latin: 'Pulmo sinister', color: '#d48283' },
        { key: 'diaphragm', label: 'Zwerchfell', latin: 'Diaphragma', color: '#b4434b' }
      ];
    case 'digestion':
      return [
        { key: 'esophagus', label: 'Speiseröhre', latin: 'Oesophagus', color: '#c97666' },
        { key: 'stomach', label: 'Magen', latin: 'Gaster', color: '#d47c62' },
        { key: 'liver', label: 'Leber', latin: 'Hepar', color: '#7d2f20' },
        { key: 'gallbladder', label: 'Gallenblase', latin: 'Vesica biliaris', color: '#279e54' },
        { key: 'pancreas', label: 'Bauchspeicheldrüse', latin: 'Pancreas', color: '#deb268' },
        { key: 'spleen', label: 'Milz', latin: 'Splen', color: '#6e2860' },
        { key: 'small_intestine', label: 'Dünndarm', latin: 'Intestinum tenue', color: '#e2a382' },
        { key: 'colon', label: 'Dickdarm', latin: 'Intestinum crassum', color: '#c78862' },
        { key: 'appendix', label: 'Wurmfortsatz', latin: 'Appendix vermiformis', color: '#b57450' }
      ];
    case 'kidney':
      return [
        { key: 'kidney_l', label: 'Linke Niere', latin: 'Ren sinister', color: '#873328' },
        { key: 'kidney_r', label: 'Rechte Niere', latin: 'Ren dexter', color: '#873328' },
        { key: 'adrenal_l', label: 'Linke Nebenniere', latin: 'Gl. suprarenalis sin.', color: '#d99a26' },
        { key: 'adrenal_r', label: 'Rechte Nebenniere', latin: 'Gl. suprarenalis dex.', color: '#d99a26' },
        { key: 'ureter_l', label: 'Linker Harnleiter', latin: 'Ureter sinister', color: '#e6cfa8' },
        { key: 'ureter_r', label: 'Rechter Harnleiter', latin: 'Ureter dexter', color: '#e6cfa8' },
        { key: 'bladder', label: 'Harnblase', latin: 'Vesica urinaria', color: '#d98f71' }
      ];
    case 'musculoskeletal':
      if (organId === 'schaedel') {
        return [
          { key: 'skull', label: 'Hirn- & Gesichtsschädel', latin: 'Cranium', color: '#ece3d0' },
          { key: 'mandible', label: 'Unterkiefer', latin: 'Mandibula', color: '#e6dcc6' },
          { key: 'teeth', label: 'Zähne', latin: 'Dentes', color: '#f8fafc' },
          { key: 'spine_cervical', label: 'Halswirbelsäule', latin: 'Vertebrae cervicales', color: '#e0d6bf' }
        ];
      }
      return [
        { key: 'sternum', label: 'Brustbein', latin: 'Sternum', color: '#e5dac4' },
        { key: 'ribs_r', label: 'Rechte Rippen', latin: 'Costae dextrae', color: '#eae0cb' },
        { key: 'ribs_l', label: 'Linke Rippen', latin: 'Costae sinistrae', color: '#eae0cb' },
        { key: 'clavicle_r', label: 'Rechtes Schlüsselbein', latin: 'Clavicula dextra', color: '#ece3d0' },
        { key: 'clavicle_l', label: 'Linkes Schlüsselbein', latin: 'Clavicula sinistra', color: '#ece3d0' },
        { key: 'spine_thoracic', label: 'Brustwirbelsäule', latin: 'Vertebrae thoracicae', color: '#e0d6bf' },
        { key: 'scapula_r', label: 'Rechtes Schulterblatt', latin: 'Scapula dextra', color: '#ece3d0' },
        { key: 'scapula_l', label: 'Linkes Schulterblatt', latin: 'Scapula sinistra', color: '#ece3d0' }
      ];
    case 'endocrineImmune':
      if (organId === 'fortpflanzung-w') {
        return [
          { key: 'uterus', label: 'Gebärmutter', latin: 'Uterus', color: '#c94c6f' },
          { key: 'fallopian_tubes', label: 'Eileiter', latin: 'Tubae uterinae', color: '#de7894' },
          { key: 'ovary_l', label: 'Linker Eierstock', latin: 'Ovarium sinistrum', color: '#ecc4cb' },
          { key: 'ovary_r', label: 'Rechter Eierstock', latin: 'Ovarium dextrum', color: '#ecc4cb' },
          { key: 'vagina', label: 'Scheide', latin: 'Vagina', color: '#cf6b86' },
          { key: 'bladder', label: 'Harnblase', latin: 'Vesica urinaria', color: '#d98f71' }
        ];
      }
      if (organId === 'fortpflanzung-m') {
        return [
          { key: 'prostate', label: 'Prostata', latin: 'Prostata', color: '#d16b85' },
          { key: 'reproductive', label: 'Geschlechtsorgane', latin: 'Organa genitalia masc.', color: '#cf7484' },
          { key: 'bladder', label: 'Harnblase', latin: 'Vesica urinaria', color: '#d98f71' },
          { key: 'ureter_l', label: 'Linker Harnleiter', latin: 'Ureter sinister', color: '#e6cfa8' },
          { key: 'ureter_r', label: 'Rechter Harnleiter', latin: 'Ureter dexter', color: '#e6cfa8' }
        ];
      }
      return [
        { key: 'thymus', label: 'Thymus', latin: 'Thymus', color: '#2eb886' },
        { key: 'spleen', label: 'Milz', latin: 'Splen', color: '#6e2860' },
        { key: 'adrenal_l', label: 'Linke Nebenniere', latin: 'Gl. suprarenalis sin.', color: '#d99a26' },
        { key: 'adrenal_r', label: 'Rechte Nebenniere', latin: 'Gl. suprarenalis dex.', color: '#d99a26' },
        { key: 'pituitary', label: 'Hypophyse', latin: 'Hypophysis', color: '#c084fc' }
      ];
    default:
      return [];
  }
}

/**
 * Builds a realistic physically-based material for any anatomical mesh.
 * IMPORTANT: Only binds UV-based CanvasTextures (muscleTex, brainTex, fatTex) when `hasUVs === true`!
 * All open-anatomy-3d GLB meshes lack TEXCOORD_0, so skipping UV maps eliminates stretched/smeared textures
 * while multi-lobe physical shading (clearcoat, sheen, roughness) produces crisp medical-atlas realism.
 */
export function buildRealisticMaterial(
  meta: MeshMeta,
  clippingPlanes: THREE.Plane[],
  muscleTex?: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture },
  brainTex?: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture },
  fatTex?: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture },
  hasUVs = false
): THREE.MeshPhysicalMaterial {
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(meta.color),
    roughness: meta.roughness,
    metalness: meta.metalness ?? 0.02,
    clearcoat: meta.clearcoat ?? 0,
    clearcoatRoughness: meta.layer === 'vessels' ? 0.18 : 0.28,
    sheen: meta.sheen ?? 0,
    sheenRoughness: 0.48,
    sheenColor: meta.sheenColor ? new THREE.Color(meta.sheenColor) : new THREE.Color('#ffffff'),
    side: THREE.DoubleSide,
    clippingPlanes,
    clipShadows: true
  });

  if (meta.layer === 'skin') {
    mat.transparent = true;
    mat.opacity = 1.0;
    mat.clearcoat = 0.0;
    mat.sheen = 0.26;
    mat.sheenRoughness = 0.85;
    mat.sheenColor = new THREE.Color('#f7d5c2');
    mat.roughness = 0.68;
  } else if (meta.layer === 'muscles') {
    if (hasUVs && muscleTex) {
      mat.map = muscleTex.map;
      mat.bumpMap = muscleTex.bumpMap;
      mat.bumpScale = 0.004;
      mat.color = new THREE.Color(meta.muscleSubLayer === 'deep' ? '#b35c62' : '#d6747a');
    } else {
      // Rich UV-free myofiber physical shading: fascia sheen + moist epimysium clearcoat
      mat.sheen = meta.sheen ?? 0.48;
      mat.sheenRoughness = 0.40;
      mat.sheenColor = new THREE.Color(meta.sheenColor ?? '#f6bbb6');
      mat.clearcoat = meta.clearcoat ?? 0.16;
      mat.clearcoatRoughness = 0.44;
    }
  } else if (meta.organId === 'grosshirn') {
    if (hasUVs && brainTex) {
      mat.map = brainTex.map;
      mat.bumpMap = brainTex.bumpMap;
      mat.bumpScale = 0.005;
      mat.color = new THREE.Color('#e8c4be');
    } else {
      mat.sheen = 0.32;
      mat.sheenRoughness = 0.45;
      mat.sheenColor = new THREE.Color('#f7d8d0');
      mat.clearcoat = 0.24;
      mat.clearcoatRoughness = 0.36;
    }
  } else if (meta.layer === 'fat') {
    if (hasUVs && fatTex) {
      mat.map = fatTex.map;
      mat.bumpMap = fatTex.bumpMap;
      mat.bumpScale = 0.004;
    } else {
      mat.sheen = 0.38;
      mat.sheenRoughness = 0.50;
      mat.sheenColor = new THREE.Color('#fef08a');
    }
    mat.transparent = true;
    mat.opacity = 0.56;
  }

  if (meta.layer === 'nerves') {
    mat.emissive = new THREE.Color('#713f12');
    mat.emissiveIntensity = 0.35;
  }

  return mat;
}
