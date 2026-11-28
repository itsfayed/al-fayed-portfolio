import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  getAdjacentCases,
  getAllCaseSlugs,
  getCaseBySlug,
  getRelatedCases,
} from "@/data/cases";
import { getDisciplineBySlug } from "@/data/expertise";
import { THESIS_VARIABLES } from "@/data/finance-fintech";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CaseStudyCard } from "@/components/work/CaseStudyCard";
import { PageEnter } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

interface WorkCasePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllCaseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkCasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getCaseBySlug(slug);
  if (!entry) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: entry.item.title,
    description: entry.item.summary,
    alternates: {
      canonical: `/work/${slug}`,
    },
  };
}

export default async function WorkCasePage({ params }: WorkCasePageProps) {
  const { slug } = await params;
  const entry = getCaseBySlug(slug);
  if (!entry) {
    notFound();
  }

  const discipline = getDisciplineBySlug(entry.item.relatedDiscipline);
  const related = getRelatedCases(slug, 3);
  const { prev, next } = getAdjacentCases(slug);

  const isVideo = entry.kind === "creative" && entry.item.mediaType === "video";
  const isImage = entry.kind === "creative" && entry.item.mediaType === "image";

  return (
    <PageEnter>
      <main className="bg-[var(--canvas)]">
        {/* 01 · Case Study Header */}
        <section
          className={cn(
            "border-b pt-10 pb-12 sm:pt-12 sm:pb-14",
            isVideo
              ? "border-white/10 bg-[var(--obsidian)] text-[var(--ivory-on-dark)]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
          )}
        >
          <div className="editorial-container">
            <Breadcrumbs
              dark={isVideo}
              items={[
                { label: "Home", href: "/" },
                { label: "Work", href: "/work" },
                { label: entry.item.title },
              ]}
            />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
              <div>
                <span
                  className={cn(
                    "font-mono-tech block text-[11px] font-medium tracking-[0.12em] uppercase",
                    isVideo ? "text-[#b8a581]" : "text-[var(--accent)]"
                  )}
                >
                  {entry.kind === "creative"
                    ? `${entry.item.client} · ${entry.item.categoryLabel} · ${entry.item.durationLabel}`
                    : `${entry.item.indexLabel} · ${entry.item.organization}`}
                </span>
                <h1 className="font-serif-display mt-3 text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.04] font-medium">
                  {entry.item.title}
                </h1>
                <p
                  className={cn(
                    "mt-4 max-w-[700px] text-base leading-relaxed",
                    isVideo ? "text-[#c4bfb4]" : "text-[var(--ink-secondary)]"
                  )}
                >
                  {entry.item.summary}
                </p>
              </div>

              <div
                className={cn(
                  "flex flex-col gap-3 border p-5 text-xs",
                  isVideo
                    ? "border-white/12 bg-[var(--obsidian-elevated)]"
                    : "border-[var(--border)] bg-[var(--canvas)]"
                )}
              >
                <div className="flex justify-between">
                  <span className="opacity-65">Role</span>
                  <span className="font-medium text-right">
                    {entry.item.brief.role}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-65">Period</span>
                  <span className="font-mono-tech">
                    {entry.kind === "creative"
                      ? entry.item.year
                      : entry.item.period}
                  </span>
                </div>
                {discipline ? (
                  <div className="flex items-center justify-between border-t border-current/10 pt-2.5">
                    <span className="opacity-65">Discipline</span>
                    <Link
                      href={`/expertise/${discipline.slug}`}
                      className={cn(
                        "inline-flex items-center gap-1 font-semibold hover:underline",
                        isVideo ? "text-[#b8a581]" : "text-[var(--accent)]"
                      )}
                    >
                      <span>{discipline.shortTitle}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        {/* 02 · Layout Variant A: Cinema Screening Room (Video Works) */}
        {isVideo && entry.kind === "creative" && entry.item.videoSrc ? (
          <section className="border-b border-white/10 bg-[var(--obsidian)] pb-14">
            <div className="editorial-container">
              <div className="border border-white/15 bg-black p-2 sm:p-4">
                <video
                  src={entry.item.videoSrc}
                  poster={entry.item.thumbSrc}
                  controls
                  playsInline
                  className={cn(
                    "mx-auto w-full object-contain",
                    entry.item.orientation === "vertical"
                      ? "max-h-[76vh] max-w-[440px]"
                      : "max-h-[76vh]"
                  )}
                />
              </div>
            </div>
          </section>
        ) : null}

        {/* 03 · Layout Variant B: Lookbook / Poster Editorial Gallery (Static Image Works) */}
        {isImage && entry.kind === "creative" ? (
          <section className="border-b border-[var(--border)] bg-[var(--canvas)] py-12 sm:py-16">
            <div className="editorial-container grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
                <Image
                  src={entry.item.imageSrc ?? entry.item.thumbSrc}
                  alt={entry.item.title}
                  width={entry.item.width}
                  height={entry.item.height}
                  priority
                  className="mx-auto max-h-[80vh] w-auto object-contain"
                />
              </div>

              <div className="space-y-4">
                <BriefField
                  label="Background & Context"
                  value={entry.item.brief.background}
                />
                <BriefField
                  label="Objective"
                  value={entry.item.brief.objective}
                />
                <BriefField
                  label="Research & Strategic Thinking"
                  value={entry.item.brief.strategicThinking}
                />
                <BriefField
                  label="Execution & Deliverables"
                  value={entry.item.brief.contribution}
                  subtext={entry.item.brief.deliverables}
                />
                <BriefField
                  label="Outcome"
                  value={entry.item.brief.outcome}
                  accent
                />
              </div>
            </div>
          </section>
        ) : null}

        {/* 04 · Case Brief Section for Video Works (Below Obsidian Player) */}
        {isVideo ? (
          <section className="border-b border-[var(--border)] bg-[var(--canvas)] py-12 sm:py-16">
            <div className="editorial-container grid grid-cols-1 gap-5 md:grid-cols-2">
              <BriefField
                label="Background & Context"
                value={entry.item.brief.background}
              />
              <BriefField
                label="Objective"
                value={entry.item.brief.objective}
              />
              <BriefField
                label="Strategic Thinking"
                value={entry.item.brief.strategicThinking}
              />
              <BriefField
                label="Execution & Deliverables"
                value={entry.item.brief.contribution}
                subtext={entry.item.brief.deliverables}
              />
              <div className="md:col-span-2">
                <BriefField
                  label="Outcome"
                  value={entry.item.brief.outcome}
                  accent
                />
              </div>
            </div>
          </section>
        ) : null}

        {/* 05 · Layout Variant C: Institutional Financial Dossier (Finance Mandates) */}
        {entry.kind === "finance" ? (
          <section className="border-b border-[var(--border)] bg-[var(--canvas)] py-12 sm:py-16">
            <div className="editorial-container">
              {/* Key Analytical Parameters */}
              <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {entry.item.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <span className="font-mono-tech block text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                      {m.label}
                    </span>
                    <strong className="font-serif-display mt-1.5 block text-2xl font-semibold text-[var(--accent)]">
                      {m.value}
                    </strong>
                  </div>
                ))}
              </div>

              {/* Thesis Variables Grid when viewing the R Econometric Thesis */}
              {entry.item.slug === "bangladesh-bank-profitability-thesis" ? (
                <div className="mb-8 border border-[var(--border)] bg-[var(--surface-muted)] p-6">
                  <span className="font-mono-tech text-[10.5px] tracking-[0.1em] text-[var(--ochre)] uppercase">
                    Panel Regression Variable Architecture (R Studio · 2016–2025)
                  </span>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                    {THESIS_VARIABLES.map((v) => (
                      <div
                        key={v.symbol}
                        className="border border-[var(--border)] bg-[var(--surface)] p-3.5"
                      >
                        <div className="font-mono-tech text-xs font-semibold text-[var(--accent)]">
                          {v.symbol}
                        </div>
                        <div className="mt-1 text-xs font-medium text-[var(--ink)]">
                          {v.label}
                        </div>
                        <div className="font-mono-tech mt-0.5 text-[10px] text-[var(--ink-muted)]">
                          {v.role}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <BriefField
                  label="Mandate Context"
                  value={entry.item.brief.background}
                />
                <BriefField
                  label="Objective"
                  value={entry.item.brief.objective}
                />
                <BriefField
                  label="Analytical Framework"
                  value={entry.item.brief.strategicThinking}
                />
                <BriefField
                  label="Execution & Contribution"
                  value={entry.item.brief.contribution}
                />
                <div className="md:col-span-2">
                  <BriefField
                    label="Deliverables & Outcome"
                    value={entry.item.brief.deliverables}
                    subtext={entry.item.brief.outcome}
                    accent
                  />
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {/* 06 · Related Work & Adjacent Case Navigation */}
        <section className="bg-[var(--surface)] py-14 sm:py-16">
          <div className="editorial-container">
            {related.length > 0 ? (
              <div className="mb-14">
                <div className="mb-6 flex items-end justify-between">
                  <h2 className="font-serif-display text-3xl font-medium text-[var(--ink)]">
                    Related Case Studies
                  </h2>
                  <Link
                    href="/work"
                    className="text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    Full Work Index →
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {related.map((rel) => (
                    <CaseStudyCard key={rel.item.slug} entry={rel} />
                  ))}
                </div>
              </div>
            ) : null}

            {/* Previous / Next Navigation */}
            <nav
              aria-label="Case study pagination"
              className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
            >
              <div>
                {prev ? (
                  <Link
                    href={`/work/${prev.slug}`}
                    className="block border border-[var(--border)] bg-[var(--canvas)] p-5 transition-colors hover:border-[var(--accent)]"
                  >
                    <span className="font-mono-tech inline-flex items-center gap-1 text-[10.5px] text-[var(--ink-muted)] uppercase">
                      <ArrowLeft className="h-3 w-3" /> Previous · {prev.label}
                    </span>
                    <strong className="font-serif-display mt-1 block text-2xl font-semibold text-[var(--ink)]">
                      {prev.title}
                    </strong>
                  </Link>
                ) : null}
              </div>

              <div>
                {next ? (
                  <Link
                    href={`/work/${next.slug}`}
                    className="block border border-[var(--border)] bg-[var(--canvas)] p-5 text-right transition-colors hover:border-[var(--accent)]"
                  >
                    <span className="font-mono-tech inline-flex items-center gap-1 text-[10.5px] text-[var(--ink-muted)] uppercase">
                      Next · {next.label} <ArrowRight className="h-3 w-3" />
                    </span>
                    <strong className="font-serif-display mt-1 block text-2xl font-semibold text-[var(--ink)]">
                      {next.title}
                    </strong>
                  </Link>
                ) : null}
              </div>
            </nav>
          </div>
        </section>
      </main>
    </PageEnter>
  );
}

function BriefField({
  label,
  value,
  subtext,
  accent = false,
}: {
  label: string;
  value: string;
  subtext?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "border p-6",
        accent
          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--ivory-on-dark)]"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
      )}
    >
      <h2
        className={cn(
          "font-mono-tech mb-2 text-[10.5px] font-semibold tracking-[0.1em] uppercase",
          accent ? "text-[#cfe0d5]" : "text-[var(--ochre)]"
        )}
      >
        {label}
      </h2>
      <p
        className={cn(
          "text-sm leading-relaxed",
          accent ? "text-white" : "text-[var(--ink-secondary)]"
        )}
      >
        {value}
      </p>
      {subtext ? (
        <p
          className={cn(
            "mt-2.5 text-xs leading-relaxed",
            accent ? "text-[#dce6df]" : "text-[var(--ink-muted)]"
          )}
        >
          {subtext}
        </p>
      ) : null}
    </div>
  );
}
