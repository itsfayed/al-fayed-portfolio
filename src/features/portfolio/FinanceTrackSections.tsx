"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ExternalLink,
  FileText,
  FolderKanban,
} from "lucide-react";
import {
  ECONOMETRIC_THESIS,
  FINANCE_EXPERTISE_AREAS,
  FINANCE_KPIS,
  FINANCE_MANDATES,
  THESIS_PROVISION_SHORTFALLS,
  THESIS_ROBUSTNESS_SUMMARY,
  THESIS_VARIABLES,
} from "@/data/finance-fintech";
import {
  CAREERS_TIMELINE,
  LEADERSHIP_ENTRIES,
  UIU_EDUCATION,
} from "@/data/experience";
import {
  FIN_SCHOLARS_DRIVE_HREF,
  THESIS_PDF_HREF,
  UIU_CAMPUS_IMAGES,
} from "@/lib/constants";
import type {
  FinanceMandateCategory,
  UnifiedCaseItem,
} from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface FinanceTrackSectionsProps {
  onInspectCase: (entry: UnifiedCaseItem) => void;
}

const MANDATE_FILTERS: Array<{
  id: "all" | FinanceMandateCategory;
  label: string;
}> = [
  { id: "all", label: "All Mandates" },
  { id: "pe-valuation", label: "PE & Valuation" },
  { id: "banking-credit", label: "Banking & Credit" },
  { id: "fintech-strategy", label: "Fintech Strategy" },
];

export function FinanceTrackSections({
  onInspectCase,
}: FinanceTrackSectionsProps) {
  const [filter, setFilter] = useState<"all" | FinanceMandateCategory>("all");

  const visibleMandates =
    filter === "all"
      ? FINANCE_MANDATES
      : FINANCE_MANDATES.filter((m) => m.financeCategory === filter);

  const countFor = (cat: "all" | FinanceMandateCategory) =>
    cat === "all"
      ? FINANCE_MANDATES.length
      : FINANCE_MANDATES.filter((m) => m.financeCategory === cat).length;

  return (
    <div>
      {/* PART 01 · FINANCE & FINTECH EXPERTISE + KPIs */}
      <section
        id="expertise"
        className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20"
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-6 border-b border-[var(--border)] pb-8 lg:grid-cols-[0.45fr_0.55fr] lg:items-end">
            <div>
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--accent)] uppercase">
                Part 01 · Finance &amp; Fintech Expertise
              </span>
              <h2 className="font-serif-display mt-2 text-4xl leading-[1.08] font-medium text-[var(--ink)] sm:text-5xl">
                Analytical Rigor Anchored in Audited Data
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Combining Financial Analyst internship execution at Vertex LLC (Fin
              Scholars Program), mobile financial operations at bKash Limited, and
              quantitative econometrics in Python &amp; R at United International
              University.
            </p>
          </div>

          {/* 4 Verified KPI Blocks */}
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {FINANCE_KPIS.map((stat) => (
              <div
                key={stat.label}
                className="border border-[var(--border)] bg-[var(--canvas)] p-5 sm:p-6"
              >
                <div className="font-serif-display text-3xl font-semibold text-[var(--accent)] sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-xs font-medium text-[var(--ink-secondary)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* 4 Finance Expertise Columns */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {FINANCE_EXPERTISE_AREAS.map((area) => (
              <div
                key={area.index}
                className="flex flex-col justify-between border border-[var(--border)] bg-[var(--canvas)] p-6"
              >
                <div>
                  <span className="font-mono-tech text-xs font-medium text-[var(--ochre)]">
                    {area.index}
                  </span>
                  <h3 className="font-serif-display mt-2 text-2xl leading-snug font-semibold text-[var(--ink)]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {area.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3.5">
                  {area.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono-tech bg-[var(--surface)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PART 02 · SELECTED FINANCE WORK — THESIS & FIN SCHOLARS DRIVE ARCHIVE */}
      <section
        id="selected-work"
        className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--canvas)] py-16 sm:py-24"
      >
        <div className="editorial-container">
          {/* Flagship Honours Thesis Feature */}
          <div className="border border-[var(--border-strong)] bg-[var(--obsidian)] p-6 text-[var(--ivory-on-dark)] sm:p-10">
            <div className="grid grid-cols-1 gap-8 border-b border-white/12 pb-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[#b8a581] uppercase">
                  {ECONOMETRIC_THESIS.indexLabel} · {ECONOMETRIC_THESIS.categoryLabel}
                </span>
                <h2 className="font-serif-display mt-2.5 text-3xl leading-[1.1] font-normal text-white sm:text-4xl">
                  {ECONOMETRIC_THESIS.title}
                </h2>
                <p className="mt-3 max-w-[740px] text-sm leading-relaxed text-[#c6c1b6]">
                  {ECONOMETRIC_THESIS.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:justify-end">
                <a
                  href={THESIS_PDF_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--ivory-on-dark)] px-5 py-2.5 text-xs font-semibold text-[var(--obsidian)] transition-opacity hover:opacity-90"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Read Full Thesis PDF (75p)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onInspectCase({ kind: "finance", item: ECONOMETRIC_THESIS })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:border-white"
                >
                  <span>Full Research Brief</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* 6 Variable Strip */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {THESIS_VARIABLES.map((v) => (
                <div
                  key={v.symbol}
                  className="border border-white/12 bg-[var(--obsidian-elevated)] p-3.5"
                >
                  <span className="font-mono-tech text-xs font-semibold text-[#b8a581]">
                    {v.symbol}
                  </span>
                  <div className="mt-1 text-xs font-medium text-white">
                    {v.label}
                  </div>
                  <div className="font-mono-tech mt-0.5 text-[10px] text-[#a8a499]">
                    {v.role}
                  </div>
                </div>
              ))}
            </div>

            {/* Two-Column Quantitative Summary: 32-Model Grid & Provision Shortfalls */}
            <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="overflow-x-auto border border-white/12 bg-[var(--obsidian-elevated)] p-5">
                <span className="font-mono-tech block text-[10px] tracking-[0.1em] text-[#b8a581] uppercase">
                  Table 4.13 / 4.15 · 32-Specification Robustness Grid Summary
                </span>
                <table className="mt-3 w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/12 text-[#a8a499]">
                      <th className="py-2 pr-3 font-medium">Factor</th>
                      <th className="py-2 pr-3 font-medium">FE (M2) Coef.</th>
                      <th className="py-2 pr-3 font-medium">Sig. Grid</th>
                      <th className="py-2 font-medium">Verdict</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/8 text-[#e5e1d7]">
                    {THESIS_ROBUSTNESS_SUMMARY.map((row) => (
                      <tr key={row.variable}>
                        <td className="py-2.5 pr-3 font-medium text-white">
                          {row.variable}
                        </td>
                        <td className="font-mono-tech py-2.5 pr-3 text-[11px]">
                          {row.coefficient}
                        </td>
                        <td className="font-mono-tech py-2.5 pr-3 text-[11px] text-[#b8a581]">
                          {row.significantCount}
                        </td>
                        <td className="py-2.5 text-[11.5px] text-[#c6c1b6]">
                          {row.verdict}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border border-white/12 bg-[var(--obsidian-elevated)] p-5">
                <span className="font-mono-tech block text-[10px] tracking-[0.1em] text-[#b8a581] uppercase">
                  Table 4.11 · Regulatory Provision Shortfalls &amp; What-If ROA
                </span>
                <div className="mt-3 space-y-3">
                  {THESIS_PROVISION_SHORTFALLS.map((row) => (
                    <div
                      key={row.bank}
                      className="border-b border-white/10 pb-3 last:border-b-0 last:pb-0"
                    >
                      <div className="text-xs font-semibold text-white">
                        {row.bank}
                      </div>
                      <div className="mt-0.5 text-[11.5px] text-[#c6c1b6]">
                        {row.disclosure}
                      </div>
                      <div className="font-mono-tech mt-1 text-[10.5px] text-[#b8a581]">
                        {row.adjustedImpact}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Fin Scholars Portfolio Section */}
          <div className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
              <div>
                <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--accent)] uppercase">
                  Fin Scholars Program · Google Drive Archive
                </span>
                <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--ink)] sm:text-4xl">
                  Valuation, Banking &amp; Fintech Strategy Mandates (7)
                </h2>
              </div>

              <a
                href={FIN_SCHOLARS_DRIVE_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <FolderKanban className="h-3.5 w-3.5 text-[var(--ochre)]" />
                <span>Open Full Google Drive Folder</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            </div>

            {/* Mandate Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter finance mandates"
              className="flex flex-wrap items-center gap-2 border-y border-[var(--border)] py-4"
            >
              {MANDATE_FILTERS.map((cat) => {
                const selected = filter === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setFilter(cat.id)}
                    className={cn(
                      "relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors",
                      selected
                        ? "border-[var(--accent)] text-[var(--ivory-on-dark)]"
                        : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                    )}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="fin-work-filter"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      />
                    ) : null}
                    <span className="relative z-10">{cat.label}</span>
                    <span
                      className={cn(
                        "font-mono-tech relative z-10 text-[10px]",
                        selected ? "text-[#d5e0d9]" : "text-[var(--ink-muted)]"
                      )}
                    >
                      {countFor(cat.id)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mandates Grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {visibleMandates.map((mandate) => (
                <article
                  key={mandate.slug}
                  className="flex flex-col justify-between border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                      <span className="font-mono-tech text-[10.5px] font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
                        {mandate.indexLabel}
                      </span>
                      <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                        {mandate.period}
                      </span>
                    </div>

                    <h3 className="font-serif-display mt-4 text-2xl leading-snug font-semibold text-[var(--ink)] sm:text-[26px]">
                      {mandate.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {mandate.summary}
                    </p>

                    <dl className="mt-5 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-4 sm:grid-cols-3">
                      {mandate.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="bg-[var(--canvas)] px-3 py-2"
                        >
                          <dt className="font-mono-tech text-[9.5px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                            {metric.label}
                          </dt>
                          <dd className="mt-0.5 text-xs font-semibold text-[var(--ink)]">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border)] pt-4">
                    <div className="flex flex-wrap gap-2">
                      {mandate.externalLinks?.map((ext) => (
                        <a
                          key={ext.href}
                          href={ext.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--canvas)] px-3 py-1.5 text-[11px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <span>{ext.label}</span>
                          <ExternalLink className="h-3 w-3 opacity-70" />
                        </a>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onInspectCase({ kind: "finance", item: mandate })
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                    >
                      <span>Case Brief</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BACKGROUND, ACADEMIC FOUNDATION & UIU PHOTOGRAPHS */}
      <section
        id="background"
        className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20"
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--ochre)] uppercase">
                Academic Foundation &amp; Experience
              </span>
              <h2 className="font-serif-display mt-2 text-4xl font-medium text-[var(--ink)]">
                {UIU_EDUCATION.institution}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-2.5 text-sm font-medium text-[var(--accent)]">
                <span>{UIU_EDUCATION.degree}</span>
                <span>·</span>
                <span>{UIU_EDUCATION.period}</span>
                <span>·</span>
                <span>{UIU_EDUCATION.cgpa}</span>
              </div>

              <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {[...CAREERS_TIMELINE.filter((c) => c.domain === "Finance & Fintech"), ...LEADERSHIP_ENTRIES].map(
                  (entry) => (
                    <div key={`${entry.organization}-${entry.role}`} className="py-4">
                      <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold text-[var(--ink)]">
                        <span>
                          {entry.role} · {entry.organization}
                        </span>
                        <span className="font-mono-tech text-xs font-normal text-[var(--ink-muted)]">
                          {entry.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {entry.summary}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Preserved Original UIU Photographs */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-[var(--border)] bg-[var(--canvas)] p-2">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={UIU_CAMPUS_IMAGES.campus}
                    alt="United International University campus architecture"
                    fill
                    sizes="(max-width: 640px) 92vw, 320px"
                    className="object-cover"
                  />
                </div>
                <p className="font-mono-tech mt-2 px-1 text-[10px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                  UIU Campus Architecture
                </p>
              </div>

              <div className="border border-[var(--border)] bg-[var(--canvas)] p-2 sm:mt-8">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={UIU_CAMPUS_IMAGES.courtyard}
                    alt="United International University courtyard grounds"
                    fill
                    sizes="(max-width: 640px) 92vw, 320px"
                    className="object-cover"
                  />
                </div>
                <p className="font-mono-tech mt-2 px-1 text-[10px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                  UIU Academic Courtyard
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
