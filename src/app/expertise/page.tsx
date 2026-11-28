import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DISCIPLINES } from "@/data/expertise";
import { FINANCE_KPIS } from "@/data/finance-fintech";
import {
  EditorialReveal,
  MaskReveal,
  PageEnter,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Expertise",
  description:
    "Structured capabilities of Al Fayed across Finance & Fintech, Brand & Marketing Strategy, and Creative Strategy & Execution.",
  alternates: {
    canonical: "/expertise",
  },
};

export default function ExpertisePage() {
  return (
    <PageEnter>
      <main className="bg-[var(--canvas)]">
        {/* 01 · Typographic Header */}
        <section className="border-b border-[var(--border)] pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
                Capabilities · Three Interconnected Practices
              </span>
              <MaskReveal className="mt-4">
                <h1 className="font-serif-display text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[1.03] font-medium tracking-[-0.02em] text-[var(--ink)]">
                  Built to Evaluate Businesses and Grow Them.
                </h1>
              </MaskReveal>
            </div>

            <EditorialReveal delay={0.1}>
              <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                My capabilities span three interconnected disciplines—combining
                financial valuation and sector research with brand positioning,
                digital growth strategy, and creative production.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  <span>Inspect Proof in Work Index</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </div>
            </EditorialReveal>
          </div>
        </section>

        {/* 02 · Architectural Discipline Dossiers */}
        <section className="border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-24">
          <div className="editorial-container space-y-8">
            {DISCIPLINES.map((discipline) => (
              <EditorialReveal
                key={discipline.slug}
                className="border border-[var(--border)] bg-[var(--canvas)] p-7 sm:p-10"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.42fr_0.58fr]">
                  <div className="flex flex-col justify-between">
                    <div>
                      <span className="font-mono-tech text-xs font-medium text-[var(--accent)]">
                        DISCIPLINE {discipline.index}
                      </span>
                      <h2 className="font-serif-display mt-2 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                        {discipline.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {discipline.overview}
                      </p>
                    </div>

                    <div className="mt-6">
                      <Link
                        href={`/expertise/${discipline.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-[var(--ivory-on-dark)] transition-colors hover:bg-[var(--accent)]"
                      >
                        <span>Explore {discipline.shortTitle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {discipline.capabilities.map((cap) => (
                      <div
                        key={cap.title}
                        className="border border-[var(--border)] bg-[var(--surface)] p-5"
                      >
                        <h3 className="text-sm font-semibold text-[var(--ink)]">
                          {cap.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {cap.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {cap.focusAreas.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono-tech bg-[var(--surface-muted)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </section>

        {/* 03 · Verified Quantified Scale */}
        <section className="border-b border-[var(--border)] bg-[var(--canvas)] py-16 sm:py-20">
          <div className="editorial-container">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--ochre)] uppercase">
                  Documented Benchmarks
                </span>
                <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--ink)] sm:text-4xl">
                  Verified Analytical &amp; Operational Scale
                </h2>
              </div>
              <Link
                href="/approach"
                className="text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                See How These Connect in My Approach →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FINANCE_KPIS.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-[var(--border)] bg-[var(--surface)] p-6"
                >
                  <div className="font-serif-display text-4xl font-semibold text-[var(--accent)]">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-xs font-medium text-[var(--ink-secondary)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageEnter>
  );
}
