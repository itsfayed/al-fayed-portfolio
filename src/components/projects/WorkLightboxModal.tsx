"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import type { CreativeWork } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface WorkLightboxModalProps {
  work: CreativeWork | null;
  onClose: () => void;
}

export function WorkLightboxModal({ work, onClose }: WorkLightboxModalProps) {
  useEffect(() => {
    if (!work) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [work, onClose]);

  if (!work) return null;

  const isVertical = work.orientation === "vertical";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-6"
    >
      <div className="relative max-h-[92vh] w-full max-w-[1060px] overflow-y-auto border border-white/20 bg-[#121212] text-white">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case preview"
          className="sticky top-4 float-right z-20 mt-4 mr-4 flex h-9 w-9 items-center justify-center border border-white/25 bg-[#222222] text-white transition-colors hover:border-[#d9a441] hover:bg-[#d9a441] hover:text-[#121212]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <div
          className={cn(
            "grid gap-8 p-6 sm:p-8",
            isVertical
              ? "lg:grid-cols-[0.85fr_1.15fr]"
              : "lg:grid-cols-[1.35fr_0.85fr]"
          )}
        >
          <div className="flex items-center justify-center border border-white/10 bg-[#080808]">
            {work.mediaType === "video" && work.videoSrc ? (
              <video
                src={work.videoSrc}
                poster={work.thumbSrc}
                controls
                autoPlay
                playsInline
                className="max-h-[75vh] w-full object-contain"
              />
            ) : (
              <Image
                src={work.imageSrc ?? work.thumbSrc}
                alt={work.title}
                width={work.width}
                height={work.height}
                className="max-h-[75vh] w-full object-contain"
              />
            )}
          </div>

          <div>
            <span className="font-mono-tech block text-[11px] font-semibold tracking-[0.08em] text-[#d9a441] uppercase">
              {work.client} · {work.categoryLabel}
            </span>
            <h2
              id="lightbox-title"
              className="font-display mt-1.5 mb-3 text-[34px] leading-[1.06] font-semibold text-white"
            >
              {work.title}
            </h2>
            <p className="mb-5 text-sm leading-relaxed text-[#b5b5b5]">
              {work.summary}
            </p>

            <div className="space-y-2.5">
              <div className="border-l-2 border-[#d9a441] bg-[#222222] px-4 py-3.5">
                <h3 className="font-mono-tech mb-1 text-[10px] tracking-[0.08em] text-[#d9a441] uppercase">
                  Objective
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[#d4d4d4]">
                  {work.brief.objective}
                </p>
              </div>
              <div className="border-l-2 border-[#d9a441] bg-[#222222] px-4 py-3.5">
                <h3 className="font-mono-tech mb-1 text-[10px] tracking-[0.08em] text-[#d9a441] uppercase">
                  Strategic Thinking &amp; Contribution
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[#d4d4d4]">
                  {work.brief.strategicThinking} {work.brief.contribution}
                </p>
              </div>
              <div className="border-l-2 border-[#d9a441] bg-[#222222] px-4 py-3.5">
                <h3 className="font-mono-tech mb-1 text-[10px] tracking-[0.08em] text-[#d9a441] uppercase">
                  Deliverables &amp; Outcome
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[#d4d4d4]">
                  {work.brief.deliverables} — {work.brief.outcome}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href={`/work/${work.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-2 border border-[#d9a441] bg-[#d9a441] px-4 py-2.5 text-xs font-semibold text-[#121212] transition-colors hover:bg-[#e4b457]"
              >
                <span>Open Full Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
