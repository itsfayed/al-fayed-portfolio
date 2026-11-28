import { CREATIVE_WORKS } from "@/data/creative-works";
import { ECONOMETRIC_THESIS, FINANCE_MANDATES } from "@/data/finance-fintech";
import type {
  DisciplineSlug,
  PortfolioCategory,
  UnifiedCaseItem,
} from "@/types/portfolio";

export const ALL_FINANCE_CASES = [...FINANCE_MANDATES, ECONOMETRIC_THESIS];

export const FEATURED_HOME_CASE_SLUGS = [
  "shifts-editorial-launch",
  "goldkinen-private-equity",
  "oakebase-erp",
  "dse-bank-nbfi-screening",
  "gta6-dossier",
] as const;

export const PORTFOLIO_CATEGORY_FILTERS: Array<{
  id: "all" | PortfolioCategory;
  label: string;
}> = [
  { id: "all", label: "All Work" },
  { id: "branding-creative", label: "Branding & Creative" },
  { id: "marketing-campaigns", label: "Marketing & Growth" },
  { id: "films-motion", label: "Films & Motion" },
  { id: "finance-research", label: "Finance & Investment" },
  { id: "fintech-analysis", label: "Fintech & Modelling" },
];

export function getAllCaseSlugs(): string[] {
  return [
    ...CREATIVE_WORKS.map((w) => w.slug),
    ...ALL_FINANCE_CASES.map((m) => m.slug),
  ];
}

export function getCaseBySlug(slug: string): UnifiedCaseItem | null {
  const creative = CREATIVE_WORKS.find((w) => w.slug === slug);
  if (creative) return { kind: "creative", item: creative };

  const finance = ALL_FINANCE_CASES.find((m) => m.slug === slug);
  if (finance) return { kind: "finance", item: finance };

  return null;
}

export function getAllPortfolioItems(): UnifiedCaseItem[] {
  return [
    ...CREATIVE_WORKS.map((item) => ({ kind: "creative" as const, item })),
    ...ALL_FINANCE_CASES.map((item) => ({ kind: "finance" as const, item })),
  ];
}

export function getCasesBySlugs(slugs: readonly string[]): UnifiedCaseItem[] {
  return slugs
    .map((slug) => getCaseBySlug(slug))
    .filter((entry): entry is UnifiedCaseItem => entry !== null);
}

export function getCasesByDiscipline(slug: DisciplineSlug): UnifiedCaseItem[] {
  return getAllPortfolioItems().filter(
    (entry) => entry.item.relatedDiscipline === slug
  );
}

export function getRelatedCases(slug: string, limit = 3): UnifiedCaseItem[] {
  const current = getCaseBySlug(slug);
  if (!current) return [];
  const targetDiscipline = current.item.relatedDiscipline;
  return getAllPortfolioItems()
    .filter(
      (entry) =>
        entry.item.slug !== slug &&
        entry.item.relatedDiscipline === targetDiscipline
    )
    .slice(0, limit);
}

export function getAdjacentCases(slug: string): {
  prev: { slug: string; title: string; label: string } | null;
  next: { slug: string; title: string; label: string } | null;
} {
  const creativeIdx = CREATIVE_WORKS.findIndex((w) => w.slug === slug);
  if (creativeIdx !== -1) {
    const prevItem = CREATIVE_WORKS[creativeIdx - 1];
    const nextItem = CREATIVE_WORKS[creativeIdx + 1];
    return {
      prev: prevItem
        ? { slug: prevItem.slug, title: prevItem.title, label: prevItem.categoryLabel }
        : null,
      next: nextItem
        ? { slug: nextItem.slug, title: nextItem.title, label: nextItem.categoryLabel }
        : null,
    };
  }

  const finIdx = ALL_FINANCE_CASES.findIndex((m) => m.slug === slug);
  if (finIdx !== -1) {
    const prevItem = ALL_FINANCE_CASES[finIdx - 1];
    const nextItem = ALL_FINANCE_CASES[finIdx + 1];
    return {
      prev: prevItem
        ? { slug: prevItem.slug, title: prevItem.title, label: prevItem.categoryLabel }
        : null,
      next: nextItem
        ? { slug: nextItem.slug, title: nextItem.title, label: nextItem.categoryLabel }
        : null,
    };
  }

  return { prev: null, next: null };
}
