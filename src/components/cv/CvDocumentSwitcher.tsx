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
                &nbsp;|&nbsp; AI-Enabled Research and Digital Tools
              </div>
              <div className="mt-1 text-[12px] leading-snug text-[#333333]">
                +880 1741-516639 &nbsp;|&nbsp;{" "}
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
                  href="https://iamfayed.me"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  iamfayed.me
                </a>
                <br />
                Bashundhara R/A, Dhaka-1212
              </div>
            </header>

            {/* PROFILE */}
            <h2 className="mt-3 mb-1.5 border-b border-[#1b365d] pb-0.5 text-[11.5px] font-bold tracking-[0.06em] text-[#1b365d] uppercase">
              Profile
            </h2>
            <p className="mb-2.5 text-[12px] leading-[1.45] text-[#222222]">
              Finance &amp; Fintech BBA graduate with internship experience in
              valuation, due diligence, bank and NBFI screening and credit
              documentation, plus frontline mobile financial services experience
              at bKash, where I handled 20,000+ customer queries. Combines
              finance knowledge with practical AI skills in prompting, website
              building and video making.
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
                  <strong>
                    Recommended &ldquo;invest, subject to conditions&rdquo;
                  </strong>{" "}
                  on GoldKinen, a digital gold fintech, after due diligence,
                  valuation, MOIC/IRR and scenario analysis.
                </li>
                <li>
                  <strong>Pinpointed the 3 weakest banks</strong> for turnaround
                  analysis by screening 15 banks and 15 NBFIs on EPS, NAV, P/E,
                  dividend and NPL data.
                </li>
                <li>
                  <strong>Structured credit assessment</strong> by designing an
                  SOP with borrower checklists and sample forms, alongside a
                  global vs. Bangladeshi credit rating comparison.
                </li>
                <li>
                  <strong>Tested business viability</strong> of an education
                  funding platform with 3–5 year projections, pricing and
                  break-even scenarios.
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
                  <strong>Resolved 20,000+ customer queries</strong> on mobile
                  financial service transactions in six months.
                </li>
                <li>
                  <strong>Resolved discrepancies and complaints</strong> by
                  analyzing transaction patterns.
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
                  Hand-collected 142 bank-year observations (15 DSE-listed
                  banks, 2016–2025) from audited annual reports.
                </li>
                <li>
                  Built fixed-effects models in Python (within{" "}
                  <em className="italic">R</em>
                  <sup>2</sup> 0.73), tested with a 9,999-repetition bootstrap
                  and 32 model versions.
                </li>
                <li>
                  Identified capital adequacy as the most consistent
                  profitability factor (positive; supported in 27 of 32
                  versions).
                </li>
                <li>
                  Found no significant NPL effect in the baseline model; flagged
                  large loan-provision shortfalls at distressed banks.
                </li>
              </ul>
            </div>

            {/* SKILLS */}
            <h2 className="mt-3 mb-1.5 border-b border-[#1b365d] pb-0.5 text-[11.5px] font-bold tracking-[0.06em] text-[#1b365d] uppercase">
              Skills
            </h2>
            <dl className="mb-2.5 grid grid-cols-[110px_1fr] gap-x-4 gap-y-0.5 text-[12px] leading-[1.42] text-[#222222]">
              <dt className="font-bold text-[#141414]">Finance</dt>
              <dd>
                Financial analysis, financial modelling, valuation, due
                diligence, credit assessment, budgeting, financial reporting
              </dd>
              <dt className="font-bold text-[#141414]">Tools</dt>
              <dd>
                Microsoft Excel, Word, PowerPoint, Python (pandas, statsmodels),
                Tableau, R (Basic)
              </dd>
              <dt className="font-bold text-[#141414]">AI &amp; Digital</dt>
              <dd>
                AI tools, prompt writing, AI-assisted website building, video
                making
              </dd>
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
                  , <em className="italic">BBA</em>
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
                  Managed annual budgets and tracked over BDT 170,220 in funds
                  across tournaments, events and club programs.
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
                <li>Prepared financial statements for club operations.</li>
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
