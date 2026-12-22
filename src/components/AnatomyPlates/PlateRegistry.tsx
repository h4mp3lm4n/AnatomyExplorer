import React from 'react';
import type { KnowledgeLevel, PlateId } from '../../types/anatomy';
import { BrainPlate } from './BrainPlate';
import { DigestionPlate } from './DigestionPlate';
import { EarPlate } from './EarPlate';
import { EndocrineImmunePlate } from './EndocrineImmunePlate';
import { EyePlate } from './EyePlate';
import { HeartPlate } from './HeartPlate';
import { KidneyPlate } from './KidneyPlate';
import { LungsPlate } from './LungsPlate';
import { MusculoskeletalPlate } from './MusculoskeletalPlate';
import { SkinPlate } from './SkinPlate';

interface PlateRendererProps {
  plateId: PlateId;
  level: KnowledgeLevel;
  organId?: string;
}

export const PlateRenderer: React.FC<PlateRendererProps> = ({ plateId, level, organId }) => {
  switch (plateId) {
    case 'brain':
      return <BrainPlate level={level} />;
    case 'eye':
      return <EyePlate level={level} />;
    case 'ear':
      return <EarPlate level={level} />;
    case 'heart':
      return <HeartPlate level={level} />;
    case 'lungs':
      return <LungsPlate level={level} />;
    case 'digestion':
      return <DigestionPlate level={level} />;
    case 'kidney':
      return <KidneyPlate level={level} />;
    case 'musculoskeletal':
      return <MusculoskeletalPlate level={level} />;
    case 'skin':
      return <SkinPlate level={level} />;
    case 'endocrineImmune': {
      const isGland =
        organId === 'nebennieren' ||
        organId === 'schilddruese' ||
        organId === 'hypothalamus-hypophyse' ||
        organId === 'fortpflanzung-w' ||
        organId === 'fortpflanzung-m';
      return <EndocrineImmunePlate level={level} defaultMode={isGland ? 'gland' : 'lymph'} />;
    }
    default:
      return <HeartPlate level={level} />;
  }
};
