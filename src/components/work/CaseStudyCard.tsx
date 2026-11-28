import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import type { UnifiedCaseItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface CaseStudyCardProps {
  entry: UnifiedCaseItem;
  featured?: boolean;
  priority?: boolean;
}

export function CaseStudyCard({
  entry,
  featured = false,
  priority = false,
}: CaseStudyCardProps) {
  if (entry.kind === "creative") {
    const work = entry.item;
    const isPortrait = work.orientation === "vertical";

    return (
      <Link
        href={`/work/${work.slug}`}
        className="group flex h-full flex-col border border-[var(--border)] bg-[var(--surface)] transition-colors duration-300 hover:border-[var(--accent)]"
      >
        {/* Visual Media Frame */}
        <div
          className={cn(
            "relative w-full overflow-hidden bg-[var(--surface-muted)]",
            featured
              ? "aspect-[16/10] lg:aspect-[16/11]"
              : isPortrait
                ? "aspect-[4/5]"
                : "aspect-[16/10]"
          )}
        >
          <Image
            src={work.thumbSrc}
            alt={work.title}
            fill
            priority={priority}
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 60vw"
                : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            }
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />

          <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
            <span className="font-mono-tech bg-[#151513]/85 px-2.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#f6f3ec] uppercase backdrop-blur-sm">
              {work.categoryLabel}
            </span>
            {work.mediaType === "video" ? (
              <span className="font-mono-tech inline-flex items-center gap-1 bg-[#2f4538]/90 px-2.5 py-1 text-[10px] font-medium tracking-[0.06em] text-[#f6f3ec] uppercase backdrop-blur-sm">
                <Play className="h-2.5 w-2.5 fill-current" />
                {work.durationLabel}
              </span>
            ) : null}
          </div>
        </div>

        {/* Metadata Body */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[10.5px] tracking-[0.08em] text-[var(--ochre)] uppercase">
                {work.client}
              </span>
              <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                {work.year}
              </span>
            </div>

            <h3
              className={cn(
                "font-serif-display mt-2 font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]",
                featured ? "text-2xl sm:text-3xl" : "text-[22px] leading-snug"
              )}
            >
              {work.title}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {work.summary}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5 text-xs font-medium text-[var(--ink)]">
            <span className="flex flex-wrap gap-1.5">
              {work.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="bg-[var(--surface-muted)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--accent)]">
              Examine Case
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  const mandate = entry.item;

  return (
    <Link
      href={`/work/${mandate.slug}`}
      className="group flex h-full flex-col justify-between border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-300 hover:border-[var(--accent)]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
          <span className="font-mono-tech text-[10.5px] font-medium tracking-[0.08em] text-[var(--accent)] uppercase">
            {mandate.indexLabel}
          </span>
          <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
            {mandate.period}
          </span>
        </div>

        <span className="font-mono-tech mt-4 block text-[10.5px] tracking-[0.06em] text-[var(--ochre)] uppercase">
          {mandate.organization}
        </span>

        <h3
          className={cn(
            "font-serif-display mt-1.5 font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]",
            featured ? "text-2xl sm:text-3xl" : "text-2xl leading-snug"
          )}
        >
          {mandate.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {mandate.summary}
        </p>

        {/* Key Analytical Parameters */}
        <dl className="mt-5 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-4 sm:grid-cols-3">
          {mandate.metrics.map((metric) => (
            <div key={metric.label} className="bg-[var(--canvas)] px-3 py-2">
              <dt className="font-mono-tech text-[9.5px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                {metric.label}
              </dt>
              <dd className="mt-0.5 text-xs font-semibold text-[var(--ink)]">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5 text-xs font-medium">
        <span className="flex flex-wrap gap-1.5">
          {mandate.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent)]"
            >
              {tag}
            </span>
          ))}
        </span>
        <span className="inline-flex items-center gap-1 text-[var(--accent)]">
          Read Dossier
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
          />
        </span>
      </div>
    </Link>
  );
}
