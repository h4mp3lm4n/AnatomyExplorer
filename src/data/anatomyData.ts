import type { BiologicalSex, KnowledgeLevel, OrganData, PlateId } from '../types/anatomy';
import { ALL_COMPENDIUM } from './compendium';
import { ENRICHMENT_A } from './enrichmentA';
import { ENRICHMENT_B } from './enrichmentB';
import { CARDIO_AND_RESPIRATORY_ORGANS } from './organs/cardioAndRespiratory';
import { DIGESTIVE_AND_URINARY_ORGANS } from './organs/digestiveAndUrinary';
import { ENDOCRINE_IMMUNE_SKIN_REPRO_ORGANS } from './organs/endocrineImmuneSkinRepro';
import { MUSCULOSKELETAL_ORGANS } from './organs/musculoskeletal';
import { NERVOUS_AND_SENSORY_ORGANS } from './organs/nervousAndSensory';

const ALL_ENRICHMENTS = { ...ENRICHMENT_A, ...ENRICHMENT_B };
const LEVELS: KnowledgeLevel[] = ['grundschule', 'matura', 'uni'];

interface AtlasPlacement {
  x: number;
  y: number;
  pos3d: [number, number, number];
  plateId: PlateId;
  cutawayDepth: number;
  sexSpecific?: BiologicalSex;
}

/** Coordinates matched precisely to both the 420×920 2D SVG atlas AND the Y∈[-0.96,0.96] 3D Three.js atlas */
const ORGAN_ATLAS_MAP: Record<string, AtlasPlacement> = {
  // Nervous & Sensory
  grosshirn: { x: 210, y: 54, pos3d: [0, 0.875, 0.01], plateId: 'brain', cutawayDepth: 5 },
  kleinhirn: { x: 229, y: 88, pos3d: [0, 0.798, -0.055], plateId: 'brain', cutawayDepth: 5 },
  hirnstamm: { x: 210, y: 102, pos3d: [0, 0.768, -0.018], plateId: 'brain', cutawayDepth: 5 },
  rueckenmark: { x: 210, y: 245, pos3d: [0, 0.42, -0.044], plateId: 'brain', cutawayDepth: 5 },
  'periphere-nerven': { x: 78, y: 382, pos3d: [-0.295, 0.25, 0.016], plateId: 'brain', cutawayDepth: 5 },
  auge: { x: 192, y: 74, pos3d: [-0.032, 0.835, 0.088], plateId: 'eye', cutawayDepth: 5 },
  ohr: { x: 242, y: 78, pos3d: [0.095, 0.838, 0.0], plateId: 'ear', cutawayDepth: 5 },
  nase: { x: 210, y: 89, pos3d: [0, 0.825, 0.096], plateId: 'nose', cutawayDepth: 4 },
  zunge: { x: 210, y: 112, pos3d: [0, 0.785, 0.072], plateId: 'digestion', cutawayDepth: 4 },

  // Cardio & Respiratory
  herz: { x: 221, y: 266, pos3d: [0.018, 0.468, 0.068], plateId: 'heart', cutawayDepth: 5 },
  arterien: { x: 201, y: 356, pos3d: [0.012, 0.34, 0.012], plateId: 'heart', cutawayDepth: 5 },
  venen: { x: 173, y: 632, pos3d: [-0.095, -0.34, 0.032], plateId: 'heart', cutawayDepth: 5 },
  kapillaren: { x: 354, y: 454, pos3d: [0.335, 0.04, 0.036], plateId: 'heart', cutawayDepth: 4 },
  rachen: { x: 210, y: 132, pos3d: [0, 0.725, 0.025], plateId: 'pharynxLarynx', cutawayDepth: 5 },
  kehlkopf: { x: 210, y: 158, pos3d: [0, 0.675, 0.044], plateId: 'pharynxLarynx', cutawayDepth: 4 },
  luftroehre: { x: 210, y: 198, pos3d: [0, 0.585, 0.034], plateId: 'lungs', cutawayDepth: 5 },
  lunge: { x: 175, y: 256, pos3d: [-0.072, 0.48, 0.056], plateId: 'lungs', cutawayDepth: 5 },
  zwerchfell: { x: 210, y: 318, pos3d: [0, 0.358, 0.045], plateId: 'lungs', cutawayDepth: 5 },

  // Digestive & Urinary
  mundhoehle: { x: 192, y: 116, pos3d: [-0.012, 0.78, 0.080], plateId: 'digestion', cutawayDepth: 3 },
  speiseroehre: { x: 210, y: 226, pos3d: [0, 0.52, -0.01], plateId: 'digestion', cutawayDepth: 5 },
  magen: { x: 229, y: 356, pos3d: [0.056, 0.305, 0.056], plateId: 'digestion', cutawayDepth: 5 },
  leber: { x: 184, y: 344, pos3d: [-0.052, 0.338, 0.068], plateId: 'digestion', cutawayDepth: 5 },
  gallenblase: { x: 189, y: 374, pos3d: [-0.046, 0.292, 0.072], plateId: 'digestion', cutawayDepth: 5 },
  bauchspeicheldruese: { x: 214, y: 382, pos3d: [0.012, 0.262, 0.020], plateId: 'digestion', cutawayDepth: 5 },
  duenndarm: { x: 210, y: 438, pos3d: [0, 0.175, 0.058], plateId: 'digestion', cutawayDepth: 5 },
  dickdarm: { x: 174, y: 446, pos3d: [-0.088, 0.19, 0.048], plateId: 'digestion', cutawayDepth: 5 },
  nieren: { x: 239, y: 398, pos3d: [0.064, 0.258, -0.036], plateId: 'kidney', cutawayDepth: 5 },
  harnleiter: { x: 189, y: 468, pos3d: [-0.042, 0.155, 0.012], plateId: 'kidney', cutawayDepth: 5 },
  harnblase: { x: 210, y: 506, pos3d: [0, 0.068, 0.056], plateId: 'bladder', cutawayDepth: 5 },

  // Musculoskeletal
  schaedel: { x: 210, y: 34, pos3d: [0, 0.925, 0.0], plateId: 'musculoskeletal', cutawayDepth: 4 },
  wirbelsaeule: { x: 210, y: 294, pos3d: [0, 0.36, -0.068], plateId: 'musculoskeletal', cutawayDepth: 4 },
  brustkorb: { x: 248, y: 248, pos3d: [0.11, 0.46, 0.065], plateId: 'musculoskeletal', cutawayDepth: 4 },
  'arme-haende': { x: 344, y: 344, pos3d: [0.275, 0.34, 0.022], plateId: 'musculoskeletal', cutawayDepth: 3 },
  becken: { x: 210, y: 528, pos3d: [0, 0.08, 0.058], plateId: 'musculoskeletal', cutawayDepth: 4 },
  'beine-fuesse': { x: 239, y: 742, pos3d: [0.082, -0.68, 0.022], plateId: 'musculoskeletal', cutawayDepth: 3 },
  gelenke: { x: 182, y: 676, pos3d: [-0.084, -0.455, 0.048], plateId: 'musculoskeletal', cutawayDepth: 4 },
  skelettmuskulatur: { x: 102, y: 312, pos3d: [-0.235, 0.455, 0.036], plateId: 'musculoskeletal', cutawayDepth: 3 },

  // Endocrine, Immune, Skin, Reproductive
  'hypothalamus-hypophyse': { x: 210, y: 78, pos3d: [0, 0.805, 0.02], plateId: 'endocrine', cutawayDepth: 5 },
  schilddruese: { x: 210, y: 178, pos3d: [0, 0.635, 0.052], plateId: 'endocrine', cutawayDepth: 4 },
  nebennieren: { x: 181, y: 380, pos3d: [-0.064, 0.28, -0.026], plateId: 'endocrine', cutawayDepth: 5 },
  knochenmark: { x: 182, y: 598, pos3d: [-0.088, -0.22, 0.032], plateId: 'musculoskeletal', cutawayDepth: 4 },
  thymus: { x: 210, y: 216, pos3d: [0, 0.545, 0.068], plateId: 'endocrineImmune', cutawayDepth: 4 },
  milz: { x: 246, y: 356, pos3d: [0.096, 0.328, -0.014], plateId: 'endocrineImmune', cutawayDepth: 5 },
  lymphknoten: { x: 186, y: 182, pos3d: [-0.042, 0.63, 0.034], plateId: 'endocrineImmune', cutawayDepth: 3 },
  'immunsystem-abwehr': { x: 224, y: 212, pos3d: [0.03, 0.56, 0.06], plateId: 'endocrineImmune', cutawayDepth: 4 },
  haut: { x: 74, y: 454, pos3d: [-0.335, 0.04, 0.036], plateId: 'skin', cutawayDepth: 1 },
  'fortpflanzung-w': { x: 224, y: 528, pos3d: [0.0, 0.058, 0.016], plateId: 'endocrineImmune', cutawayDepth: 5, sexSpecific: 'female' },
  'fortpflanzung-m': { x: 196, y: 544, pos3d: [0.0, -0.044, 0.046], plateId: 'endocrineImmune', cutawayDepth: 5, sexSpecific: 'male' }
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
  const enrich = ALL_ENRICHMENTS[organ.id];
  const comp = ALL_COMPENDIUM[organ.id];
  const enrichedLevels = Object.fromEntries(
    LEVELS.map((lvl) => {
      const base = organ.levels[lvl];
      const extra = enrich?.extraProcesses?.[lvl] ?? [];
      const c = comp?.[lvl];
      return [
        lvl,
        {
          ...base,
          summary: c?.summary ?? base.summary,
          howItWorks: c?.howItWorks ?? base.howItWorks,
          structureDetail: c?.structureDetail ?? base.structureDetail ?? enrich?.structureDetail[lvl],
          clinicalContext: c?.clinicalContext ?? base.clinicalContext ?? enrich?.clinicalContext[lvl],
          highlightLabel: c?.highlightLabel ?? base.highlightLabel,
          highlightText: c?.highlightText ?? base.highlightText,
          keyProcesses: c?.keyProcesses ?? [...base.keyProcesses, ...extra],
          vocabulary: c?.vocabulary ?? base.vocabulary
        }
      ];
    })
  ) as OrganData['levels'];

  if (!placement) return { ...organ, levels: enrichedLevels };
  return {
    ...organ,
    levels: enrichedLevels,
    hotspot: { x: placement.x, y: placement.y },
    pos3d: placement.pos3d,
    plateId: placement.plateId,
    cutawayDepth: placement.cutawayDepth,
    sexSpecific: placement.sexSpecific
  };
});

export const ORGAN_MAP: Record<string, OrganData> = Object.fromEntries(
  ALL_ORGANS.map((organ) => [organ.id, organ])
);
