export type ProjectStatus = 'in-development' | 'available' | 'archived';

/** `built` means it is in the code today. `planned` is always drawn dashed. */
export type BuildState = 'built' | 'planned';

export type FlowStep = { title: string; detail: string; state: BuildState };

export type SchemaTable = {
  name: string;
  /** Where the diagram draws it: a column from 0 to 4, and a distance from the top. */
  at: [column: number, y: number];
  columns: [name: string, key?: 'PK' | 'FK' | 'PK FK'][];
};

/** One foreign key, from the table that holds it to the table it points at. */
export type SchemaRelation = {
  from: [table: string, column: string];
  to: [table: string, column: string];
  /**
   * The way the line leaves the `from` table. `around` goes right, then up.
   * With numbers, it goes out to turnX, up to turnY, across to endX, then up into the other table.
   */
  route: 'left' | 'right' | 'up' | 'down' | 'around' | { turnX: number; turnY: number; endX: number };
  /** The key is unique, so the other table has at most one matching row. */
  unique?: boolean;
  /** The key can be empty. */
  optional?: boolean;
};

/** One part of a system, and the parts it calls. `label` says what is sent to it. */
export type SystemBranch = {
  label: string;
  title: string;
  detail: string;
  points?: string[];
  branches?: SystemBranch[];
};

export type Diagram =
  | { kind: 'flow'; caption: string; steps: FlowStep[] }
  | { kind: 'schema'; caption: string; tables: SchemaTable[]; relations: SchemaRelation[] }
  | { kind: 'system'; caption: string; root: Omit<SystemBranch, 'label'> };

export type Screenshot = {
  src: string;
  srcSmall: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/** One thing a person does, with the screen they see. */
export type UserFlowStep = { title: string; detail: string; src: string; width: number; height: number; alt: string };

export type Decision = { title: string; choice: string; alternative: string; tradeoff: string };

export type CodeExcerpt = { file: string; code: string; note: string };

export type Project = {
  slug: string;
  name: string;
  category: string;
  /** One or two sentences, used on cards and at the top of the case study. */
  summary: string;
  /** The backend and AI work a screenshot can't show. Cards only. */
  underTheHood: string;
  status: ProjectStatus;
  statusLabel: string;
  confirmedStack: string[];
  /** Tools to show on the card. Without this, it shows the first four of `confirmedStack`. */
  cardStack?: string[];
  /** AI models the code calls today, by their public names. */
  ai?: { api: string; models: { name: string; use: string }[] };
  plannedStack?: string[];
  links?: { source?: string; liveDemo?: string; recording?: string };
  /** Real product screenshots only. */
  screenshots?: Screenshot[];
  /** What someone does in the app from start to finish. The diagram covers how the code works. */
  userFlow?: { intro: string; steps: UserFlowStep[] };
  /** One feature that deserves its own walkthrough. */
  featureFlow?: { title: string; intro: string; steps: UserFlowStep[] };
  /** Smaller features that the walkthroughs don't cover. */
  otherFeatures?: { title: string; items: { title: string; detail: string }[]; screenshots: Screenshot[] };
  /** How the look of the app changes, with a picture of each state. */
  looks?: { title: string; rules: { title: string; detail: string }[]; shots: UserFlowStep[]; caption: string };
  diagram: Diagram;
  /** What runs where, and what passes between the parts. */
  backendDiagram?: Diagram;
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
