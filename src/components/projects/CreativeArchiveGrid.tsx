"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import type { CreativeCategory, CreativeWork } from "@/types/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

type FilterValue = "all" | CreativeCategory;

interface CreativeArchiveGridProps {
  works: CreativeWork[];
  onSelectWork: (work: CreativeWork) => void;
}

const FILTERS: Array<{ id: FilterValue; label: string }> = [
  { id: "all", label: "All Works" },
  { id: "shifts", label: "SHIFTS+ Launch" },
  { id: "films", label: "Commercials & Essays" },
  { id: "reels", label: "9:16 Reels" },
  { id: "posters", label: "Ad Posters" },
];

function ArchiveCard({
  work,
  onSelect,
}: {
  work: CreativeWork;
  onSelect: (w: CreativeWork) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [previewActive, setPreviewActive] = useState(false);

  const handleMouseEnter = () => {
    if (work.mediaType !== "video" || !videoRef.current) return;
    setPreviewActive(true);
    videoRef.current.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    if (work.mediaType !== "video" || !videoRef.current) return;
    setPreviewActive(false);
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  };

  return (
    <article
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group col-span-12 flex flex-col border border-white/10 bg-[#1a1a1a] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d9a441] sm:col-span-6",
        work.cardLayout === "wide" ? "lg:col-span-6" : "lg:col-span-4"
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(work)}
        className="block w-full cursor-pointer text-left"
      >
        <div
          className={cn(
            "relative w-full overflow-hidden bg-[#0a0a0a]",
            work.cardLayout === "tall" ? "aspect-[4/4.6]" : "aspect-[16/10]"
          )}
        >
          <div className="pointer-events-none absolute top-2.5 right-2.5 left-2.5 z-10 flex justify-between">
            <span className="font-mono-tech border border-white/10 bg-[#141414]/88 px-2 py-0.5 text-[10.5px] text-white">
              {work.categoryLabel}
            </span>
            <span className="font-mono-tech border border-white/10 bg-[#141414]/88 px-2 py-0.5 text-[10.5px] text-white">
              {work.durationLabel}
            </span>
          </div>

          <Image
            src={work.thumbSrc}
            alt={work.title}
            width={work.width}
            height={work.height}
            sizes={
              work.cardLayout === "wide"
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
            className="h-full w-full object-cover transition-transform duration-400 group-hover:scale-[1.04]"
          />

          {work.mediaType === "video" && work.videoSrc ? (
            <video
              ref={videoRef}
              src={work.videoSrc}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-250",
                previewActive ? "opacity-100" : "opacity-0"
              )}
            />
          ) : null}

          <span className="absolute right-2.5 bottom-2.5 z-10 flex h-9 w-9 items-center justify-center bg-[#d9a441] text-[#121212] transition-transform group-hover:scale-105">
            {work.mediaType === "video" ? (
              <Play className="h-3.5 w-3.5 fill-current" />
            ) : (
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            )}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-2.5 px-4 py-3.5">
          <div>
            <h3 className="font-display text-[21px] leading-[1.14] font-semibold text-white">
              {work.title}
            </h3>
            <div className="mt-0.5 text-xs text-[#8a8a8a]">{work.client}</div>
          </div>
          <span className="font-display text-xl text-[#d9a441]">+</span>
        </div>
      </button>

      <div className="mt-auto flex items-center justify-between border-t border-white/5 px-4 py-2">
        <span className="font-mono-tech text-[10.5px] text-[#787878]">
          {work.tags[0]}
        </span>
        <Link
          href={`/work/${work.slug}`}
          className="font-mono-tech text-[11px] text-[#9f9f9f] transition-colors hover:text-[#d9a441]"
        >
          Case Brief →
        </Link>
      </div>
    </article>
  );
}

export function CreativeArchiveGrid({
  works,
  onSelectWork,
}: CreativeArchiveGridProps) {
  const [filter, setFilter] = useState<FilterValue>("all");

  const counts = useMemo(() => {
    const map: Record<FilterValue, number> = {
      all: works.length,
      shifts: 0,
      films: 0,
      reels: 0,
      posters: 0,
    };
    for (const item of works) {
      map[item.category] += 1;
    }
    return map;
  }, [works]);

  const filtered = useMemo(
    () => (filter === "all" ? works : works.filter((w) => w.category === filter)),
    [filter, works]
  );

  return (
    <section
      id="archive"
      className="border-b border-white/10 px-5 py-16 sm:px-14 sm:py-22"
    >
      <SectionHeader
        eyebrow="Creative Archive"
        title={
          <>
            Selected <span className="text-[#d9a441]">Works</span>
          </>
        }
        note="Hover videos to preview. Select any card for full audio playback or open its editorial case brief."
      />

      <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="Filter creative works">
        {FILTERS.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                "border px-4 py-2 text-[13px] font-medium transition-colors",
                isActive
                  ? "border-[#d9a441] bg-[#d9a441] font-semibold text-[#121212]"
                  : "border-transparent bg-[#222222] text-[#b5b5b5] hover:border-white/25 hover:text-white"
              )}
            >
              {tab.label} ({counts[tab.id]})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-12 gap-4">
        {filtered.map((work) => (
          <ArchiveCard key={work.slug} work={work} onSelect={onSelectWork} />
        ))}
      </div>
    </section>
  );
}
