import * as THREE from 'three';
import type { LayerKey, PlateId } from '../types/anatomy';

export interface MeshMeta {
  layer: LayerKey;
  organId: string;
  color: string;
  roughness: number;
  clearcoat?: number;
  metalness?: number;
}

/** Maps every single open-anatomy-3d mesh key (147 nodes) to our 8 layers, 47 German organ IDs, and realistic PBR styling */
export const MESH_KEY_MAP: Record<string, MeshMeta> = {
  // === SKIN ===
  skin: { layer: 'skin', organId: 'haut', color: '#dfb294', roughness: 0.56, clearcoat: 0.08 },

  // === NERVES ===
  spinal_cord: { layer: 'nerves', organId: 'rueckenmark', color: '#facc15', roughness: 0.34 },
  cranial_nerves: { layer: 'nerves', organId: 'periphere-nerven', color: '#fde047', roughness: 0.34 },

  // === ORGANS (Brain, Sensory, Cardio, Resp, GI, Urinary, Endocrine, Immune, Repro) ===
  brain: { layer: 'organs', organId: 'grosshirn', color: '#dba095', roughness: 0.46, clearcoat: 0.16 },
  cerebellum: { layer: 'organs', organId: 'kleinhirn', color: '#c47e74', roughness: 0.52 },
  brainstem: { layer: 'organs', organId: 'hirnstamm', color: '#d4a398', roughness: 0.48 },
  pituitary: { layer: 'lymphEndocrine', organId: 'hypothalamus-hypophyse', color: '#c084fc', roughness: 0.38 },
  eye_l: { layer: 'organs', organId: 'auge', color: '#e8eef5', roughness: 0.12, clearcoat: 0.85 },
  eye_r: { layer: 'organs', organId: 'auge', color: '#e8eef5', roughness: 0.12, clearcoat: 0.85 },
  tongue: { layer: 'organs', organId: 'zunge', color: '#d46a72', roughness: 0.38, clearcoat: 0.32 },
  salivary_glands: { layer: 'organs', organId: 'mundhoehle', color: '#e5a98e', roughness: 0.48 },
  pharynx: { layer: 'organs', organId: 'rachen', color: '#d17873', roughness: 0.46, clearcoat: 0.22 },
  larynx: { layer: 'organs', organId: 'kehlkopf', color: '#b7cde0', roughness: 0.34, clearcoat: 0.2 },
  trachea: { layer: 'organs', organId: 'luftroehre', color: '#c2d3e0', roughness: 0.36 },
  bronchi: { layer: 'organs', organId: 'luftroehre', color: '#adc5d4', roughness: 0.38 },
  lung_l: { layer: 'organs', organId: 'lunge', color: '#d48283', roughness: 0.54, clearcoat: 0.18 },
  lung_r: { layer: 'organs', organId: 'lunge', color: '#d98889', roughness: 0.54, clearcoat: 0.18 },
  heart: { layer: 'organs', organId: 'herz', color: '#a8222d', roughness: 0.30, clearcoat: 0.46 },
  esophagus: { layer: 'organs', organId: 'speiseroehre', color: '#c97666', roughness: 0.46, clearcoat: 0.22 },
  liver: { layer: 'organs', organId: 'leber', color: '#7d2f20', roughness: 0.32, clearcoat: 0.42 },
  gallbladder: { layer: 'organs', organId: 'gallenblase', color: '#279e54', roughness: 0.28, clearcoat: 0.48 },
  stomach: { layer: 'organs', organId: 'magen', color: '#d47c62', roughness: 0.42, clearcoat: 0.3 },
  pancreas: { layer: 'organs', organId: 'bauchspeicheldruese', color: '#deb268', roughness: 0.56 },
  spleen: { layer: 'lymphEndocrine', organId: 'milz', color: '#6e2860', roughness: 0.38, clearcoat: 0.28 },
  small_intestine: { layer: 'organs', organId: 'duenndarm', color: '#e2a382', roughness: 0.44, clearcoat: 0.24 },
  colon: { layer: 'organs', organId: 'dickdarm', color: '#c78862', roughness: 0.48, clearcoat: 0.18 },
  appendix: { layer: 'organs', organId: 'dickdarm', color: '#b57450', roughness: 0.48 },
  kidney_l: { layer: 'organs', organId: 'nieren', color: '#873328', roughness: 0.34, clearcoat: 0.4 },
  kidney_r: { layer: 'organs', organId: 'nieren', color: '#873328', roughness: 0.34, clearcoat: 0.4 },
  adrenal_l: { layer: 'lymphEndocrine', organId: 'nebennieren', color: '#d99a26', roughness: 0.48 },
  adrenal_r: { layer: 'lymphEndocrine', organId: 'nebennieren', color: '#d99a26', roughness: 0.48 },
  ureter_l: { layer: 'organs', organId: 'harnleiter', color: '#e6cfa8', roughness: 0.42 },
  ureter_r: { layer: 'organs', organId: 'harnleiter', color: '#e6cfa8', roughness: 0.42 },
  bladder: { layer: 'organs', organId: 'harnblase', color: '#d98f71', roughness: 0.44, clearcoat: 0.26 },
  thymus: { layer: 'lymphEndocrine', organId: 'thymus', color: '#2eb886', roughness: 0.48 },
  breast_l: { layer: 'fat', organId: 'haut', color: '#e8c48e', roughness: 0.62 },
  breast_r: { layer: 'fat', organId: 'haut', color: '#e8c48e', roughness: 0.62 },
  // Female reproductive
  uterus: { layer: 'organs', organId: 'fortpflanzung-w', color: '#c94c6f', roughness: 0.42, clearcoat: 0.28 },
  fallopian_tubes: { layer: 'organs', organId: 'fortpflanzung-w', color: '#de7894', roughness: 0.42 },
  ovary_l: { layer: 'organs', organId: 'fortpflanzung-w', color: '#ecc4cb', roughness: 0.45 },
  ovary_r: { layer: 'organs', organId: 'fortpflanzung-w', color: '#ecc4cb', roughness: 0.45 },
  vagina: { layer: 'organs', organId: 'fortpflanzung-w', color: '#cf6b86', roughness: 0.46 },
  // Male reproductive
  prostate: { layer: 'organs', organId: 'fortpflanzung-m', color: '#d16b85', roughness: 0.44 },
  reproductive: { layer: 'organs', organId: 'fortpflanzung-m', color: '#cf7484', roughness: 0.46 },

  // === VESSELS (Arteries = crimson clearcoat, Veins = deep blue clearcoat) ===
  aorta: { layer: 'vessels', organId: 'arterien', color: '#dc2626', roughness: 0.28, clearcoat: 0.5 },
  coronary_arteries: { layer: 'vessels', organId: 'herz', color: '#ef4444', roughness: 0.28, clearcoat: 0.5 },
  carotid_l: { layer: 'vessels', organId: 'arterien', color: '#dc2626', roughness: 0.28, clearcoat: 0.45 },
  carotid_r: { layer: 'vessels', organId: 'arterien', color: '#dc2626', roughness: 0.28, clearcoat: 0.45 },
  arteries_head: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.3, clearcoat: 0.4 },
  arteries_thorax: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.3, clearcoat: 0.4 },
  arteries_abdomen: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.3, clearcoat: 0.4 },
  arteries_pelvis: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.3, clearcoat: 0.4 },
  arteries_arm_l: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.3, clearcoat: 0.4 },
  arteries_arm_r: { layer: 'vessels', organId: 'kapillaren', color: '#e11d2f', roughness: 0.3, clearcoat: 0.4 },
  arteries_leg_l: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.3, clearcoat: 0.4 },
  arteries_leg_r: { layer: 'vessels', organId: 'arterien', color: '#e11d2f', roughness: 0.3, clearcoat: 0.4 },
  pulmonary_vessels: { layer: 'vessels', organId: 'herz', color: '#4f6fd8', roughness: 0.3, clearcoat: 0.4 },
  vena_cava_superior: { layer: 'vessels', organId: 'venen', color: '#2558c4', roughness: 0.3, clearcoat: 0.4 },
  vena_cava_inferior: { layer: 'vessels', organId: 'venen', color: '#2558c4', roughness: 0.3, clearcoat: 0.4 },
  veins_thorax: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.3, clearcoat: 0.4 },
  veins_abdomen: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.3, clearcoat: 0.4 },
  veins_pelvis: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.3, clearcoat: 0.4 },
  veins_arm_l: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.3, clearcoat: 0.4 },
  veins_arm_r: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.3, clearcoat: 0.4 },
  veins_leg_l: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.3, clearcoat: 0.4 },
  veins_leg_r: { layer: 'vessels', organId: 'venen', color: '#2563eb', roughness: 0.3, clearcoat: 0.4 },

  // === SKELETON ===
  skull: { layer: 'skeleton', organId: 'schaedel', color: '#ece3d0', roughness: 0.46 },
  mandible: { layer: 'skeleton', organId: 'schaedel', color: '#ece3d0', roughness: 0.46 },
  teeth: { layer: 'skeleton', organId: 'mundhoehle', color: '#f8fafc', roughness: 0.14, clearcoat: 0.85 },
  spine_cervical: { layer: 'skeleton', organId: 'wirbelsaeule', color: '#e6dcc6', roughness: 0.48 },
  spine_thoracic: { layer: 'skeleton', organId: 'wirbelsaeule', color: '#e6dcc6', roughness: 0.48 },
  spine_lumbar: { layer: 'skeleton', organId: 'wirbelsaeule', color: '#e6dcc6', roughness: 0.48 },
  clavicle_l: { layer: 'skeleton', organId: 'brustkorb', color: '#ece3d0', roughness: 0.46 },
  clavicle_r: { layer: 'skeleton', organId: 'brustkorb', color: '#ece3d0', roughness: 0.46 },
  scapula_l: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.46 },
  scapula_r: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.46 },
  sternum: { layer: 'skeleton', organId: 'brustkorb', color: '#e5dac4', roughness: 0.46 },
  ribs_l: { layer: 'skeleton', organId: 'brustkorb', color: '#eae0cb', roughness: 0.46 },
  ribs_r: { layer: 'skeleton', organId: 'brustkorb', color: '#eae0cb', roughness: 0.46 },
  pelvis: { layer: 'skeleton', organId: 'becken', color: '#e8dec8', roughness: 0.46 },
  humerus_l: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.46 },
  humerus_r: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.46 },
  forearm_l: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.46 },
  forearm_r: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.46 },
  hand_l: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.46 },
  hand_r: { layer: 'skeleton', organId: 'arme-haende', color: '#ece3d0', roughness: 0.46 },
  femur_l: { layer: 'skeleton', organId: 'knochenmark', color: '#ece3d0', roughness: 0.46 },
  femur_r: { layer: 'skeleton', organId: 'beine-fuesse', color: '#ece3d0', roughness: 0.46 },
  patella_l: { layer: 'skeleton', organId: 'gelenke', color: '#ece3d0', roughness: 0.46 },
  patella_r: { layer: 'skeleton', organId: 'gelenke', color: '#ece3d0', roughness: 0.46 },
  lower_leg_l: { layer: 'skeleton', organId: 'beine-fuesse', color: '#ece3d0', roughness: 0.46 },
  lower_leg_r: { layer: 'skeleton', organId: 'beine-fuesse', color: '#ece3d0', roughness: 0.46 },
  foot_l: { layer: 'skeleton', organId: 'beine-fuesse', color: '#ece3d0', roughness: 0.46 },
  foot_r: { layer: 'skeleton', organId: 'beine-fuesse', color: '#ece3d0', roughness: 0.46 }
};

/** Fallback for all 41 striated muscles and 12 joint hotspot nodes */
export function resolveMeshMeta(nodeName: string, parentName?: string): MeshMeta | null {
  const exact = MESH_KEY_MAP[nodeName];
  if (exact) return exact;

  if (nodeName === 'diaphragm') {
    return { layer: 'muscles', organId: 'zwerchfell', color: '#b4434b', roughness: 0.48, clearcoat: 0.14 };
  }
  if (parentName === 'muscles' || /_muscles|deltoid|trapezius|calf|quadriceps|hamstrings|gluteal|adductors|iliopsoas|intercostals|rotator_cuff|pelvic_floor/.test(nodeName)) {
    return { layer: 'muscles', organId: 'skelettmuskulatur', color: '#b24148', roughness: 0.46, clearcoat: 0.12 };
  }
  if (parentName === 'skeleton') {
    return { layer: 'skeleton', organId: 'wirbelsaeule', color: '#ece3d0', roughness: 0.46 };
  }
  if (parentName === 'vessels') {
    const isVein = /vein|cava|pulmonary/.test(nodeName);
    return { layer: 'vessels', organId: isVein ? 'venen' : 'arterien', color: isVein ? '#2563eb' : '#dc2626', roughness: 0.3, clearcoat: 0.4 };
  }
  if (parentName === 'nerves') {
    return { layer: 'nerves', organId: 'periphere-nerven', color: '#facc15', roughness: 0.34 };
  }
  if (parentName === 'organs') {
    return { layer: 'organs', organId: 'herz', color: '#c4746a', roughness: 0.45 };
  }
  return null;
}

/** Extracts real MRI-segmented GLB node names for each 3D CAD Exploded Assembly */
export function getAssemblyMeshKeys(plateId: PlateId, organId?: string): { key: string; label: string; latin: string; color: string }[] {
  switch (plateId) {
    case 'heart':
      return [
        { key: 'heart', label: 'Herzmuskel (Myokard)', latin: 'Cor / Myocardium', color: '#a8222d' },
        { key: 'aorta', label: 'Aorta & Aortenbogen', latin: 'Arcus aortae', color: '#dc2626' },
        { key: 'coronary_arteries', label: 'Herzkranzgefäße', latin: 'Aa. coronariae', color: '#ef4444' },
        { key: 'pulmonary_vessels', label: 'Lungengefäße', latin: 'Vasa pulmonalia', color: '#4f6fd8' },
        { key: 'vena_cava_superior', label: 'Obere Hohlvene', latin: 'V. cava superior', color: '#2558c4' },
        { key: 'vena_cava_inferior', label: 'Untere Hohlvene', latin: 'V. cava inferior', color: '#1d4ed8' }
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

/** Ensures every mesh in a GLTF scene gets a unique clickable metadata tag and realistic PBR material */
export function buildRealisticMaterial(
  meta: MeshMeta,
  clippingPlanes: THREE.Plane[],
  muscleTex?: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture },
  brainTex?: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture },
  fatTex?: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture }
): THREE.MeshPhysicalMaterial {
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(meta.color),
    roughness: meta.roughness,
    metalness: meta.metalness ?? 0.03,
    clearcoat: meta.clearcoat ?? 0,
    clearcoatRoughness: 0.25,
    side: THREE.DoubleSide,
    clippingPlanes,
    clipShadows: true
  });

  if (meta.layer === 'skin') {
    mat.transparent = true;
    mat.opacity = 1.0;
    mat.sheen = 0.28;
    mat.sheenColor = new THREE.Color('#ffd8c2');
    mat.roughness = 0.54;
  } else if (meta.layer === 'muscles' && muscleTex) {
    mat.map = muscleTex.map;
    mat.bumpMap = muscleTex.bumpMap;
    mat.bumpScale = 0.004;
    mat.color = new THREE.Color('#d9787c');
  } else if (meta.organId === 'grosshirn' && brainTex) {
    mat.map = brainTex.map;
    mat.bumpMap = brainTex.bumpMap;
    mat.bumpScale = 0.005;
    mat.color = new THREE.Color('#e8c4be');
  } else if (meta.layer === 'fat' && fatTex) {
    mat.map = fatTex.map;
    mat.bumpMap = fatTex.bumpMap;
    mat.bumpScale = 0.004;
    mat.transparent = true;
    mat.opacity = 0.65;
  }

  if (meta.layer === 'nerves') {
    mat.emissive = new THREE.Color('#713f12');
    mat.emissiveIntensity = 0.35;
  }

  return mat;
}
