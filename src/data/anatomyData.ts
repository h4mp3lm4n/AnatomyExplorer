import type { OrganData } from '../types/anatomy';
import { CARDIO_AND_RESPIRATORY_ORGANS } from './organs/cardioAndRespiratory';
import { DIGESTIVE_AND_URINARY_ORGANS } from './organs/digestiveAndUrinary';
import { ENDOCRINE_IMMUNE_SKIN_REPRO_ORGANS } from './organs/endocrineImmuneSkinRepro';
import { MUSCULOSKELETAL_ORGANS } from './organs/musculoskeletal';
import { NERVOUS_AND_SENSORY_ORGANS } from './organs/nervousAndSensory';

export const ALL_ORGANS: OrganData[] = [
  ...NERVOUS_AND_SENSORY_ORGANS,
  ...CARDIO_AND_RESPIRATORY_ORGANS,
  ...DIGESTIVE_AND_URINARY_ORGANS,
  ...MUSCULOSKELETAL_ORGANS,
  ...ENDOCRINE_IMMUNE_SKIN_REPRO_ORGANS
];

export const ORGAN_MAP: Record<string, OrganData> = Object.fromEntries(
  ALL_ORGANS.map((organ) => [organ.id, organ])
);
