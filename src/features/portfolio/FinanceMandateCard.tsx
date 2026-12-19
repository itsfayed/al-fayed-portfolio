"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { FinanceMandate } from "@/types/portfolio";

interface FinanceMandateCardProps {
  mandate: FinanceMandate;
  orderNumber: string;
  onInspect: () => void;
}

const CARD_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ProjectVisualPlate({ slug }: { slug: string }) {
  switch (slug) {
    case "goldkinen-private-equity":
      return (
        <div className="relative flex h-[136px] flex-col justify-between overflow-hidden bg-[var(--obsidian)] p-4 text-[var(--ivory-on-dark)]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] tracking-[0.08em] text-[#b8a581] uppercase">
              PE valuation case
            </span>
            <span className="rounded-full bg-[#2f4538] px-2.5 py-0.5 font-mono-tech text-[9.5px] font-medium text-[#b9dec5]">
              Invest, w/ conditions
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-3">
            <div>
              <span className="font-mono-tech block text-[9.5px] text-[#a8a499] uppercase">
                Base MOIC
              </span>
              <span className="font-serif-display text-2xl font-semibold text-white">
                3.88x
              </span>
            </div>
            <div>
              <span className="font-mono-tech block text-[9.5px] text-[#a8a499] uppercase">
                Modelled IRR
              </span>
              <span className="font-serif-display text-2xl font-semibold text-[#9ed1b0]">
                40.3%
              </span>
            </div>
          </div>
        </div>
      );

    case "dse-bank-nbfi-screening":
      return (
        <div className="relative flex h-[136px] flex-col justify-between overflow-hidden bg-[#e7eee9] p-4 text-[var(--ink)]">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
              30-firm screen
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
              DSE · Amarstock
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: "15", lbl: "Banks" },
              { val: "15", lbl: "NBFIs" },
              { val: "3", lbl: "Turnaround" },
            ].map((item) => (
              <div
                key={item.lbl}
                className="rounded-xl bg-[var(--surface)]/90 px-2.5 py-2 text-center shadow-2xs"
              >
                <span className="font-serif-display block text-xl leading-none font-semibold text-[var(--accent)]">
                  {item.val}
                </span>
                <span className="font-mono-tech mt-1 block text-[9px] text-[var(--ink-muted)] uppercase">
                  {item.lbl}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "edtech-financial-model":
      return (
        <div className="relative flex h-[136px] flex-col justify-between overflow-hidden bg-[#ece6da] p-4 text-[var(--ink)]">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] font-medium tracking-[0.08em] text-[var(--ochre)] uppercase">
              3–5 year scenarios
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
              Break-even model
            </span>
          </div>
          <div className="flex items-end gap-2.5 pt-2">
            {[
              { label: "Conservative", h: "h-8", color: "bg-[#b8a581]" },
              { label: "Normal", h: "h-12", color: "bg-[#5b7565]" },
              { label: "High-growth", h: "h-16", color: "bg-[var(--accent)]" },
            ].map((bar) => (
              <div key={bar.label} className="flex flex-1 flex-col items-center gap-1">
                <div className={`w-full rounded-t-lg ${bar.h} ${bar.color}`} />
                <span className="font-mono-tech text-[9px] text-[var(--ink-secondary)]">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "credit-assessment-sop":
      return (
        <div className="relative flex h-[136px] flex-col justify-between overflow-hidden bg-[#f1ede4] p-4 text-[var(--ink)]">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
              12-step credit SOP
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
              Global vs. BD
            </span>
          </div>
          <div className="relative flex items-center justify-between gap-1.5 pt-2">
            <span
              aria-hidden="true"
              className="absolute inset-x-4 top-1/2 h-[1px] bg-[var(--border-strong)]"
            />
            {["KYC", "Docs", "CIB", "Review"].map((stage, i) => (
              <div
                key={stage}
                className="relative z-10 flex flex-col items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2"
              >
                <span className="font-mono-tech text-[9px] font-semibold text-[var(--accent)]">
                  0{i + 1}
                </span>
                <span className="text-[10.5px] font-semibold text-[var(--ink)]">
                  {stage}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "transaction-ip-risk-reporting":
      return (
        <div className="relative flex h-[136px] flex-col justify-between overflow-hidden bg-[#1e2823] p-4 text-[var(--ivory-on-dark)]">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] tracking-[0.08em] text-[#9ed1b0] uppercase">
              Python IPv4 audit
            </span>
            <span className="font-mono-tech text-[9.5px] text-[#b9c4bc]">
              Data-quality check
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
            <div>
              <span className="font-serif-display block text-xl font-semibold text-white">
                600
              </span>
              <span className="font-mono-tech text-[9px] text-[#a6b2aa] uppercase">
                Records
              </span>
            </div>
            <div>
              <span className="font-serif-display block text-xl font-semibold text-[#e6b39e]">
                84
              </span>
              <span className="font-mono-tech text-[9px] text-[#a6b2aa] uppercase">
                Non-global
              </span>
            </div>
            <div>
              <span className="font-serif-display block text-xl font-semibold text-[#9ed1b0]">
                0
              </span>
              <span className="font-mono-tech text-[9px] text-[#a6b2aa] uppercase">
                Outliers
              </span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="relative flex h-[136px] flex-col justify-between overflow-hidden bg-[#e9e3d7] p-4 text-[var(--ink)]">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] font-medium tracking-[0.08em] text-[var(--ochre)] uppercase">
              Ops &amp; credit control
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
              Tool familiarity
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["Invoicing", "AR ageing", "Payroll", "Reconciliation", "Excel", "Xero", "QuickBooks"].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-2.5 py-1 text-[10px] font-medium text-[var(--ink-secondary)]"
                >
                  {chip}
                </span>
              )
            )}
          </div>
        </div>
      );
  }
}

export function FinanceMandateCard({
  mandate,
  orderNumber,
  onInspect,
}: FinanceMandateCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      layout
      initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.34, ease: CARD_EASE }}
      whileHover={prefersReduced ? undefined : { y: -5 }}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_6px_22px_-16px_rgba(21,21,19,0.16)] transition-all duration-300 hover:border-[var(--accent)]/45 hover:shadow-[0_20px_40px_-20px_rgba(47,69,56,0.22)]"
    >
      <div>
        {/* Clean Real-Data Visual Header Plate (Image 1 inspired) */}
        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.015]">
          <ProjectVisualPlate slug={mandate.slug} />
        </div>

        {/* Concise Scannable Content */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-mono-tech font-medium text-[var(--accent)]">
              {orderNumber} · {mandate.categoryLabel}
            </span>
            <span className="font-mono-tech text-[var(--ink-muted)]">
              {mandate.period}
            </span>
          </div>

          <h3 className="font-serif-display mt-2.5 text-[23px] leading-[1.18] font-semibold text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--accent)]">
            {mandate.title}
          </h3>

          <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
            {mandate.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {mandate.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="font-mono-tech rounded-full bg-[var(--canvas)] px-2.5 py-0.5 text-[10px] text-[var(--ink-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border)] bg-[var(--canvas)]/55 px-5 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          {mandate.externalLinks && mandate.externalLinks.length > 0 ? (
            mandate.externalLinks.slice(0, 1).map((ext) => (
              <a
                key={ext.href}
                href={ext.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-[11px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--ivory-on-dark)]"
              >
                <span>{ext.label}</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            ))
          ) : mandate.availabilityNote ? (
            <span className="text-[11px] text-[var(--ink-muted)]">
              {mandate.availabilityNote}
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={onInspect}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
        >
          <span>Details</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </motion.article>
  );
}
