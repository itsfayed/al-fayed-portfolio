"use client";

import { useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HEADING_WORDS = [
  "Strategy",
  "Paired",
  "With",
  "Editorial",
  "Craft",
] as const;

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

const TAG_DELAYS = ["0ms", "45ms", "90ms"] as const;

function CapabilityCard({
  area,
  idx,
  prefersReduced,
}: {
  area: (typeof MARKETING_EXPERTISE)[number];
  idx: number;
  prefersReduced: boolean | null;
}) {
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const smoothX = useSpring(pointerX, { stiffness: 240, damping: 26 });
  const smoothY = useSpring(pointerY, { stiffness: 240, damping: 26 });

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${smoothX}% ${smoothY}%, rgba(142, 107, 62, 0.085), rgba(47, 69, 56, 0.06) 44%, transparent 74%)`;

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  function handleMouseLeave() {
    pointerX.set(50);
    pointerY.set(50);
  }

  return (
    <motion.article
      initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{
        duration: 0.4,
        delay: prefersReduced ? 0 : idx * 0.08,
        ease: EASE,
      }}
      whileHover={prefersReduced ? undefined : { y: -6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col justify-between overflow-hidden border border-[var(--border)] bg-[var(--canvas)] p-7 transition-[border-color,box-shadow] duration-300 hover:border-[var(--accent)] hover:shadow-[0_20px_42px_-16px_rgba(21,21,19,0.14)]"
    >
      {/* Sweeping Forest-Accent Top Rule */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 ease-out group-hover:scale-x-100"
      />

      {/* Subtle Pointer-Tracking Warm Spotlight */}
      {!prefersReduced ? (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      ) : null}

      {/* Rising Serif Numeral Watermark */}
      <span
        aria-hidden="true"
        className="font-serif-display pointer-events-none absolute top-3 right-5 z-0 translate-y-2 text-[4.5rem] leading-none font-semibold text-[var(--accent)] opacity-[0.045] transition-all duration-500 ease-out select-none group-hover:translate-y-0 group-hover:opacity-[0.13]"
      >
        {area.index}
      </span>

      <div className="relative z-10">
        <span className="font-mono-tech text-xs font-medium text-[var(--accent)] transition-colors duration-200 group-hover:text-[var(--ochre)]">
          {area.index}
        </span>
        <h3 className="font-serif-display mt-2.5 text-[26px] leading-snug font-semibold text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent)]">
          {area.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {area.description}
        </p>
      </div>

      <div className="relative z-10 mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4 transition-colors duration-300 group-hover:border-[var(--accent)]/25">
        {area.tags.map((tag, tagIdx) => (
          <span
            key={tag}
            style={{ transitionDelay: TAG_DELAYS[tagIdx] ?? "90ms" }}
            className="font-mono-tech bg-[var(--surface)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)] transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:bg-[var(--surface-muted)] group-hover:text-[var(--ink)]"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function MarketingExpertiseSection() {
  const prefersReduced = useReducedMotion();
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);

  const activeProcess =
    MARKETING_PROCESS[activeProcessIdx] ?? MARKETING_PROCESS[0];

  return (
    <section
      id="expertise"
      className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20"
    >
      <div className="editorial-container">
        {/* Editorial Header Reveal */}
        <div className="grid grid-cols-1 gap-6 border-b border-[var(--border)] pb-8 lg:grid-cols-[0.45fr_0.55fr] lg:items-end">
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.02 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
              Part 01 · Expertise &amp; Capabilities
            </span>
            <h2 className="font-serif-display mt-2 text-4xl leading-[1.08] font-medium text-[var(--ink)] sm:text-5xl">
              {prefersReduced
                ? "Strategy Paired With Editorial Craft"
                : HEADING_WORDS.map((word, idx) => (
                    <motion.span
                      key={word}
                      initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      viewport={{ once: true, amount: 0.02 }}
                      transition={{
                        duration: 0.4,
                        delay: idx * 0.045,
                        ease: EASE,
                      }}
                      className="mr-[0.22em] inline-block last:mr-0"
                    >
                      {word}
                    </motion.span>
                  ))}
            </h2>
          </motion.div>

          <motion.p
            initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.02 }}
            transition={{ duration: 0.42, delay: 0.08, ease: EASE }}
            className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base"
          >
            Built from commercial grounding at United International University
            and hands-on creative execution at Vector Dynamic—delivering launch
            systems where typography, motion, and business logic pull together.
          </motion.p>
        </div>

        {/* 3 Interactive Editorial Capability Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MARKETING_EXPERTISE.map((area, idx) => (
            <CapabilityCard
              key={area.index}
              area={area}
              idx={idx}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>

        {/* Interactive 4-Step Execution Sequence */}
        <div className="mt-8">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
              Execution Sequence · Hover or Select Stage
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeProcess.step}
                initial={prefersReduced ? undefined : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: EASE }}
                className="font-mono-tech text-[10.5px] font-medium text-[var(--accent)]"
              >
                Step {activeProcess.step} of 04 · {activeProcess.label}
              </motion.span>
            </AnimatePresence>
          </div>

          <div
            role="group"
            aria-label="Marketing creative execution process"
            className="grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)] lg:grid-cols-4"
          >
            {MARKETING_PROCESS.map((item, idx) => {
              const isActive = idx === activeProcessIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveProcessIdx(idx)}
                  onFocus={() => setActiveProcessIdx(idx)}
                  onClick={() => setActiveProcessIdx(idx)}
                  className={cn(
                    "group relative flex flex-col items-start p-5 text-left transition-colors duration-200",
                    isActive
                      ? "bg-[var(--surface)]"
                      : "bg-[var(--canvas)] hover:bg-[var(--surface)]"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="mkt-process-bar"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-[var(--accent)]"
                    />
                  ) : null}

                  <span
                    className={cn(
                      "font-mono-tech text-[10.5px] transition-colors duration-200",
                      isActive
                        ? "font-semibold text-[var(--accent)]"
                        : "text-[var(--ochre)]"
                    )}
                  >
                    PROCESS {item.step}
                  </span>
                  <div
                    className={cn(
                      "font-serif-display mt-1 text-xl font-semibold transition-transform duration-200 ease-out",
                      isActive
                        ? "translate-x-1 text-[var(--ink)]"
                        : "text-[var(--ink)] group-hover:translate-x-1"
                    )}
                  >
                    {item.label}
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                    {item.note}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
