import type { ExperienceEntry, PhilosophyItem } from "@/types/portfolio";

export const CAREERS_TIMELINE: ExperienceEntry[] = [
  {
    period: "Jul 2026 – Present",
    role: "Financial Analyst Intern",
    organization: "Vertex LLC (Fin Scholars Program)",
    domain: "Finance & Fintech",
    summary:
      "Executing private equity valuation, DSE banking equity screening, credit underwriting governance, and multi-year financial modeling.",
    bullets: [
      "Built a private equity investment case for GoldKinen covering deal screening, due diligence, valuation, MOIC/IRR returns, and sensitivity analysis.",
      "Screened 15 banks and 15 NBFIs using EPS, NAV, P/E, dividend, and NPL data from Amarstock, DSE, and annual reports, then ran a turnaround analysis on the 3 weakest banks.",
      "Designed a credit assessment SOP with borrower documentation checklists and sample forms, and benchmarked global vs. Bangladeshi credit rating systems.",
      "Prepared a 3 to 5 year projection, pricing structure, and break-even scenarios (conservative, normal, high-growth) for an education-sector funding platform.",
    ],
  },
  {
    period: "Feb 2026 – Present",
    role: "Marketing Executive (Design & Creatives)",
    organization: "Vector Dynamic",
    domain: "Marketing & Creatives",
    summary:
      "Leading visual campaign direction, B2B SaaS product commercials, brand launch lookbooks, and digital creative systems.",
    bullets: [
      "Design campaign posters, brand launch lookbooks, and paid social creatives supporting brand positioning and commercial visibility.",
      "Produce promotional films, SaaS ERP product commercials (Oakebase V3, SmartSchool), and 9:16 vertical Reels for digital growth.",
    ],
  },
  {
    period: "Jul 2023 – Dec 2023",
    role: "Customer Service Representative",
    organization: "bKash Limited",
    domain: "Finance & Fintech",
    summary:
      "Frontline mobile financial services operations and transaction pattern diagnostics at national fintech scale.",
    bullets: [
      "Managed and resolved 20,000+ customer transactional queries involving mobile financial services.",
      "Analyzed transaction patterns to identify and resolve operational discrepancies and customer escalations.",
    ],
  },
];

export const LEADERSHIP_ENTRIES: ExperienceEntry[] = [
  {
    period: "Jul 2023 – Sep 2025",
    role: "Treasurer & Event Organizer",
    organization: "UIU Debate Club",
    domain: "Leadership & Governance",
    summary:
      "Stewarded tournament finances exceeding BDT 170,220 alongside promotional execution for major campus debate events.",
    bullets: [
      "Developed and managed annual budgets across multiple debate tournaments and club programs.",
      "Allocated and tracked funds exceeding BDT 170,220 across events, logistics, and promotional activities.",
      "Organized & debated at the Shahid Irfan Bhuiyan Sharak Debate Competition 2024.",
    ],
  },
  {
    period: "Dec 2023 – Nov 2024",
    role: "Accounts Executive Planner",
    organization: "UIU Business Club",
    domain: "Leadership & Governance",
    summary:
      "Prepared structured operational financial statements and supported formal accounting governance across student programs.",
    bullets: [
      "Prepared comprehensive financial statements for UIU Business Club operations.",
    ],
  },
];

export const UIU_EDUCATION = {
  institution: "United International University",
  shortName: "UIU",
  degree: "BBA in Finance & Fintech",
  period: "2021 – 2026",
  cgpa: "CGPA: 3.01 / 4.0",
  thesisTitle:
    "Determinants of Bank Profitability in Bangladesh: A Panel Data Analysis (2016–2025)",
  thesisNote:
    "Applied panel regression and diagnostic tests in R across 10 commercial banks (100 bank-year observations), identifying a statistically significant negative relationship between Non-Performing Loans (NPL) and Return on Assets (ROA).",
  achievements: [
    "Semi-Finalist — Brand Master 3.0 (Intra Competition, UIU Marketing Forum)",
    "Organizer & Debater — Shahid Irfan Bhuiyan Sharak Debate Competition 2024",
  ],
  certifications: [
    "Microsoft Office Application (MS Office) — Proficiency Certification in Word, Excel, and PowerPoint",
    "Participant — 11th National Rover Moot, Gopalganj (2017)",
  ],
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Bengali", level: "Native" },
    { name: "German", level: "A1" },
  ],
} as const;

export const WORKING_PHILOSOPHY: PhilosophyItem[] = [
  {
    index: "01",
    title: "Commercial Grounding First",
    statement:
      "Design and marketing are never isolated from economics. Every brand decision should make sense inside a spreadsheet as well as inside a studio frame.",
  },
  {
    index: "02",
    title: "Editorial Restraint Over Noise",
    statement:
      "Strong positioning relies on subtraction—saying the right three things cleanly beats filling every pixel with claims.",
  },
  {
    index: "03",
    title: "Evidence Over Ornament",
    statement:
      "Whether defending a private equity recommendation or pacing a 3-second Reel hook, conviction comes from verifiable proof, not adjectives.",
  },
  {
    index: "04",
    title: "Integrated Execution",
    statement:
      "Rarely should strategy sit in one silo and production in another. Bridging analysis with hands-on visual craft keeps the original thesis intact to launch.",
  },
];
