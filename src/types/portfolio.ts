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
  | "data-operations"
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
  workedOn?: string[];
  keyOutcome?: string;
  availabilityNote?: string;
  isSupplementary?: boolean;
  tags: string[];
  metrics: { label: string; value: string }[];
  externalLinks?: ExternalResourceLink[];
  brief: CaseBrief;
}

export interface FinanceExperienceItem {
  period: string;
  role: string;
  subtitle?: string;
  organization: string;
  summary: string;
  points: string[];
}

export interface FinanceEducationItem {
  institution: string;
  program: string;
  period: string;
  cgpa: string;
  note?: string;
}

export interface FinanceLeadershipItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface MetricStat {
  value: string;
  label: string;
}

export type ThesisTone = "ochre" | "emerald" | "coral" | "muted";

export interface ThesisVariable {
  symbol: string;
  label: string;
  role: string;
  hypothesis: string;
  descriptiveStat: string;
  m2Estimate: string;
  effectSize: string;
  takeaway: string;
  tone: ThesisTone;
}

export interface ThesisRobustnessRow {
  symbol: string;
  variable: string;
  expected: string;
  coefficient: string;
  significantCount: string;
  significantNum: number;
  totalModels: number;
  signConsistency: string;
  verdict: string;
  tone: ThesisTone;
}

export interface ThesisProvisionRow {
  bank: string;
  disclosure: string;
  adjustedImpact: string;
  reportedRoa: number;
  annualChargeRoa: number | null;
  fullDeficitRoa: number | null;
  annualChargeNote: string;
  fullDeficitNote: string;
  waiverMetric?: string;
}

export interface ThesisNplBucket {
  bucket: string;
  sampleLabel: string;
  meanRoa: number;
  medianRoa: number;
  meanCar: number;
  negativeRoaShare: string;
  tone: ThesisTone;
}

export interface ThesisCrisisMilestone {
  year: string;
  medianRoa: number;
  medianNpl: number;
  note: string;
  isCrisis: boolean;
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
