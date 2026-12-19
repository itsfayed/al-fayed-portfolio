"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Building2,
  ExternalLink,
  FileSpreadsheet,
  FolderKanban,
  Landmark,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { FinanceMandateCard } from "@/features/portfolio/FinanceMandateCard";
import { ThesisShowcase } from "@/features/portfolio/ThesisShowcase";
import {
  ADDITIONAL_FINTECH_NOTES,
  ECONOMETRIC_THESIS,
  FINANCE_EXPERIENCE,
  FINANCE_EXPERTISE_AREAS,
  FINANCE_JOURNEY_STEPS,
  FINANCE_KPIS,
  FINANCE_LEADERSHIP,
  FINANCE_PILLARS,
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

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PILLAR_ICONS = {
  valuation: TrendingUp,
  banking: Landmark,
  credit: ShieldCheck,
  modelling: FileSpreadsheet,
} as const;

const KPI_ICONS = [BarChart3, Building2, Users, Wallet] as const;

const PROJECT_FILTERS: Array<{
  id: "all" | FinanceMandateCategory;
  label: string;
}> = [
  { id: "all", label: "All projects" },
  { id: "pe-valuation", label: "Valuation" },
  { id: "banking-credit", label: "Banking & credit" },
  { id: "fintech-strategy", label: "Fintech" },
  { id: "data-operations", label: "Data & ops" },
];

const BENTO_STYLES = [
  "md:col-span-7 border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]",
  "md:col-span-5 border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink)]",
  "md:col-span-5 bg-[#dfd5c5] text-[var(--ink)]",
  "md:col-span-7 bg-[var(--accent)] text-[var(--ivory-on-dark)]",
] as const;

export function FinanceTrackSections({
  onInspectCase,
}: FinanceTrackSectionsProps) {
  const prefersReduced = useReducedMotion();
  const [filter, setFilter] = useState<"all" | FinanceMandateCategory>("all");

  const visibleProjects =
    filter === "all"
      ? FINANCE_PROJECTS
      : FINANCE_PROJECTS.filter((m) => m.financeCategory === filter);

  const countFor = (cat: "all" | FinanceMandateCategory) =>
    cat === "all"
      ? FINANCE_PROJECTS.length
      : FINANCE_PROJECTS.filter((m) => m.financeCategory === cat).length;

  return (
    <div>
      {/* 1. FOUR-PILLAR FOCUS BAR (Image 3 & Image 1 inspired) */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)] py-7">
        <div className="editorial-container grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FINANCE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <motion.div
                key={pillar.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReduced ? 0 : idx * 0.06,
                  ease: EASE,
                }}
                className="flex items-start gap-3.5"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <div className="text-sm font-semibold text-[var(--ink)]">
                    {pillar.title}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {pillar.caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 2. FEATURED WORK — VISUAL PROJECT CARD GRID (Image 1 inspired) */}
      <section
        id="selected-work"
        className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--canvas)] py-16 sm:py-20"
      >
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
            <div>
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--accent)] uppercase">
                Featured work
              </span>
              <h2 className="font-serif-display mt-1.5 text-3xl font-medium text-[var(--ink)] sm:text-4xl">
                Finance and fintech projects
              </h2>
            </div>

            <a
              href={FIN_SCHOLARS_DRIVE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FolderKanban className="h-3.5 w-3.5 text-[var(--ochre)]" />
              <span>Shared Drive folder</span>
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
          </div>

          {/* Smooth Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter finance projects"
            className="flex flex-wrap items-center gap-2 border-y border-[var(--border)] py-3.5"
          >
            {PROJECT_FILTERS.map((cat) => {
              const selected = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setFilter(cat.id)}
                  className={cn(
                    "relative inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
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

          {/* 3-Column Visual Project Cards */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((mandate, idx) => {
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

          {/* Compact Additional Research Notes Strip */}
          <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
              <h3 className="text-xs font-semibold tracking-[0.04em] text-[var(--ink)] uppercase">
                Additional fintech research notes
              </h3>
              <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                Vertex LLC · Fin Scholars Program
              </span>
            </div>

            <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {ADDITIONAL_FINTECH_NOTES.map((note) => (
                <div
                  key={note.slug}
                  className="flex flex-col justify-between gap-2.5 py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--ink)]">
                      {note.title}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[var(--ink-muted)]">
                      {note.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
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
                      <span>Notes</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. UNDERGRADUATE THESIS — CONCISE 2-SENTENCE BENTO VISUAL */}
      <section
        id="research"
        className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20"
      >
        <div className="editorial-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
                Research highlight
              </span>
              <h2 className="font-serif-display mt-1.5 text-3xl font-medium text-[var(--ink)] sm:text-4xl">
                Undergraduate thesis
              </h2>
            </div>
            <p className="max-w-[44ch] text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
              Key findings from 15 listed commercial banks in Bangladesh
              (2016–2025).
            </p>
          </div>

          <ThesisShowcase
            onInspectBrief={() =>
              onInspectCase({ kind: "finance", item: ECONOMETRIC_THESIS })
            }
          />
        </div>
      </section>

      {/* 4. SKILLS & TOOLS — WARM ASYMMETRIC BENTO GRID (Image 2 Flowblox inspired) */}
      <section
        id="expertise"
        className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--canvas)] py-16 sm:py-20"
      >
        <div className="editorial-container">
          <div className="mx-auto max-w-[560px] text-center">
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--accent)] uppercase">
              Skills &amp; toolkit
            </span>
            <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--ink)] sm:text-[42px]">
              Finance, operations and data tools
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Analytical training, spreadsheet modelling and practical software
              familiarity.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
            {FINANCE_EXPERTISE_AREAS.map((area, idx) => {
              const isDarkTile = idx === 3;
              return (
                <motion.div
                  key={area.index}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReduced ? 0 : idx * 0.07,
                    ease: EASE,
                  }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  className={cn(
                    "flex flex-col justify-between rounded-3xl p-7 transition-shadow duration-300 hover:shadow-[0_18px_36px_-20px_rgba(21,21,19,0.2)] sm:p-8",
                    BENTO_STYLES[idx]
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-mono-tech text-xs font-medium",
                          isDarkTile ? "text-[#b9dec5]" : "text-[var(--ochre)]"
                        )}
                      >
                        {area.index}
                      </span>
                      {"note" in area && area.note ? (
                        <span className="rounded-full bg-white/12 px-2.5 py-0.5 text-[10.5px] text-[#e1ece5]">
                          {area.note}
                        </span>
                      ) : null}
                    </div>

                    <h3
                      className={cn(
                        "font-serif-display mt-3 text-2xl font-semibold sm:text-[28px]",
                        isDarkTile ? "text-white" : "text-[var(--ink)]"
                      )}
                    >
                      {area.title}
                    </h3>

                    <p
                      className={cn(
                        "mt-2 max-w-[46ch] text-sm leading-relaxed",
                        isDarkTile
                          ? "text-[#dce6df]"
                          : "text-[var(--ink-secondary)]"
                      )}
                    >
                      {area.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {area.tags.map((skill) => (
                      <span
                        key={skill}
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium",
                          isDarkTile
                            ? "bg-white/12 text-white"
                            : "border border-[var(--border)] bg-[var(--surface)]/85 text-[var(--ink)]"
                        )}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FULL-WIDTH FOREST-SAGE KPI RIBBON (Image 1 inspired) */}
      <section className="bg-[var(--accent)] py-11 text-[var(--ivory-on-dark)]">
        <div className="editorial-container grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {FINANCE_KPIS.map((stat, idx) => {
            const Icon = KPI_ICONS[idx] ?? BarChart3;
            return (
              <motion.div
                key={stat.label}
                initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReduced ? 0 : idx * 0.06,
                  ease: EASE,
                }}
                className="flex items-center gap-3.5"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#cfe0d5]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div>
                  <div className="font-serif-display text-3xl leading-none font-semibold text-white sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-[#d6e2da]">{stat.label}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 6. EXPERIENCE, EDUCATION & LEADERSHIP — STEPPER + CAMPUS SPLIT (Image 1 & 3 inspired) */}
      <section
        id="background"
        className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20"
      >
        <div className="editorial-container">
          {/* Horizontal 4-Step Timeline */}
          <div className="pb-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
                  Journey &amp; background
                </span>
                <h2 className="font-serif-display mt-1.5 text-3xl font-medium text-[var(--ink)] sm:text-4xl">
                  Education and experience
                </h2>
              </div>
              <p className="text-xs text-[var(--ink-muted)] sm:text-sm">
                From BBA studies to mobile financial services and analyst work.
              </p>
            </div>

            <div className="relative mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {/* Connecting Horizontal Hairline (Desktop) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-5 right-10 left-10 hidden h-[1px] border-t border-dashed border-[var(--border-strong)] lg:block"
              />

              {FINANCE_JOURNEY_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.42,
                    delay: prefersReduced ? 0 : idx * 0.08,
                    ease: EASE,
                  }}
                  className="relative flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--canvas)] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] font-mono-tech text-xs font-semibold text-white">
                      {item.step}
                    </span>
                    <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <div className="mt-0.5 text-xs font-medium text-[var(--accent)]">
                    {item.role}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Concise Experience + Leadership Details & Authentic UIU Campus Photos */}
          <div className="grid grid-cols-1 items-start gap-10 border-t border-[var(--border)] pt-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
              {FINANCE_EXPERIENCE.map((exp) => (
                <div
                  key={`${exp.organization}-${exp.role}`}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--canvas)] p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                      <Briefcase className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>
                        {exp.role}
                        {exp.subtitle ? ` (${exp.subtitle})` : ""} ·{" "}
                        {exp.organization}
                      </span>
                    </div>
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[13px]">
                    {exp.summary}
                  </p>
                </div>
              ))}

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--canvas)] p-5">
                <span className="font-mono-tech text-[10px] font-medium tracking-[0.1em] text-[var(--ochre)] uppercase">
                  Student leadership
                </span>
                <div className="mt-3 divide-y divide-[var(--border)]">
                  {FINANCE_LEADERSHIP.map((entry) => (
                    <div
                      key={entry.organization}
                      className="py-2.5 first:pt-0 last:pb-0"
                    >
                      <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold text-[var(--ink)] sm:text-sm">
                        <span>
                          {entry.role} · {entry.organization}
                        </span>
                        <span className="font-mono-tech text-[11px] font-normal text-[var(--ink-muted)]">
                          {entry.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                        {entry.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Authentic UIU Campus Photographs in Clean Rounded Frames */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--canvas)] p-2.5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                  <Image
                    src={UIU_CAMPUS_IMAGES.campus}
                    alt="United International University campus building"
                    fill
                    sizes="(max-width: 640px) 92vw, 290px"
                    className="object-cover"
                  />
                </div>
                <p className="font-mono-tech mt-2.5 px-1 text-[10px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                  United International University, Dhaka
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--canvas)] p-2.5 sm:mt-8">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                  <Image
                    src={UIU_CAMPUS_IMAGES.courtyard}
                    alt="United International University courtyard"
                    fill
                    sizes="(max-width: 640px) 92vw, 290px"
                    className="object-cover"
                  />
                </div>
                <p className="font-mono-tech mt-2.5 px-1 text-[10px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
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
