export type PracticeTrack = "marketing" | "finance-fintech";

export type CreativeCategory = "shifts" | "films" | "reels" | "posters";

export interface CaseBrief {
  objective: string;
  strategicThinking: string;
  contribution: string;
  deliverables: string;
  outcome: string;
}

export interface CreativeWork {
  slug: string;
  category: CreativeCategory;
  categoryLabel: string;
  client: string;
  title: string;
  summary: string;
  mediaType: "image" | "video";
  orientation: "landscape" | "vertical";
  durationLabel: string;
  cardLayout: "wide" | "tall" | "standard";
  thumbSrc: string;
  imageSrc?: string;
  videoSrc?: string;
  width: number;
  height: number;
  tags: string[];
  brief: CaseBrief;
}

export interface StrategicOutcomeRow {
  index: string;
  workSlug: string;
  title: string;
  subtitle: string;
  previewSrc: string;
  ctaLabel: string;
}

export interface FinanceMandate {
  slug: string;
  indexLabel: string;
  categoryLabel: string;
  organization: string;
  period: string;
  title: string;
  summary: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  brief: CaseBrief;
}

export interface MetricStat {
  value: string;
  label: string;
}

export interface ThesisVariable {
  symbol: string;
  label: string;
  role: string;
}

export interface CompetencyColumn {
  title: string;
  description: string;
  items: string[];
}

export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  summary: string;
  bullets: string[];
}

export interface WorkflowStep {
  index: string;
  title: string;
  description: string;
  featured?: boolean;
}

export type UnifiedCaseItem =
  | { kind: "creative"; item: CreativeWork }
  | { kind: "finance"; item: FinanceMandate };
