import type { PlateId } from '../../types/anatomy';
import type { AssemblyPartSpec, AssemblySpec } from './cadHelpers';
import {
  buildBrainAssembly,
  buildEndocrineImmuneAssembly,
  buildEsophagusAssembly,
  buildFemaleReproAssembly,
  buildHeartAssembly,
  buildIntestinePancreasAssembly,
  buildKidneyAssembly,
  buildLiverAssembly,
  buildLungsAssembly,
  buildMaleReproAssembly,
  buildSkinAssembly,
  buildStomachAssembly
} from './organBuilders';
import {
  buildEarAssembly,
  buildEyeAssembly,
  buildNosePharynxAssembly,
  buildTongueMouthAssembly
} from './sensoryBuilders';
import {
  buildArmHandAssembly,
  buildLegFootAssembly,
  buildMuscleJointAssembly,
  buildPelvisAssembly,
  buildSkullAssembly,
  buildSpineAssembly,
  buildThoraxAssembly
} from './skeletalBuilders';

export type { AssemblyPartSpec, AssemblySpec };
export type ExplodedScope = 'organ' | 'system';

export interface SystemGLBPartKey {
  key: string;
  label: string;
  latin: string;
  color: string;
  roughness?: number;
  clearcoat?: number;
}

/**
 * Returns verified clean real-MRI GLB mesh keys ONLY for `scope === 'system'`.
 * Deliberately excludes deformed/oversized GLB meshes (e.g., full-torso aorta/pulmonary_vessels
 * for heart, bronchial-only lung_l/r and oversized larynx for lungs, or coarse repro blobs).
 */
export function getSystemGLBKeys(plateId: PlateId, organId?: string): SystemGLBPartKey[] {
  // Reproductive, eye, ear, skin, heart, lungs ALWAYS use our sculpted textbook CAD assemblies
  if (
    organId === 'fortpflanzung-w' ||
    organId === 'fortpflanzung-m' ||
    organId === 'auge' ||
    organId === 'ohr' ||
    plateId === 'eye' ||
    plateId === 'ear' ||
    plateId === 'skin' ||
    plateId === 'heart' ||
    plateId === 'lungs'
  ) {
    return [];
  }

  // Nose/Pharynx in system scope shows the full clean sculpted Respiratory CAD (not broken GLB larynx)
  if (organId === 'nase' || organId === 'rachen') {
    return [];
  }

  // Tongue/Mouth in system scope shows full Digestive System GLB
  if (plateId === 'digestion' || organId === 'zunge' || organId === 'mundhoehle') {
    return [
      { key: 'esophagus', label: 'Speiseröhre', latin: 'Oesophagus', color: '#c97666', clearcoat: 0.2 },
      { key: 'stomach', label: 'Magen', latin: 'Gaster', color: '#d47c62', clearcoat: 0.3 },
      { key: 'liver', label: 'Leber', latin: 'Hepar', color: '#7d2f20', clearcoat: 0.42 },
      { key: 'gallbladder', label: 'Gallenblase', latin: 'Vesica biliaris', color: '#279e54', clearcoat: 0.48 },
      { key: 'pancreas', label: 'Bauchspeicheldrüse', latin: 'Pancreas', color: '#deb268', roughness: 0.54 },
      { key: 'spleen', label: 'Milz', latin: 'Splen', color: '#6e2860', clearcoat: 0.28 },
      { key: 'small_intestine', label: 'Dünndarm', latin: 'Intestinum tenue', color: '#e2a382', clearcoat: 0.22 },
      { key: 'colon', label: 'Dickdarm', latin: 'Intestinum crassum', color: '#c78862', clearcoat: 0.18 },
      { key: 'appendix', label: 'Wurmfortsatz', latin: 'Appendix vermiformis', color: '#b57450' }
    ];
  }

  if (plateId === 'brain') {
    return [
      { key: 'brain', label: 'Großhirn (Hemisphären)', latin: 'Cerebrum', color: '#dba095', clearcoat: 0.14 },
      { key: 'cerebellum', label: 'Kleinhirn', latin: 'Cerebellum', color: '#c47e74' },
      { key: 'brainstem', label: 'Hirnstamm', latin: 'Truncus encephali', color: '#d4a398' },
      { key: 'pituitary', label: 'Hypophyse', latin: 'Hypophysis', color: '#c084fc', clearcoat: 0.3 },
      { key: 'cranial_nerves', label: 'Hirnnerven', latin: 'Nn. craniales', color: '#facc15', roughness: 0.32 }
    ];
  }

  if (plateId === 'kidney') {
    return [
      { key: 'kidney_l', label: 'Linke Niere', latin: 'Ren sinister', color: '#873328', clearcoat: 0.38 },
      { key: 'kidney_r', label: 'Rechte Niere', latin: 'Ren dexter', color: '#873328', clearcoat: 0.38 },
      { key: 'adrenal_l', label: 'Linke Nebenniere', latin: 'Gl. suprarenalis sin.', color: '#d99a26' },
      { key: 'adrenal_r', label: 'Rechte Nebenniere', latin: 'Gl. suprarenalis dex.', color: '#d99a26' },
      { key: 'ureter_l', label: 'Linker Harnleiter', latin: 'Ureter sinister', color: '#e6cfa8' },
      { key: 'ureter_r', label: 'Rechter Harnleiter', latin: 'Ureter dexter', color: '#e6cfa8' },
      { key: 'bladder', label: 'Harnblase', latin: 'Vesica urinaria', color: '#d98f71', clearcoat: 0.26 }
    ];
  }

  if (plateId === 'musculoskeletal') {
    if (organId === 'schaedel') {
      return [
        { key: 'skull', label: 'Hirn- & Gesichtsschädel', latin: 'Cranium', color: '#ece3d0' },
        { key: 'mandible', label: 'Unterkiefer', latin: 'Mandibula', color: '#e6dcc6' },
        { key: 'teeth', label: 'Zähne', latin: 'Dentes', color: '#f8fafc', roughness: 0.14, clearcoat: 0.85 },
        { key: 'spine_cervical', label: 'Halswirbelsäule', latin: 'Vertebrae cervicales', color: '#e0d6bf' }
      ];
    }
    if (organId === 'wirbelsaeule') {
      return [
        { key: 'spine_cervical', label: 'Halswirbelsäule', latin: 'Vertebrae cervicales', color: '#ece3d0' },
        { key: 'spine_thoracic', label: 'Brustwirbelsäule', latin: 'Vertebrae thoracicae', color: '#e6dcc6' },
        { key: 'spine_lumbar', label: 'Lendenwirbelsäule', latin: 'Vertebrae lumbales', color: '#e0d6bf' },
        { key: 'pelvis', label: 'Becken & Kreuzbein', latin: 'Pelvis & Os sacrum', color: '#dfd3b8' }
      ];
    }
    if (organId === 'becken') {
      return [
        { key: 'pelvis', label: 'Beckenring & Kreuzbein', latin: 'Pelvis & Os sacrum', color: '#e8dec8' },
        { key: 'spine_lumbar', label: 'Lendenwirbelsäule', latin: 'Vertebrae lumbales', color: '#e0d6bf' },
        { key: 'femur_l', label: 'Linker Oberschenkelknochen', latin: 'Femur sinistrum', color: '#ece3d0' },
        { key: 'femur_r', label: 'Rechter Oberschenkelknochen', latin: 'Femur dextrum', color: '#ece3d0' }
      ];
    }
    if (organId === 'arme-haende') {
      return [
        { key: 'clavicle_l', label: 'Linkes Schlüsselbein', latin: 'Clavicula sinistra', color: '#ece3d0' },
        { key: 'scapula_l', label: 'Linkes Schulterblatt', latin: 'Scapula sinistra', color: '#e6dcc6' },
        { key: 'humerus_l', label: 'Oberarmknochen', latin: 'Humerus', color: '#ece3d0' },
        { key: 'forearm_l', label: 'Speiche & Elle', latin: 'Radius & Ulna', color: '#e6dcc6' },
        { key: 'hand_l', label: 'Handskelett', latin: 'Ossa manus', color: '#f0e7d4' }
      ];
    }
    if (organId === 'beine-fuesse') {
      return [
        { key: 'femur_l', label: 'Linker Oberschenkel', latin: 'Femur sinistrum', color: '#ece3d0' },
        { key: 'femur_r', label: 'Rechter Oberschenkel', latin: 'Femur dextrum', color: '#ece3d0' },
        { key: 'patella_l', label: 'Linke Kniescheibe', latin: 'Patella sinistra', color: '#e2d7be' },
        { key: 'patella_r', label: 'Rechte Kniescheibe', latin: 'Patella dextra', color: '#e2d7be' },
        { key: 'lower_leg_l', label: 'Linker Unterschenkel', latin: 'Tibia & Fibula sin.', color: '#e6dcc6' },
        { key: 'lower_leg_r', label: 'Rechter Unterschenkel', latin: 'Tibia & Fibula dex.', color: '#e6dcc6' },
        { key: 'foot_l', label: 'Linker Fuß', latin: 'Ossa pedis sin.', color: '#f0e7d4' },
        { key: 'foot_r', label: 'Rechter Fuß', latin: 'Ossa pedis dex.', color: '#f0e7d4' }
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
  }

  if (plateId === 'endocrineImmune') {
    return [
      { key: 'thymus', label: 'Thymus', latin: 'Thymus', color: '#2eb886' },
      { key: 'spleen', label: 'Milz', latin: 'Splen', color: '#6e2860', clearcoat: 0.28 },
      { key: 'adrenal_l', label: 'Linke Nebenniere', latin: 'Gl. suprarenalis sin.', color: '#d99a26' },
      { key: 'adrenal_r', label: 'Rechte Nebenniere', latin: 'Gl. suprarenalis dex.', color: '#d99a26' },
      { key: 'pituitary', label: 'Hypophyse', latin: 'Hypophysis', color: '#c084fc', clearcoat: 0.3 }
    ];
  }

  return [];
}

/** Indicates whether `organ` vs `system` scope produces two distinct views for the given organ/plate */
export function hasDistinctSystemScope(plateId: PlateId, organId?: string): boolean {
  if (
    organId === 'auge' ||
    organId === 'ohr' ||
    organId === 'haut' ||
    organId === 'fortpflanzung-w' ||
    organId === 'fortpflanzung-m' ||
    plateId === 'eye' ||
    plateId === 'ear' ||
    plateId === 'skin'
  ) {
    return false;
  }
  return true;
}

/**
 * Unified 3D CAD Assembly Resolver supporting BOTH individual organ detail (`scope = 'organ'`)
 * AND system-wide exploded assemblies (`scope = 'system'`).
 */
export function getAssemblySpec(
  plateId: PlateId,
  organId?: string,
  scope: ExplodedScope = 'organ'
): AssemblySpec {
  // === SYSTEM SCOPE ===
  if (scope === 'system') {
    if (organId === 'fortpflanzung-w') return buildFemaleReproAssembly();
    if (organId === 'fortpflanzung-m') return buildMaleReproAssembly();
    if (organId === 'nase' || organId === 'rachen') return buildLungsAssembly();
    if (organId === 'zunge' || organId === 'mundhoehle') {
      return {
        title: 'Verdauungssystem — 3D-Gesamtsystem',
        subtitle: {
          grundschule: 'Alle Verdauungsorgane zusammen in einer sauberen 3D-Explosion!',
          matura: 'Speiseröhre, Magen, Leber, Galle, Pankreas, Dünn- & Dickdarm als System',
          uni: 'Systema digestorium: vollständige Topografie in 3D-Explosionsansicht'
        },
        cameraPos: [0.85, 0.30, 2.50],
        parts: buildLiverAssembly('leber').parts
      };
    }
    switch (plateId) {
      case 'heart':
        return buildHeartAssembly('system', organId);
      case 'lungs':
        return buildLungsAssembly();
      case 'eye':
        return buildEyeAssembly();
      case 'ear':
        return buildEarAssembly();
      case 'skin':
        return buildSkinAssembly();
      case 'brain':
        return {
          ...buildBrainAssembly(organId),
          title: 'Zentrales Nervensystem — 3D-Gesamtsystem'
        };
      case 'digestion':
        return {
          ...buildStomachAssembly(),
          title: 'Verdauungssystem — 3D-Gesamtsystem',
          subtitle: {
            grundschule: 'Alle Bauch- und Verdauungsorgane zusammen in 3D zerlegen!',
            matura: 'Speiseröhre, Magen, Leber, Galle, Pankreas, Milz, Dünn- & Dickdarm',
            uni: 'Systema digestorium: Echt-Scan-Baugruppe aller Verdauungsorgane'
          }
        };
      case 'kidney':
        return {
          ...buildKidneyAssembly(organId),
          title: 'Harnsystem — 3D-Gesamtsystem',
          subtitle: {
            grundschule: 'Beide Nieren, Nebennieren, Harnleiter und Harnblase als ganzes System!',
            matura: 'Nieren, Nebennieren, beide Ureteren & Harnblase in 3D-Topografie',
            uni: 'Systema urinarium: bilaterale Renes, Ureteres & Vesica urinaria'
          }
        };
      case 'musculoskeletal':
        return {
          ...buildThoraxAssembly(),
          title: 'Skelettregion — 3D-Gesamtsystem',
          subtitle: {
            grundschule: 'Alle Knochen dieser Körperregion zusammen in 3D betrachten!',
            matura: 'Zusammenhängende Skelett-Baugruppe aus dem realen 3D-Anatomiemodell',
            uni: 'Regionale Osteologie: segmentierte Originalknochen-Baugruppe'
          }
        };
      case 'endocrineImmune':
        return {
          ...buildEndocrineImmuneAssembly(organId),
          title: 'Hormon- & Immunsystem — 3D-Gesamtsystem',
          subtitle: {
            grundschule: 'Thymus, Milz, Nebennieren und Hypophyse zusammen im Überblick!',
            matura: 'Zentrale endokrine & lymphatische Organe im 3D-Systemverbund',
            uni: 'Systema endocrinium & lymphoideum: Organverteilung im Überblick'
          }
        };
    }
  }

  // === INDIVIDUAL ORGAN SCOPE (default) ===
  switch (organId) {
    // Sensory & Head/Neck
    case 'auge':
      return buildEyeAssembly();
    case 'ohr':
      return buildEarAssembly();
    case 'nase':
    case 'rachen':
      return buildNosePharynxAssembly(organId);
    case 'zunge':
    case 'mundhoehle':
      return buildTongueMouthAssembly(organId);

    // Heart & Vessels
    case 'herz':
      return buildHeartAssembly('organ', 'herz');
    case 'arterien':
    case 'venen':
    case 'kapillaren':
      return buildHeartAssembly('system', organId);

    // Respiratory
    case 'lunge':
    case 'kehlkopf':
    case 'luftroehre':
    case 'zwerchfell':
      return buildLungsAssembly(organId);

    // Digestive Individual Organs
    case 'leber':
    case 'gallenblase':
      return buildLiverAssembly(organId);
    case 'magen':
      return buildStomachAssembly();
    case 'speiseroehre':
      return buildEsophagusAssembly();
    case 'duenndarm':
    case 'dickdarm':
    case 'bauchspeicheldruese':
      return buildIntestinePancreasAssembly(organId);

    // Urinary
    case 'nieren':
    case 'harnleiter':
    case 'harnblase':
      return buildKidneyAssembly(organId);

    // Reproductive (Textbook Medical 3D CAD)
    case 'fortpflanzung-w':
      return buildFemaleReproAssembly();
    case 'fortpflanzung-m':
      return buildMaleReproAssembly();

    // Skeletal & Muscular Individual Regions
    case 'schaedel':
      return buildSkullAssembly();
    case 'wirbelsaeule':
      return buildSpineAssembly();
    case 'brustkorb':
      return buildThoraxAssembly();
    case 'becken':
      return buildPelvisAssembly();
    case 'arme-haende':
      return buildArmHandAssembly();
    case 'beine-fuesse':
      return buildLegFootAssembly();
    case 'gelenke':
    case 'skelettmuskulatur':
      return buildMuscleJointAssembly(organId);

    // Brain & Nervous
    case 'grosshirn':
    case 'kleinhirn':
    case 'hirnstamm':
    case 'rueckenmark':
    case 'periphere-nerven':
      return buildBrainAssembly(organId);

    // Endocrine, Immune & Skin
    case 'schilddruese':
    case 'nebennieren':
    case 'hypothalamus-hypophyse':
    case 'lymphknoten':
    case 'milz':
    case 'thymus':
    case 'knochenmark':
    case 'immunabwehr-mechanismen':
    case 'immunsystem-abwehr':
      return buildEndocrineImmuneAssembly(organId);
    case 'haut':
      return buildSkinAssembly();
  }

  // Fallback by plateId
  switch (plateId) {
    case 'eye':
      return buildEyeAssembly();
    case 'ear':
      return buildEarAssembly();
    case 'heart':
      return buildHeartAssembly('organ');
    case 'lungs':
      return buildLungsAssembly();
    case 'digestion':
      return buildLiverAssembly();
    case 'kidney':
      return buildKidneyAssembly();
    case 'brain':
      return buildBrainAssembly();
    case 'musculoskeletal':
      return buildMuscleJointAssembly();
    case 'skin':
      return buildSkinAssembly();
    case 'endocrineImmune':
      return buildEndocrineImmuneAssembly(organId);
    default:
      return buildHeartAssembly('organ');
  }
}
