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
          <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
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
              <div className="mt-5 flex flex-wrap items-center gap-5">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  <span>Inspect Proof in Work Index</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
                <Link
                  href="/approach"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                >
                  <span>View Methodology</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </div>
            </EditorialReveal>
          </div>
        </section>

        {/* 02 · Open Editorial Discipline Index */}
        <section className="border-b border-[var(--border)] bg-[var(--surface)]">
          <div className="editorial-container divide-y divide-[var(--border-strong)]">
            {DISCIPLINES.map((discipline) => (
              <div
                key={discipline.slug}
                className="grid grid-cols-1 gap-10 py-14 sm:py-20 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16"
              >
                {/* Sticky Left Index */}
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif-display text-5xl leading-none font-normal text-[var(--ochre)]">
                      {discipline.index}
                    </span>
                    <span className="font-mono-tech text-[10.5px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                      Discipline Dossier
                    </span>
                  </div>

                  <h2 className="font-serif-display mt-3 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                    {discipline.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed font-medium text-[var(--ink)]">
                    {discipline.headline}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {discipline.overview}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/expertise/${discipline.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-[var(--ivory-on-dark)] transition-colors hover:bg-[var(--accent)]"
                    >
                      <span>Open {discipline.shortTitle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </Link>
                  </div>
                </div>

                {/* Hairline-Separated Capabilities List */}
                <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
                  {discipline.capabilities.map((cap, idx) => (
                    <EditorialReveal
                      key={cap.title}
                      className="border-t border-[var(--border-strong)] pt-5"
                    >
                      <span className="font-mono-tech text-[10.5px] text-[var(--accent)]">
                        {discipline.index}.{idx + 1}
                      </span>
                      <h3 className="font-serif-display mt-1.5 text-2xl font-semibold text-[var(--ink)]">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {cap.description}
                      </p>
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {cap.focusAreas.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-tech bg-[var(--canvas)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </EditorialReveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 02B · Integrated Tooling & Systems */}
        <section className="border-b border-[var(--border)] bg-[var(--surface-muted)] py-12 sm:py-16">
          <div className="editorial-container grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
              <span className="font-mono-tech text-[10.5px] tracking-[0.12em] text-[var(--accent)] uppercase">
                Analytical &amp; Financial Stack
              </span>
              <h2 className="font-serif-display mt-2 text-2xl font-semibold text-[var(--ink)]">
                Valuation, Data &amp; Governance
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Microsoft Excel (3-statement &amp; MOIC/IRR models), R Studio
                (panel regression &amp; diagnostics), Tableau, DSE &amp;
                Amarstock disclosures, and credit underwriting SOPs.
              </p>
            </div>

            <div className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
              <span className="font-mono-tech text-[10.5px] tracking-[0.12em] text-[var(--ochre)] uppercase">
                Brand &amp; Growth Stack
              </span>
              <h2 className="font-serif-display mt-2 text-2xl font-semibold text-[var(--ink)]">
                Campaign, Motion &amp; Positioning
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Brand lookbook &amp; line-sheet architecture, Meta Ads creative
                systems, B2B SaaS UI motion, 16:9 product films, and 9:16
                direct-response Reels.
              </p>
            </div>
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
