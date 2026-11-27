import Image from "next/image";
import { UIU_CAMPUS_IMAGES } from "@/lib/constants";
import { UIU_EDUCATION } from "@/data/experience";
import { cn } from "@/lib/utils";

interface UiuCampusCardProps {
  tone: "dark" | "light";
}

export function UiuCampusCard({ tone }: UiuCampusCardProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "border p-6",
        isDark
          ? "border-white/10 bg-[#222222] text-white"
          : "border-black/10 bg-white text-[#141414]"
      )}
    >
      <span
        className={cn(
          "font-mono-tech block text-[11px] font-semibold tracking-[0.08em] uppercase",
          isDark ? "text-[#d9a441]" : "text-[#1b365d]"
        )}
      >
        Top-Ranked University · Dhaka
      </span>
      <h3 className="font-display mt-1 mb-3 text-[26px] leading-tight font-semibold">
        {UIU_EDUCATION.institution}
      </h3>

      <div className="mb-3.5 grid h-[142px] grid-cols-[1.4fr_1fr] gap-2">
        <div className="relative overflow-hidden border border-black/15">
          <Image
            src={UIU_CAMPUS_IMAGES.campus}
            alt="United International University main campus building"
            fill
            sizes="(max-width: 768px) 60vw, 260px"
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <div className="relative overflow-hidden border border-black/15">
          <Image
            src={UIU_CAMPUS_IMAGES.courtyard}
            alt="United International University architectural courtyard"
            fill
            sizes="(max-width: 768px) 40vw, 180px"
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      </div>

      <p
        className={cn(
          "text-[13px] leading-relaxed",
          isDark ? "text-[#d0d0d0]" : "text-[#4e4e4e]"
        )}
      >
        <strong className={isDark ? "text-white" : "text-[#141414]"}>
          {UIU_EDUCATION.degree} ({UIU_EDUCATION.period})
        </strong>{" "}
        · {UIU_EDUCATION.cgpa}
      </p>
      <p
        className={cn(
          "mt-1.5 text-xs leading-relaxed",
          isDark ? "text-[#8a8a8a]" : "text-[#6b6b6b]"
        )}
      >
        {isDark
          ? "Toolkit: Canva, Premiere / CapCut Video Suite, AI Creative Workflows, Meta Ads."
          : UIU_EDUCATION.thesisNote}
      </p>
    </div>
  );
}
