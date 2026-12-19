"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, FolderKanban } from "lucide-react";
import { FinanceMandateCard } from "@/features/portfolio/FinanceMandateCard";
import { ThesisShowcase } from "@/features/portfolio/ThesisShowcase";
import {
  ADDITIONAL_FINTECH_NOTES,
  ECONOMETRIC_THESIS,
  FINANCE_EDUCATION,
  FINANCE_EXPERIENCE,
  FINANCE_EXPERTISE_AREAS,
  FINANCE_KPIS,
  FINANCE_LEADERSHIP,
  FINANCE_PROJECTS,
} from "@/data/finance-fintech";
import { FIN_SCHOLARS_DRIVE_HREF, UIU_CAMPUS_IMAGES } from "@/lib/constants";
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
  { id: "all", label: "All projects" },
  { id: "pe-valuation", label: "PE & valuation" },
  { id: "banking-credit", label: "Banking & credit" },
  { id: "fintech-strategy", label: "Fintech models" },
  { id: "data-operations", label: "Data & operations" },
];

export function FinanceTrackSections({
  onInspectCase,
}: FinanceTrackSectionsProps) {
  const [filter, setFilter] = useState<"all" | FinanceMandateCategory>("all");

  const visibleMandates =
    filter === "all"
      ? FINANCE_PROJECTS
      : FINANCE_PROJECTS.filter((m) => m.financeCategory === filter);

  const countFor = (cat: "all" | FinanceMandateCategory) =>
    cat === "all"
      ? FINANCE_PROJECTS.length
      : FINANCE_PROJECTS.filter((m) => m.financeCategory === cat).length;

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
                Part 01 · Key experience and skills
              </span>
              <h2 className="font-serif-display mt-2 text-4xl leading-[1.08] font-medium text-[var(--ink)] sm:text-5xl">
                Key experience, numbers and skills
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              BBA graduate in Finance &amp; Fintech from United International
              University, currently interning in the Vertex LLC Fin Scholars
              Program. Previously resolved over 20,000 mobile financial service
              queries at bKash Limited.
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
          {/* Flagship Interactive Honours Thesis Feature */}
          <ThesisShowcase
            onInspectBrief={() =>
              onInspectCase({ kind: "finance", item: ECONOMETRIC_THESIS })
            }
          />

          {/* Fin Scholars Portfolio Section */}
          <div className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
              <div>
                <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--accent)] uppercase">
                  Selected work · Practical projects
                </span>
                <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--ink)] sm:text-4xl">
                  Selected finance and fintech projects
                </h2>
              </div>

              <a
                href={FIN_SCHOLARS_DRIVE_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <FolderKanban className="h-3.5 w-3.5 text-[var(--ochre)]" />
                <span>Open shared Google Drive folder</span>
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

            {/* Mandates Grid with Interactive Hover & PopLayout Transitions */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {visibleMandates.map((mandate, idx) => {
                  const matchedNum = mandate.indexLabel.match(
                    /(?:MANDATE|PROJECT)\s+(\d+)/i
                  )?.[1];
                  const orderNumber =
                    matchedNum ?? String(idx + 1).padStart(2, "0");

                  return (
                    <FinanceMandateCard
                      key={mandate.slug}
                      mandate={mandate}
                      orderNumber={orderNumber}
                      onInspect={() =>
                        onInspectCase({ kind: "finance", item: mandate })
                      }
                    />
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Additional Fin Scholars Research Notes */}
            <div className="mt-10 border-t border-[var(--border)] pt-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--ink)]">
                  Additional fintech research notes
                </h3>
                <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                  Vertex LLC · Fin Scholars Program
                </span>
              </div>

              <div className="mt-3.5 divide-y divide-[var(--border)] border-y border-[var(--border)] bg-[var(--surface)]">
                {ADDITIONAL_FINTECH_NOTES.map((note) => (
                  <div
                    key={note.slug}
                    className="flex flex-col justify-between gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-5"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--ink)]">
                        {note.title}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {note.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-3">
                      {note.externalLinks?.map((ext) => (
                        <a
                          key={ext.href}
                          href={ext.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--canvas)] px-3 py-1 text-[11px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <span>{ext.label}</span>
                          <ExternalLink className="h-3 w-3 opacity-70" />
                        </a>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          onInspectCase({ kind: "finance", item: note })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
                      >
                        <span>Summary</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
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
                Experience, education and leadership
              </span>
              <h2 className="font-serif-display mt-2 text-4xl font-medium text-[var(--ink)]">
                Background and experience
              </h2>

              <div className="mt-5 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {FINANCE_EXPERIENCE.map((entry) => (
                  <div
                    key={`${entry.organization}-${entry.role}`}
                    className="py-4"
                  >
                    <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold text-[var(--ink)]">
                      <span>
                        {entry.role}
                        {entry.subtitle ? ` (${entry.subtitle})` : ""} ·{" "}
                        {entry.organization}
                      </span>
                      <span className="font-mono-tech text-xs font-normal text-[var(--ink-muted)]">
                        {entry.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {entry.summary}
                    </p>
                  </div>
                ))}

                {FINANCE_EDUCATION.map((edu) => (
                  <div key={edu.institution} className="py-4">
                    <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold text-[var(--ink)]">
                      <span>{edu.institution}</span>
                      <span className="font-mono-tech text-xs font-normal text-[var(--ink-muted)]">
                        {edu.period}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--accent)]">
                      <span>{edu.program}</span>
                      <span>·</span>
                      <span>{edu.cgpa}</span>
                    </div>
                    {edu.note ? (
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        {edu.note}
                      </p>
                    ) : null}
                  </div>
                ))}

                {FINANCE_LEADERSHIP.map((entry) => (
                  <div key={entry.organization} className="py-4">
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
                ))}
              </div>
            </div>

            {/* Preserved Original UIU Photographs */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-[var(--border)] bg-[var(--canvas)] p-2">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={UIU_CAMPUS_IMAGES.campus}
                    alt="United International University campus building"
                    fill
                    sizes="(max-width: 640px) 92vw, 320px"
                    className="object-cover"
                  />
                </div>
                <p className="font-mono-tech mt-2 px-1 text-[10px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                  United International University, Dhaka
                </p>
              </div>

              <div className="border border-[var(--border)] bg-[var(--canvas)] p-2 sm:mt-8">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={UIU_CAMPUS_IMAGES.courtyard}
                    alt="United International University courtyard"
                    fill
                    sizes="(max-width: 640px) 92vw, 320px"
                    className="object-cover"
                  />
                </div>
                <p className="font-mono-tech mt-2 px-1 text-[10px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                  UIU campus courtyard
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
