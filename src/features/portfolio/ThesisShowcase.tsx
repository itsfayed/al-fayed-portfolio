"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink, FileText } from "lucide-react";
import {
  ECONOMETRIC_THESIS,
  THESIS_CRISIS_MILESTONES,
} from "@/data/finance-fintech";
import { THESIS_PDF_HREF } from "@/lib/constants";

interface ThesisShowcaseProps {
  onInspectBrief: () => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const RING_RADIUS = 44;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const R2_VALUE = 0.73;

const KEY_FACTORS = [
  {
    label: "Capital adequacy (CAR)",
    ratio: "27 / 32 models",
    pct: 84,
    note: "Most consistent (+)",
    barClass: "bg-[var(--accent)]",
  },
  {
    label: "Cost-to-income (COST)",
    ratio: "15 / 24 models",
    pct: 63,
    note: "Negative sign",
    barClass: "bg-[var(--ochre)]",
  },
  {
    label: "Bad loans (NPL)",
    ratio: "9 / 32 models",
    pct: 28,
    note: "Not sig. in baseline",
    barClass: "bg-[#b86147]",
  },
] as const;

const CHART_W = 380;
const CHART_H = 148;
const PAD_L = 28;
const PAD_R = 28;

// Separated vertical bands so NPL and ROA labels never overlap
const NPL_TOP = 24;
const NPL_BOTTOM = 68;
const ROA_TOP = 84;
const ROA_BOTTOM = 118;

const TREND_POINTS = THESIS_CRISIS_MILESTONES.map((m, i) => {
  const x =
    PAD_L +
    (i / Math.max(1, THESIS_CRISIS_MILESTONES.length - 1)) *
      (CHART_W - PAD_L - PAD_R);
  const yNpl = NPL_BOTTOM - (m.medianNpl / 13) * (NPL_BOTTOM - NPL_TOP);
  const yRoa = ROA_BOTTOM - (m.medianRoa / 1.0) * (ROA_BOTTOM - ROA_TOP);
  return { ...m, x, yNpl, yRoa };
});

const NPL_PATH = TREND_POINTS.map(
  (p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.yNpl.toFixed(1)}`
).join(" ");

const ROA_PATH = TREND_POINTS.map(
  (p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.yRoa.toFixed(1)}`
).join(" ");

export function ThesisShowcase({ onInspectBrief }: ThesisShowcaseProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.02fr_0.98fr]">
      {/* Left Bento Card: Concise 2-Sentence Thesis Overview */}
      <motion.div
        initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.48, ease: EASE }}
        className="flex flex-col justify-between rounded-3xl bg-[var(--obsidian)] p-7 text-[var(--ivory-on-dark)] shadow-[0_20px_48px_-24px_rgba(20,20,18,0.45)] sm:p-9"
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono-tech text-[10.5px] font-medium tracking-[0.08em] text-[#d4c3a3] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#79b48f]" />
            Undergraduate thesis · UIU · 2026
          </span>

          <h3 className="font-serif-display mt-4 text-3xl leading-[1.12] font-normal text-white sm:text-[38px]">
            Determinants of Bank Profitability in Bangladesh
          </h3>

          <p className="mt-4 max-w-[50ch] text-sm leading-[1.7] text-[#cfc9bd] sm:text-[15px]">
            {ECONOMETRIC_THESIS.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {["15 DSE banks", "142 bank-years", "Python fixed effects", "9,999 bootstrap"].map(
              (chip) => (
                <span
                  key={chip}
                  className="font-mono-tech rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[10.5px] text-[#ded9ce]"
                >
                  {chip}
                </span>
              )
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/12 pt-6">
          <a
            href={THESIS_PDF_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ivory-on-dark)] px-5 py-2.5 text-xs font-semibold text-[var(--obsidian)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Read full thesis PDF (75p)</span>
            <ExternalLink className="h-3 w-3 opacity-70" />
          </a>

          <button
            type="button"
            onClick={onInspectBrief}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#d4c3a3] hover:bg-white/[0.06]"
          >
            <span>Quick details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </motion.div>

      {/* Right Column: Two Simple, Easy-to-Read Animated Visual Cards */}
      <div className="grid grid-cols-1 gap-5">
        {/* Visual Card 1: Animated Within R² Ring + 3-Factor Consistency Bars */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48, delay: 0.08, ease: EASE }}
          className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:grid-cols-[0.42fr_0.58fr] sm:p-7"
        >
          {/* Circular Within R² Metric Ring (Image 1 inspired) */}
          <div className="flex flex-col items-center justify-center text-center sm:border-r sm:border-[var(--border)] sm:pr-5">
            <div className="relative flex h-28 w-28 items-center justify-center">
              <svg
                viewBox="0 0 108 108"
                className="h-full w-full -rotate-90"
                role="img"
                aria-label="Within R-squared 0.73 in baseline fixed-effects model"
              >
                <circle
                  cx="54"
                  cy="54"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="var(--surface-muted)"
                  strokeWidth="8"
                />
                <motion.circle
                  cx="54"
                  cy="54"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  initial={
                    prefersReduced
                      ? { strokeDashoffset: RING_CIRCUMFERENCE * (1 - R2_VALUE) }
                      : { strokeDashoffset: RING_CIRCUMFERENCE }
                  }
                  whileInView={{
                    strokeDashoffset: RING_CIRCUMFERENCE * (1 - R2_VALUE),
                  }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 1, ease: EASE }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-serif-display text-3xl font-semibold text-[var(--ink)]">
                  0.73
                </span>
                <span className="font-mono-tech text-[9.5px] text-[var(--ink-muted)] uppercase">
                  Within R²
                </span>
              </div>
            </div>
            <span className="mt-2 text-xs font-medium text-[var(--ink-secondary)]">
              32 model specifications
            </span>
          </div>

          {/* 3 Simple Animated Factor Consistency Bars */}
          <div className="space-y-3.5">
            <span className="font-mono-tech block text-[10px] font-medium tracking-[0.1em] text-[var(--ink-muted)] uppercase">
              Consistency across tested models
            </span>

            {KEY_FACTORS.map((item, idx) => (
              <div key={item.label}>
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-semibold text-[var(--ink)]">
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--ink-secondary)]">
                    {item.ratio}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                  <motion.div
                    initial={prefersReduced ? { width: `${item.pct}%` } : { width: "0%" }}
                    whileInView={{ width: `${item.pct}%` }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.75,
                      delay: prefersReduced ? 0 : idx * 0.08,
                      ease: EASE,
                    }}
                    className={`h-full rounded-full ${item.barClass}`}
                  />
                </div>
                <span className="mt-0.5 block text-[11px] text-[var(--ink-muted)]">
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Visual Card 2: Simple Animated 2016–2025 Median Trend Line */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48, delay: 0.14, ease: EASE }}
          className="rounded-3xl border border-[var(--border)] bg-[#e7eee9]/70 p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[10.5px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
              2016–2025 panel median trend
            </span>
            <div className="flex items-center gap-3.5 font-mono-tech text-[10.5px]">
              <span className="inline-flex items-center gap-1.5 text-[#9e4c34]">
                <span className="h-2 w-2 rounded-full bg-[#b86147]" />
                Median NPL
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                Median ROA
              </span>
            </div>
          </div>

          <svg
            viewBox={`0 0 ${CHART_W} ${CHART_H}`}
            className="mt-2 h-auto w-full overflow-visible"
            role="img"
            aria-label="Median NPL rose from 5.17% in 2016 to 11.40% in 2024 while median ROA moved from 0.85% to 0.38%"
          >
            <line
              x1={PAD_L - 8}
              x2={CHART_W - PAD_R + 8}
              y1={76}
              y2={76}
              stroke="rgba(21,21,19,0.12)"
              strokeDasharray="3 4"
            />

            <motion.path
              d={NPL_PATH}
              fill="none"
              stroke="#b86147"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: EASE }}
            />

            <motion.path
              d={ROA_PATH}
              fill="none"
              stroke="#2f4538"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
            />

            {TREND_POINTS.map((pt) => (
              <g key={pt.year}>
                <circle
                  cx={pt.x}
                  cy={pt.yNpl}
                  r="4"
                  fill="#fbf9f5"
                  stroke="#b86147"
                  strokeWidth="2"
                />
                <text
                  x={pt.x}
                  y={pt.yNpl - 9}
                  textAnchor="middle"
                  className="fill-[#9e4c34] font-mono-tech text-[9.5px] font-medium"
                >
                  {pt.medianNpl.toFixed(1)}%
                </text>

                <circle
                  cx={pt.x}
                  cy={pt.yRoa}
                  r="4"
                  fill="#fbf9f5"
                  stroke="#2f4538"
                  strokeWidth="2"
                />
                <text
                  x={pt.x}
                  y={pt.yRoa + 14}
                  textAnchor="middle"
                  className="fill-[#2f4538] font-mono-tech text-[9.5px] font-medium"
                >
                  {pt.medianRoa.toFixed(2)}%
                </text>

                <text
                  x={pt.x}
                  y={CHART_H - 2}
                  textAnchor="middle"
                  className="fill-[#4a4842] font-mono-tech text-[10px] font-medium"
                >
                  {pt.year}
                </text>
              </g>
            ))}
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
