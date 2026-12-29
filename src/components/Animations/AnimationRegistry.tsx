import React from 'react';
import type { AnimationId, KnowledgeLevel } from '../../types/anatomy';
import { BloodVesselsAnimation } from './BloodVesselsAnimation';
import { BoneJointAnimation } from './BoneJointAnimation';
import { BrainSynapseAnimation } from './BrainSynapseAnimation';
import { DigestionAnimation } from './DigestionAnimation';
import { EndocrineAnimation } from './EndocrineAnimation';
import { HearingVestibularAnimation } from './HearingVestibularAnimation';
import { HeartAnimation } from './HeartAnimation';
import { ImmuneAnimation } from './ImmuneAnimation';
import { KidneyAnimation } from './KidneyAnimation';
import { LiverMetabolismAnimation } from './LiverMetabolismAnimation';
import { LungsAnimation } from './LungsAnimation';
import { MuscleAnimation } from './MuscleAnimation';
import { NeuronAnimation } from './NeuronAnimation';
import { ReproductiveCycleAnimation } from './ReproductiveCycleAnimation';
import { SensoryAnimation } from './SensoryAnimation';
import { SkinAnimation } from './SkinAnimation';

interface Props {
  animationId: AnimationId;
  level: KnowledgeLevel;
  organId?: string;
}

export const AnimationRenderer: React.FC<Props> = ({ animationId, level, organId }) => {
  switch (animationId) {
    case 'heart':
      return <HeartAnimation level={level} />;
    case 'lungs':
      return <LungsAnimation level={level} />;
    case 'neuron':
      return <NeuronAnimation level={level} />;
    case 'muscle':
      return <MuscleAnimation level={level} />;
    case 'digestion':
      return <DigestionAnimation level={level} organId={organId} />;
    case 'kidney':
      return <KidneyAnimation level={level} />;
    case 'immune':
      return <ImmuneAnimation level={level} organId={organId} />;
    case 'hormone':
      return <EndocrineAnimation level={level} />;
    case 'sensory':
      return <SensoryAnimation level={level} organId={organId} />;
    case 'skin':
      return <SkinAnimation level={level} />;
    case 'vessels':
      return <BloodVesselsAnimation level={level} organId={organId} />;
    case 'synapse':
      return <BrainSynapseAnimation level={level} organId={organId} />;
    case 'boneJoint':
      return <BoneJointAnimation level={level} organId={organId} />;
    case 'liver':
      return <LiverMetabolismAnimation level={level} organId={organId} />;
    case 'reproCycle':
      return <ReproductiveCycleAnimation level={level} organId={organId} />;
    case 'hearing':
      return <HearingVestibularAnimation level={level} />;
    default:
      return <HeartAnimation level={level} />;
  }
};
