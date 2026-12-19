"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import type { PracticeTrack } from "@/types/portfolio";
import { CONTACT, EDITORIAL_PORTRAIT } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface CvDocumentSwitcherProps {
  initialTrack?: PracticeTrack;
}

export function CvDocumentSwitcher({
  initialTrack = "finance-fintech",
}: CvDocumentSwitcherProps) {
  const [cvTrack, setCvTrack] = useState<PracticeTrack>(initialTrack);

  return (
    <div className="min-h-screen bg-[var(--canvas)] px-4 py-8 text-[var(--ink)] sm:px-8 print:bg-white print:p-0">
      {/* Control Bar */}
      <div className="no-print mx-auto mb-6 flex max-w-[900px] flex-wrap items-center justify-between gap-3 border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={cvTrack === "marketing" ? "/marketing" : "/"}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Back to Portfolio</span>
          </Link>

          <div className="inline-flex border border-[var(--border-strong)] bg-[var(--canvas)] p-0.5">
            <button
              type="button"
              onClick={() => setCvTrack("marketing")}
              className={cn(
                "px-3.5 py-1.5 text-xs font-semibold transition-colors",
                cvTrack === "marketing"
                  ? "bg-[var(--accent)] text-[var(--ivory-on-dark)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              )}
            >
              Marketing &amp; Creatives CV
            </button>
            <button
              type="button"
              onClick={() => setCvTrack("finance-fintech")}
              className={cn(
                "px-3.5 py-1.5 text-xs font-semibold transition-colors",
                cvTrack === "finance-fintech"
                  ? "bg-[var(--ink)] text-[var(--ivory-on-dark)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              )}
            >
              Finance &amp; Fintech CV
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--ivory-on-dark)] transition-colors hover:bg-[var(--accent-hover)]"
        >
          <Printer className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* Printable A4 Sheet */}
      <article className="print-sheet mx-auto max-w-[900px] border border-[var(--border)] bg-white px-8 py-9 text-[#141414] shadow-lg sm:px-12 sm:py-10">
        {cvTrack === "marketing" ? (
          <>
            <header className="mb-4 flex items-center justify-between gap-4 border-b-2 border-[#1b365d] pb-4">
              <div>
                <h1 className="font-serif-display text-[38px] leading-none font-bold tracking-tight text-[#1b365d]">
                  AL FAYED
                </h1>
                <div className="mt-1 text-[13.5px] font-semibold text-[#333333]">
                  Marketing Executive (Design &amp; Creatives)
                </div>
                <div className="mt-1.5 text-[12.5px] leading-relaxed text-[#444444]">
                  <strong>Phone:</strong> {CONTACT.phoneDisplay} &nbsp;|&nbsp;{" "}
                  <strong>Email:</strong> {CONTACT.email} &nbsp;|&nbsp;{" "}
                  <strong>LinkedIn:</strong> {CONTACT.linkedinDisplay}
                  <br />
                  <strong>Address:</strong> {CONTACT.address}
                </div>
              </div>
              <Image
                src={EDITORIAL_PORTRAIT}
                alt="Al Fayed"
                width={172}
                height={208}
                className="h-[104px] w-[86px] shrink-0 border border-black/15 object-cover object-top"
              />
            </header>

            <div>
              <h2 className="font-mono-tech mt-3.5 mb-2 border-b border-[#cbd5e1] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1b365d] uppercase">
                Profile
              </h2>
              <p className="mb-3 text-[12.5px] leading-relaxed text-[#222222]">
                Finance &amp; Fintech graduate with a marketing-focused skill
                set, combining market research, data interpretation, and
                budgeting with hands-on creative work for digital marketing.
                Experienced in building brand content, planning campaigns, and
                using performance data to improve results.
              </p>

              <h2 className="font-mono-tech mt-3.5 mb-2 border-b border-[#cbd5e1] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1b365d] uppercase">
                Professional Experience
              </h2>
              <div className="mb-2.5">
                <div className="flex justify-between text-[13px] font-bold">
                  <span>
                    Marketing Executive (Design &amp; Creatives), Vector Dynamic
                  </span>
                  <span>Feb 2026 – Present</span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12.5px] leading-relaxed text-[#222222]">
                  <li>
                    Design posters, brand lookbooks, and social media creatives
                    to support brand growth and visibility.
                  </li>
                  <li>
                    Produce promotional videos, SaaS product commercials, and
                    short-form Reels for marketing campaigns.
                  </li>
                </ul>
              </div>

              <div className="mb-2.5">
                <div className="flex justify-between text-[13px] font-bold">
                  <span>bKash Limited, Customer Service Representative</span>
                  <span>Jul 2023 – Dec 2023</span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12.5px] leading-relaxed text-[#222222]">
                  <li>
                    Managed and resolved 20,000+ customer transactional queries
                    involving mobile financial services.
                  </li>
                </ul>
              </div>

              <h2 className="font-mono-tech mt-3.5 mb-2 border-b border-[#cbd5e1] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1b365d] uppercase">
                Digital Marketing &amp; Creatives
              </h2>
              <ul className="list-disc space-y-0.5 pl-4 text-[12.5px] leading-relaxed text-[#222222]">
                <li>
                  <strong>Brand &amp; product launches:</strong> Campaign
                  lookbooks, 4-piece product palettes, and studio spec posters
                  (SHIFTS+ WW&apos;26).
                </li>
                <li>
                  <strong>Ad creatives:</strong> Facebook/Instagram ad visuals,
                  carousels, and conversion copy.
                </li>
                <li>
                  <strong>Video &amp; motion:</strong> B2B SaaS commercials,
                  documentary video essays, and 9:16 Reels/Shorts.
                </li>
              </ul>

              <h2 className="font-mono-tech mt-3.5 mb-2 border-b border-[#cbd5e1] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1b365d] uppercase">
                Education
              </h2>
              <div className="mb-2 flex justify-between text-[13px] font-bold">
                <span>
                  United International University, BBA in Finance &amp; Fintech
                  (CGPA: 3.01/4.0)
                </span>
                <span>2021 – 2026</span>
              </div>

              <h2 className="font-mono-tech mt-3.5 mb-2 border-b border-[#cbd5e1] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1b365d] uppercase">
                Achievements &amp; Skills
              </h2>
              <ul className="list-disc space-y-0.5 pl-4 text-[12.5px] leading-relaxed text-[#222222]">
                <li>
                  <strong>Semi-Finalist:</strong> Brand Master 3.0 (UIU
                  Marketing Forum) &nbsp;|&nbsp; <strong>Treasurer:</strong> UIU
                  Debate Club (2023–2025).
                </li>
                <li>
                  <strong>Skills:</strong> Social Media Marketing, Paid Ad
                  Creatives, Canva, Video Editing, AI Design Tools, Campaign
                  Budgeting, Excel, Tableau.
                </li>
                <li>
                  <strong>Languages:</strong> English (Fluent), Bengali
                  (Native), German (A1).
                </li>
              </ul>
            </div>
          </>
        ) : (
          <div className="text-[#181818]">
            <header className="mb-3.5 text-center">
              <h1 className="font-serif-display text-[32px] leading-none font-bold tracking-[0.04em] text-[#1b365d]">
                AL FAYED
              </h1>
              <div className="mt-1.5 text-[12.5px] font-semibold text-[#222222]">
                Finance &amp; Fintech &nbsp;|&nbsp; Financial Analysis
                &nbsp;|&nbsp; Banking Research &amp; Modelling
              </div>
              <div className="mt-1 text-[12px] leading-snug text-[#333333]">
                {CONTACT.phoneDisplay} &nbsp;|&nbsp;{" "}
                <a
                  href={CONTACT.emailHref}
                  className="hover:underline"
                >
                  {CONTACT.email}
                </a>{" "}
                &nbsp;|&nbsp;{" "}
                <a
                  href={CONTACT.linkedinHref}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  {CONTACT.linkedinDisplay}
                </a>{" "}
                &nbsp;|&nbsp;{" "}
                <a
                  href="https://www.iamfayed.me"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  iamfayed.me
                </a>
                <br />
                {CONTACT.locationShort}
              </div>
            </header>

            {/* PROFILE */}
            <h2 className="mt-3 mb-1.5 border-b border-[#1b365d] pb-0.5 text-[11.5px] font-bold tracking-[0.06em] text-[#1b365d] uppercase">
              Profile
            </h2>
            <p className="mb-2.5 text-[12px] leading-[1.45] text-[#222222]">
              Finance &amp; Fintech graduate from United International
              University with internship work in company valuation, due
              diligence, bank and NBFI screening, financial modelling and credit
              assessment, plus prior customer service experience at bKash
              Limited. Works with Microsoft Excel, Python (pandas, statsmodels)
              and Tableau.
            </p>

            {/* EXPERIENCE */}
            <h2 className="mt-3 mb-1.5 border-b border-[#1b365d] pb-0.5 text-[11.5px] font-bold tracking-[0.06em] text-[#1b365d] uppercase">
              Experience
            </h2>
            <div className="mb-2">
              <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
                <span>
                  <strong className="font-bold">Financial Analyst Intern</strong>
                  , <em className="italic">Vertex LLC (Fin Scholars Program)</em>
                </span>
                <span className="shrink-0 text-[12px]">Jul 2026 – Present</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12px] leading-[1.42] text-[#222222]">
                <li>
                  Completed a private equity investment case on GoldKinen
                  covering due diligence, company valuation, MOIC and IRR
                  calculations and sensitivity analysis, ending with an
                  &ldquo;Invest, subject to conditions&rdquo; recommendation.
                </li>
                <li>
                  Screened 15 listed banks and 15 NBFIs using EPS, NAV, P/E
                  ratio, dividend history and NPL ratios, then reviewed weaker
                  banks for further turnaround analysis.
                </li>
                <li>
                  Prepared a credit assessment SOP with borrower documentation
                  checklists and sample forms alongside a comparison of global
                  and Bangladeshi credit rating systems.
                </li>
                <li>
                  Built a three-to-five-year P2P education financing model with
                  pricing structures and break-even scenarios (conservative,
                  normal and high-growth).
                </li>
              </ul>
            </div>

            <div className="mb-2.5">
              <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
                <span>
                  <strong className="font-bold">
                    Customer Service Representative
                  </strong>
                  , <em className="italic">bKash Limited</em>
                </span>
                <span className="shrink-0 text-[12px]">Jul 2023 – Dec 2023</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12px] leading-[1.42] text-[#222222]">
                <li>
                  Resolved more than 20,000 customer queries on mobile financial
                  service transactions over six months.
                </li>
                <li>
                  Investigated transaction discrepancies and customer complaints
                  across digital payment flows.
                </li>
              </ul>
            </div>

            {/* RESEARCH */}
            <h2 className="mt-3 mb-1.5 border-b border-[#1b365d] pb-0.5 text-[11.5px] font-bold tracking-[0.06em] text-[#1b365d] uppercase">
              Research
            </h2>
            <div className="mb-2.5">
              <div className="text-[12.5px] font-bold">
                Determinants of Bank Profitability in Bangladesh: A Panel Data
                Analysis of Listed Commercial Banks
              </div>
              <div className="flex items-baseline justify-between gap-2 text-[12px]">
                <em className="italic">
                  Undergraduate Thesis, United International University
                </em>
                <span className="shrink-0">2026</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12px] leading-[1.42] text-[#222222]">
                <li>
                  Collected 142 bank-year observations (15 DSE-listed commercial
                  banks, 2016–2025) from audited annual reports.
                </li>
                <li>
                  Estimated fixed-effects panel models in Python (within{" "}
                  <em className="italic">R</em>
                  <sup>2</sup> = 0.73), tested across 32 specifications and a
                  9,999-repetition bootstrap.
                </li>
                <li>
                  Capital adequacy was the most consistent positive factor
                  associated with bank profitability across tested models
                  (positive in 32 of 32, significant in 27 of 32).
                </li>
                <li>
                  The baseline model did not find a statistically significant
                  NPL effect; documented disclosed provision shortfalls at
                  distressed banks.
                </li>
              </ul>
            </div>

            {/* SKILLS */}
            <h2 className="mt-3 mb-1.5 border-b border-[#1b365d] pb-0.5 text-[11.5px] font-bold tracking-[0.06em] text-[#1b365d] uppercase">
              Skills
            </h2>
            <dl className="mb-2.5 grid grid-cols-[128px_1fr] gap-x-4 gap-y-0.5 text-[12px] leading-[1.42] text-[#222222]">
              <dt className="font-bold text-[#141414]">Finance</dt>
              <dd>
                Financial analysis, financial modelling, company valuation, due
                diligence, budgeting, financial reporting, ratio analysis,
                credit assessment
              </dd>
              <dt className="font-bold text-[#141414]">Financial operations</dt>
              <dd>
                Knowledge and familiarity: invoicing, accounts receivable,
                debtor ageing, payroll reporting, bookkeeping, bank
                reconciliation, Xero, QuickBooks
              </dd>
              <dt className="font-bold text-[#141414]">Data &amp; tech</dt>
              <dd>
                Microsoft Excel, Python (pandas, statsmodels), Tableau, R
                (Basic)
              </dd>
              <dt className="font-bold text-[#141414]">Other tools</dt>
              <dd>Microsoft Word, PowerPoint, AI tools, prompt writing</dd>
              <dt className="font-bold text-[#141414]">Languages</dt>
              <dd>Bengali (Native), English (Fluent)</dd>
            </dl>

            {/* EDUCATION */}
            <h2 className="mt-3 mb-1.5 border-b border-[#1b365d] pb-0.5 text-[11.5px] font-bold tracking-[0.06em] text-[#1b365d] uppercase">
              Education
            </h2>
            <div className="mb-1.5">
              <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
                <span>
                  <strong className="font-bold">
                    United International University
                  </strong>
                  , <em className="italic">BBA in Finance &amp; Fintech</em>
                </span>
                <span className="shrink-0 text-[12px]">2021 – 2026</span>
              </div>
              <div className="text-[12px] text-[#222222]">CGPA: 3.05/4.00</div>
            </div>
            <div className="mb-2.5">
              <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
                <span>
                  <strong className="font-bold">
                    International Islamic University Chittagong
                  </strong>
                  , <em className="italic">BBA studies (transferred to UIU)</em>
                </span>
                <span className="shrink-0 text-[12px]">
                  Jun 2020 – Dec 2020
                </span>
              </div>
              <div className="text-[12px] text-[#222222]">CGPA: 3.49/4.00</div>
            </div>

            {/* LEADERSHIP */}
            <h2 className="mt-3 mb-1.5 border-b border-[#1b365d] pb-0.5 text-[11.5px] font-bold tracking-[0.06em] text-[#1b365d] uppercase">
              Leadership
            </h2>
            <div className="mb-1.5">
              <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
                <span>
                  <strong className="font-bold">Treasurer</strong>,{" "}
                  <em className="italic">UIU Debate Club</em>
                </span>
                <span className="shrink-0 text-[12px]">Jul 2023 – Sep 2025</span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[12px] leading-[1.42] text-[#222222]">
                <li>
                  Tracked more than BDT 170,220 in club funds across events and
                  tournaments.
                </li>
              </ul>
            </div>
            <div className="mb-2.5">
              <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
                <span>
                  <strong className="font-bold">
                    Accounts Executive Planner
                  </strong>
                  , <em className="italic">UIU Business Club</em>
                </span>
                <span className="shrink-0 text-[12px]">Dec 2023 – Nov 2024</span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[12px] leading-[1.42] text-[#222222]">
                <li>Prepared financial statements for club activities.</li>
              </ul>
            </div>

            {/* ACHIEVEMENTS & CERTIFICATIONS */}
            <h2 className="mt-3 mb-1.5 border-b border-[#1b365d] pb-0.5 text-[11.5px] font-bold tracking-[0.06em] text-[#1b365d] uppercase">
              Achievements &amp; Certifications
            </h2>
            <ul className="list-disc space-y-0.5 pl-4 text-[12px] leading-[1.42] text-[#222222]">
              <li>
                Semi-Finalist, Brand Master 3.0 (intra-university competition,
                UIU Marketing Forum)
              </li>
              <li>
                Organizer &amp; Debater, Shahid Irfan Bhuiyan Sharak Debate
                Competition 2024
              </li>
              <li>
                Microsoft Office Proficiency Certification (Word, Excel,
                PowerPoint)
              </li>
            </ul>
          </div>
        )}
      </article>
    </div>
  );
}
