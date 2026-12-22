import React from 'react';
import type { AnimationId, KnowledgeLevel } from '../../types/anatomy';
import { DigestionAnimation } from './DigestionAnimation';
import { EndocrineAnimation } from './EndocrineAnimation';
import { HeartAnimation } from './HeartAnimation';
import { ImmuneAnimation } from './ImmuneAnimation';
import { KidneyAnimation } from './KidneyAnimation';
import { LungsAnimation } from './LungsAnimation';
import { MuscleAnimation } from './MuscleAnimation';
import { NeuronAnimation } from './NeuronAnimation';
import { SensoryAnimation } from './SensoryAnimation';
import { SkinAnimation } from './SkinAnimation';

interface Props {
  animationId: AnimationId;
  level: KnowledgeLevel;
}

export const AnimationRenderer: React.FC<Props> = ({ animationId, level }) => {
  switch (animationId) {
    case 'heart':
      return <HeartAnimation level={level} />;
    case 'lungs':
      return <LungsAnimation level={level} />;
    case 'neuron':
      return <NeuronAnimation level={level} />;
    case 'digestion':
      return <DigestionAnimation level={level} />;
    case 'kidney':
      return <KidneyAnimation level={level} />;
    case 'muscle':
      return <MuscleAnimation level={level} />;
    case 'sensory':
      return <SensoryAnimation level={level} />;
    case 'endocrine':
      return <EndocrineAnimation level={level} />;
    case 'skin':
      return <SkinAnimation level={level} />;
    case 'immune':
      return <ImmuneAnimation level={level} />;
    default:
      return <HeartAnimation level={level} />;
  }
};
