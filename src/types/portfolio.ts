export type PracticeTrack = "marketing" | "finance-fintech";

export type DisciplineSlug =
  | "finance-fintech"
  | "brand-marketing"
  | "creative-strategy";

export type PortfolioCategory =
  | "branding-creative"
  | "marketing-campaigns"
  | "films-motion"
  | "finance-research"
  | "fintech-analysis";

export type CreativeCategory = "shifts" | "films" | "reels" | "posters";

export type FinanceMandateCategory =
  | "pe-valuation"
  | "banking-credit"
  | "fintech-strategy"
  | "econometrics";

export interface ExternalResourceLink {
  label: string;
  href: string;
}

export interface CaseBrief {
  background: string;
  objective: string;
  role: string;
  strategicThinking: string;
  contribution: string;
  deliverables: string;
  outcome: string;
}

export interface CreativeWork {
  slug: string;
  category: CreativeCategory;
  portfolioCategory: PortfolioCategory;
  relatedDiscipline: DisciplineSlug;
  categoryLabel: string;
  client: string;
  year: string;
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

export interface FinanceMandate {
  slug: string;
  indexLabel: string;
  financeCategory: FinanceMandateCategory;
  portfolioCategory: PortfolioCategory;
  relatedDiscipline: DisciplineSlug;
  categoryLabel: string;
  organization: string;
  period: string;
  title: string;
  summary: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  externalLinks?: ExternalResourceLink[];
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

export interface ThesisRobustnessRow {
  variable: string;
  expected: string;
  coefficient: string;
  significantCount: string;
  verdict: string;
}

export interface ThesisProvisionRow {
  bank: string;
  disclosure: string;
  adjustedImpact: string;
}

export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  domain: "Finance & Fintech" | "Marketing & Creatives" | "Leadership & Governance";
  summary: string;
  bullets: string[];
}

export interface PhilosophyItem {
  index: string;
  title: string;
  statement: string;
}

export type UnifiedCaseItem =
  | { kind: "creative"; item: CreativeWork }
  | { kind: "finance"; item: FinanceMandate };
