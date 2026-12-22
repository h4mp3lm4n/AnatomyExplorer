export type KnowledgeLevel = 'grundschule' | 'matura' | 'uni';

export type ThemeMode = 'dark' | 'light';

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
  | 'digestion'
  | 'kidney'
  | 'muscle'
  | 'sensory'
  | 'endocrine'
  | 'skin'
  | 'immune';

export type LayerKey =
  | 'silhouette'
  | 'skeleton'
  | 'muscles'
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
  howItWorks: string;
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
  animationId?: AnimationId;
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
  layerKey: LayerKey;
}

export interface AnimationMeta {
  id: AnimationId;
  title: string;
  subtitle: Record<KnowledgeLevel, string>;
  systemId: SystemId;
  relatedOrganIds: string[];
}
