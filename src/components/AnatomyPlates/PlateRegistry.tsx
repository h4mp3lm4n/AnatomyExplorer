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
import { NervousVesselsPlate } from './NervousVesselsPlate';
import { SkinPlate } from './SkinPlate';

interface PlateRendererProps {
  plateId: PlateId;
  level: KnowledgeLevel;
  organId?: string;
}

export const PlateRenderer: React.FC<PlateRendererProps> = ({ plateId, level, organId }) => {
  if (
    organId === 'arterien' ||
    organId === 'venen' ||
    organId === 'kapillaren' ||
    organId === 'periphere-nerven' ||
    organId === 'rueckenmark'
  ) {
    return <NervousVesselsPlate level={level} />;
  }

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
    case 'musculoskeletal': {
      const isLayerOnly = organId === 'skelettmuskulatur' || organId === 'knochenmark';
      return <MusculoskeletalPlate level={level} defaultMode={isLayerOnly ? 'layers' : 'skeleton'} />;
    }
    case 'skin':
      return <SkinPlate level={level} />;
    case 'endocrineImmune': {
      const mode =
        organId === 'fortpflanzung-w'
          ? 'repro-f'
          : organId === 'fortpflanzung-m'
          ? 'repro-m'
          : organId === 'nebennieren' ||
            organId === 'schilddruese' ||
            organId === 'hypothalamus-hypophyse'
          ? 'gland'
          : 'lymph';
      return <EndocrineImmunePlate level={level} defaultMode={mode} />;
    }
    default:
      return <HeartPlate level={level} />;
  }
};
