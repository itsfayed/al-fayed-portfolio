"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  ExternalLink,
  FileText,
  Layers,
} from "lucide-react";
import {
  ECONOMETRIC_THESIS,
  THESIS_CRISIS_MILESTONES,
  THESIS_NPL_BUCKETS,
  THESIS_PROVISION_SHORTFALLS,
  THESIS_ROBUSTNESS_SUMMARY,
  THESIS_SCOPE_CHIPS,
  THESIS_VARIABLES,
} from "@/data/finance-fintech";
import { THESIS_PDF_HREF } from "@/lib/constants";
import type { ThesisTone } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ThesisShowcaseProps {
  onInspectBrief: () => void;
}

type ConsoleTab = "robustness" | "shortfalls" | "trajectory";
type StressScenario = "reported" | "annual" | "full";

const SHOWCASE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SCRAMBLE_GLYPHS = "0123456789.%+−";

function ScrambleText({
  text,
  disabled,
  className,
}: {
  text: string;
  disabled?: boolean | null;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (disabled) return;

    let rafId = 0;
    let startTime: number | null = null;
    const duration = 260;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min(1, (now - startTime) / duration);
      const lockedCount = Math.floor(progress * text.length);

      let resolved = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i] ?? "";
        if (i < lockedCount || ch === " " || ch === "·" || ch === ",") {
          resolved += ch;
        } else {
          const glyphIndex =
            (i * 7 + Math.floor(now / 28)) % SCRAMBLE_GLYPHS.length;
          resolved += SCRAMBLE_GLYPHS[glyphIndex] ?? ch;
        }
      }

      setDisplay(resolved);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [text, disabled]);

  return <span className={className}>{disabled ? text : display}</span>;
}

function SlotRollText({
  text,
  active = false,
  className,
  hoverClassName = "text-white",
}: {
  text: string;
  active?: boolean;
  className?: string;
  hoverClassName?: string;
}) {
  return (
    <span className={cn("relative inline-block overflow-hidden align-top", className)}>
      <span
        className={cn(
          "block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none",
          active ? "-translate-y-full" : "group-hover:-translate-y-full"
        )}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 top-0 block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:hidden",
          active
            ? "translate-y-0"
            : "translate-y-full group-hover:translate-y-0",
          hoverClassName
        )}
      >
        {text}
      </span>
    </span>
  );
}

const TONE_DOT: Record<ThesisTone, string> = {
  emerald: "bg-[#4A7C5E]",
  ochre: "bg-[#B8A581]",
  coral: "bg-[#D97757]",
  muted: "bg-[#7A776E]",
};

const TONE_TEXT: Record<ThesisTone, string> = {
  emerald: "text-[#79B48F]",
  ochre: "text-[#D4BF96]",
  coral: "text-[#E69376]",
  muted: "text-[#A8A499]",
};

const TONE_BAR: Record<ThesisTone, string> = {
  emerald: "bg-[#4A7C5E]",
  ochre: "bg-[#B8A581]",
  coral: "bg-[#D97757]",
  muted: "bg-[#6E6B63]",
};

const TONE_BADGE: Record<ThesisTone, string> = {
  emerald: "border-[#4A7C5E]/40 bg-[#4A7C5E]/15 text-[#9ED1B0]",
  ochre: "border-[#B8A581]/40 bg-[#B8A581]/12 text-[#E0CFA8]",
  coral: "border-[#D97757]/40 bg-[#D97757]/15 text-[#F2AE96]",
  muted: "border-white/15 bg-white/5 text-[#B9B5AA]",
};

const CONSOLE_TABS: Array<{
  id: ConsoleTab;
  label: string;
  shortLabel: string;
  icon: typeof BarChart3;
}> = [
  {
    id: "robustness",
    label: "32-model robustness",
    shortLabel: "32 models",
    icon: Layers,
  },
  {
    id: "shortfalls",
    label: "Provision shortfalls and adjusted ROA",
    shortLabel: "Shortfalls",
    icon: AlertTriangle,
  },
  {
    id: "trajectory",
    label: "NPL bands and 2016–2025 trend",
    shortLabel: "2016–2025 trend",
    icon: Activity,
  },
];

const STRESS_SCENARIOS: Array<{ id: StressScenario; label: string }> = [
  { id: "reported", label: "Reported ROA" },
  { id: "annual", label: "Annual deficit charged" },
  { id: "full", label: "Full deficit charged" },
];

const TITLE_WORDS = ECONOMETRIC_THESIS.title.split(" ");

// SVG coordinates for Table 4.2 exact milestone years (2016, 2023, 2024, 2025)
const CHART_W = 460;
const CHART_H = 190;
const PAD_L = 36;
const PAD_R = 24;
const PAD_T = 22;
const PAD_B = 34;

const CHART_POINTS = THESIS_CRISIS_MILESTONES.map((m, i) => {
  const x =
    PAD_L +
    (i / Math.max(1, THESIS_CRISIS_MILESTONES.length - 1)) *
      (CHART_W - PAD_L - PAD_R);
  // ROA scale: 0.0% to 1.0% mapped onto lower band [PAD_T + 74 .. CHART_H - PAD_B]
  const yRoa =
    CHART_H -
    PAD_B -
    (m.medianRoa / 1.0) * (CHART_H - PAD_T - PAD_B - 66);
  // NPL scale: 0% to 13% mapped cleanly onto full height [PAD_T .. CHART_H - PAD_B]
  const yNpl =
    CHART_H - PAD_B - (m.medianNpl / 13.0) * (CHART_H - PAD_T - PAD_B);
  return { ...m, x, yRoa, yNpl };
});

const ROA_PATH = CHART_POINTS.map(
  (p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.yRoa.toFixed(1)}`
).join(" ");

const NPL_PATH = CHART_POINTS.map(
  (p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.yNpl.toFixed(1)}`
).join(" ");

function formatRoa(val: number): string {
  const sign = val > 0 ? "+" : "";
  return `${sign}${val.toFixed(2)}%`;
}

export function ThesisShowcase({ onInspectBrief }: ThesisShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const [selectedSymbol, setSelectedSymbol] = useState<string>("CAR");
  const [activeTab, setActiveTab] = useState<ConsoleTab>("robustness");
  const [stressMode, setStressMode] = useState<StressScenario>("reported");
  const [selectedYear, setSelectedYear] = useState<string>("2024");

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(30);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 28 });

  const ambientSpotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothX}% ${smoothY}%, rgba(184, 165, 129, 0.125), rgba(74, 124, 94, 0.08) 42%, transparent 74%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  function handleMouseLeave() {
    pointerX.set(50);
    pointerY.set(30);
  }

  const fallbackVar = THESIS_VARIABLES[0];
  const activeVar =
    THESIS_VARIABLES.find((v) => v.symbol === selectedSymbol) ?? fallbackVar;

  const fallbackYearPoint = CHART_POINTS[CHART_POINTS.length - 1];
  const activeYearPoint =
    CHART_POINTS.find((pt) => pt.year === selectedYear) ?? fallbackYearPoint;

  return (
    <motion.div
      initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: 0.45, ease: SHOWCASE_EASE }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border border-[var(--border-strong)] bg-[var(--obsidian)] p-6 text-[var(--ivory-on-dark)] shadow-[0_24px_56px_-22px_rgba(20,20,18,0.45)] sm:p-10"
    >
      {/* Animated Top Gold-Ochre Accent Rule */}
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? undefined : { scaleX: 0 }}
        whileInView={prefersReduced ? undefined : { scaleX: 1 }}
        viewport={{ once: true, amount: 0.02 }}
        transition={{ duration: 0.75, ease: SHOWCASE_EASE }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-gradient-to-r from-[#b8a581] via-[#4a7c5e] to-[#b8a581]/40"
      />

      {/* Subtle Architectural Micro-Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f5f2eb 1px, transparent 1px), linear-gradient(to bottom, #f5f2eb 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Pointer-Tracking Dual-Tone Ambient Spotlight */}
      {!prefersReduced ? (
        <motion.div
          aria-hidden="true"
          style={{ background: ambientSpotlight }}
          className="pointer-events-none absolute inset-0 z-0"
        />
      ) : null}

      <div className="relative z-10">
        {/* Header & Action Pills */}
        <div className="grid grid-cols-1 gap-6 border-b border-white/12 pb-7 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4a7c5e]/50 bg-[#2f4538]/40 px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.1em] text-[#9ed1b0] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#79b48f]" />
                Undergraduate research
              </span>
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[#b8a581] uppercase">
                {ECONOMETRIC_THESIS.indexLabel} ·{" "}
                {ECONOMETRIC_THESIS.categoryLabel}
              </span>
            </div>

            <h2 className="font-serif-display mt-3 text-3xl leading-[1.1] font-normal text-white sm:text-4xl">
              {prefersReduced
                ? ECONOMETRIC_THESIS.title
                : TITLE_WORDS.map((word, idx) => (
                    <motion.span
                      key={`${word}-${idx}`}
                      initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      viewport={{ once: true, amount: 0.02 }}
                      transition={{
                        duration: 0.38,
                        delay: Math.min(idx * 0.022, 0.35),
                        ease: SHOWCASE_EASE,
                      }}
                      className="mr-[0.26em] inline-block"
                    >
                      {word}
                    </motion.span>
                  ))}
            </h2>
            <p className="mt-3 max-w-[760px] text-sm leading-relaxed text-[#c6c1b6]">
              {ECONOMETRIC_THESIS.summary}
            </p>

            {/* Verified Scope Telemetry Chips with Hover Slot-Roll */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {THESIS_SCOPE_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="group font-mono-tech inline-flex cursor-default items-center border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[10.5px] text-[#ded9ce] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b8a581]/55 hover:bg-white/[0.07]"
                >
                  <SlotRollText text={chip} hoverClassName="text-[#E0CFA8]" />
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            <motion.a
              href={THESIS_PDF_HREF}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--ivory-on-dark)] px-5 py-2.5 text-xs font-semibold text-[var(--obsidian)] shadow-sm transition-colors hover:bg-white"
            >
              <FileText className="h-3.5 w-3.5" />
              <SlotRollText
                text="Read full thesis PDF (75p)"
                hoverClassName="text-[var(--accent)]"
              />
              <ExternalLink className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>

            <motion.button
              type="button"
              onClick={onInspectBrief}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.03] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#b8a581] hover:bg-white/[0.08]"
            >
              <SlotRollText
                text="Research summary"
                hoverClassName="text-[#E0CFA8]"
              />
              <span
                aria-hidden="true"
                className="relative inline-flex h-3.5 w-3.5 items-center justify-center overflow-hidden"
              >
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-3.5 group-hover:-translate-y-3.5" />
                <ArrowUpRight className="absolute h-3.5 w-3.5 -translate-x-3.5 translate-y-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
              </span>
            </motion.button>
          </div>
        </div>

        {/* Interactive 6-Variable Selector Cards */}
        <div className="mt-7">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#a8a499] uppercase">
              Select a variable to inspect its panel results
            </span>
            <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] text-[#b8a581]">
              <span>Active variable:</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={activeVar?.symbol}
                  initial={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, y: 4, filter: "blur(3px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, y: -4, filter: "blur(3px)" }
                  }
                  transition={{ duration: 0.14, ease: SHOWCASE_EASE }}
                  className="font-semibold text-white"
                >
                  {activeVar?.symbol}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <div
            role="group"
            aria-label="Inspect thesis model variables"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          >
            {THESIS_VARIABLES.map((v) => {
              const isSelected = v.symbol === selectedSymbol;
              return (
                <motion.button
                  key={v.symbol}
                  type="button"
                  aria-pressed={isSelected}
                  onMouseEnter={() => setSelectedSymbol(v.symbol)}
                  onFocus={() => setSelectedSymbol(v.symbol)}
                  onClick={() => setSelectedSymbol(v.symbol)}
                  whileHover={prefersReduced ? undefined : { y: -3 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className={cn(
                    "group relative flex flex-col items-start overflow-hidden border p-3.5 text-left transition-colors duration-200",
                    isSelected
                      ? "border-[#b8a581]/75 bg-[#23221d]"
                      : "border-white/12 bg-[var(--obsidian-elevated)] hover:border-white/30"
                  )}
                >
                  {/* Diagonal Sheen Sweep on Hover */}
                  {!prefersReduced ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                    />
                  ) : null}

                  {/* Bottom Tone Hairline Sweep */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] origin-left transition-transform duration-300 ease-out",
                      TONE_BAR[v.tone],
                      isSelected
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />

                  {isSelected ? (
                    <motion.span
                      layoutId="thesis-var-frame"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 border border-[#b8a581] shadow-[inset_0_0_20px_rgba(184,165,129,0.08)]"
                    />
                  ) : null}

                  <div className="relative z-10 flex w-full items-center justify-between">
                    <span className="font-mono-tech text-xs font-semibold text-[#b8a581]">
                      <SlotRollText
                        text={v.symbol}
                        hoverClassName="text-white"
                      />
                    </span>
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-transform duration-200",
                        TONE_DOT[v.tone],
                        isSelected
                          ? "scale-125"
                          : "opacity-75 group-hover:scale-110 group-hover:opacity-100"
                      )}
                    />
                  </div>
                  <div className="relative z-10 mt-1.5 text-xs font-medium text-white transition-transform duration-200 group-hover:translate-x-0.5">
                    {v.label}
                  </div>
                  <div className="font-mono-tech relative z-10 mt-0.5 text-[10px] text-[#a8a499] transition-colors duration-200 group-hover:text-[#ded9ce]">
                    {v.role}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Live Factor Telemetry Drawer with Blur-Slide + Scramble Resolve */}
          {activeVar ? (
            <div className="mt-3 overflow-hidden border border-white/12 bg-[#1a1a17]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeVar.symbol}
                  initial={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, y: 8, filter: "blur(5px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, y: -6, filter: "blur(4px)" }
                  }
                  transition={{ duration: 0.16, ease: SHOWCASE_EASE }}
                  className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-[1.15fr_1fr]"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "font-mono-tech rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                          TONE_BADGE[activeVar.tone]
                        )}
                      >
                        {activeVar.hypothesis}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#ded9ce]">
                        {activeVar.descriptiveStat}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#d9d4c9] sm:text-[13px]">
                      {activeVar.takeaway}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-2 border-t border-white/10 pt-3 sm:grid-cols-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-4">
                    <div className="border border-white/8 bg-white/[0.025] px-3 py-2">
                      <span className="font-mono-tech block text-[9.5px] tracking-[0.08em] text-[#a8a499] uppercase">
                        Baseline FE estimate
                      </span>
                      <span className="font-mono-tech mt-1 block text-[11px] font-medium text-white">
                        <ScrambleText
                          text={activeVar.m2Estimate}
                          disabled={prefersReduced}
                        />
                      </span>
                    </div>
                    <div className="border border-white/8 bg-white/[0.025] px-3 py-2">
                      <span className="font-mono-tech block text-[9.5px] tracking-[0.08em] text-[#a8a499] uppercase">
                        Sample note
                      </span>
                      <span
                        className={cn(
                          "font-mono-tech mt-1 block text-[11px] font-medium",
                          TONE_TEXT[activeVar.tone]
                        )}
                      >
                        <ScrambleText
                          text={activeVar.effectSize}
                          disabled={prefersReduced}
                        />
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          ) : null}
        </div>

        {/* Interactive 3-Tab Analytical Console */}
        <div className="mt-7 border border-white/12 bg-[var(--obsidian-elevated)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 px-4 py-3 sm:px-5">
            <div
              role="tablist"
              aria-label="Thesis empirical analysis views"
              className="flex flex-wrap items-center gap-1.5"
            >
              {CONSOLE_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "group relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-colors sm:text-xs",
                      isActive
                        ? "text-[var(--obsidian)]"
                        : "text-[#c6c1b6] hover:bg-white/[0.05] hover:text-white"
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="thesis-console-tab"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[var(--ivory-on-dark)]"
                      />
                    ) : null}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10 hidden sm:inline">
                      <SlotRollText
                        text={tab.label}
                        hoverClassName={
                          isActive ? "text-[var(--obsidian)]" : "text-white"
                        }
                      />
                    </span>
                    <span className="relative z-10 sm:hidden">
                      {tab.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono-tech text-[10px] tracking-[0.08em] text-[#a8a499] uppercase">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={activeTab}
                  initial={
                    prefersReduced ? undefined : { opacity: 0, y: 4 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.14 }}
                  className="inline-block"
                >
                  {activeTab === "robustness"
                    ? "Tables 4.13 / 4.15"
                    : activeTab === "shortfalls"
                      ? "Table 4.11 · Stress Simulation"
                      : "Tables 4.2 & 4.4"}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <AnimatePresence mode="wait" initial={false}>
              {activeTab === "robustness" ? (
                <motion.div
                  key="panel-robustness"
                  initial={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, y: 10, filter: "blur(4px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, y: -8, filter: "blur(4px)" }
                  }
                  transition={{ duration: 0.2, ease: SHOWCASE_EASE }}
                  className="space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#a8a499]">
                    <span>
                      Share of tested specifications with{" "}
                      <span className="font-mono-tech text-[#e5e1d7]">
                        p &lt; 0.10
                      </span>{" "}
                      across estimators, caps and sample windows. Findings show
                      associations, not causation.
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#b8a581]">
                      Select any row to view variable details above
                    </span>
                  </div>

                  <div className="divide-y divide-white/8 border border-white/10 bg-[#151513]">
                    {THESIS_ROBUSTNESS_SUMMARY.map((row, idx) => {
                      const pct = Math.round(
                        (row.significantNum / row.totalModels) * 100
                      );
                      const isLinked = selectedSymbol === row.symbol;
                      return (
                        <button
                          key={row.variable}
                          type="button"
                          onClick={() => setSelectedSymbol(row.symbol)}
                          onMouseEnter={() => setSelectedSymbol(row.symbol)}
                          className={cn(
                            "group relative grid w-full grid-cols-1 gap-3 px-4 py-3.5 text-left transition-colors lg:grid-cols-[1.15fr_1fr_1.1fr_1.15fr] lg:items-center",
                            isLinked
                              ? "bg-[#23221d]"
                              : "hover:bg-white/[0.03]"
                          )}
                        >
                          {/* Vertical Left Tone Accent Indicator */}
                          <span
                            aria-hidden="true"
                            className={cn(
                              "pointer-events-none absolute inset-y-0 left-0 w-[2.5px] origin-center transition-transform duration-200 ease-out",
                              TONE_BAR[row.tone],
                              isLinked
                                ? "scale-y-100"
                                : "scale-y-0 group-hover:scale-y-100"
                            )}
                          />

                          <div className="flex items-center gap-2.5">
                            <span
                              className={cn(
                                "h-2 w-2 shrink-0 rounded-full transition-transform duration-200",
                                TONE_DOT[row.tone],
                                isLinked
                                  ? "scale-125"
                                  : "group-hover:scale-110"
                              )}
                            />
                            <div className="transition-transform duration-200 ease-out group-hover:translate-x-1.5">
                              <div className="text-xs font-semibold text-white">
                                {row.variable}
                              </div>
                              <div className="font-mono-tech text-[10px] text-[#a8a499]">
                                Expected {row.expected} · {row.signConsistency}
                              </div>
                            </div>
                          </div>

                          <div
                            className={cn(
                              "font-mono-tech text-[11px] transition-colors duration-200",
                              isLinked
                                ? "text-white"
                                : "text-[#d5d0c5] group-hover:text-white"
                            )}
                          >
                            {row.coefficient}
                          </div>

                          <div>
                            <div className="mb-1 flex items-center justify-between font-mono-tech text-[10.5px]">
                              <span className="text-[#b8a581]">
                                {row.significantCount}
                              </span>
                              <span className="text-[#a8a499]">{pct}%</span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                              <motion.div
                                initial={
                                  prefersReduced
                                    ? { width: `${pct}%` }
                                    : { width: "0%" }
                                }
                                animate={{ width: `${pct}%` }}
                                transition={{
                                  duration: 0.65,
                                  delay: prefersReduced ? 0 : idx * 0.06,
                                  ease: SHOWCASE_EASE,
                                }}
                                className={cn(
                                  "h-full rounded-full",
                                  TONE_BAR[row.tone]
                                )}
                              />
                            </div>
                          </div>

                          <div className="lg:text-right">
                            <span
                              className={cn(
                                "inline-block rounded-full border px-2.5 py-0.5 text-[10.5px] font-medium transition-transform duration-200 group-hover:-translate-y-0.5",
                                TONE_BADGE[row.tone]
                              )}
                            >
                              {row.verdict}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : null}

              {activeTab === "shortfalls" ? (
                <motion.div
                  key="panel-shortfalls"
                  initial={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, y: 10, filter: "blur(4px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, y: -8, filter: "blur(4px)" }
                  }
                  transition={{ duration: 0.2, ease: SHOWCASE_EASE }}
                  className="space-y-4"
                >
                  {/* Scenario Hover/Click Toggle Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#c6c1b6]">
                      Select an adjustment to compare reported ROA with
                      disclosed provision shortfalls from audited annual reports:
                    </p>
                    <div
                      role="group"
                      aria-label="What-If ROA scenario toggle"
                      className="inline-flex flex-wrap gap-1 rounded-full border border-white/15 bg-[#141412] p-1"
                    >
                      {STRESS_SCENARIOS.map((sc) => {
                        const active = stressMode === sc.id;
                        return (
                          <button
                            key={sc.id}
                            type="button"
                            aria-pressed={active}
                            onMouseEnter={() => setStressMode(sc.id)}
                            onFocus={() => setStressMode(sc.id)}
                            onClick={() => setStressMode(sc.id)}
                            className={cn(
                              "relative rounded-full px-3 py-1 text-[10.5px] font-medium transition-colors",
                              active
                                ? "text-[var(--obsidian)]"
                                : "text-[#c6c1b6] hover:text-white"
                            )}
                          >
                            {active ? (
                              <motion.span
                                layoutId="thesis-stress-mode"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 30,
                                }}
                                aria-hidden="true"
                                className="absolute inset-0 rounded-full bg-[#b8a581]"
                              />
                            ) : null}
                            <span className="relative z-10">{sc.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Diverging Visual Stress Cards */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {THESIS_PROVISION_SHORTFALLS.map((row) => {
                      const activeRoa =
                        stressMode === "reported"
                          ? row.reportedRoa
                          : stressMode === "annual"
                            ? (row.annualChargeRoa ?? row.reportedRoa)
                            : (row.fullDeficitRoa ?? row.reportedRoa);

                      const isNegative = activeRoa < 0;
                      // Scale bar cleanly between 4% and 100% against max magnitude 11%
                      const magnitudePct = Math.min(
                        100,
                        Math.max(4, (Math.abs(activeRoa) / 11.0) * 100)
                      );

                      const scenarioCaption =
                        stressMode === "reported"
                          ? "Reported ROA from audited annual report"
                          : stressMode === "annual"
                            ? row.annualChargeNote
                            : row.fullDeficitNote;

                      const formattedRoa = formatRoa(activeRoa);

                      return (
                        <motion.div
                          key={row.bank}
                          whileHover={prefersReduced ? undefined : { y: -3 }}
                          transition={{ duration: 0.2, ease: SHOWCASE_EASE }}
                          className="group flex flex-col justify-between border border-white/12 bg-[#151513] p-4 transition-colors duration-200 hover:border-[#b8a581]/50"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="text-xs font-semibold text-white transition-colors duration-200 group-hover:text-[#E0CFA8]">
                                  {row.bank}
                                </div>
                                <p className="mt-1 text-[11px] leading-relaxed text-[#a8a499]">
                                  {row.disclosure}
                                </p>
                              </div>
                            </div>

                            <div className="mt-4 border-t border-white/10 pt-3">
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="font-mono-tech text-[10px] tracking-[0.08em] text-[#a8a499] uppercase">
                                  {stressMode === "reported"
                                    ? "Reported ROA"
                                    : row.waiverMetric
                                      ? "Reported ROA (BB waiver)"
                                      : "Adjusted ROA"}
                                </span>
                                <AnimatePresence mode="wait" initial={false}>
                                  <motion.span
                                    key={`${row.bank}-${stressMode}`}
                                    initial={
                                      prefersReduced
                                        ? undefined
                                        : {
                                            opacity: 0,
                                            y: 5,
                                            filter: "blur(4px)",
                                          }
                                    }
                                    animate={{
                                      opacity: 1,
                                      y: 0,
                                      filter: "blur(0px)",
                                    }}
                                    exit={
                                      prefersReduced
                                        ? undefined
                                        : {
                                            opacity: 0,
                                            y: -5,
                                            filter: "blur(4px)",
                                          }
                                    }
                                    transition={{
                                      duration: 0.16,
                                      ease: SHOWCASE_EASE,
                                    }}
                                    className={cn(
                                      "font-mono-tech inline-block text-lg font-semibold",
                                      isNegative
                                        ? "text-[#E69376]"
                                        : "text-[#79B48F]"
                                    )}
                                  >
                                    <ScrambleText
                                      text={formattedRoa}
                                      disabled={prefersReduced}
                                    />
                                  </motion.span>
                                </AnimatePresence>
                              </div>

                              {/* Animated Magnitude Bar */}
                              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                                <motion.div
                                  initial={false}
                                  animate={{ width: `${magnitudePct}%` }}
                                  transition={{
                                    type: "spring",
                                    stiffness: 220,
                                    damping: 26,
                                  }}
                                  className={cn(
                                    "h-full rounded-full",
                                    isNegative ? "bg-[#D97757]" : "bg-[#4A7C5E]"
                                  )}
                                />
                              </div>

                              <AnimatePresence mode="wait" initial={false}>
                                <motion.p
                                  key={`${row.bank}-${stressMode}-caption`}
                                  initial={
                                    prefersReduced
                                      ? undefined
                                      : { opacity: 0, filter: "blur(3px)" }
                                  }
                                  animate={{ opacity: 1, filter: "blur(0px)" }}
                                  exit={
                                    prefersReduced
                                      ? undefined
                                      : { opacity: 0, filter: "blur(3px)" }
                                  }
                                  transition={{ duration: 0.14 }}
                                  className="font-mono-tech mt-2 text-[10px] text-[#ded9ce]"
                                >
                                  {scenarioCaption}
                                </motion.p>
                              </AnimatePresence>
                            </div>
                          </div>

                          <div className="font-mono-tech mt-3 border-t border-white/8 pt-2.5 text-[10px] text-[#b8a581]">
                            {row.waiverMetric ?? row.adjustedImpact}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : null}

              {activeTab === "trajectory" ? (
                <motion.div
                  key="panel-trajectory"
                  initial={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, y: 10, filter: "blur(4px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, y: -8, filter: "blur(4px)" }
                  }
                  transition={{ duration: 0.2, ease: SHOWCASE_EASE }}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-[0.92fr_1.08fr]"
                >
                  {/* Left: Table 4.4 NPL Stress Buckets with Hover Accent */}
                  <div className="border border-white/10 bg-[#151513] p-4">
                    <span className="font-mono-tech block text-[10px] tracking-[0.1em] text-[#b8a581] uppercase">
                      Table 4.4 · Profitability across NPL bands
                    </span>
                    <div className="mt-3 space-y-2">
                      {THESIS_NPL_BUCKETS.map((b, idx) => {
                        const roaBarWidth = Math.max(
                          12,
                          Math.round((Math.abs(b.meanRoa) / 1.0) * 100)
                        );
                        return (
                          <div
                            key={b.bucket}
                            className="group relative border border-transparent border-b-white/8 px-2.5 py-2.5 transition-colors duration-200 last:border-b-transparent hover:border-white/10 hover:bg-white/[0.025]"
                          >
                            <span
                              aria-hidden="true"
                              className={cn(
                                "pointer-events-none absolute inset-y-1.5 left-0 w-[2px] origin-center scale-y-0 transition-transform duration-200 group-hover:scale-y-100",
                                TONE_BAR[b.tone]
                              )}
                            />
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono-tech text-xs font-semibold text-white transition-transform duration-200 group-hover:translate-x-1">
                                {b.bucket}
                              </span>
                              <span className="font-mono-tech text-[10px] text-[#a8a499]">
                                {b.sampleLabel}
                              </span>
                            </div>

                            <div className="mt-2 grid grid-cols-3 gap-2 font-mono-tech text-[10.5px]">
                              <div>
                                <span className="block text-[9px] text-[#a8a499]">
                                  Mean ROA
                                </span>
                                <span className={TONE_TEXT[b.tone]}>
                                  {formatRoa(b.meanRoa)}
                                </span>
                              </div>
                              <div>
                                <span className="block text-[9px] text-[#a8a499]">
                                  Mean CAR
                                </span>
                                <span className="text-[#e5e1d7]">
                                  {b.meanCar.toFixed(2)}%
                                </span>
                              </div>
                              <div className="text-right">
                                <span className="block text-[9px] text-[#a8a499]">
                                  Loss Share
                                </span>
                                <span className="text-[#e5e1d7]">
                                  {b.negativeRoaShare}
                                </span>
                              </div>
                            </div>

                            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                              <motion.div
                                initial={
                                  prefersReduced
                                    ? { width: `${roaBarWidth}%` }
                                    : { width: "0%" }
                                }
                                animate={{ width: `${roaBarWidth}%` }}
                                transition={{
                                  duration: 0.55,
                                  delay: prefersReduced ? 0 : idx * 0.08,
                                  ease: SHOWCASE_EASE,
                                }}
                                className={cn(
                                  "h-full rounded-full",
                                  TONE_BAR[b.tone]
                                )}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Animated SVG Trajectory (Table 4.2 Milestones) */}
                  <div className="border border-white/10 bg-[#151513] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.1em] text-[#b8a581] uppercase">
                        Table 4.2 · 2016–2025 median NPL and ROA (%)
                      </span>
                      <div className="flex items-center gap-3 font-mono-tech text-[10px]">
                        <span className="inline-flex items-center gap-1 text-[#9ED1B0]">
                          <span className="h-2 w-2 rounded-full bg-[#4A7C5E]" />
                          Median ROA
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#F2AE96]">
                          <span className="h-2 w-2 rounded-full bg-[#D97757]" />
                          Median NPL
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 w-full">
                      <svg
                        viewBox={`0 0 ${CHART_W} ${CHART_H}`}
                        className="h-auto w-full overflow-visible"
                        role="img"
                        aria-label="Chart showing Median NPL jumping to 11.40% in 2024 while Median ROA dropped to 0.38%"
                      >
                        {/* Horizontal Reference Grid Lines */}
                        {[0.25, 0.5, 0.75].map((frac) => {
                          const y =
                            PAD_T + frac * (CHART_H - PAD_T - PAD_B);
                          return (
                            <line
                              key={frac}
                              x1={PAD_L}
                              x2={CHART_W - PAD_R}
                              y1={y}
                              y2={y}
                              stroke="rgba(255,255,255,0.08)"
                              strokeDasharray="3 4"
                            />
                          );
                        })}

                        {/* 2024–2025 Stress Regime Highlight Band */}
                        {CHART_POINTS[2] && CHART_POINTS[3] ? (
                          <rect
                            x={CHART_POINTS[2].x - 18}
                            y={PAD_T - 4}
                            width={
                              CHART_POINTS[3].x - CHART_POINTS[2].x + 36
                            }
                            height={CHART_H - PAD_T - PAD_B + 8}
                            rx={4}
                            fill="rgba(217, 119, 87, 0.08)"
                            stroke="rgba(217, 119, 87, 0.22)"
                            strokeDasharray="2 3"
                          />
                        ) : null}

                        {/* Vertical Hover Guide Line for Selected Milestone */}
                        {activeYearPoint ? (
                          <line
                            x1={activeYearPoint.x}
                            x2={activeYearPoint.x}
                            y1={PAD_T - 4}
                            y2={CHART_H - PAD_B + 4}
                            stroke="rgba(184, 165, 129, 0.32)"
                            strokeWidth={1}
                            strokeDasharray="2 2"
                          />
                        ) : null}

                        {/* Animated Median NPL Path */}
                        <motion.path
                          d={NPL_PATH}
                          fill="none"
                          stroke="#D97757"
                          strokeWidth={2.5}
                          strokeLinecap="round"
                          initial={
                            prefersReduced
                              ? { pathLength: 1 }
                              : { pathLength: 0 }
                          }
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.9, ease: SHOWCASE_EASE }}
                        />

                        {/* Animated Median ROA Path */}
                        <motion.path
                          d={ROA_PATH}
                          fill="none"
                          stroke="#4A7C5E"
                          strokeWidth={2.5}
                          strokeLinecap="round"
                          initial={
                            prefersReduced
                              ? { pathLength: 1 }
                              : { pathLength: 0 }
                          }
                          animate={{ pathLength: 1 }}
                          transition={{
                            duration: 0.9,
                            delay: 0.12,
                            ease: SHOWCASE_EASE,
                          }}
                        />

                        {/* Interactive Milestone Nodes + Transparent Hover Hit Zones */}
                        {CHART_POINTS.map((pt) => {
                          const isSelected = pt.year === selectedYear;
                          const hitWidth =
                            (CHART_W - PAD_L - PAD_R) /
                            Math.max(1, CHART_POINTS.length - 1);
                          const hitX = Math.max(0, pt.x - hitWidth / 2);

                          return (
                            <g key={pt.year}>
                              {/* Active Pulse Ring on NPL & ROA Nodes */}
                              {isSelected && !prefersReduced ? (
                                <>
                                  <motion.circle
                                    cx={pt.x}
                                    cy={pt.yNpl}
                                    r={9}
                                    fill="none"
                                    stroke="#D97757"
                                    strokeWidth={1}
                                    initial={{ opacity: 0.6, scale: 0.7 }}
                                    animate={{ opacity: 0, scale: 1.45 }}
                                    transition={{
                                      duration: 1.4,
                                      repeat: Infinity,
                                      ease: "easeOut",
                                    }}
                                  />
                                  <motion.circle
                                    cx={pt.x}
                                    cy={pt.yRoa}
                                    r={9}
                                    fill="none"
                                    stroke="#79B48F"
                                    strokeWidth={1}
                                    initial={{ opacity: 0.6, scale: 0.7 }}
                                    animate={{ opacity: 0, scale: 1.45 }}
                                    transition={{
                                      duration: 1.4,
                                      repeat: Infinity,
                                      ease: "easeOut",
                                    }}
                                  />
                                </>
                              ) : null}

                              {/* NPL Node */}
                              <circle
                                cx={pt.x}
                                cy={pt.yNpl}
                                r={isSelected ? 5.5 : 4}
                                fill="#151513"
                                stroke="#D97757"
                                strokeWidth={isSelected ? 2.5 : 2}
                              />
                              <text
                                x={pt.x}
                                y={pt.yNpl - 9}
                                textAnchor="middle"
                                className="fill-[#F2AE96] font-mono-tech text-[9.5px] font-medium"
                              >
                                {pt.medianNpl.toFixed(2)}%
                              </text>

                              {/* ROA Node */}
                              <circle
                                cx={pt.x}
                                cy={pt.yRoa}
                                r={isSelected ? 5.5 : 4}
                                fill="#151513"
                                stroke="#79B48F"
                                strokeWidth={isSelected ? 2.5 : 2}
                              />
                              <text
                                x={pt.x}
                                y={pt.yRoa + 15}
                                textAnchor="middle"
                                className="fill-[#9ED1B0] font-mono-tech text-[9.5px] font-medium"
                              >
                                {pt.medianRoa.toFixed(2)}%
                              </text>

                              {/* Year Axis Label */}
                              <text
                                x={pt.x}
                                y={CHART_H - 8}
                                textAnchor="middle"
                                className={
                                  isSelected
                                    ? "fill-white font-mono-tech text-[10.5px] font-semibold"
                                    : "fill-[#a8a499] font-mono-tech text-[10px]"
                                }
                              >
                                {pt.year}
                              </text>

                              {/* Transparent Hover / Click Column */}
                              <rect
                                x={hitX}
                                y={0}
                                width={Math.min(hitWidth, CHART_W - hitX)}
                                height={CHART_H}
                                fill="transparent"
                                className="cursor-pointer"
                                onMouseEnter={() => setSelectedYear(pt.year)}
                                onClick={() => setSelectedYear(pt.year)}
                              />
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    {/* Interactive Year Milestone Selector Buttons + Blur-Fade Note */}
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {CHART_POINTS.map((pt) => {
                          const active = pt.year === selectedYear;
                          return (
                            <button
                              key={pt.year}
                              type="button"
                              onMouseEnter={() => setSelectedYear(pt.year)}
                              onFocus={() => setSelectedYear(pt.year)}
                              onClick={() => setSelectedYear(pt.year)}
                              className={cn(
                                "font-mono-tech rounded-full border px-2.5 py-1 text-[10px] transition-all duration-200",
                                active
                                  ? "border-[#b8a581] bg-[#b8a581]/20 text-white"
                                  : "border-white/12 bg-white/[0.03] text-[#a8a499] hover:border-white/30 hover:text-white"
                              )}
                            >
                              {pt.year}
                            </button>
                          );
                        })}
                      </div>

                      {activeYearPoint ? (
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={activeYearPoint.year}
                            initial={
                              prefersReduced
                                ? undefined
                                : { opacity: 0, y: 4, filter: "blur(3px)" }
                            }
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            exit={
                              prefersReduced
                                ? undefined
                                : { opacity: 0, y: -4, filter: "blur(3px)" }
                            }
                            transition={{ duration: 0.14, ease: SHOWCASE_EASE }}
                            className="font-mono-tech text-[10.5px] text-[#ded9ce]"
                          >
                            {activeYearPoint.year}: {activeYearPoint.note}
                          </motion.span>
                        </AnimatePresence>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
