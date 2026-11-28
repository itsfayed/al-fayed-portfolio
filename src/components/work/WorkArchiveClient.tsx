"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { PortfolioCategory, UnifiedCaseItem } from "@/types/portfolio";
import { PORTFOLIO_CATEGORY_FILTERS } from "@/data/cases";
import { CaseStudyCard } from "@/components/work/CaseStudyCard";
import { cn } from "@/lib/utils";

interface WorkArchiveClientProps {
  items: UnifiedCaseItem[];
  initialCategory?: "all" | PortfolioCategory;
}

export function WorkArchiveClient({
  items,
  initialCategory = "all",
}: WorkArchiveClientProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | PortfolioCategory>(
    initialCategory
  );

  const filteredItems =
    activeCategory === "all"
      ? items
      : items.filter((entry) => entry.item.portfolioCategory === activeCategory);

  function countFor(cat: "all" | PortfolioCategory) {
    if (cat === "all") return items.length;
    return items.filter((entry) => entry.item.portfolioCategory === cat).length;
  }

  function handleSelectCategory(cat: "all" | PortfolioCategory) {
    setActiveCategory(cat);
    if (typeof window !== "undefined") {
      const nextUrl =
        cat === "all" ? "/work" : `/work?category=${encodeURIComponent(cat)}`;
      window.history.replaceState(null, "", nextUrl);
    }
  }

  return (
    <div>
      {/* Category Filter Toolbar */}
      <div
        role="tablist"
        aria-label="Filter portfolio work by category"
        className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-6"
      >
        {PORTFOLIO_CATEGORY_FILTERS.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => handleSelectCategory(cat.id)}
              className={cn(
                "relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors",
                isSelected
                  ? "border-[var(--accent)] text-[var(--ivory-on-dark)]"
                  : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
              )}
            >
              {isSelected ? (
                <motion.span
                  layoutId="work-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[var(--accent)]"
                />
              ) : null}
              <span className="relative z-10">{cat.label}</span>
              <span
                className={cn(
                  "font-mono-tech relative z-10 text-[10px]",
                  isSelected ? "text-[#d5e0d9]" : "text-[var(--ink-muted)]"
                )}
              >
                {countFor(cat.id)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results Summary Line */}
      <div className="mt-5 mb-8 flex items-center justify-between text-xs text-[var(--ink-muted)]">
        <span>
          Showing{" "}
          <strong className="font-semibold text-[var(--ink)]">
            {filteredItems.length}
          </strong>{" "}
          {filteredItems.length === 1 ? "engagement" : "engagements"}
        </span>
        <span className="font-mono-tech text-[10.5px] tracking-[0.08em] uppercase">
          Editorial Portfolio Index
        </span>
      </div>

      {/* Editorial Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((entry, idx) => (
          <div
            key={entry.item.slug}
            className={
              activeCategory === "all" &&
              idx === 0 &&
              entry.kind === "creative"
                ? "md:col-span-2 lg:col-span-2"
                : undefined
            }
          >
            <CaseStudyCard
              entry={entry}
              featured={activeCategory === "all" && idx === 0}
              priority={idx < 3}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
