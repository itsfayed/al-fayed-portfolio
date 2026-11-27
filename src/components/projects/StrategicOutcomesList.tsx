"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CreativeWork, StrategicOutcomeRow } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface StrategicOutcomesListProps {
  rows: StrategicOutcomeRow[];
  works: CreativeWork[];
  onPreviewWork: (work: CreativeWork) => void;
}

export function StrategicOutcomesList({
  rows,
  works,
  onPreviewWork,
}: StrategicOutcomesListProps) {
  const [activeSlug, setActiveSlug] = useState<string>(
    rows[0]?.workSlug ?? ""
  );

  return (
    <section
      id="mkt-outcomes"
      className="border-b border-white/10 pt-14 sm:pt-16"
    >
      <div className="overflow-hidden px-5 sm:px-14">
        <h2 className="cropped-outcomes-heading">Strategic Outcomes</h2>
      </div>

      <div className="border-t border-white/10 bg-[#191919]">
        {rows.map((row) => {
          const isActive = activeSlug === row.workSlug;
          const work = works.find((w) => w.slug === row.workSlug);

          return (
            <div
              key={row.workSlug}
              onMouseEnter={() => setActiveSlug(row.workSlug)}
              onFocus={() => setActiveSlug(row.workSlug)}
              className={cn(
                "grid grid-cols-[54px_1fr_auto] items-center gap-4 border-b border-white/10 px-5 py-6 transition-colors duration-200 sm:px-14 lg:grid-cols-[70px_1.1fr_1.15fr_auto] lg:gap-6",
                isActive ? "bg-[#d9a441] text-[#121212]" : "text-white"
              )}
            >
              <span
                className={cn(
                  "font-mono-tech text-xs",
                  isActive ? "text-[#121212]" : "text-[#d9a441]"
                )}
              >
                {row.index}
              </span>

              <div>
                <h3
                  className={cn(
                    "font-display text-[26px] leading-[1.04] font-semibold sm:text-[36px]",
                    isActive ? "text-[#121212]" : "text-white"
                  )}
                >
                  {row.title}
                </h3>
                <p
                  className={cn(
                    "mt-0.5 text-[13px]",
                    isActive ? "text-[#121212]/78" : "text-[#8a8a8a]"
                  )}
                >
                  {row.subtitle}
                </p>
              </div>

              <div
                className={cn(
                  "hidden overflow-hidden transition-all duration-300 lg:block",
                  isActive ? "h-[124px] opacity-100" : "h-0 opacity-0"
                )}
              >
                <Image
                  src={row.previewSrc}
                  alt={row.title}
                  width={280}
                  height={124}
                  className="h-[124px] w-[280px] border border-black/20 object-cover"
                />
              </div>

              <div className="flex items-center gap-2">
                {work && (
                  <button
                    type="button"
                    onClick={() => onPreviewWork(work)}
                    className={cn(
                      "hidden border px-3 py-2 text-xs font-medium transition-colors sm:inline-flex",
                      isActive
                        ? "border-[#121212]/40 text-[#121212] hover:border-[#121212]"
                        : "border-white/20 text-white/80 hover:border-[#d9a441]"
                    )}
                  >
                    Quick View
                  </button>
                )}
                <Link
                  href={`/work/${row.workSlug}`}
                  className={cn(
                    "inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors",
                    isActive
                      ? "border-[#121212] text-[#121212] hover:bg-[#121212] hover:text-white"
                      : "border-white/25 text-white hover:border-[#d9a441] hover:text-[#d9a441]"
                  )}
                >
                  <span>{row.ctaLabel.replace(" →", "")}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
