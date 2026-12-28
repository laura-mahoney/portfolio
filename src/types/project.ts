export type ProjectStatus = 'in-development' | 'available' | 'archived';

/** `built` means it is in the code today. `planned` is always drawn dashed. */
export type BuildState = 'built' | 'planned';

export type FlowStep = { title: string; detail: string; state: BuildState };

export type SchemaTable = {
  name: string;
  purpose: string;
  /** Foreign keys, written as [column, referenced table]. */
  references: [column: string, table: string][];
};

export type Diagram =
  | { kind: 'flow'; caption: string; steps: FlowStep[] }
  | { kind: 'schema'; caption: string; tables: SchemaTable[] };

export type Screenshot = {
  src: string;
  srcSmall: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type Decision = { title: string; choice: string; alternative: string; tradeoff: string };

export type CodeExcerpt = { file: string; code: string; note: string };

export type Project = {
  slug: string;
  name: string;
  category: string;
  /** One or two sentences, used on cards and at the top of the case study. */
  summary: string;
  status: ProjectStatus;
  statusLabel: string;
  confirmedStack: string[];
  /** AI models the code calls today, by their public names. */
  ai?: { api: string; models: { name: string; use: string }[] };
  plannedStack?: string[];
  links?: { source?: string; liveDemo?: string; recording?: string };
  /** Real product screenshots only. */
  screenshots?: Screenshot[];
  diagram: Diagram;
  caseStudy: {
    problem: string;
    contribution: string;
    architecture: string;
    decisions: Decision[];
    excerpt?: CodeExcerpt;
    evidence: string[];
    limitations: string[];
    nextSteps: string[];
  };
};
