import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  getAdjacentCases,
  getAllCaseSlugs,
  getCaseBySlug,
} from "@/data/cases";
import { CONTACT } from "@/lib/constants";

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
  const backHref = isFinance ? "/finance-fintech" : "/marketing";
  const backLabel = isFinance
    ? "Back to Finance & Fintech"
    : "Back to Marketing & Creatives";

  return (
    <div
      className={
        isFinance
          ? "min-h-screen bg-[#f8f7f4] text-[#141414]"
          : "min-h-screen bg-[#121212] text-white"
      }
    >
      {/* Top Bar */}
      <header
        className={
          isFinance
            ? "border-b border-black/10 bg-white"
            : "border-b border-white/10 bg-[#121212]"
        }
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4 sm:px-10">
          <Link
            href={backHref}
            className={
              isFinance
                ? "inline-flex items-center gap-2 text-xs font-semibold text-[#1b365d] hover:opacity-75"
                : "inline-flex items-center gap-2 text-xs font-semibold text-[#d9a441] hover:opacity-80"
            }
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{backLabel}</span>
          </Link>

          <Link
            href="/"
            className="font-display text-lg font-bold tracking-[0.06em] uppercase"
          >
            AL FAYED
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-5 py-12 sm:px-10 sm:py-16">
        {entry.kind === "creative" ? (
          <div>
            <div className="mb-8 border-b border-white/10 pb-8">
              <span className="font-mono-tech block text-xs font-semibold tracking-[0.08em] text-[#d9a441] uppercase">
                {entry.item.client} · {entry.item.categoryLabel} ·{" "}
                {entry.item.durationLabel}
              </span>
              <h1 className="font-display mt-2 text-[clamp(2.4rem,4.5vw,4rem)] leading-[1.02] font-bold text-white">
                {entry.item.title}
              </h1>
              <p className="mt-4 max-w-[680px] text-base leading-relaxed text-[#b5b5b5]">
                {entry.item.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.25fr_0.75fr]">
              <div className="border border-white/15 bg-[#080808]">
                {entry.item.mediaType === "video" && entry.item.videoSrc ? (
                  <video
                    src={entry.item.videoSrc}
                    poster={entry.item.thumbSrc}
                    controls
                    playsInline
                    className="max-h-[76vh] w-full object-contain"
                  />
                ) : (
                  <Image
                    src={entry.item.imageSrc ?? entry.item.thumbSrc}
                    alt={entry.item.title}
                    width={entry.item.width}
                    height={entry.item.height}
                    priority
                    className="max-h-[78vh] w-full object-contain"
                  />
                )}
              </div>

              <div className="space-y-4">
                <div className="border-l-2 border-[#d9a441] bg-[#1c1c1c] p-5">
                  <h2 className="font-mono-tech mb-1.5 text-[11px] font-semibold tracking-[0.08em] text-[#d9a441] uppercase">
                    Objective
                  </h2>
                  <p className="text-sm leading-relaxed text-[#d4d4d4]">
                    {entry.item.brief.objective}
                  </p>
                </div>

                <div className="border-l-2 border-[#d9a441] bg-[#1c1c1c] p-5">
                  <h2 className="font-mono-tech mb-1.5 text-[11px] font-semibold tracking-[0.08em] text-[#d9a441] uppercase">
                    Strategic Thinking
                  </h2>
                  <p className="text-sm leading-relaxed text-[#d4d4d4]">
                    {entry.item.brief.strategicThinking}
                  </p>
                </div>

                <div className="border-l-2 border-[#d9a441] bg-[#1c1c1c] p-5">
                  <h2 className="font-mono-tech mb-1.5 text-[11px] font-semibold tracking-[0.08em] text-[#d9a441] uppercase">
                    Contribution &amp; Deliverables
                  </h2>
                  <p className="text-sm leading-relaxed text-[#d4d4d4]">
                    {entry.item.brief.contribution}
                  </p>
                  <p className="mt-2 text-xs text-[#9c9c9c]">
                    {entry.item.brief.deliverables}
                  </p>
                </div>

                <div className="border-l-2 border-[#d9a441] bg-[#1c1c1c] p-5">
                  <h2 className="font-mono-tech mb-1.5 text-[11px] font-semibold tracking-[0.08em] text-[#d9a441] uppercase">
                    Outcome
                  </h2>
                  <p className="text-sm leading-relaxed text-[#d4d4d4]">
                    {entry.item.brief.outcome}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-8 border-b border-black/10 pb-8">
              <span className="font-mono-tech block text-xs font-semibold tracking-[0.08em] text-[#1b365d] uppercase">
                {entry.item.indexLabel} · {entry.item.organization} ·{" "}
                {entry.item.period}
              </span>
              <h1 className="font-display mt-2 text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[1.03] font-bold text-[#141414]">
                {entry.item.title}
              </h1>
              <p className="mt-4 max-w-[740px] text-base leading-relaxed text-[#4e4e4e]">
                {entry.item.summary}
              </p>
            </div>

            {/* Key Mandate Parameters */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {entry.item.metrics.map((m) => (
                <div
                  key={m.label}
                  className="border border-black/10 bg-white p-5"
                >
                  <span className="font-mono-tech block text-[10.5px] tracking-[0.08em] text-[#767676] uppercase">
                    {m.label}
                  </span>
                  <strong className="font-display mt-1 block text-2xl font-bold text-[#1b365d]">
                    {m.value}
                  </strong>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="border border-black/10 bg-white p-6">
                <h2 className="font-mono-tech mb-2 text-[11px] font-semibold tracking-[0.08em] text-[#1b365d] uppercase">
                  Mandate Objective
                </h2>
                <p className="text-sm leading-relaxed text-[#333333]">
                  {entry.item.brief.objective}
                </p>
              </div>

              <div className="border border-black/10 bg-white p-6">
                <h2 className="font-mono-tech mb-2 text-[11px] font-semibold tracking-[0.08em] text-[#1b365d] uppercase">
                  Analytical Framework
                </h2>
                <p className="text-sm leading-relaxed text-[#333333]">
                  {entry.item.brief.strategicThinking}
                </p>
              </div>

              <div className="border border-black/10 bg-white p-6">
                <h2 className="font-mono-tech mb-2 text-[11px] font-semibold tracking-[0.08em] text-[#1b365d] uppercase">
                  Execution &amp; Contribution
                </h2>
                <p className="text-sm leading-relaxed text-[#333333]">
                  {entry.item.brief.contribution}
                </p>
              </div>

              <div className="border border-[#1b365d] bg-[#1b365d] p-6 text-white">
                <h2 className="font-mono-tech mb-2 text-[11px] font-semibold tracking-[0.08em] text-white/75 uppercase">
                  Deliverables &amp; Outcome
                </h2>
                <p className="text-sm leading-relaxed text-white">
                  {entry.item.brief.deliverables}
                </p>
                <p className="mt-2 text-xs text-white/80">
                  {entry.item.brief.outcome}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Adjacent Case Navigation */}
        <nav
          aria-label="Case navigation"
          className={
            isFinance
              ? "mt-14 grid grid-cols-1 gap-4 border-t border-black/10 pt-8 sm:grid-cols-2"
              : "mt-14 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
          }
        >
          <div>
            {prev ? (
              <Link
                href={`/work/${prev.slug}`}
                className={
                  isFinance
                    ? "block border border-black/10 bg-white p-4 transition-colors hover:border-[#1b365d]"
                    : "block border border-white/10 bg-[#1a1a1a] p-4 transition-colors hover:border-[#d9a441]"
                }
              >
                <span className="font-mono-tech block text-[10.5px] opacity-65">
                  ← Previous · {prev.label}
                </span>
                <strong className="font-display mt-1 block text-xl">
                  {prev.title}
                </strong>
              </Link>
            ) : null}
          </div>

          <div>
            {next ? (
              <Link
                href={`/work/${next.slug}`}
                className={
                  isFinance
                    ? "block border border-black/10 bg-white p-4 text-right transition-colors hover:border-[#1b365d]"
                    : "block border border-white/10 bg-[#1a1a1a] p-4 text-right transition-colors hover:border-[#d9a441]"
                }
              >
                <span className="font-mono-tech inline-flex items-center gap-1 text-[10.5px] opacity-65">
                  Next · {next.label} <ArrowRight className="h-3 w-3" />
                </span>
                <strong className="font-display mt-1 block text-xl">
                  {next.title}
                </strong>
              </Link>
            ) : null}
          </div>
        </nav>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs opacity-65">
          <span>
            {CONTACT.fullName} · {CONTACT.email}
          </span>
          <Link href={`/cv?track=${isFinance ? "finance-fintech" : "marketing"}`}>
            Printable CV →
          </Link>
        </div>
      </main>
    </div>
  );
}
