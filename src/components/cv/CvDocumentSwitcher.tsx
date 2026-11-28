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
  initialTrack = "marketing",
}: CvDocumentSwitcherProps) {
  const [cvTrack, setCvTrack] = useState<PracticeTrack>(initialTrack);

  return (
    <div className="min-h-screen bg-[var(--canvas)] px-4 py-8 text-[var(--ink)] sm:px-8 print:bg-white print:p-0">
      {/* Control Bar */}
      <div className="no-print mx-auto mb-6 flex max-w-[900px] flex-wrap items-center justify-between gap-3 border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={cvTrack === "finance-fintech" ? "/finance-fintech" : "/"}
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
      <article className="print-sheet mx-auto max-w-[900px] border border-[var(--border)] bg-white px-8 py-9 text-[#141414] shadow-lg sm:px-12 sm:py-11">
        <header className="mb-4 flex items-center justify-between gap-4 border-b-2 border-[#1b365d] pb-4">
          <div>
            <h1 className="font-serif-display text-[38px] leading-none font-bold tracking-tight text-[#1b365d]">
              AL FAYED
            </h1>
            <div className="mt-1 text-[13.5px] font-semibold text-[#333333]">
              {cvTrack === "marketing"
                ? "Marketing Executive (Design & Creatives)"
                : "Finance & Fintech — Financial Analysis, Valuation & Modelling"}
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

        {cvTrack === "marketing" ? (
          <div>
            <h2 className="font-mono-tech mt-3.5 mb-2 border-b border-[#cbd5e1] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1b365d] uppercase">
              Profile
            </h2>
            <p className="mb-3 text-[12.5px] leading-relaxed text-[#222222]">
              Finance &amp; Fintech graduate with a marketing-focused skill set,
              combining market research, data interpretation, and budgeting with
              hands-on creative work for digital marketing. Experienced in
              building brand content, planning campaigns, and using performance
              data to improve results.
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
                  Design posters, brand lookbooks, and social media creatives to
                  support brand growth and visibility.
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
                <strong>Semi-Finalist:</strong> Brand Master 3.0 (UIU Marketing
                Forum) &nbsp;|&nbsp; <strong>Treasurer:</strong> UIU Debate Club
                (2023–2025).
              </li>
              <li>
                <strong>Skills:</strong> Social Media Marketing, Paid Ad
                Creatives, Canva, Video Editing, AI Design Tools, Campaign
                Budgeting, Excel, Tableau.
              </li>
              <li>
                <strong>Languages:</strong> English (Fluent), Bengali (Native),
                German (A1).
              </li>
            </ul>
          </div>
        ) : (
          <div>
            <h2 className="font-mono-tech mt-3.5 mb-2 border-b border-[#cbd5e1] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1b365d] uppercase">
              Profile
            </h2>
            <p className="mb-3 text-[12.5px] leading-relaxed text-[#222222]">
              Finance &amp; Fintech graduate with knowledge of financial
              analysis, budgeting, financial modelling, valuation, and financial
              reporting. Skilled in Excel, data interpretation, and research,
              with a strong interest in analyzing financial performance and
              supporting business decisions.
            </p>

            <h2 className="font-mono-tech mt-3.5 mb-2 border-b border-[#cbd5e1] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1b365d] uppercase">
              Education
            </h2>
            <div className="mb-2.5">
              <div className="flex justify-between text-[13px] font-bold">
                <span>
                  United International University, BBA in Finance &amp; Fintech
                </span>
                <span>2021 – 2026</span>
              </div>
              <div className="text-[12.5px] text-[#333333]">CGPA: 3.01/4.0</div>
            </div>

            <h2 className="font-mono-tech mt-3.5 mb-2 border-b border-[#cbd5e1] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1b365d] uppercase">
              Professional Experience
            </h2>
            <div className="mb-2.5">
              <div className="flex justify-between text-[13px] font-bold">
                <span>
                  Financial Analyst Intern, Vertex LLC (Fin Scholars Program)
                </span>
                <span>Jul 2026 – Present</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12.5px] leading-relaxed text-[#222222]">
                <li>
                  Built a private equity investment case for GoldKinen, a
                  Bangladeshi digital gold savings fintech, covering deal
                  screening, due diligence, valuation, MOIC/IRR returns, and
                  scenario and sensitivity analysis, ending in an investment
                  recommendation.
                </li>
                <li>
                  Screened 15 banks and 15 NBFIs using EPS, NAV, P/E, dividend,
                  and NPL data from Amarstock, DSE, and annual reports, then ran
                  a turnaround analysis on the 3 weakest banks.
                </li>
                <li>
                  Designed a credit assessment SOP with borrower documentation
                  checklists and sample forms, and compared global and
                  Bangladeshi credit rating systems.
                </li>
                <li>
                  Prepared a 3 to 5 year projection, pricing structure, and
                  break-even scenarios (conservative, normal, high-growth) for
                  an education-sector funding platform.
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
                <li>
                  Analyzed transaction patterns to identify and resolve
                  discrepancies and complaints.
                </li>
              </ul>
            </div>

            <h2 className="font-mono-tech mt-3.5 mb-2 border-b border-[#cbd5e1] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1b365d] uppercase">
              Research &amp; Thesis
            </h2>
            <div className="mb-2.5">
              <div className="flex justify-between text-[13px] font-bold">
                <span>
                  Determinants of Bank Profitability in Bangladesh: A Panel Data
                  Analysis — UIU
                </span>
                <span>2026</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12.5px] leading-relaxed text-[#222222]">
                <li>
                  Conducted a panel-data analysis of 15 DSE-listed commercial
                  banks (2016–2025, 142 bank-years, 1,482 audited values) across
                  ROA, NPL, CAR, SIZE, LIQ, and COST.
                </li>
                <li>
                  Estimated bank fixed-effects models, 9,999-rep wild-cluster
                  bootstrap tests, and a 32-version robustness grid in Python;
                  found CAR positively linked (27/32) while regulatory provision
                  shortfalls masked headline NPL drag in distressed banks.
                </li>
              </ul>
            </div>

            <h2 className="font-mono-tech mt-3.5 mb-2 border-b border-[#cbd5e1] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1b365d] uppercase">
              Leadership, Certifications &amp; Skills
            </h2>
            <ul className="list-disc space-y-0.5 pl-4 text-[12.5px] leading-relaxed text-[#222222]">
              <li>
                <strong>Treasurer, UIU Debate Club (Jul 2023 – Sep 2025):</strong>{" "}
                Developed annual budgets and allocated funds exceeding BDT
                170,220.
              </li>
              <li>
                <strong>
                  Accounts Executive Planner, UIU Business Club (Dec 2023 – Nov
                  2024):
                </strong>{" "}
                Prepared comprehensive financial statements for club operations.
              </li>
              <li>
                <strong>Achievements &amp; Certifications:</strong>{" "}
                Semi-Finalist — Brand Master 3.0; Organizer &amp; Debater —
                Shahid Irfan Bhuiyan Sharak Debate Competition 2024; MS Office
                Proficiency (Word, Excel, PowerPoint); 11th National Rover Moot
                (2017).
              </li>
              <li>
                <strong>Skills &amp; Languages:</strong> Microsoft Excel,
                Financial Analysis, Financial Reporting, Budgeting, Tableau, R
                (Basic) &nbsp;|&nbsp; English (Fluent), Bengali (Native), German
                (A1).
              </li>
            </ul>
          </div>
        )}
      </article>
    </div>
  );
}
