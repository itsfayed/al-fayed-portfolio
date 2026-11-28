import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { EDITORIAL_PORTRAIT, UIU_CAMPUS_IMAGES } from "@/lib/constants";
import {
  CAREERS_TIMELINE,
  LEADERSHIP_ENTRIES,
  UIU_EDUCATION,
  WORKING_PHILOSOPHY,
} from "@/data/experience";
import {
  EditorialReveal,
  ImageReveal,
  MaskReveal,
  PageEnter,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, academic foundation at United International University, career across Vertex LLC, Vector Dynamic, and bKash, and the working philosophy of Al Fayed.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <PageEnter>
      <main className="bg-[var(--canvas)]">
        {/* 01 · Editorial Biography Opening */}
        <section className="border-b border-[var(--border)] pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="editorial-container grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ochre)] uppercase">
                About · Founder Profile
              </span>

              <MaskReveal className="mt-4">
                <h1 className="font-serif-display text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.02em] text-[var(--ink)]">
                  Bridging Balance-Sheet Discipline with Brand Direction.
                </h1>
              </MaskReveal>

              <EditorialReveal delay={0.1}>
                <p className="mt-6 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
                  I am Al Fayed, a Dhaka-based Finance &amp; Fintech graduate from
                  United International University working at the intersection of
                  investment research, commercial strategy, and creative execution.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                  Across analyst responsibilities at Vertex LLC, marketing &amp;
                  creative direction at Vector Dynamic, and frontline fintech
                  operations at bKash Limited, my focus has remained consistent:
                  understand how value is generated quantitatively, then communicate
                  that value with unmistakable visual clarity.
                </p>
              </EditorialReveal>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/expertise"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-[var(--ivory-on-dark)] transition-colors hover:bg-[var(--accent)]"
                >
                  <span>Explore Expertise</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
                <Link
                  href="/cv"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Executive CV (Printable)</span>
                </Link>
              </div>
            </div>

            <ImageReveal className="mx-auto w-full max-w-[430px] border border-[var(--border)] bg-[var(--surface)] p-3">
              <div className="relative aspect-[3/4] overflow-hidden bg-[var(--obsidian)]">
                <Image
                  src={EDITORIAL_PORTRAIT}
                  alt="Al Fayed studio portrait in tailored waistcoat"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-[var(--ink-muted)]">
                <span className="font-mono-tech text-[10px] tracking-[0.08em] uppercase">
                  Dhaka · Studio Frame
                </span>
                <span>Finance &amp; Creative Strategy</span>
              </div>
            </ImageReveal>
          </div>
        </section>

        {/* 02 · How Finance & Creative Strategy Connect */}
        <section className="border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20">
          <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-[0.34fr_0.66fr]">
            <div>
              <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--ochre)] uppercase">
                The Connection
              </span>
              <h2 className="font-serif-display mt-2 text-3xl font-medium text-[var(--ink)] sm:text-4xl">
                Two Lenses, One Commercial Instinct
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <EditorialReveal>
                <h3 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
                  Analytical Foundations
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Training in corporate finance, credit underwriting, and panel
                  econometrics teaches restraint: claims require evidence, growth
                  requires unit-economic discipline, and downside risk deserves as
                  much attention as upside ambition.
                </p>
              </EditorialReveal>

              <EditorialReveal delay={0.08}>
                <h3 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
                  Creative Translation
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Markets rarely reward strong fundamentals that cannot articulate
                  their positioning. Visual direction, SaaS storytelling, and launch
                  campaigns translate sound business models into products customers
                  immediately trust.
                </p>
              </EditorialReveal>
            </div>
          </div>
        </section>

        {/* 03 · Academic Foundation — Original UIU Campus Spread */}
        <section className="border-b border-[var(--border)] bg-[var(--canvas)] py-16 sm:py-24">
          <div className="editorial-container">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--ochre)] uppercase">
                  Education &amp; Research
                </span>
                <h2 className="font-serif-display mt-2 text-4xl font-medium text-[var(--ink)] sm:text-5xl">
                  {UIU_EDUCATION.institution}
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm font-medium text-[var(--accent)]">
                  <span>{UIU_EDUCATION.degree}</span>
                  <span>·</span>
                  <span>{UIU_EDUCATION.period}</span>
                  <span>·</span>
                  <span>{UIU_EDUCATION.cgpa}</span>
                </div>

                <div className="mt-6 border-l-2 border-[var(--accent)] bg-[var(--surface)] p-5">
                  <span className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                    Undergraduate Econometric Thesis (2026)
                  </span>
                  <h3 className="font-serif-display mt-1.5 text-xl font-semibold text-[var(--ink)]">
                    {UIU_EDUCATION.thesisTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {UIU_EDUCATION.thesisNote}
                  </p>
                  <Link
                    href="/work/bangladesh-bank-profitability-thesis"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    <span>Read Thesis Dossier</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>

              {/* Preserved Original UIU Campus Photographs */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-[var(--border)] bg-[var(--surface)] p-2">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={UIU_CAMPUS_IMAGES.campus}
                      alt="United International University campus architecture"
                      fill
                      sizes="(max-width: 640px) 92vw, 320px"
                      className="object-cover"
                    />
                  </div>
                  <p className="font-mono-tech mt-2 px-1 text-[10px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                    UIU Campus Exterior
                  </p>
                </div>

                <div className="border border-[var(--border)] bg-[var(--surface)] p-2 sm:mt-8">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={UIU_CAMPUS_IMAGES.courtyard}
                      alt="United International University courtyard grounds"
                      fill
                      sizes="(max-width: 640px) 92vw, 320px"
                      className="object-cover"
                    />
                  </div>
                  <p className="font-mono-tech mt-2 px-1 text-[10px] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                    UIU Academic Courtyard
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 · Professional Experience & Governance Timeline */}
        <section className="border-b border-[var(--border)] bg-[var(--surface)] py-16 sm:py-24">
          <div className="editorial-container">
            <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--ochre)] uppercase">
              Experience &amp; Stewardship
            </span>
            <h2 className="font-serif-display mt-2 text-4xl font-medium text-[var(--ink)] sm:text-5xl">
              Professional &amp; Leadership Record
            </h2>

            <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {[...CAREERS_TIMELINE, ...LEADERSHIP_ENTRIES].map((entry) => (
                <EditorialReveal
                  key={`${entry.organization}-${entry.role}`}
                  className="grid grid-cols-1 gap-5 py-8 lg:grid-cols-[0.34fr_0.66fr]"
                >
                  <div>
                    <span className="font-mono-tech text-[11px] tracking-[0.08em] text-[var(--accent)] uppercase">
                      {entry.domain}
                    </span>
                    <div className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">
                      {entry.period}
                    </div>
                    <h3 className="font-serif-display mt-2 text-2xl font-semibold text-[var(--ink)]">
                      {entry.role}
                    </h3>
                    <div className="mt-1 text-sm font-medium text-[var(--ink-secondary)]">
                      {entry.organization}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium leading-relaxed text-[var(--ink)]">
                      {entry.summary}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {entry.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="text-sm leading-relaxed text-[var(--ink-secondary)]"
                        >
                          · {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </EditorialReveal>
              ))}
            </div>

            {/* Achievements, Certifications & Languages */}
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="border border-[var(--border)] bg-[var(--canvas)] p-6">
                <span className="font-mono-tech text-[10.5px] tracking-[0.1em] text-[var(--ochre)] uppercase">
                  Recognition
                </span>
                <ul className="mt-3 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                  {UIU_EDUCATION.achievements.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>

              <div className="border border-[var(--border)] bg-[var(--canvas)] p-6">
                <span className="font-mono-tech text-[10.5px] tracking-[0.1em] text-[var(--ochre)] uppercase">
                  Certifications
                </span>
                <ul className="mt-3 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                  {UIU_EDUCATION.certifications.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>

              <div className="border border-[var(--border)] bg-[var(--canvas)] p-6">
                <span className="font-mono-tech text-[10.5px] tracking-[0.1em] text-[var(--ochre)] uppercase">
                  Languages
                </span>
                <ul className="mt-3 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                  {UIU_EDUCATION.languages.map((lang) => (
                    <li
                      key={lang.name}
                      className="flex items-center justify-between border-b border-[var(--border)] pb-1.5 last:border-b-0"
                    >
                      <span className="font-medium text-[var(--ink)]">
                        {lang.name}
                      </span>
                      <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                        {lang.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 05 · Working Philosophy & Next Pathways */}
        <section className="bg-[var(--canvas)] py-16 sm:py-24">
          <div className="editorial-container">
            <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--ochre)] uppercase">
              Operating Principles
            </span>
            <h2 className="font-serif-display mt-2 text-4xl font-medium text-[var(--ink)] sm:text-5xl">
              Personal Working Philosophy
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {WORKING_PHILOSOPHY.map((item) => (
                <EditorialReveal
                  key={item.index}
                  className="border border-[var(--border)] bg-[var(--surface)] p-7"
                >
                  <span className="font-mono-tech text-xs text-[var(--accent)]">
                    {item.index}
                  </span>
                  <h3 className="font-serif-display mt-2 text-2xl font-semibold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.statement}
                  </p>
                </EditorialReveal>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-8">
              <Link
                href="/approach"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-[var(--ink)] uppercase hover:text-[var(--accent)]"
              >
                <span>See Strategic Approach</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-xs font-semibold text-[var(--ivory-on-dark)] hover:bg-[var(--accent-hover)]"
              >
                <span>Examine Portfolio Work</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageEnter>
  );
}
