import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CONTACT, HERO_CUTOUT_PORTRAIT } from "@/lib/constants";
import { DISCIPLINES } from "@/data/expertise";
import { FEATURED_HOME_CASE_SLUGS, getCasesBySlugs } from "@/data/cases";
import {
  EditorialReveal,
  ImageReveal,
  MaskReveal,
  PageEnter,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { CaseStudyCard } from "@/components/work/CaseStudyCard";

export const metadata: Metadata = {
  title: "Al Fayed — Brand Strategy, Marketing & Finance Intelligence",
  description:
    "Multi-page personal portfolio of Al Fayed — combining private equity & banking intelligence with brand positioning, campaign strategy, and creative execution.",
  alternates: {
    canonical: "/",
  },
};

const CREDIBILITY_INDICATORS = [
  { label: "Vector Dynamic", detail: "Marketing Executive (Design & Creatives)" },
  { label: "Vertex LLC", detail: "Financial Analyst Intern · Fin Scholars" },
  { label: "bKash Limited", detail: "20,000+ MFS Transactions Resolved" },
  { label: "UIU Dhaka", detail: "BBA in Finance & Fintech · 2021–2026" },
  { label: "UIU Debate Club", detail: "Treasurer · BDT 170,220+ Governed" },
  { label: "Brand Master 3.0", detail: "Semi-Finalist · UIU Marketing Forum" },
] as const;

const APPROACH_PREVIEW = [
  {
    step: "01",
    title: "Diagnose Commercial Reality",
    summary:
      "Interrogate financial structure, unit economics, and market friction before making strategic recommendations.",
  },
  {
    step: "02",
    title: "Architect the Positioning",
    summary:
      "Synthesize quantitative findings into clear brand hierarchies, valuation theses, and audience pathways.",
  },
  {
    step: "03",
    title: "Execute Without Dilution",
    summary:
      "Deliver art-directed campaigns, SaaS films, and institutional models directly from strategy to launch.",
  },
] as const;

export default function HomePage() {
  const featuredCases = getCasesBySlugs(FEATURED_HOME_CASE_SLUGS);
  const leadCase = featuredCases[0];
  const secondaryCases = featuredCases.slice(1, 5);

  return (
    <PageEnter>
      <main>
        {/* 01 · Hero — Asymmetric Editorial Opening */}
        <section className="border-b border-[var(--border)] bg-[var(--canvas)]">
          <div className="editorial-container grid grid-cols-1 items-end gap-10 pt-10 pb-0 sm:pt-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:pt-16">
            <div className="pb-12 sm:pb-16 lg:pb-20">
              <div className="inline-flex items-center gap-2.5 border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span className="font-mono-tech text-[10.5px] font-medium tracking-[0.12em] text-[var(--ink-secondary)] uppercase">
                  {CONTACT.locationShort} · Finance × Brand Strategy
                </span>
              </div>

              <MaskReveal className="mt-7">
                <h1 className="font-serif-display text-[clamp(2.85rem,6.1vw,5.4rem)] leading-[0.96] font-medium tracking-[-0.025em] text-[var(--ink)]">
                  Analytical Rigor.{" "}
                  <span className="italic text-[var(--accent)]">
                    Creative
                  </span>{" "}
                  Authority.
                </h1>
              </MaskReveal>

              <EditorialReveal delay={0.1}>
                <p className="mt-6 max-w-[560px] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
                  I am <strong className="font-semibold text-[var(--ink)]">Al Fayed</strong> —
                  a Finance &amp; Fintech analyst and brand-led marketing strategist
                  bridging private equity &amp; banking intelligence with commercial
                  positioning and creative direction.
                </p>
              </EditorialReveal>

              <EditorialReveal delay={0.16}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-xs font-semibold tracking-[0.02em] text-[var(--ivory-on-dark)] transition-colors hover:bg-[var(--accent)]"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>

                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>About Al Fayed</span>
                  </Link>
                </div>
              </EditorialReveal>

              {/* Micro Index Footer inside Hero */}
              <EditorialReveal delay={0.22}>
                <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-[var(--border)] pt-6 sm:max-w-[520px]">
                  <div>
                    <dt className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                      Financial Cases
                    </dt>
                    <dd className="font-serif-display mt-1 text-2xl font-semibold text-[var(--ink)]">
                      05 Mandates
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                      Campaigns &amp; Films
                    </dt>
                    <dd className="font-serif-display mt-1 text-2xl font-semibold text-[var(--ink)]">
                      18 Works
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                      Disciplines
                    </dt>
                    <dd className="font-serif-display mt-1 text-2xl font-semibold text-[var(--ink)]">
                      03 Core
                    </dd>
                  </div>
                </dl>
              </EditorialReveal>
            </div>

            {/* Portrait Column with Transparent Original-Dressing PNG */}
            <div className="relative mx-auto flex w-full max-w-[490px] items-end justify-center lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-8 bottom-0 border border-[var(--border-strong)] bg-[var(--surface-muted)]/70"
              />
              <ImageReveal className="relative z-10 w-full max-w-[430px] pt-4">
                <Image
                  src={HERO_CUTOUT_PORTRAIT}
                  alt="Al Fayed in formal waistcoat and white collared shirt"
                  width={682}
                  height={1024}
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 90vw, 430px"
                  className="mx-auto h-auto max-h-[550px] w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(21,21,19,0.08)]"
                />
              </ImageReveal>
            </div>
          </div>
        </section>

        {/* 02 · Positioning Manifesto Interlude */}
        <section className="border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20">
          <div className="editorial-container grid grid-cols-1 gap-8 lg:grid-cols-[0.35fr_0.65fr] lg:items-start">
            <div>
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
                Positioning
              </span>
              <p className="mt-2 text-xs text-[var(--ink-muted)]">
                Commercial Fundamentals × Creative Direction
              </p>
            </div>

            <EditorialReveal>
              <h2 className="font-serif-display text-[clamp(1.75rem,3.3vw,2.75rem)] leading-[1.18] font-normal text-[var(--ink)]">
                Most practitioners operate on only one side of value creation—either
                modelling numbers without understanding market desire, or crafting
                campaigns detached from commercial economics.
              </h2>
              <p className="mt-5 max-w-[660px] text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                My work connects both. From screening Dhaka Stock Exchange banks and
                building MOIC/IRR investment cases to directing apparel launch
                lookbooks and SaaS commercials, strategy always stays tethered to
                measurable business reality.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-[var(--accent)] uppercase hover:underline"
              >
                <span>Read the Background Story</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </EditorialReveal>
          </div>
        </section>

        {/* 03 · Selected Expertise — Three Interconnected Disciplines */}
        <section className="border-b border-[var(--border)] bg-[var(--canvas)] py-16 sm:py-24">
          <div className="editorial-container">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
              <div>
                <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--ochre)] uppercase">
                  Capabilities
                </span>
                <h2 className="font-serif-display mt-2 text-4xl font-medium text-[var(--ink)] sm:text-5xl">
                  Core Disciplines
                </h2>
              </div>
              <Link
                href="/expertise"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                <span>Explore Full Expertise Matrix</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {DISCIPLINES.map((discipline) => (
                <StaggerItem key={discipline.slug}>
                  <Link
                    href={`/expertise/${discipline.slug}`}
                    className="group flex h-full flex-col justify-between border border-[var(--border)] bg-[var(--surface)] p-7 transition-colors hover:border-[var(--accent)]"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                        <span className="font-mono-tech text-xs font-medium text-[var(--accent)]">
                          {discipline.index}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                          strokeWidth={1.6}
                        />
                      </div>

                      <h3 className="font-serif-display mt-5 text-[28px] leading-tight font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                        {discipline.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {discipline.headline}
                      </p>

                      <ul className="mt-5 space-y-1.5 border-t border-[var(--border)] pt-4">
                        {discipline.capabilities.slice(0, 3).map((cap) => (
                          <li
                            key={cap.title}
                            className="text-xs text-[var(--ink-secondary)]"
                          >
                            · {cap.title}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                      <span>Open Discipline Dossier</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* 04 · Curated Featured Work — Asymmetric Cross-Disciplinary Showcase */}
        <section className="border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-24">
          <div className="editorial-container">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
              <div>
                <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--ochre)] uppercase">
                  Selected Evidence
                </span>
                <h2 className="font-serif-display mt-2 text-4xl font-medium text-[var(--ink)] sm:text-5xl">
                  Curated Work
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>View Complete Portfolio (23)</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>

            {leadCase ? (
              <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <CaseStudyCard entry={leadCase} featured priority />
                </div>
                <div className="lg:col-span-5">
                  {secondaryCases[0] ? (
                    <CaseStudyCard entry={secondaryCases[0]} />
                  ) : null}
                </div>
              </div>
            ) : null}

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {secondaryCases.slice(1).map((entry) => (
                <CaseStudyCard
                  key={entry.item.slug}
                  entry={entry}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 05 · Approach Teaser (Obsidian Contrast Band) */}
        <section className="border-b border-white/10 bg-[var(--obsidian)] py-16 text-[var(--ivory-on-dark)] sm:py-24">
          <div className="editorial-container">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-6">
              <div>
                <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[#b8a581] uppercase">
                  Methodology
                </span>
                <h2 className="font-serif-display mt-2 text-4xl font-normal text-white sm:text-5xl">
                  How Problems Get Solved
                </h2>
              </div>
              <Link
                href="/approach"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2 text-xs font-medium text-white transition-colors hover:border-white"
              >
                <span>Examine the 6-Stage Process</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {APPROACH_PREVIEW.map((item) => (
                <EditorialReveal
                  key={item.step}
                  className="border border-white/10 bg-[var(--obsidian-elevated)] p-7"
                >
                  <span className="font-mono-tech text-xs text-[#b8a581]">
                    {item.step}
                  </span>
                  <h3 className="font-serif-display mt-3 text-2xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#b9b4a8]">
                    {item.summary}
                  </p>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 06 · Verified Credibility Indicators & Closing Pathways */}
        <section className="bg-[var(--canvas)] py-16 sm:py-20">
          <div className="editorial-container">
            <span className="font-mono-tech block text-[11px] tracking-[0.12em] text-[var(--ochre)] uppercase">
              Verified Track Record
            </span>
            <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--ink)] sm:text-4xl">
              Selected Roles &amp; Credentials
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
              {CREDIBILITY_INDICATORS.map((item) => (
                <div key={item.label} className="bg-[var(--surface)] p-6">
                  <div className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
                    {item.label}
                  </div>
                  <div className="mt-1 text-xs text-[var(--ink-secondary)]">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border border-[var(--border)] bg-[var(--surface-muted)] p-7 sm:p-9">
              <div>
                <h3 className="font-serif-display text-2xl font-medium text-[var(--ink)] sm:text-3xl">
                  Explore the full story or start a collaboration.
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                  Navigate directly to detailed expertise dossiers, background narrative,
                  or direct contact channels.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/expertise"
                  className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  Expertise
                </Link>
                <Link
                  href="/work"
                  className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  Work Index
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[var(--ivory-on-dark)] hover:bg-[var(--accent-hover)]"
                >
                  <span>Contact Al Fayed</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageEnter>
  );
}
