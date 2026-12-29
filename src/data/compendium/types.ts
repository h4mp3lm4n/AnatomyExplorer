import type { KeyProcess, KnowledgeLevel, VocabItem } from '../../types/anatomy';

/**
 * Rich encyclopedia-grade compendium override for a single organ.
 * When present for a given level, fields replace the terse base text so every
 * organ reads like a clear, deeply explained medical encyclopedia with zero
 * unexplained jargon and rich multi-sentence sequential process steps.
 */
export interface OrganCompendiumLevel {
  summary: string;
  howItWorks: string;
  structureDetail: string;
  clinicalContext: string;
  highlightLabel?: string;
  highlightText: string;
  /** 5–6 rich sequential steps, each with 2–4 clear explanatory sentences. */
  keyProcesses: KeyProcess[];
  /** Optional expanded glossary explaining every technical term used in plain German. */
  vocabulary?: VocabItem[];
}

export type OrganCompendiumEntry = Record<KnowledgeLevel, OrganCompendiumLevel>;
export type OrganCompendiumMap = Record<string, OrganCompendiumEntry>;
