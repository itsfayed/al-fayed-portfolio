import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  getAllPortfolioItems,
  PORTFOLIO_CATEGORY_FILTERS,
} from "@/data/cases";
import type { PortfolioCategory } from "@/types/portfolio";
import { WorkArchiveClient } from "@/components/work/WorkArchiveClient";
import {
  EditorialReveal,
  MaskReveal,
  PageEnter,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Work & Portfolio",
  description:
    "Selected body of work by Al Fayed across brand launches, commercial SaaS films, paid social creative, private equity valuation, and banking equity research.",
  alternates: {
    canonical: "/work",
  },
};

interface WorkPageProps {
  searchParams: Promise<{ category?: string }>;
}

function parseCategory(value: string | undefined): "all" | PortfolioCategory {
  if (!value) return "all";
  const matched = PORTFOLIO_CATEGORY_FILTERS.find((f) => f.id === value);
  return matched ? matched.id : "all";
}

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const resolved = await searchParams;
  const initialCategory = parseCategory(resolved.category);
  const allItems = getAllPortfolioItems();

  return (
    <PageEnter>
      <main className="bg-[var(--canvas)]">
        {/* Header */}
        <section className="border-b border-[var(--border)] pt-12 pb-14 sm:pt-16 sm:pb-16">
          <div className="editorial-container flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-[740px]">
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
                Portfolio Index · Verified Archive
              </span>
              <MaskReveal className="mt-4">
                <h1 className="font-serif-display text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[1.03] font-medium tracking-[-0.02em] text-[var(--ink)]">
                  Selected Works &amp; Analytical Mandates
                </h1>
              </MaskReveal>
              <EditorialReveal delay={0.1}>
                <p className="mt-5 text-base leading-relaxed text-[var(--ink-secondary)]">
                  Every project below documents actual deliverables across brand
                  launches, B2B SaaS motion commercials, performance paid social,
                  private equity memos, and Dhaka Stock Exchange bank screening.
                </p>
              </EditorialReveal>
            </div>

            <Link
              href="/expertise"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              <span>Browse by Discipline</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </section>

        {/* Interactive Filterable Index */}
        <section className="py-12 sm:py-16">
          <div className="editorial-container">
            <WorkArchiveClient
              items={allItems}
              initialCategory={initialCategory}
            />
          </div>
        </section>
      </main>
    </PageEnter>
  );
}
