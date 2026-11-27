import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  ECONOMETRIC_THESIS,
  FINANCE_COMPETENCIES,
  FINANCE_KPIS,
  FINANCE_MANDATES,
  THESIS_VARIABLES,
} from "@/data/finance-fintech";
import { FINANCE_EXPERIENCE, UIU_EDUCATION } from "@/data/experience";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UiuCampusCard } from "@/components/sections/UiuCampusCard";

export function FinanceFintechPanel() {
  return (
    <div className="border-x border-black/10 bg-[#f8f7f4] text-[#141414]">
      {/* Institutional KPI Strip */}
      <div className="grid grid-cols-1 border-b border-black/10 bg-white sm:grid-cols-2 lg:grid-cols-4">
        {FINANCE_KPIS.map((kpi, idx) => (
          <div
            key={kpi.label}
            className={`px-7 py-7 sm:px-9 ${
              idx < FINANCE_KPIS.length - 1
                ? "border-b border-black/10 lg:border-r lg:border-b-0"
                : ""
            }`}
          >
            <div className="font-display text-[40px] leading-none font-bold text-[#1b365d]">
              {kpi.value}
            </div>
            <div className="mt-1.5 text-[13px] text-[#4e4e4e]">
              {kpi.label}
            </div>
          </div>
        ))}
      </div>

      {/* Mandates & Valuation Case Dossiers */}
      <section
        id="fin-cases"
        className="border-b border-black/10 px-5 py-16 sm:px-14 sm:py-20"
      >
        <SectionHeader
          tone="light"
          eyebrow="01 / Finance & Fintech Mandates"
          title={
            <>
              Valuation &amp;{" "}
              <span className="text-[#1b365d]">Case Dossiers</span>
            </>
          }
          rightSlot={
            <Link
              href="/cv?track=finance-fintech"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#1b365d]"
            >
              <span>Finance &amp; Fintech CV</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {FINANCE_MANDATES.map((mandate) => (
            <article
              key={mandate.slug}
              className="flex flex-col justify-between border border-black/10 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1b365d]"
            >
              <div>
                <div className="mb-3.5 flex items-center justify-between gap-3">
                  <span className="font-mono-tech bg-[#1b365d]/8 px-2.5 py-1 text-[11px] font-semibold text-[#1b365d]">
                    {mandate.indexLabel}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#767676]">
                    {mandate.organization}
                  </span>
                </div>

                <h3 className="font-display mb-2.5 text-[28px] leading-[1.1] font-bold text-[#141414]">
                  {mandate.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-[#4e4e4e]">
                  {mandate.summary}
                </p>
              </div>

              <div>
                <div className="mb-4 flex flex-wrap gap-1.5 border-t border-black/10 pt-3.5">
                  {mandate.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech border border-black/8 bg-[#f8f7f4] px-2.5 py-1 text-[11px] text-[#141414]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/work/${mandate.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b365d] transition-opacity hover:opacity-75"
                >
                  <span>Read Mandate Dossier</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Econometric Thesis Architectural Banner */}
        <div className="mt-5 grid grid-cols-1 items-center gap-8 bg-[#1b365d] p-7 text-white sm:p-9 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <span className="font-mono-tech block text-[11px] tracking-[0.08em] text-white/80 uppercase">
              {ECONOMETRIC_THESIS.indexLabel} · {ECONOMETRIC_THESIS.organization}
            </span>
            <h3 className="font-display mt-1.5 mb-2.5 text-[30px] leading-[1.08] font-bold sm:text-[34px]">
              {ECONOMETRIC_THESIS.title}
            </h3>
            <p className="mb-5 text-sm leading-relaxed text-white/85">
              {ECONOMETRIC_THESIS.summary}
            </p>
            <Link
              href={`/work/${ECONOMETRIC_THESIS.slug}`}
              className="inline-flex items-center gap-1.5 border border-white/35 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#1b365d]"
            >
              <span>Inspect Econometric Findings</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {THESIS_VARIABLES.map((v) => (
              <div
                key={v.symbol}
                className="border border-white/20 bg-white/10 px-2.5 py-2.5 text-center"
              >
                <strong className="font-mono-tech block text-sm text-white">
                  {v.symbol}
                </strong>
                <span className="block text-[10.5px] text-white/75">
                  {v.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Finance & Fintech Technical Stack */}
      <section
        id="fin-skills"
        className="border-b border-black/10 px-5 py-16 sm:px-14 sm:py-20"
      >
        <SectionHeader
          tone="light"
          eyebrow="02 / Technical Stack"
          title={
            <>
              Core <span className="text-[#1b365d]">Competencies</span>
            </>
          }
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FINANCE_COMPETENCIES.map((col) => (
            <div
              key={col.title}
              className="border border-black/10 bg-white p-5 sm:p-6"
            >
              <h3 className="font-display mb-2 text-[22px] font-bold text-[#1b365d]">
                {col.title}
              </h3>
              <p className="mb-4 text-[13px] leading-relaxed text-[#4e4e4e]">
                {col.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {col.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono-tech bg-[#f8f7f4] px-2 py-0.5 text-[10.5px] text-[#141414]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Finance & Fintech Career & Academic Record */}
      <section
        id="fin-experience"
        className="border-b border-black/10 px-5 py-16 sm:px-14 sm:py-20"
      >
        <SectionHeader
          tone="light"
          eyebrow="03 / Career & Academic Record"
          title={
            <>
              Experience &amp; <span className="text-[#1b365d]">Education</span>
            </>
          }
          rightSlot={
            <Link
              href="/cv?track=finance-fintech"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#1b365d]"
            >
              <span>Printable Finance &amp; Fintech CV</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          }
        />

        <div className="grid grid-cols-1 items-start gap-11 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            {FINANCE_EXPERIENCE.map((item) => (
              <div
                key={`${item.role}-${item.period}`}
                className="grid grid-cols-1 gap-2 border-t border-black/10 py-5 sm:grid-cols-[150px_1fr] sm:gap-5"
              >
                <div className="font-mono-tech pt-1 text-xs font-semibold text-[#1b365d]">
                  {item.period}
                </div>
                <div>
                  <h3 className="font-display text-[26px] leading-[1.1] font-bold text-[#141414]">
                    {item.role}
                  </h3>
                  <div className="mt-0.5 mb-2.5 text-[13.5px] font-semibold text-[#4e4e4e]">
                    {item.organization}
                  </div>
                  <ul className="list-disc space-y-1 pl-4 text-[13.5px] leading-relaxed text-[#4e4e4e]">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <UiuCampusCard tone="light" />
            <div className="border border-black/10 bg-white p-6">
              <span className="font-mono-tech block text-[11px] font-semibold tracking-[0.08em] text-[#1b365d] uppercase">
                Honors &amp; Certifications
              </span>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-[#4e4e4e]">
                {UIU_EDUCATION.certifications.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
