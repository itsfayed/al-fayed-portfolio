import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import {
  getAdjacentCases,
  getAllCaseSlugs,
  getCaseBySlug,
} from "@/data/cases";
import { CONTACT } from "@/lib/constants";
import { THESIS_VARIABLES } from "@/data/finance-fintech";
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
    return { title: "Case Not Found" };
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

  const { prev, next } = getAdjacentCases(slug);
  const isFinance = entry.kind === "finance";
  const backHref = isFinance ? "/#selected-work" : "/marketing#selected-work";
  const backLabel = isFinance
    ? "Back to Finance & Fintech"
    : "Back to Marketing & Creatives";
  const isVideo = entry.kind === "creative" && entry.item.mediaType === "video";

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      {/* Top Bar */}
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="editorial-container flex h-16 items-center justify-between gap-4">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{backLabel}</span>
          </Link>

          <Link
            href="/"
            className="font-serif-display text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]"
          >
            Al Fayed
          </Link>
        </div>
      </header>

      <main className="editorial-container py-12 sm:py-16">
        <div className="mb-8 border-b border-[var(--border)] pb-8">
          <span className="font-mono-tech block text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
            {entry.kind === "creative"
              ? `${entry.item.client} · ${entry.item.categoryLabel} · ${entry.item.durationLabel}`
              : `${entry.item.indexLabel} · ${entry.item.organization}`}
          </span>
          <h1 className="font-serif-display mt-2.5 text-[clamp(2.3rem,4.5vw,3.9rem)] leading-[1.04] font-medium text-[var(--ink)]">
            {entry.item.title}
          </h1>
          <p className="mt-4 max-w-[740px] text-base leading-relaxed text-[var(--ink-secondary)]">
            {entry.item.summary}
          </p>

          {isFinance &&
          entry.item.externalLinks &&
          entry.item.externalLinks.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-2.5">
              {entry.item.externalLinks.map((ext) => (
                <a
                  key={ext.href}
                  href={ext.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--ivory-on-dark)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>{ext.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          ) : isFinance && entry.item.availabilityNote ? (
            <p className="mt-5 inline-block border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs text-[var(--ink-muted)]">
              {entry.item.availabilityNote}
            </p>
          ) : null}
        </div>

        {entry.kind === "creative" ? (
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="border border-[var(--border)] bg-[var(--obsidian)] p-2 sm:p-4">
              {isVideo && entry.item.videoSrc ? (
                <video
                  src={entry.item.videoSrc}
                  poster={entry.item.thumbSrc}
                  controls
                  playsInline
                  className={cn(
                    "mx-auto max-h-[76vh] w-full object-contain",
                    entry.item.orientation === "vertical" && "max-w-[420px]"
                  )}
                />
              ) : (
                <Image
                  src={entry.item.imageSrc ?? entry.item.thumbSrc}
                  alt={entry.item.title}
                  width={entry.item.width}
                  height={entry.item.height}
                  priority
                  className="mx-auto max-h-[78vh] w-auto object-contain"
                />
              )}
            </div>

            <div className="space-y-4">
              <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
                <h2 className="font-mono-tech mb-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-[var(--ochre)] uppercase">
                  Objective
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {entry.item.brief.objective}
                </p>
              </div>
              <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
                <h2 className="font-mono-tech mb-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-[var(--ochre)] uppercase">
                  Strategic Thinking
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {entry.item.brief.strategicThinking}
                </p>
              </div>
              <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
                <h2 className="font-mono-tech mb-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-[var(--ochre)] uppercase">
                  Contribution &amp; Deliverables
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {entry.item.brief.contribution}
                </p>
                <p className="mt-2 text-xs text-[var(--ink-muted)]">
                  {entry.item.brief.deliverables}
                </p>
              </div>
              <div className="border border-[var(--accent)] bg-[var(--accent)] p-5 text-[var(--ivory-on-dark)]">
                <h2 className="font-mono-tech mb-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-[#cfe0d5] uppercase">
                  Outcome
                </h2>
                <p className="text-sm leading-relaxed text-white">
                  {entry.item.brief.outcome}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {entry.item.metrics.map((m) => (
                <div
                  key={m.label}
                  className="border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <span className="font-mono-tech block text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                    {m.label}
                  </span>
                  <strong className="font-serif-display mt-1 block text-2xl font-semibold text-[var(--accent)]">
                    {m.value}
                  </strong>
                </div>
              ))}
            </div>

            {entry.item.slug === "bangladesh-bank-profitability-thesis" ? (
              <div className="mb-8 grid grid-cols-2 gap-3 border border-[var(--border)] bg-[var(--surface-muted)] p-5 sm:grid-cols-3 lg:grid-cols-6">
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
            ) : null}

            {entry.item.tags && entry.item.tags.length > 0 ? (
              <div className="mb-8 flex flex-wrap items-center gap-2">
                <span className="font-mono-tech mr-1 text-[10.5px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                  Tools &amp; methods:
                </span>
                {entry.item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="font-mono-tech mb-2 text-[10.5px] font-semibold tracking-[0.08em] text-[var(--ochre)] uppercase">
                  Background &amp; objective
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {entry.item.brief.objective}
                </p>
              </div>

              <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="font-mono-tech mb-2 text-[10.5px] font-semibold tracking-[0.08em] text-[var(--ochre)] uppercase">
                  Approach
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {entry.item.brief.strategicThinking}
                </p>
              </div>

              <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="font-mono-tech mb-2 text-[10.5px] font-semibold tracking-[0.08em] text-[var(--ochre)] uppercase">
                  What I worked on
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {entry.item.brief.contribution}
                </p>
              </div>

              <div className="border border-[var(--accent)] bg-[var(--accent)] p-6 text-[var(--ivory-on-dark)]">
                <h2 className="font-mono-tech mb-2 text-[10.5px] font-semibold tracking-[0.08em] text-[#cfe0d5] uppercase">
                  Outcome &amp; deliverables
                </h2>
                <p className="text-sm leading-relaxed text-white">
                  {entry.item.brief.deliverables}
                </p>
                <p className="mt-2 text-xs text-[#dce6df]">
                  {entry.item.brief.outcome}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Adjacent Case Navigation */}
        <nav
          aria-label="Case navigation"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
        >
          <div>
            {prev ? (
              <Link
                href={`/work/${prev.slug}`}
                className="block border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
              >
                <span className="font-mono-tech block text-[10.5px] text-[var(--ink-muted)]">
                  ← Previous · {prev.label}
                </span>
                <strong className="font-serif-display mt-1 block text-xl font-semibold">
                  {prev.title}
                </strong>
              </Link>
            ) : null}
          </div>

          <div>
            {next ? (
              <Link
                href={`/work/${next.slug}`}
                className="block border border-[var(--border)] bg-[var(--surface)] p-4 text-right transition-colors hover:border-[var(--accent)]"
              >
                <span className="font-mono-tech inline-flex items-center gap-1 text-[10.5px] text-[var(--ink-muted)]">
                  Next · {next.label} <ArrowRight className="h-3 w-3" />
                </span>
                <strong className="font-serif-display mt-1 block text-xl font-semibold">
                  {next.title}
                </strong>
              </Link>
            ) : null}
          </div>
        </nav>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
          <span>
            {CONTACT.fullName} · {CONTACT.email}
          </span>
          <Link
            href={`/cv?track=${isFinance ? "finance-fintech" : "marketing"}`}
            className="font-semibold text-[var(--accent)] hover:underline"
          >
            Printable CV →
          </Link>
        </div>
      </main>
    </div>
  );
}
