import type { BiologicalSex, OrganData, PlateId } from '../types/anatomy';
import { CARDIO_AND_RESPIRATORY_ORGANS } from './organs/cardioAndRespiratory';
import { DIGESTIVE_AND_URINARY_ORGANS } from './organs/digestiveAndUrinary';
import { ENDOCRINE_IMMUNE_SKIN_REPRO_ORGANS } from './organs/endocrineImmuneSkinRepro';
import { MUSCULOSKELETAL_ORGANS } from './organs/musculoskeletal';
import { NERVOUS_AND_SENSORY_ORGANS } from './organs/nervousAndSensory';

interface AtlasPlacement {
  x: number;
  y: number;
  plateId: PlateId;
  cutawayDepth: number;
  sexSpecific?: BiologicalSex;
}

/** Coordinates matched precisely to the realistic 420×920 whole-body SVG atlas */
const ORGAN_ATLAS_MAP: Record<string, AtlasPlacement> = {
  // Nervous & Sensory (Head/Neck/Arms)
  grosshirn: { x: 210, y: 54, plateId: 'brain', cutawayDepth: 5 },
  kleinhirn: { x: 229, y: 88, plateId: 'brain', cutawayDepth: 5 },
  hirnstamm: { x: 210, y: 102, plateId: 'brain', cutawayDepth: 5 },
  rueckenmark: { x: 210, y: 245, plateId: 'brain', cutawayDepth: 5 },
  'periphere-nerven': { x: 78, y: 382, plateId: 'brain', cutawayDepth: 5 },
  auge: { x: 192, y: 74, plateId: 'eye', cutawayDepth: 5 },
  ohr: { x: 242, y: 78, plateId: 'ear', cutawayDepth: 5 },
  nase: { x: 210, y: 89, plateId: 'lungs', cutawayDepth: 4 },
  zunge: { x: 210, y: 112, plateId: 'digestion', cutawayDepth: 4 },

  // Cardio & Respiratory
  herz: { x: 221, y: 266, plateId: 'heart', cutawayDepth: 5 },
  arterien: { x: 201, y: 356, plateId: 'heart', cutawayDepth: 5 },
  venen: { x: 173, y: 632, plateId: 'heart', cutawayDepth: 5 },
  kapillaren: { x: 354, y: 454, plateId: 'heart', cutawayDepth: 4 },
  rachen: { x: 210, y: 132, plateId: 'lungs', cutawayDepth: 5 },
  kehlkopf: { x: 210, y: 158, plateId: 'lungs', cutawayDepth: 4 },
  luftroehre: { x: 210, y: 198, plateId: 'lungs', cutawayDepth: 5 },
  lunge: { x: 175, y: 256, plateId: 'lungs', cutawayDepth: 5 },
  zwerchfell: { x: 210, y: 318, plateId: 'lungs', cutawayDepth: 5 },

  // Digestive & Urinary
  mundhoehle: { x: 192, y: 116, plateId: 'digestion', cutawayDepth: 3 },
  speiseroehre: { x: 210, y: 226, plateId: 'digestion', cutawayDepth: 5 },
  magen: { x: 229, y: 356, plateId: 'digestion', cutawayDepth: 5 },
  leber: { x: 184, y: 344, plateId: 'digestion', cutawayDepth: 5 },
  gallenblase: { x: 189, y: 374, plateId: 'digestion', cutawayDepth: 5 },
  bauchspeicheldruese: { x: 214, y: 382, plateId: 'digestion', cutawayDepth: 5 },
  duenndarm: { x: 210, y: 438, plateId: 'digestion', cutawayDepth: 5 },
  dickdarm: { x: 174, y: 446, plateId: 'digestion', cutawayDepth: 5 },
  nieren: { x: 239, y: 398, plateId: 'kidney', cutawayDepth: 5 },
  harnleiter: { x: 189, y: 468, plateId: 'kidney', cutawayDepth: 5 },
  harnblase: { x: 210, y: 506, plateId: 'kidney', cutawayDepth: 5 },

  // Musculoskeletal
  schaedel: { x: 210, y: 34, plateId: 'musculoskeletal', cutawayDepth: 4 },
  wirbelsaeule: { x: 210, y: 294, plateId: 'musculoskeletal', cutawayDepth: 4 },
  brustkorb: { x: 248, y: 248, plateId: 'musculoskeletal', cutawayDepth: 4 },
  'arme-haende': { x: 344, y: 344, plateId: 'musculoskeletal', cutawayDepth: 3 },
  becken: { x: 210, y: 528, plateId: 'musculoskeletal', cutawayDepth: 4 },
  'beine-fuesse': { x: 239, y: 742, plateId: 'musculoskeletal', cutawayDepth: 3 },
  gelenke: { x: 182, y: 676, plateId: 'musculoskeletal', cutawayDepth: 4 },
  skelettmuskulatur: { x: 102, y: 312, plateId: 'musculoskeletal', cutawayDepth: 3 },

  // Endocrine, Immune, Skin, Reproductive
  'hypothalamus-hypophyse': { x: 210, y: 78, plateId: 'endocrineImmune', cutawayDepth: 5 },
  schilddruese: { x: 210, y: 178, plateId: 'endocrineImmune', cutawayDepth: 4 },
  nebennieren: { x: 181, y: 380, plateId: 'endocrineImmune', cutawayDepth: 5 },
  knochenmark: { x: 182, y: 598, plateId: 'musculoskeletal', cutawayDepth: 4 },
  thymus: { x: 210, y: 216, plateId: 'endocrineImmune', cutawayDepth: 4 },
  milz: { x: 246, y: 356, plateId: 'endocrineImmune', cutawayDepth: 5 },
  lymphknoten: { x: 186, y: 182, plateId: 'endocrineImmune', cutawayDepth: 3 },
  haut: { x: 74, y: 454, plateId: 'skin', cutawayDepth: 1 },
  'fortpflanzung-w': { x: 224, y: 528, plateId: 'endocrineImmune', cutawayDepth: 5, sexSpecific: 'female' },
  'fortpflanzung-m': { x: 196, y: 544, plateId: 'endocrineImmune', cutawayDepth: 5, sexSpecific: 'male' }
};

const RAW_ORGANS: OrganData[] = [
  ...NERVOUS_AND_SENSORY_ORGANS,
  ...CARDIO_AND_RESPIRATORY_ORGANS,
  ...DIGESTIVE_AND_URINARY_ORGANS,
  ...MUSCULOSKELETAL_ORGANS,
  ...ENDOCRINE_IMMUNE_SKIN_REPRO_ORGANS
];

export const ALL_ORGANS: OrganData[] = RAW_ORGANS.map((organ) => {
  const placement = ORGAN_ATLAS_MAP[organ.id];
  if (!placement) return organ;
  return {
    ...organ,
    hotspot: { x: placement.x, y: placement.y },
    plateId: placement.plateId,
    cutawayDepth: placement.cutawayDepth,
    sexSpecific: placement.sexSpecific
  };
});

export const ORGAN_MAP: Record<string, OrganData> = Object.fromEntries(
  ALL_ORGANS.map((organ) => [organ.id, organ])
);
