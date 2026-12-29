export type KnowledgeLevel = 'grundschule' | 'matura' | 'uni';

export type ThemeMode = 'dark' | 'light';

export type BiologicalSex = 'male' | 'female';

export type BodyRegion =
  | 'ganzkoerper'
  | 'kopf-hals'
  | 'brustkorb'
  | 'bauch-becken'
  | 'arme-haende'
  | 'beine-fuesse';

export type SystemId =
  | 'nervensystem'
  | 'sinnesorgane'
  | 'herz-kreislauf'
  | 'atmung'
  | 'verdauung'
  | 'harnsystem'
  | 'bewegungsapparat'
  | 'endokrin'
  | 'immun-lymph'
  | 'haut'
  | 'fortpflanzung';

export type AnimationId =
  | 'heart'
  | 'lungs'
  | 'neuron'
  | 'muscle'
  | 'digestion'
  | 'kidney'
  | 'immune'
  | 'hormone'
  | 'sensory'
  | 'skin'
  | 'vessels'
  | 'synapse'
  | 'boneJoint'
  | 'liver'
  | 'reproCycle'
  | 'hearing'
  | 'bloodPressure'
  | 'vocalCords'
  | 'smellTaste'
  | 'gasTransport';

export type PlateId =
  | 'brain'
  | 'eye'
  | 'ear'
  | 'nose'
  | 'pharynxLarynx'
  | 'heart'
  | 'lungs'
  | 'digestion'
  | 'kidney'
  | 'bladder'
  | 'musculoskeletal'
  | 'skin'
  | 'endocrine'
  | 'endocrineImmune';

export type LayerKey =
  | 'skin'
  | 'fat'
  | 'musclesOuter'
  | 'musclesDeep'
  | 'skeleton'
  | 'organs'
  | 'vessels'
  | 'nerves'
  | 'lymphEndocrine';

export interface KeyProcess {
  title: string;
  description: string;
}

export interface VocabItem {
  term: string;
  explanation: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LevelContent {
  tagline: string;
  summary: string;
  structureDetail?: string;
  howItWorks: string;
  clinicalContext?: string;
  keyProcesses: KeyProcess[];
  facts: string[];
  highlightLabel: string;
  highlightText: string;
  vocabulary: VocabItem[];
  quiz: QuizQuestion;
}

export interface OrganMetric {
  label: string;
  value: string;
}

export interface OrganData {
  id: string;
  name: string;
  latinName: string;
  everydayName: string;
  systemId: SystemId;
  region: Exclude<BodyRegion, 'ganzkoerper'>;
  hotspot: { x: number; y: number };
  pos3d?: [number, number, number];
  animationId?: AnimationId;
  plateId?: PlateId;
  /** 1=Haut, 2=Fett, 3=Muskeln, 4=Skelett, 5=Tiefe Organe/Gefäße/Nerven */
  cutawayDepth?: number;
  sexSpecific?: BiologicalSex;
  metrics: OrganMetric[];
  relatedIds: string[];
  levels: Record<KnowledgeLevel, LevelContent>;
}

export interface BodySystemMeta {
  id: SystemId;
  name: string;
  latinName: string;
  color: string;
  colorLight: string;
  icon: string;
  shortDescription: Record<KnowledgeLevel, string>;
  defaultAnimationId: AnimationId;
  defaultPlateId: PlateId;
  layerKey: LayerKey;
}

export interface AnimationMeta {
  id: AnimationId;
  title: string;
  subtitle: Record<KnowledgeLevel, string>;
  systemId: SystemId;
  relatedOrganIds: string[];
}
