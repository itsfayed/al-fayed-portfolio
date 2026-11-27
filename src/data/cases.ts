import { CREATIVE_WORKS } from "@/data/creative-works";
import { ECONOMETRIC_THESIS, FINANCE_MANDATES } from "@/data/finance-fintech";
import type { UnifiedCaseItem } from "@/types/portfolio";

const ALL_FINANCE_CASES = [...FINANCE_MANDATES, ECONOMETRIC_THESIS];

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
