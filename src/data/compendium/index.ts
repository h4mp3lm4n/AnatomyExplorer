import { COMPENDIUM_CARDIO_RESPIRATORY } from './cardioRespiratory';
import { COMPENDIUM_DIGESTIVE_URINARY } from './digestiveUrinary';
import { COMPENDIUM_ENDOCRINE_IMMUNE_SKIN_REPRO } from './endocrineImmuneSkinRepro';
import { COMPENDIUM_MUSCULOSKELETAL } from './musculoskeletal';
import { COMPENDIUM_NERVOUS_SENSORY } from './nervousSensory';
import type { OrganCompendiumMap } from './types';

export const ALL_COMPENDIUM: OrganCompendiumMap = {
  ...COMPENDIUM_NERVOUS_SENSORY,
  ...COMPENDIUM_CARDIO_RESPIRATORY,
  ...COMPENDIUM_DIGESTIVE_URINARY,
  ...COMPENDIUM_MUSCULOSKELETAL,
  ...COMPENDIUM_ENDOCRINE_IMMUNE_SKIN_REPRO
};
