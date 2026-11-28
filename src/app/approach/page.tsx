import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { APPROACH_STAGES, DUAL_LENS_COMPARISON } from "@/data/approach";
import {
  EditorialReveal,
  MaskReveal,
  PageEnter,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How Al Fayed combines commercial intelligence, quantitative analysis, strategic positioning, and crafted creative execution.",
  alternates: {
    canonical: "/approach",
  },
};

export default function ApproachPage() {
  return (
    <PageEnter>
      <main className="bg-[var(--canvas)]">
        {/* 01 · Strategic Thesis Header */}
        <section className="border-b border-[var(--border)] pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="editorial-container max-w-[920px] lg:mx-0">
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
              Approach · Thinking Process
            </span>

            <MaskReveal className="mt-4">
              <h1 className="font-serif-display text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[1.03] font-medium tracking-[-0.02em] text-[var(--ink)]">
                Precision Diagnosis Before Execution.
              </h1>
            </MaskReveal>

            <EditorialReveal delay={0.1}>
              <p className="mt-6 max-w-[700px] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
                Strong creative decisions share the exact same root discipline as
                sound financial decisions: gather verified ground truth, isolate the
                binding constraint, structure a defensible strategy, and inspect the
                outcome under stress.
              </p>
            </EditorialReveal>
          </div>
        </section>

        {/* 02 · Six-Stage Open Architectural Sequence */}
        <section className="border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-24">
          <div className="editorial-container">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-serif-display text-3xl font-medium text-[var(--ink)] sm:text-4xl">
                Six-Stage Operating Sequence
              </h2>
              <span className="font-mono-tech text-[11px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                Analytical × Creative Parallel
              </span>
            </div>

            <div className="divide-y divide-[var(--border-strong)] border-y border-[var(--border-strong)]">
              {APPROACH_STAGES.map((stage) => (
                <EditorialReveal
                  key={stage.index}
                  className="grid grid-cols-1 gap-8 py-9 transition-colors hover:bg-[var(--canvas)]/65 lg:grid-cols-[0.38fr_0.31fr_0.31fr] lg:px-4"
                >
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif-display text-4xl leading-none font-normal text-[var(--ochre)]">
                        {stage.index}
                      </span>
                      <span className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                        Stage {stage.index}
                      </span>
                    </div>
                    <h3 className="font-serif-display mt-2.5 text-2xl font-semibold text-[var(--ink)]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {stage.premise}
                    </p>
                  </div>

                  <div className="border-t border-[var(--border)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                    <span className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--ochre)] uppercase">
                      Finance &amp; Business Lens
                    </span>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {stage.analyticalLens}
                    </p>
                  </div>

                  <div className="border-t border-[var(--border)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                    <span className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--accent)] uppercase">
                      Brand &amp; Creative Lens
                    </span>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {stage.creativeLens}
                    </p>
                  </div>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 03 · Two Disciplines Applied in Practice */}
        <section className="border-b border-white/10 bg-[var(--obsidian)] py-16 text-[var(--ivory-on-dark)] sm:py-24">
          <div className="editorial-container">
            <div className="max-w-[720px]">
              <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[#b8a581] uppercase">
                Proof in Execution
              </span>
              <h2 className="font-serif-display mt-2 text-4xl font-normal text-white sm:text-5xl">
                {DUAL_LENS_COMPARISON.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#b9b4a8] sm:text-base">
                {DUAL_LENS_COMPARISON.subheading}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {[DUAL_LENS_COMPARISON.left, DUAL_LENS_COMPARISON.right].map(
                (panel) => (
                  <div
                    key={panel.caseSlug}
                    className="flex flex-col justify-between border border-white/12 bg-[var(--obsidian-elevated)] p-7 sm:p-8"
                  >
                    <div>
                      <span className="font-mono-tech text-[10.5px] tracking-[0.1em] text-[#b8a581] uppercase">
                        {panel.label}
                      </span>
                      <h3 className="font-serif-display mt-2 text-3xl font-normal text-white">
                        {panel.title}
                      </h3>
                      <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                        {panel.steps.map((step, idx) => (
                          <li
                            key={step}
                            className="flex gap-3 text-sm leading-relaxed text-[#d0cbc0]"
                          >
                            <span className="font-mono-tech text-xs text-[#b8a581]">
                              0{idx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={`/work/${panel.caseSlug}`}
                      className="mt-7 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#b8a581]"
                    >
                      <span>Inspect Full Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </Link>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* 04 · Pathway Forward */}
        <section className="bg-[var(--canvas)] py-16 sm:py-20">
          <div className="editorial-container flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="font-serif-display text-3xl font-medium text-[var(--ink)]">
                Ready to see the work behind the thinking?
              </h2>
              <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                Explore all 23 portfolio items or get in touch directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-2.5 text-xs font-semibold text-[var(--ivory-on-dark)] hover:bg-[var(--accent)]"
              >
                <span>Browse Work Index</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
              >
                Contact
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageEnter>
  );
}
