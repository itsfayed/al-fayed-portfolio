"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, FolderKanban } from "lucide-react";
import { MarketingHeroVideo } from "@/features/portfolio/MarketingHeroVideo";
import type { PracticeTrack } from "@/types/portfolio";
import {
  CONTACT,
  FIN_SCHOLARS_DRIVE_HREF,
  HERO_CUTOUT_PORTRAIT,
  THESIS_PDF_HREF,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

interface CenteredNameHeroProps {
  activeTrack: PracticeTrack;
  onSelectTrack: (track: PracticeTrack) => void;
  pausedByOverlay?: boolean;
}

export function CenteredNameHero({
  activeTrack,
  onSelectTrack,
  pausedByOverlay = false,
}: CenteredNameHeroProps) {
  const isFinance = activeTrack === "finance-fintech";

  const roleHeading = isFinance
    ? "Finance & Fintech Analyst"
    : "Brand Strategist & Creative";

  const roleSummary = isFinance
    ? "Private equity valuation, DSE banking & NBFI screening, and 15-bank panel econometrics built on audited financial truth."
    : "Designing brand launch systems, SaaS commercials, and performance campaigns built for lasting commercial traction.";

  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--canvas)] pt-6 pb-8 sm:pt-10 sm:pb-0">
      {/* Accessible H1 for SEO & Screen Readers */}
      <h1 className="sr-only">
        Al Fayed —{" "}
        {isFinance ? "Finance & Fintech" : "Marketing & Creatives"} Portfolio
      </h1>

      <div className="editorial-container relative flex flex-col justify-between md:min-h-[600px] lg:min-h-[650px]">
        {/* Giant Background Wordmark ("AL" outlined + "FAYED" solid) — Behind Centered Portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-0 flex items-center justify-center pt-2 text-center select-none sm:pt-4 md:pt-6"
        >
          <div className="hero-giant-name tracking-[-0.03em] whitespace-nowrap uppercase">
            <span className="hero-word-outline mr-2 sm:mr-4">AL</span>
            <span className="text-[var(--ink)]">FAYED</span>
          </div>
        </div>

        {/* Desktop 3-Column Stage: Left Positioning | Center Visual (PNG on Finance / Cinema Reel on Marketing) | Right Channel Pills */}
        <div
          className={cn(
            "relative z-10 mt-2 grid grid-cols-1 items-end gap-8 md:grid-cols-[0.85fr_1.15fr_0.85fr] md:gap-4",
            isFinance ? "md:-mt-20 lg:-mt-28" : "md:-mt-4 lg:-mt-6"
          )}
        >
          {/* Bottom-Left: Role & Primary CTA */}
          <div className="order-2 pb-2 md:order-1 md:pb-12">
            <span className="font-mono-tech block text-[10.5px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
              {isFinance ? "Track 01 · Finance & Fintech" : "Track 02 · Marketing & Creatives"}
            </span>
            <h2 className="font-serif-display mt-1.5 text-3xl leading-[1.08] font-semibold text-[var(--ink)] sm:text-[34px]">
              {roleHeading}
            </h2>
            <p className="mt-2.5 max-w-[320px] text-sm leading-relaxed text-[var(--ink-secondary)]">
              {roleSummary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#selected-work"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-[var(--ivory-on-dark)] transition-colors hover:bg-[var(--accent)]"
              >
                <span>
                  {isFinance ? "Explore Mandates" : "Explore Works"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>

              <button
                type="button"
                onClick={() =>
                  onSelectTrack(isFinance ? "marketing" : "finance-fintech")
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                <span>
                  {isFinance ? "Marketing Track" : "Finance Track"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Center Foreground: Waistcoat Cutout PNG on Finance Track | Sound-On 9:16 Cinema Reel on Marketing Track */}
          {isFinance ? (
            <div className="order-1 mx-auto flex w-full max-w-[360px] items-end justify-center sm:max-w-[400px] md:order-2 md:max-w-[440px]">
              <Image
                src={HERO_CUTOUT_PORTRAIT}
                alt="Al Fayed in white collared shirt and charcoal waistcoat"
                width={682}
                height={1024}
                priority
                unoptimized
                sizes="(max-width: 768px) 85vw, 440px"
                className="h-auto max-h-[430px] w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(21,21,19,0.1)] sm:max-h-[490px] lg:max-h-[550px]"
              />
            </div>
          ) : (
            <div className="order-1 mx-auto flex w-full items-end justify-center pb-2 md:order-2 md:pb-8">
              <MarketingHeroVideo pausedByOverlay={pausedByOverlay} />
            </div>
          )}

          {/* Bottom-Right: Clean Pill Action Stack (Attachment 1 Rhythm) */}
          <div className="order-3 flex flex-col items-stretch gap-2.5 pb-2 sm:grid sm:grid-cols-2 md:flex md:flex-col md:items-end md:pb-12">
            {isFinance ? (
              <>
                <a
                  href={THESIS_PDF_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:min-w-[190px]"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
                    Thesis PDF (75p)
                  </span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>

                <a
                  href={FIN_SCHOLARS_DRIVE_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:min-w-[190px]"
                >
                  <span className="inline-flex items-center gap-2">
                    <FolderKanban className="h-3.5 w-3.5 text-[var(--ochre)]" />
                    Fin Scholars Drive
                  </span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>

                <a
                  href={CONTACT.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:min-w-[190px]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>

                <Link
                  href="/cv?track=finance-fintech"
                  className="inline-flex items-center justify-between gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:min-w-[190px]"
                >
                  <span>Finance CV (PDF)</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </Link>
              </>
            ) : (
              <>
                <a
                  href={CONTACT.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:min-w-[175px]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>

                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:min-w-[175px]"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>

                <a
                  href={CONTACT.githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:min-w-[175px]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>

                <Link
                  href="/cv?track=marketing"
                  className="inline-flex items-center justify-between gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:min-w-[175px]"
                >
                  <span>Marketing CV</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
