import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MARKETING_EXPERIENCE } from "@/data/experience";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UiuCampusCard } from "@/components/sections/UiuCampusCard";

export function ExperienceSection() {
  return (
    <section
      id="mkt-experience"
      className="border-b border-white/10 px-5 py-16 sm:px-14 sm:py-22"
    >
      <SectionHeader
        eyebrow="Marketing Track Record"
        title={
          <>
            Experience &amp; <span className="text-[#d9a441]">Education</span>
          </>
        }
        rightSlot={
          <Link
            href="/cv?track=marketing"
            className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
          >
            <span>Marketing &amp; Creatives CV</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        }
      />

      <div className="grid grid-cols-1 items-start gap-11 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          {MARKETING_EXPERIENCE.map((item) => (
            <div
              key={`${item.role}-${item.period}`}
              className="grid grid-cols-1 gap-2 border-t border-white/10 py-5 sm:grid-cols-[145px_1fr] sm:gap-5"
            >
              <div className="font-mono-tech pt-1 text-xs text-[#d9a441]">
                {item.period}
              </div>
              <div>
                <h3 className="font-display text-[25px] leading-[1.1] font-semibold text-white">
                  {item.role}
                </h3>
                <div className="mt-0.5 mb-2 text-[13px] font-medium text-[#b5b5b5]">
                  {item.organization}
                </div>
                <p className="text-[13px] leading-relaxed text-[#8a8a8a]">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>

        <UiuCampusCard tone="dark" />
      </div>
    </section>
  );
}
