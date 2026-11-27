import { Plus } from "lucide-react";
import { WORKFLOW_STEPS } from "@/data/experience";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="border-b border-white/10 px-5 py-16 sm:px-14 sm:py-22"
    >
      <SectionHeader
        eyebrow="Creative Process"
        title={
          <>
            Insight to <span className="text-[#d9a441]">Execution</span>
          </>
        }
        note="Structured around commercial clarity—from initial research to measurable launch."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WORKFLOW_STEPS.map((step) => {
          const isFeatured = Boolean(step.featured);
          return (
            <div
              key={step.index}
              className={cn(
                "flex min-h-[240px] flex-col justify-between border p-6 transition-colors",
                isFeatured
                  ? "border-[#d9a441] bg-[#d9a441] text-[#121212]"
                  : "border-white/10 bg-[#222222] text-white hover:border-[#d9a441]/60"
              )}
            >
              <div className="flex items-baseline justify-between">
                <span
                  className={cn(
                    "font-mono-tech text-[11px]",
                    isFeatured ? "text-[#121212]" : "text-[#8e8e8e]"
                  )}
                >
                  {step.index}
                </span>
                <h3
                  className={cn(
                    "font-display text-[28px] font-semibold",
                    isFeatured ? "text-[#121212]" : "text-[#d9a441]"
                  )}
                >
                  {step.title}
                </h3>
              </div>

              <div className="my-5 flex justify-center">
                <Plus
                  className={cn(
                    "h-8 w-8",
                    isFeatured ? "text-[#121212]" : "text-[#d9a441]"
                  )}
                  strokeWidth={1.25}
                />
              </div>

              <p
                className={cn(
                  "text-[13px] leading-relaxed",
                  isFeatured ? "text-[#121212]/85" : "text-[#b5b5b5]"
                )}
              >
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
