"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { FileText } from "lucide-react";
import type { PracticeTrack } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface PracticeDockProps {
  activeTrack: PracticeTrack;
  onSelectTrack: (track: PracticeTrack) => void;
}

const TRACK_OPTIONS: Array<{ id: PracticeTrack; label: string }> = [
  { id: "marketing", label: "01 · Marketing & Creatives" },
  { id: "finance-fintech", label: "02 · Finance & Fintech" },
];

export function PracticeDock({ activeTrack, onSelectTrack }: PracticeDockProps) {
  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-[#121212]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-9">
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-[0.06em] text-white uppercase no-underline"
        >
          AL <span className="text-[#d9a441]">FAYED</span>
        </Link>

        <div
          role="tablist"
          aria-label="Portfolio Practice Switcher"
          className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#222222] p-1"
        >
          {TRACK_OPTIONS.map((option) => {
            const isActive = activeTrack === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTrack(option.id)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-[13px]",
                  isActive
                    ? "text-[#121212]"
                    : "text-[#a8a8a8] hover:text-white"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activePracticePill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className={cn(
                      "absolute inset-0 rounded-full",
                      option.id === "marketing" ? "bg-[#d9a441]" : "bg-white"
                    )}
                  />
                )}
                <span className="relative z-10">{option.label}</span>
              </button>
            );
          })}
        </div>

        <Link
          href={`/cv?track=${activeTrack}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
        >
          <FileText className="h-3.5 w-3.5" strokeWidth={1.6} />
          <span>View / Print CV</span>
        </Link>
      </div>
    </header>
  );
}
