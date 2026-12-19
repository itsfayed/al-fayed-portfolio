"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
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

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CenteredNameHero({
  activeTrack,
  onSelectTrack,
  pausedByOverlay = false,
}: CenteredNameHeroProps) {
  const prefersReduced = useReducedMotion();
  const isFinance = activeTrack === "finance-fintech";

  const roleHeading = isFinance
    ? "Finance, investment and the business of technology."
    : "Brand Strategist & Creative";

  const roleSummary = isFinance
    ? "I'm a Finance & Fintech graduate interested in investment analysis, banking research and financial technology. My work includes company valuation, financial modelling, credit assessment and data analysis."
    : "Designing brand launch systems, SaaS commercials, and performance campaigns built for lasting commercial traction.";

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-[var(--border)] bg-[var(--canvas)]",
        isFinance ? "pt-6 pb-8 sm:pt-10 sm:pb-0" : "md:min-h-[620px] lg:h-[660px]"
      )}
    >
      {/* Accessible H1 for SEO & Screen Readers */}
      <h1 className="sr-only">
        Al Fayed —{" "}
        {isFinance ? "Finance & Fintech" : "Marketing & Creatives"} Portfolio
      </h1>

      {isFinance ? (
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

          {/* Desktop 3-Column Stage: Left Positioning | Center Cutout PNG | Right Channel Pills */}
          <div className="relative z-10 mt-2 grid grid-cols-1 items-end gap-8 md:-mt-20 md:grid-cols-[0.85fr_1.15fr_0.85fr] md:gap-4 lg:-mt-28">
            {/* Bottom-Left: Role & Primary CTA */}
            <div className="order-2 pb-2 md:order-1 md:pb-12">
              <span className="font-mono-tech block text-[10.5px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
                Track 01 · Finance &amp; Fintech · {CONTACT.locationShort}
              </span>
              <h2 className="font-serif-display mt-1.5 text-3xl leading-[1.08] font-semibold text-[var(--ink)] sm:text-[34px]">
                {roleHeading}
              </h2>
              <p className="mt-2.5 max-w-[340px] text-sm leading-relaxed text-[var(--ink-secondary)]">
                {roleSummary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#selected-work"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-[var(--ivory-on-dark)] transition-colors hover:bg-[var(--accent)]"
                >
                  <span>Explore my work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>

                <button
                  type="button"
                  onClick={() => onSelectTrack("marketing")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  <span>Marketing Track</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Center Foreground: Exact Untouched Transparent Waistcoat PNG Portrait */}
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

            {/* Bottom-Right: Clean Pill Action Stack */}
            <div className="order-3 flex flex-col items-stretch gap-2.5 pb-2 sm:grid sm:grid-cols-2 md:flex md:flex-col md:items-end md:pb-12">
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
                <span>Download my CV</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="editorial-container relative grid grid-cols-1 items-center gap-8 py-6 md:h-[620px] md:grid-cols-[0.88fr_1.12fr] md:gap-0 md:py-0 lg:h-[660px]">
          {/* Left Column: Left-Aligned Name, Positioning, CTAs & Social Pills */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative z-20 flex flex-col justify-center md:py-10 md:pr-6"
          >
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span className="font-mono-tech text-[10.5px] font-medium tracking-[0.14em] text-[var(--ochre)] uppercase">
                Track 02 · Marketing &amp; Creatives
              </span>
            </div>

            {/* Left-Side Hero Display Name */}
            <div className="hero-name-left group/name mt-2.5 flex flex-wrap items-baseline whitespace-nowrap uppercase select-none">
              <motion.span
                initial={
                  prefersReduced
                    ? undefined
                    : { opacity: 0, x: -12, filter: "blur(4px)" }
                }
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.45, ease: EASE }}
                className="hero-word-outline mr-2.5 transition-transform duration-500 ease-out group-hover/name:-translate-x-0.5 sm:mr-3"
              >
                AL
              </motion.span>
              <motion.span
                initial={
                  prefersReduced
                    ? undefined
                    : { opacity: 0, x: 10, filter: "blur(4px)" }
                }
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.48, delay: 0.06, ease: EASE }}
                className="text-[var(--ink)] transition-transform duration-500 ease-out group-hover/name:translate-x-0.5"
              >
                FAYED
              </motion.span>
            </div>

            <h2 className="font-serif-display mt-4 text-3xl leading-[1.08] font-semibold text-[var(--ink)] sm:text-[36px]">
              {roleHeading}
            </h2>
            <p className="mt-2.5 max-w-[400px] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
              {roleSummary}
            </p>

            {/* Primary CTA Row */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="#selected-work"
                className="group/cta inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-[var(--ivory-on-dark)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent)]"
              >
                <span>Explore Works</span>
                <span
                  aria-hidden="true"
                  className="relative inline-flex h-3.5 w-3.5 items-center justify-center overflow-hidden"
                >
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover/cta:translate-x-3.5 group-hover/cta:-translate-y-3.5"
                    strokeWidth={1.75}
                  />
                  <ArrowUpRight
                    className="absolute h-3.5 w-3.5 -translate-x-3.5 translate-y-3.5 transition-transform duration-300 ease-out group-hover/cta:translate-x-0 group-hover/cta:translate-y-0"
                    strokeWidth={1.75}
                  />
                </span>
              </a>

              <button
                type="button"
                onClick={() => onSelectTrack("finance-fintech")}
                className="group/track inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                <span>Finance Track</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/track:translate-x-1"
                  strokeWidth={1.75}
                />
              </button>
            </div>

            {/* Clean Horizontal Channel Pills Along Bottom-Left */}
            <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-5">
              <a
                href={CONTACT.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={CONTACT.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>

              <Link
                href="/cv?track=marketing"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] shadow-[0_1px_2px_rgba(21,21,19,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Marketing CV</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Wider Seamless Background-Dissolved Video Stage */}
          <div className="relative z-10 w-full md:-mr-8 md:h-[620px] lg:-mr-12 lg:h-[660px]">
            <MarketingHeroVideo pausedByOverlay={pausedByOverlay} />
          </div>
        </div>
      )}
    </section>
  );
}
