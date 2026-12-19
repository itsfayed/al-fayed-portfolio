"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  FileDown,
  FileText,
  FolderKanban,
  MapPin,
} from "lucide-react";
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
    ? "I work on company valuation, banking research, credit assessment and financial modelling."
    : "Designing brand launch systems, SaaS commercials, and performance campaigns built for lasting commercial traction.";

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-[var(--border)] bg-[var(--canvas)]",
        isFinance ? "pt-8 pb-0 sm:pt-12 lg:pt-14" : "md:min-h-[620px] lg:h-[660px]"
      )}
    >
      {/* Accessible H1 for SEO & Screen Readers */}
      <h1 className="sr-only">
        Al Fayed —{" "}
        {isFinance ? "Finance & Fintech" : "Marketing & Creatives"} Portfolio
      </h1>

      {isFinance ? (
        <div className="editorial-container relative">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-8">
            {/* Left Column: Clean Split Editorial Intro (Image 1 inspired) */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="relative z-10 pb-4 lg:pb-14"
            >
              <span className="inline-block text-sm font-medium text-[var(--ink-muted)]">
                Hello, I&apos;m
              </span>

              <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 text-[clamp(2.85rem,6vw,4.75rem)] leading-[0.98] font-extrabold tracking-[-0.03em] uppercase">
                <span className="text-[var(--ink)]">AL</span>
                <span className="text-[var(--accent)]">FAYED</span>
              </div>

              <p className="font-mono-tech mt-3 text-[11px] font-medium tracking-[0.16em] text-[var(--ink-secondary)] uppercase">
                Finance &amp; Fintech Graduate · Vertex LLC Intern
              </p>

              <div className="mt-5 h-[2px] w-10 bg-[var(--accent)]" />

              <h2 className="font-serif-display mt-5 max-w-[24ch] text-2xl leading-[1.2] font-medium text-[var(--ink)] sm:text-[28px]">
                {roleHeading}
              </h2>

              <p className="mt-2.5 max-w-[46ch] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
                {roleSummary}
              </p>

              {/* Primary CTA Row */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#selected-work"
                  className="group/cta inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-semibold text-[var(--ivory-on-dark)] shadow-[0_8px_20px_-8px_rgba(47,69,56,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
                >
                  <span>Explore my work</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </a>

                <Link
                  href="/cv?track=finance-fintech"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-xs font-semibold text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <FileDown className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.75} />
                  <span>Download my CV</span>
                </Link>

                <button
                  type="button"
                  onClick={() => onSelectTrack("marketing")}
                  className="inline-flex items-center gap-1 px-2 py-2 text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>Marketing Track</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>

              {/* Clean Status & Quick Resource Row */}
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[var(--border)] pt-5 text-xs text-[var(--ink-secondary)]">
                <span className="inline-flex items-center gap-2 font-medium text-[var(--ink)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3a8756] opacity-50 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2f6e46]" />
                  </span>
                  Open to Finance &amp; Fintech roles
                </span>

                <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--ochre)]" />
                  {CONTACT.locationShort}
                </span>

                <a
                  href={THESIS_PDF_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
                >
                  <span>Thesis PDF</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                <a
                  href={FIN_SCHOLARS_DRIVE_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
                >
                  <span>Drive Folder</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </motion.div>

            {/* Right Column: Portrait Framed in Soft Sage Circle + Floating Info Cards */}
            <div className="relative mx-auto flex w-full max-w-[460px] items-end justify-center pt-4 lg:max-w-none lg:pt-2">
              {/* Soft Concentric Sage Backdrop */}
              <motion.div
                aria-hidden="true"
                initial={prefersReduced ? undefined : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: EASE }}
                className="pointer-events-none absolute bottom-6 left-1/2 h-[310px] w-[310px] -translate-x-1/2 rounded-full bg-[#dce5de] sm:h-[380px] sm:w-[380px] lg:h-[410px] lg:w-[410px]"
              >
                <span className="absolute -inset-4 rounded-full border border-[var(--accent)]/12" />
                <span className="absolute -inset-9 hidden rounded-full border border-dashed border-[var(--ochre)]/20 sm:block" />
              </motion.div>

              {/* Transparent Waistcoat Cutout Portrait */}
              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                className="relative z-10 flex items-end justify-center"
              >
                <Image
                  src={HERO_CUTOUT_PORTRAIT}
                  alt="Al Fayed in white collared shirt and charcoal waistcoat"
                  width={682}
                  height={1024}
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 82vw, 420px"
                  className="h-auto max-h-[410px] w-auto object-contain object-bottom drop-shadow-[0_18px_30px_rgba(21,21,19,0.12)] sm:max-h-[470px] lg:max-h-[520px]"
                />
              </motion.div>

              {/* Floating Metadata Badges (Desktop / Tablet) */}
              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
                className="absolute top-12 right-0 z-20 hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/92 px-4 py-3 shadow-[0_12px_28px_-14px_rgba(21,21,19,0.18)] backdrop-blur-sm sm:block lg:right-8"
              >
                <span className="font-mono-tech block text-[9.5px] font-medium tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                  Current role
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-[var(--ink)]">
                  Vertex LLC Intern
                </span>
                <span className="block text-[11px] text-[var(--accent)]">
                  Fin Scholars Program
                </span>
              </motion.div>

              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
                className="absolute bottom-14 left-0 z-20 hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/92 px-4 py-3 shadow-[0_12px_28px_-14px_rgba(21,21,19,0.18)] backdrop-blur-sm sm:block lg:left-2"
              >
                <span className="font-mono-tech block text-[9.5px] font-medium tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                  Education
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-[var(--ink)]">
                  BBA Finance &amp; Fintech
                </span>
                <span className="block text-[11px] text-[var(--ink-muted)]">
                  UIU · 2021–2026
                </span>
              </motion.div>

              {/* Far-Right Vertical Icon Rail (Desktop, Image 1 inspired) */}
              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="absolute right-0 bottom-14 z-20 hidden flex-col gap-2 xl:flex"
              >
                <a
                  href={CONTACT.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] font-sans text-xs font-bold text-[var(--ink-secondary)] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--ivory-on-dark)]"
                >
                  in
                </a>
                <a
                  href={CONTACT.githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] font-mono-tech text-[10.5px] font-semibold text-[var(--ink-secondary)] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--ivory-on-dark)]"
                >
                  GH
                </a>
                <a
                  href={THESIS_PDF_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Thesis PDF"
                  title="Thesis PDF"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--ivory-on-dark)]"
                >
                  <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
                <a
                  href={FIN_SCHOLARS_DRIVE_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Project Drive Folder"
                  title="Project Drive Folder"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--ivory-on-dark)]"
                >
                  <FolderKanban className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              </motion.div>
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
