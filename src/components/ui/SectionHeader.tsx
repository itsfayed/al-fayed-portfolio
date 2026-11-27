import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  note?: string;
  tone?: "dark" | "light";
  rightSlot?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  note,
  tone = "dark",
  rightSlot,
}: SectionHeaderProps) {
  const eyebrowColor = tone === "dark" ? "text-[#d9a441]" : "text-[#1b365d]";
  const titleColor = tone === "dark" ? "text-white" : "text-[#141414]";
  const noteColor = tone === "dark" ? "text-[#8e8e8e]" : "text-[#525252]";

  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
      <div>
        <span
          className={cn(
            "font-mono-tech block text-[11px] font-semibold tracking-[0.09em] uppercase",
            eyebrowColor
          )}
        >
          {eyebrow}
        </span>
        <h2
          className={cn(
            "font-display mt-1.5 text-[clamp(2.2rem,4.3vw,3.6rem)] leading-[0.98] font-bold tracking-[-0.01em]",
            titleColor
          )}
        >
          {title}
        </h2>
      </div>
      {rightSlot ? (
        rightSlot
      ) : note ? (
        <p className={cn("max-w-[360px] text-sm leading-relaxed", noteColor)}>
          {note}
        </p>
      ) : null}
    </div>
  );
}
