import type { ExperienceEntry, WorkflowStep } from "@/types/portfolio";

export const MARKETING_EXPERIENCE: ExperienceEntry[] = [
  {
    period: "Feb 2026 – Present",
    role: "Marketing Executive (Design & Creatives)",
    organization: "Vector Dynamic",
    summary:
      "Lead visual campaign production across brand posters, launch lookbooks, B2B SaaS commercials, and promotional Reels.",
    bullets: [
      "Design posters, brand launch lookbooks, and social media creatives to support brand growth and visibility.",
      "Produce promotional videos, SaaS product commercials, and short-form Reels for digital marketing campaigns.",
    ],
  },
  {
    period: "2024 – 2025",
    role: "Semi-Finalist — Brand Master 3.0",
    organization: "UIU Marketing Forum · Intra Competition",
    summary:
      "Competitive brand positioning, campaign concept development, and strategic marketing pitching.",
    bullets: [
      "Developed integrated campaign positioning and creative pitch concepts under competitive review.",
    ],
  },
  {
    period: "Jul 2023 – Sep 2025",
    role: "Treasurer & Event Organizer",
    organization: "UIU Debate Club · Shahid Irfan Bhuiyan Sharak Debate 2024",
    summary:
      "Governed tournament budgets exceeding BDT 170,220 while coordinating outreach and flagship campus events.",
    bullets: [
      "Developed and managed annual budgets across multiple debate tournaments and club programs.",
      "Allocated and tracked funds exceeding BDT 170,220 across events and promotional activities.",
    ],
  },
];

export const FINANCE_EXPERIENCE: ExperienceEntry[] = [
  {
    period: "Jul 2026 – Present",
    role: "Financial Analyst Intern",
    organization: "Vertex LLC (Fin Scholars Program)",
    summary:
      "Private equity valuation, listed bank/NBFI equity screening, credit underwriting SOPs, and multi-year financial modeling.",
    bullets: [
      "Built a private equity investment case for GoldKinen covering deal screening, due diligence, valuation, MOIC/IRR returns, and sensitivity analysis.",
      "Screened 15 banks and 15 NBFIs using EPS, NAV, P/E, dividend, and NPL data from Amarstock, DSE, and annual reports, then ran a turnaround analysis on the 3 weakest banks.",
      "Designed a credit assessment SOP with borrower documentation checklists and sample forms, and compared global and Bangladeshi credit rating systems.",
      "Prepared a 3 to 5 year projection, pricing structure, and break-even scenarios (conservative, normal, high-growth) for an education-sector funding platform.",
    ],
  },
  {
    period: "Jul 2023 – Dec 2023",
    role: "Customer Service Representative",
    organization: "bKash Limited",
    summary:
      "High-volume mobile financial services transaction support and discrepancy analysis.",
    bullets: [
      "Managed and resolved 20,000+ customer transactional queries involving mobile financial services.",
      "Analyzed transaction patterns to identify and resolve discrepancies and complaints.",
    ],
  },
  {
    period: "Jul 2023 – Sep 2025",
    role: "Treasurer & Accounts Executive Planner",
    organization: "UIU Debate Club & UIU Business Club",
    summary:
      "Annual budgeting, fund allocation exceeding BDT 170,220, and comprehensive club financial statements.",
    bullets: [
      "Treasurer, UIU Debate Club (Jul 2023 – Sep 2025): Developed annual budgets and allocated funds exceeding BDT 170,220.",
      "Accounts Executive Planner, UIU Business Club (Dec 2023 – Nov 2024): Prepared comprehensive financial statements for club operations.",
    ],
  },
];

export const UIU_EDUCATION = {
  institution: "United International University",
  shortName: "UIU",
  degree: "BBA in Finance & Fintech",
  period: "2021 – 2026",
  cgpa: "CGPA: 3.01 / 4.0",
  thesisNote:
    "Undergraduate Thesis (2026): Determinants of Bank Profitability in Bangladesh — Panel Data Analysis in R (2016–2025).",
  certifications: [
    "Microsoft Office Application (MS Office) — Proficiency Certification in Word, Excel, and PowerPoint",
    "Semi-Finalist — Brand Master 3.0 (UIU Marketing Forum)",
    "Organizer & Debater — Shahid Irfan Bhuiyan Sharak Debate Competition 2024",
    "Participant — 11th National Rover Moot, Gopalganj (2017)",
  ],
} as const;

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    index: "# 001",
    title: "Define",
    description:
      "Market research, competitive positioning, and unit-economics framing before execution begins.",
  },
  {
    index: "# 002",
    title: "Design",
    description:
      "Editorial brand systems, launch lookbooks, product key visuals, and high-CTR campaign posters.",
    featured: true,
  },
  {
    index: "# 003",
    title: "Produce",
    description:
      "16:9 SaaS commercials, investigative video essays, and 9:16 vertical Reels built for retention.",
  },
  {
    index: "# 004",
    title: "Deliver",
    description:
      "Paid social rollout, budget discipline, and performance iteration tied to commercial outcomes.",
  },
];
