"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import type { UnifiedCaseItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface WorkPreviewModalProps {
  entry: UnifiedCaseItem | null;
  onClose: () => void;
}

export function WorkPreviewModal({ entry, onClose }: WorkPreviewModalProps) {
  useEffect(() => {
    if (!entry) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [entry, onClose]);

  if (!entry) return null;

  const isCreative = entry.kind === "creative";
  const isVideo = isCreative && entry.item.mediaType === "video";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#151513]/75 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[960px] overflow-y-auto border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] shadow-2xl"
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--canvas)] px-5 py-3.5 sm:px-7">
          <span className="font-mono-tech text-[10.5px] font-medium tracking-[0.1em] text-[var(--ochre)] uppercase">
            {isCreative
              ? `${entry.item.client} · ${entry.item.categoryLabel}`
              : `${entry.item.indexLabel} · ${entry.item.organization}`}
          </span>

          <div className="flex items-center gap-3">
            <Link
              href={`/work/${entry.item.slug}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              <span>{isCreative ? "Dedicated Page" : "Full project page"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <h2
            id="work-modal-title"
            className="font-serif-display text-3xl leading-tight font-semibold text-[var(--ink)] sm:text-4xl"
          >
            {entry.item.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {entry.item.summary}
          </p>

          {/* Media Stage for Creative Works */}
          {isCreative ? (
            <div className="mt-6 border border-[var(--border)] bg-[var(--obsidian)] p-2 sm:p-3">
              {isVideo && entry.item.videoSrc ? (
                <video
                  src={entry.item.videoSrc}
                  poster={entry.item.thumbSrc}
                  controls
                  autoPlay
                  playsInline
                  className={cn(
                    "mx-auto max-h-[62vh] w-full object-contain",
                    entry.item.orientation === "vertical" && "max-w-[380px]"
                  )}
                />
              ) : (
                <Image
                  src={entry.item.imageSrc ?? entry.item.thumbSrc}
                  alt={entry.item.title}
                  width={entry.item.width}
                  height={entry.item.height}
                  className="mx-auto max-h-[64vh] w-auto object-contain"
                />
              )}
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {/* Metrics Strip for Finance Mandate */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {entry.item.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="border border-[var(--border)] bg-[var(--canvas)] p-4"
                  >
                    <span className="font-mono-tech block text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      {m.label}
                    </span>
                    <strong className="font-serif-display mt-1 block text-xl font-semibold text-[var(--accent)]">
                      {m.value}
                    </strong>
                  </div>
                ))}
              </div>

              {entry.item.externalLinks && entry.item.externalLinks.length > 0 ? (
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {entry.item.externalLinks.map((ext) => (
                    <a
                      key={ext.href}
                      href={ext.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--ivory-on-dark)] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>{ext.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              ) : entry.item.availabilityNote ? (
                <p className="border border-[var(--border)] bg-[var(--canvas)] px-4 py-2.5 text-xs text-[var(--ink-muted)]">
                  {entry.item.availabilityNote}
                </p>
              ) : null}

              {entry.item.workedOn && entry.item.workedOn.length > 0 ? (
                <div className="border border-[var(--border)] bg-[var(--canvas)] p-4">
                  <span className="font-mono-tech block text-[10px] font-semibold tracking-[0.08em] text-[var(--ochre)] uppercase">
                    Key work completed
                  </span>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {entry.item.workedOn.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {entry.item.tags && entry.item.tags.length > 0 ? (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="font-mono-tech mr-1 text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                    Tools &amp; methods:
                  </span>
                  {entry.item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech bg-[var(--canvas)] px-2.5 py-1 text-[10.5px] text-[var(--ink-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          )}

          {/* Case Brief Breakdown */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border border-[var(--border)] bg-[var(--canvas)] p-5">
              <h3 className="font-mono-tech mb-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-[var(--ochre)] uppercase">
                {isCreative ? "Objective" : "Background & objective"}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {entry.item.brief.objective}
              </p>
            </div>

            <div className="border border-[var(--border)] bg-[var(--canvas)] p-5">
              <h3 className="font-mono-tech mb-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-[var(--ochre)] uppercase">
                {isCreative ? "Strategic Thinking" : "Approach"}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {entry.item.brief.strategicThinking}
              </p>
            </div>

            <div className="border border-[var(--border)] bg-[var(--canvas)] p-5">
              <h3 className="font-mono-tech mb-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-[var(--ochre)] uppercase">
                {isCreative ? "Role & Contribution" : "What I worked on"}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {entry.item.brief.contribution}
              </p>
            </div>

            <div className="border border-[var(--accent)] bg-[var(--accent)] p-5 text-[var(--ivory-on-dark)]">
              <h3 className="font-mono-tech mb-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-[#cfe0d5] uppercase">
                {isCreative ? "Deliverables & Outcome" : "Outcome & deliverables"}
              </h3>
              <p className="text-sm leading-relaxed text-white">
                {entry.item.brief.deliverables}
              </p>
              <p className="mt-2 text-xs text-[#dce6df]">
                {entry.item.brief.outcome}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
