"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import { MarketingIntroFilm } from "@/features/portfolio/MarketingIntroFilm";
import { CREATIVE_WORKS } from "@/data/creative-works";
import {
  CAREERS_TIMELINE,
  LEADERSHIP_ENTRIES,
  UIU_EDUCATION,
} from "@/data/experience";
import { EDITORIAL_PORTRAIT } from "@/lib/constants";
import type { CreativeCategory, UnifiedCaseItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface MarketingTrackSectionsProps {
  onInspectCase: (entry: UnifiedCaseItem) => void;
  isPreviewOpen?: boolean;
}

const MARKETING_EXPERTISE = [
  {
    index: "01",
    title: "Brand Positioning & Launches",
    description:
      "Market whitespace framing, editorial lookbooks, 4-piece collection line sheets, and structured launch visual grammar built to elevate product authority.",
    tags: ["SHIFTS+ WW'26", "Lookbook Direction", "Collection Sheets"],
  },
  {
    index: "02",
    title: "Paid Social & B2B SaaS Growth",
    description:
      "Bento-grid conversion ads, 3-second direct-response Reels hooks, and B2B ERP sales films turning operational complexity into immediate clarity.",
    tags: ["Meta Ads Systems", "Oakebase V3 ERP", "NextGen Voice"],
  },
  {
    index: "03",
    title: "Commercial Film & Creative Direction",
    description:
      "16:9 UI motion commercials, investigative archival documentary essays, and 9:16 narrative Reels engineered for retention and brand recall.",
    tags: ["MONK Dossiers", "16:9 Commercials", "9:16 Narrative Reels"],
  },
] as const;

const MARKETING_PROCESS = [
  { step: "01", label: "Define", note: "Buyer friction & unit positioning" },
  { step: "02", label: "Design", note: "Lookbooks & conversion key visuals" },
  { step: "03", label: "Produce", note: "16:9 SaaS films & 9:16 Reels" },
  { step: "04", label: "Deliver", note: "Paid social rollout & iteration" },
] as const;

const WORK_FILTERS: Array<{ id: "all" | CreativeCategory; label: string }> = [
  { id: "all", label: "All Works" },
  { id: "shifts", label: "SHIFTS+ Launch" },
  { id: "films", label: "Commercial Films" },
  { id: "reels", label: "9:16 Reels" },
  { id: "posters", label: "Ad Creatives" },
];

export function MarketingTrackSections({
  onInspectCase,
  isPreviewOpen = false,
}: MarketingTrackSectionsProps) {
  const [filter, setFilter] = useState<"all" | CreativeCategory>("all");

  const visibleWorks =
    filter === "all"
      ? CREATIVE_WORKS
      : CREATIVE_WORKS.filter((w) => w.category === filter);

  const countFor = (cat: "all" | CreativeCategory) =>
    cat === "all"
      ? CREATIVE_WORKS.length
      : CREATIVE_WORKS.filter((w) => w.category === cat).length;

  const leadWork = filter === "all" ? visibleWorks[0] : null;
  const gridWorks = leadWork ? visibleWorks.slice(1) : visibleWorks;

  const marketingTimeline = [
    ...CAREERS_TIMELINE.filter((c) => c.domain === "Marketing & Creatives"),
    ...LEADERSHIP_ENTRIES.slice(0, 1),
  ];

  return (
    <div>
      <MarketingIntroFilm pausedByOverlay={isPreviewOpen} />

      {/* PART 01 · EXPERTISE & PROCESS */}
      <section
        id="expertise"
        className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20"
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-6 border-b border-[var(--border)] pb-8 lg:grid-cols-[0.45fr_0.55fr] lg:items-end">
            <div>
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
                Part 01 · Expertise &amp; Capabilities
              </span>
              <h2 className="font-serif-display mt-2 text-4xl leading-[1.08] font-medium text-[var(--ink)] sm:text-5xl">
                Strategy Paired With Editorial Craft
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Built from commercial grounding at United International University
              and hands-on creative execution at Vector Dynamic—delivering launch
              systems where typography, motion, and business logic pull together.
            </p>
          </div>

          {/* 3 Editorial Capability Pillars */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {MARKETING_EXPERTISE.map((area) => (
              <div
                key={area.index}
                className="flex flex-col justify-between border border-[var(--border)] bg-[var(--canvas)] p-7"
              >
                <div>
                  <span className="font-mono-tech text-xs font-medium text-[var(--accent)]">
                    {area.index}
                  </span>
                  <h3 className="font-serif-display mt-2.5 text-[26px] leading-snug font-semibold text-[var(--ink)]">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {area.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                  {area.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech bg-[var(--surface)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Compact 4-Step Execution Sequence */}
          <div className="mt-8 grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)] lg:grid-cols-4">
            {MARKETING_PROCESS.map((item) => (
              <div key={item.step} className="bg-[var(--canvas)] p-5">
                <span className="font-mono-tech text-[10.5px] text-[var(--ochre)]">
                  PROCESS {item.step}
                </span>
                <div className="font-serif-display mt-1 text-xl font-semibold text-[var(--ink)]">
                  {item.label}
                </div>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PART 02 · SELECTED WORK ARCHIVE */}
      <section
        id="selected-work"
        className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--canvas)] py-16 sm:py-24"
      >
        <div className="editorial-container">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-6">
            <div>
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
                Part 02 · Selected Work (18 Productions)
              </span>
              <h2 className="font-serif-display mt-2 text-4xl font-medium text-[var(--ink)] sm:text-5xl">
                Campaigns, Lookbooks &amp; Films
              </h2>
            </div>

            <span className="font-mono-tech text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
              Click any piece to inspect full film &amp; brief
            </span>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter creative works"
            className="flex flex-wrap items-center gap-2 border-y border-[var(--border)] py-5"
          >
            {WORK_FILTERS.map((cat) => {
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
                      layoutId="mkt-work-filter"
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

          {/* Flagship Horizontal Split Card when All Works Active */}
          {leadWork ? (
            <button
              type="button"
              onClick={() => onInspectCase({ kind: "creative", item: leadWork })}
              className="group mt-8 grid w-full grid-cols-1 overflow-hidden border border-[var(--border)] bg-[var(--surface)] text-left transition-colors hover:border-[var(--accent)] md:grid-cols-[0.88fr_1.12fr]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--surface-muted)]">
                <Image
                  src={leadWork.thumbSrc}
                  alt={leadWork.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                  <span className="font-mono-tech bg-[#151513]/85 px-2.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#f6f3ec] uppercase">
                    {leadWork.categoryLabel}
                  </span>
                  <span className="font-mono-tech bg-[var(--accent)]/90 px-2.5 py-1 text-[10px] font-medium tracking-[0.06em] text-[#f6f3ec] uppercase">
                    Flagship Drop
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--border)] pb-3.5">
                    <span className="font-mono-tech text-[10.5px] tracking-[0.08em] text-[var(--ochre)] uppercase">
                      {leadWork.client}
                    </span>
                    <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                      {leadWork.year}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-5 text-3xl leading-[1.08] font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] sm:text-4xl">
                    {leadWork.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {leadWork.summary}
                  </p>

                  <div className="mt-6 border-l-2 border-[var(--accent)] bg-[var(--canvas)] px-4 py-3">
                    <span className="font-mono-tech block text-[9.5px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                      Strategic Direction
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {leadWork.brief.strategicThinking}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {leadWork.tags.map((t) => (
                      <span
                        key={t}
                        className="bg-[var(--surface-muted)] px-2.5 py-1 text-[11px] text-[var(--ink-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]">
                    Inspect Full Case <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ) : null}

          {/* Clean Archive Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridWorks.map((work) => {
              const isPortrait = work.orientation === "vertical";
              return (
                <button
                  key={work.slug}
                  type="button"
                  onClick={() => onInspectCase({ kind: "creative", item: work })}
                  className="group flex h-full flex-col border border-[var(--border)] bg-[var(--surface)] text-left transition-colors hover:border-[var(--accent)]"
                >
                  <div
                    className={cn(
                      "relative w-full overflow-hidden bg-[var(--surface-muted)]",
                      isPortrait ? "aspect-[4/5]" : "aspect-[16/10]"
                    )}
                  >
                    <Image
                      src={work.thumbSrc}
                      alt={work.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={cn(
                        "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]",
                        isPortrait ? "object-top" : "object-center"
                      )}
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="font-mono-tech bg-[#151513]/85 px-2.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#f6f3ec] uppercase">
                        {work.categoryLabel}
                      </span>
                      {work.mediaType === "video" ? (
                        <span className="font-mono-tech inline-flex items-center gap-1 bg-[var(--accent)]/90 px-2.5 py-1 text-[10px] font-medium text-[#f6f3ec]">
                          <Play className="h-2.5 w-2.5 fill-current" />
                          {work.durationLabel}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="font-mono-tech text-[10px] tracking-[0.08em] text-[var(--ochre)] uppercase">
                        {work.client}
                      </span>
                      <h3 className="font-serif-display mt-1.5 text-[22px] leading-snug font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                        {work.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {work.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs font-semibold text-[var(--accent)]">
                      <span className="font-mono-tech text-[10px] font-normal text-[var(--ink-muted)]">
                        {work.tags[0]}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        {work.mediaType === "video" ? "Watch Film" : "Open Brief"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* BACKGROUND & CREDENTIALS BAND */}
      <section
        id="background"
        className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20"
      >
        <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-[0.38fr_0.62fr]">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--ochre)] uppercase">
              Background · Experience
            </span>
            <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--ink)] sm:text-4xl">
              Commercial &amp; Creative Tenure
            </h2>
            <div className="mt-6 flex items-center gap-4 border border-[var(--border)] bg-[var(--canvas)] p-3.5">
              <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[var(--obsidian)]">
                <Image
                  src={EDITORIAL_PORTRAIT}
                  alt="Al Fayed studio portrait"
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div className="text-xs">
                <div className="font-semibold text-[var(--ink)]">
                  {UIU_EDUCATION.institution}
                </div>
                <div className="mt-0.5 text-[var(--ink-secondary)]">
                  {UIU_EDUCATION.degree}
                </div>
                <div className="font-mono-tech mt-0.5 text-[10.5px] text-[var(--ink-muted)]">
                  {UIU_EDUCATION.period} · {UIU_EDUCATION.cgpa}
                </div>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {marketingTimeline.map((item) => (
              <div key={item.role} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
                    {item.role}
                  </h3>
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    {item.period}
                  </span>
                </div>
                <div className="mt-0.5 text-xs font-medium text-[var(--accent)]">
                  {item.organization}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.summary}
                </p>
              </div>
            ))}
            <div className="py-5">
              <span className="font-mono-tech text-[10.5px] tracking-[0.08em] text-[var(--ochre)] uppercase">
                Competition Recognition
              </span>
              <p className="mt-1.5 text-sm font-medium text-[var(--ink)]">
                {UIU_EDUCATION.achievements[0]}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
