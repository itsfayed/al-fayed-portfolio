import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  DISCIPLINES,
  getAllDisciplineSlugs,
  getDisciplineBySlug,
} from "@/data/expertise";
import { getCasesBySlugs } from "@/data/cases";
import { FINANCE_KPIS, THESIS_VARIABLES } from "@/data/finance-fintech";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CaseStudyCard } from "@/components/work/CaseStudyCard";
import {
  EditorialReveal,
  MaskReveal,
  PageEnter,
} from "@/components/motion/MotionPrimitives";

interface DisciplinePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllDisciplineSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: DisciplinePageProps): Promise<Metadata> {
  const { slug } = await params;
  const discipline = getDisciplineBySlug(slug);
  if (!discipline) return { title: "Discipline Not Found" };

  return {
    title: discipline.title,
    description: `${discipline.headline} ${discipline.thesis}`,
    alternates: {
      canonical: `/expertise/${discipline.slug}`,
    },
  };
}

export default async function DisciplineDetailPage({
  params,
}: DisciplinePageProps) {
  const { slug } = await params;
  const discipline = getDisciplineBySlug(slug);
  if (!discipline) {
    notFound();
  }

  const relatedCases = getCasesBySlugs(discipline.relatedCaseSlugs);
  const siblings = DISCIPLINES.filter((d) => d.slug !== discipline.slug);

  return (
    <PageEnter>
      <main className="bg-[var(--canvas)]">
        {/* 01 · Discipline Hero */}
        <section className="border-b border-[var(--border)] pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="editorial-container">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Expertise", href: "/expertise" },
                { label: discipline.title },
              ]}
            />

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--accent)] uppercase">
                  Discipline {discipline.index} · Deep Dive
                </span>
                <MaskReveal className="mt-3">
                  <h1 className="font-serif-display text-[clamp(2.5rem,5vw,4.3rem)] leading-[1.03] font-medium text-[var(--ink)]">
                    {discipline.title}
                  </h1>
                </MaskReveal>
                <p className="mt-4 max-w-[640px] text-lg leading-relaxed font-medium text-[var(--ink)]">
                  {discipline.headline}
                </p>
              </div>

              <div className="border-l-2 border-[var(--accent)] bg-[var(--surface)] p-6">
                <span className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--ochre)] uppercase">
                  Guiding Thesis
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {discipline.thesis}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02 · Overview & Tools Matrix */}
        <section className="border-b border-[var(--border)] bg-[var(--surface)] py-14 sm:py-16">
          <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-[0.6fr_0.4fr]">
            <div>
              <h2 className="font-serif-display text-3xl font-medium text-[var(--ink)]">
                Practice Context
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                {discipline.overview}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {discipline.methodologyNote}
              </p>
            </div>

            <div className="border border-[var(--border)] bg-[var(--canvas)] p-6">
              <span className="font-mono-tech text-[10.5px] tracking-[0.1em] text-[var(--ochre)] uppercase">
                Tools, Frameworks &amp; Systems
              </span>
              <ul className="mt-4 space-y-2.5">
                {discipline.tools.map((tool) => (
                  <li
                    key={tool}
                    className="border-b border-[var(--border)] pb-2 text-sm font-medium text-[var(--ink)] last:border-b-0 last:pb-0"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 03 · Six Core Capabilities Grid */}
        <section className="border-b border-[var(--border)] bg-[var(--canvas)] py-16 sm:py-20">
          <div className="editorial-container">
            <h2 className="font-serif-display text-3xl font-medium text-[var(--ink)] sm:text-4xl">
              Core Capabilities
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {discipline.capabilities.map((cap, idx) => (
                <EditorialReveal
                  key={cap.title}
                  className="border border-[var(--border)] bg-[var(--surface)] p-6"
                >
                  <span className="font-mono-tech text-[11px] text-[var(--accent)]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif-display mt-2 text-2xl font-semibold text-[var(--ink)]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {cap.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cap.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="font-mono-tech bg-[var(--surface-muted)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 04 · Discipline-Specific Signature Module */}
        {discipline.slug === "finance-fintech" ? (
          <section className="border-b border-white/10 bg-[var(--obsidian)] py-16 text-[var(--ivory-on-dark)]">
            <div className="editorial-container">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.48fr_0.52fr]">
                <div>
                  <span className="font-mono-tech text-[10.5px] tracking-[0.12em] text-[#b8a581] uppercase">
                    Econometric Model &amp; KPIs
                  </span>
                  <h2 className="font-serif-display mt-2 text-3xl font-normal text-white sm:text-4xl">
                    R Panel Regression &amp; Financial Benchmarks
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#b9b4a8]">
                    Quantitative testing across 10 Bangladeshi commercial banks
                    (2016–2025) confirming NPL asset risk exerts a statistically
                    significant drag on ROA profitability.
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {FINANCE_KPIS.map((kpi) => (
                      <div
                        key={kpi.label}
                        className="border border-white/12 bg-[var(--obsidian-elevated)] p-4"
                      >
                        <div className="font-serif-display text-3xl text-white">
                          {kpi.value}
                        </div>
                        <div className="mt-1 text-[11px] text-[#a8a499]">
                          {kpi.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {THESIS_VARIABLES.map((v) => (
                    <div
                      key={v.symbol}
                      className="flex flex-col justify-between border border-white/12 bg-[var(--obsidian-elevated)] p-4"
                    >
                      <span className="font-mono-tech text-xs font-semibold text-[#b8a581]">
                        {v.symbol}
                      </span>
                      <div className="mt-3">
                        <div className="text-sm font-medium text-white">
                          {v.label}
                        </div>
                        <div className="font-mono-tech mt-0.5 text-[10.5px] text-[#a8a499]">
                          {v.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {/* 05 · Related Portfolio Cases */}
        <section className="border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-24">
          <div className="editorial-container">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div>
                <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--ochre)] uppercase">
                  Applied Evidence
                </span>
                <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--ink)] sm:text-4xl">
                  Selected {discipline.shortTitle} Work
                </h2>
              </div>
              <Link
                href="/work"
                className="text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                All Portfolio Cases →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedCases.map((entry) => (
                <CaseStudyCard key={entry.item.slug} entry={entry} />
              ))}
            </div>
          </div>
        </section>

        {/* 06 · Cross-Discipline Navigation */}
        <section className="bg-[var(--canvas)] py-14">
          <div className="editorial-container">
            <div className="mb-6 flex items-center justify-between">
              <Link
                href="/expertise"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>All Expertise Disciplines</span>
              </Link>
              <Link
                href="/contact"
                className="text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                Discuss a {discipline.shortTitle} Engagement →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {siblings.map((sibling) => (
                <Link
                  key={sibling.slug}
                  href={`/expertise/${sibling.slug}`}
                  className="group flex items-center justify-between border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)]"
                >
                  <div>
                    <span className="font-mono-tech text-[10px] text-[var(--ink-muted)] uppercase">
                      Discipline {sibling.index}
                    </span>
                    <div className="font-serif-display mt-1 text-2xl font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                      {sibling.title}
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-[var(--accent)] transition-transform group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageEnter>
  );
}
