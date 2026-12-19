"use client";

import type { MouseEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { FinanceMandate } from "@/types/portfolio";

interface FinanceMandateCardProps {
  mandate: FinanceMandate;
  orderNumber: string;
  onInspect: () => void;
}

const CARD_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const METRIC_STAGGER_DELAYS = ["0ms", "55ms", "110ms"] as const;

export function FinanceMandateCard({
  mandate,
  orderNumber,
  onInspect,
}: FinanceMandateCardProps) {
  const prefersReduced = useReducedMotion();

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 260, damping: 26 });
  const smoothY = useSpring(pointerY, { stiffness: 260, damping: 26 });
  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 24 });

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${smoothX}% ${smoothY}%, rgba(47, 69, 56, 0.095), rgba(142, 107, 62, 0.05) 42%, transparent 74%)`;

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    pointerX.set(px);
    pointerY.set(py);

    // Subtle ±2.2deg tilt centered on card
    const normX = (px - 50) / 50;
    const normY = (py - 50) / 50;
    rawRotateX.set(normY * -2.2);
    rawRotateY.set(normX * 2.2);
  }

  function handleMouseLeave() {
    pointerX.set(50);
    pointerY.set(50);
    rawRotateX.set(0);
    rawRotateY.set(0);
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.34, ease: CARD_EASE }}
      whileHover={prefersReduced ? undefined : { y: -6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReduced
          ? undefined
          : {
              transformPerspective: 1000,
              rotateX,
              rotateY,
            }
      }
      className="group relative flex flex-col justify-between overflow-hidden border border-[var(--border)] bg-[var(--surface)] p-6 transition-[border-color,box-shadow] duration-300 focus-within:border-[var(--accent)] hover:border-[var(--accent)] hover:shadow-[0_20px_44px_-16px_rgba(21,21,19,0.16)] sm:p-7"
    >
      {/* Sweeping Forest-Accent Top Rule */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 ease-out group-focus-within:scale-x-100 group-hover:scale-x-100"
      />

      {/* Pointer-Tracking Editorial Spotlight */}
      {!prefersReduced ? (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      ) : null}

      {/* Rising Background Dossier Numeral Watermark */}
      <span
        aria-hidden="true"
        className="font-serif-display pointer-events-none absolute top-4 right-5 z-0 translate-y-2 text-[4.75rem] leading-none font-semibold text-[var(--accent)] opacity-[0.045] transition-all duration-500 ease-out select-none group-hover:translate-y-0 group-hover:opacity-[0.13] sm:text-[5.5rem]"
      >
        {orderNumber}
      </span>

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3 transition-colors duration-300 group-hover:border-[var(--accent)]/25">
          <span className="font-mono-tech text-[10.5px] font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
            {mandate.indexLabel}
          </span>
          <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)] transition-colors duration-300 group-hover:text-[var(--ink)]">
            {mandate.period}
          </span>
        </div>

        <h3 className="font-serif-display mt-4 text-2xl leading-snug font-semibold text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-[26px]">
          {mandate.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {mandate.summary}
        </p>

        {mandate.workedOn && mandate.workedOn.length > 0 ? (
          <div className="mt-4">
            <span className="font-mono-tech block text-[9.5px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase">
              What I worked on
            </span>
            <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {mandate.workedOn.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ochre)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Staggered Metric Cells on Card Hover */}
        <dl className="mt-5 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-4 sm:grid-cols-3">
          {mandate.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              style={{
                transitionDelay:
                  METRIC_STAGGER_DELAYS[idx] ?? "110ms",
              }}
              className="border border-transparent bg-[var(--canvas)] px-3 py-2 transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:border-[var(--accent)]/30 group-hover:bg-[var(--surface)]"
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

      <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border)] pt-4">
        <div className="flex flex-wrap gap-2">
          {mandate.externalLinks && mandate.externalLinks.length > 0 ? (
            mandate.externalLinks.map((ext) => (
              <a
                key={ext.href}
                href={ext.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--canvas)] px-3 py-1.5 text-[11px] font-semibold text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--ivory-on-dark)]"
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
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
        >
          <span>Project details</span>
          <span
            aria-hidden="true"
            className="relative inline-flex h-3.5 w-3.5 items-center justify-center overflow-hidden"
          >
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-3.5 group-hover:-translate-y-3.5" />
            <ArrowUpRight className="absolute h-3.5 w-3.5 -translate-x-3.5 translate-y-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
          </span>
        </button>
      </div>
    </motion.article>
  );
}
