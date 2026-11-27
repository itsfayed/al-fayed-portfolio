import type {
  CompetencyColumn,
  FinanceMandate,
  MetricStat,
  ThesisVariable,
} from "@/types/portfolio";

export const FINANCE_KPIS: MetricStat[] = [
  { value: "30", label: "Banks & NBFIs Screened (DSE)" },
  { value: "100", label: "Bank-Year Panel Observations in R" },
  { value: "20K+", label: "MFS Queries Resolved (bKash)" },
  { value: "BDT 170K+", label: "Institutional Budgets Governed" },
];

export const FINANCE_MANDATES: FinanceMandate[] = [
  {
    slug: "goldkinen-private-equity",
    indexLabel: "MANDATE 01 · PRIVATE EQUITY",
    categoryLabel: "Private Equity & Fintech Valuation",
    organization: "Vertex LLC · Fin Scholars Program",
    period: "Jul 2026 – Present",
    title: "GoldKinen — Private Equity Investment Case",
    summary:
      "End-to-end PE investment memo for Bangladesh’s digital gold savings fintech covering deal screening, due diligence, valuation, MOIC/IRR returns, and sensitivity analysis.",
    tags: ["Valuation", "MOIC / IRR", "Sensitivity Analysis", "Due Diligence"],
    metrics: [
      { label: "Target Company", value: "GoldKinen (Digital Gold Fintech)" },
      { label: "Return Metrics", value: "MOIC & IRR Scenarios" },
      { label: "Core Output", value: "Investment Recommendation" },
    ],
    brief: {
      objective:
        "Evaluate GoldKinen as a private equity investment opportunity within Bangladesh’s emerging digital micro-savings and gold fintech market.",
      strategicThinking:
        "Structured the deal thesis around unit-economics scalability, regulatory compliance, and downside protection across macro gold-price and user-retention bands.",
      contribution:
        "Conducted deal screening, competitive due diligence, financial valuation modeling, MOIC/IRR return attribution, and multi-variable sensitivity testing.",
      deliverables: "Private Equity Investment Case & Investment Recommendation Memo.",
      outcome:
        "Produced an institutional-grade investment recommendation backed by quantified upside and downside cases.",
    },
  },
  {
    slug: "dse-bank-nbfi-screening",
    indexLabel: "MANDATE 02 · EQUITY & TURNAROUND",
    categoryLabel: "Equity Screening & Banking Turnaround",
    organization: "Vertex LLC · DSE & Amarstock",
    period: "Jul 2026 – Present",
    title: "15 Banks & 15 NBFIs Sector Screening",
    summary:
      "Screened 30 listed financial institutions via Amarstock, DSE, and annual reports using EPS, NAV, P/E, dividend, and NPL metrics, followed by a turnaround analysis on the 3 weakest banks.",
    tags: ["EPS / NAV / P/E", "NPL Diagnostics", "Turnaround Strategy"],
    metrics: [
      { label: "Universe Covered", value: "15 Banks + 15 NBFIs" },
      { label: "Data Sources", value: "DSE, Amarstock, Annual Reports" },
      { label: "Deep Dive", value: "3 Weakest Banks Turnaround" },
    ],
    brief: {
      objective:
        "Benchmark relative valuation, asset quality, and earnings resilience across 30 Dhaka Stock Exchange financial institutions.",
      strategicThinking:
        "Combined market multiples (P/E, NAV) with fundamental asset-quality indicators (NPL ratios, dividend consistency) to isolate structural distress.",
      contribution:
        "Built the 30-institution screening matrix and executed a targeted turnaround analysis on the 3 lowest-performing banks.",
      deliverables: "30-Institution Screening Matrix & 3-Bank Turnaround Diagnostic.",
      outcome:
        "Identified key balance-sheet restructuring levers across capital adequacy and non-performing asset recovery.",
    },
  },
  {
    slug: "edtech-financial-model",
    indexLabel: "MANDATE 03 · FINANCIAL MODELLING",
    categoryLabel: "Operating Model & Pricing Architecture",
    organization: "Vertex LLC · Education Funding",
    period: "Jul 2026 – Present",
    title: "3–5 Year EdTech Projection & Break-Even Model",
    summary:
      "Built multi-year financial projections, tiered pricing architecture, and conservative, normal, and high-growth break-even scenarios for an education-sector funding platform.",
    tags: ["3–5 Yr Forecast", "Pricing Structure", "Scenario Modelling"],
    metrics: [
      { label: "Horizon", value: "3 to 5 Years" },
      { label: "Scenarios", value: "Conservative / Normal / High-Growth" },
      { label: "Focus", value: "Pricing & Break-Even" },
    ],
    brief: {
      objective:
        "Establish commercial viability, unit pricing, and capital runway requirements for an education-sector funding platform.",
      strategicThinking:
        "Anchored revenue assumptions to realistic student cohort adoption curves and explicit break-even thresholds under stress.",
      contribution:
        "Designed the 3-to-5 year operating projection, revenue/pricing schedule, and three-case break-even sensitivity model.",
      deliverables: "Dynamic 3–5 Year Financial Model & Pricing Structure.",
      outcome:
        "Equipped decision-makers with transparent break-even timelines across conservative, base, and high-growth trajectories.",
    },
  },
  {
    slug: "credit-assessment-sop",
    indexLabel: "MANDATE 04 · CREDIT RISK",
    categoryLabel: "Credit Governance & Rating Benchmarks",
    organization: "Vertex LLC · Credit Policy",
    period: "Jul 2026 – Present",
    title: "Credit Assessment SOP & Rating Systems",
    summary:
      "Designed a standardized credit assessment SOP with borrower documentation checklists and sample forms, benchmarking global vs. Bangladeshi credit rating systems.",
    tags: ["Credit Underwriting", "SOP Documentation", "Rating Systems"],
    metrics: [
      { label: "Process Output", value: "End-to-End Credit SOP" },
      { label: "Toolkit", value: "Borrower Checklists & Forms" },
      { label: "Benchmark", value: "Global vs. BD Credit Ratings" },
    ],
    brief: {
      objective:
        "Standardize borrower underwriting documentation and contextualize local credit ratings against international frameworks.",
      strategicThinking:
        "Reduced underwriting ambiguity by mapping required borrower verification artifacts alongside rating-scale alignment.",
      contribution:
        "Authored the credit assessment SOP, structured borrower checklists and sample forms, and benchmarked global vs. Bangladeshi rating systems.",
      deliverables: "Credit Assessment SOP Manual, Sample Forms & Rating Comparison.",
      outcome:
        "Delivered a repeatable, audit-ready credit review workflow.",
    },
  },
];

export const ECONOMETRIC_THESIS: FinanceMandate = {
  slug: "bangladesh-bank-profitability-thesis",
  indexLabel: "UNDERGRADUATE THESIS · 2026",
  categoryLabel: "Econometric Research in R",
  organization: "United International University",
  period: "2026",
  title: "Determinants of Bank Profitability in Bangladesh: A Panel Data Analysis",
  summary:
    "Applied panel regression and diagnostic tests in R across 10 commercial banks (2016–2025), identifying a statistically significant negative relationship between Non-Performing Loans (NPL) and bank profitability.",
  tags: ["Panel Regression", "R Studio", "10 Commercial Banks", "2016–2025"],
  metrics: [
    { label: "Sample Scope", value: "10 Commercial Banks (2016–2025)" },
    { label: "Total Observations", value: "100 Bank-Year Data Points" },
    { label: "Key Finding", value: "Significant Negative NPL Effect" },
  ],
  brief: {
    objective:
      "Quantify the internal balance-sheet and efficiency factors driving commercial bank profitability in Bangladesh over a 10-year window.",
    strategicThinking:
      "Used longitudinal panel econometrics rather than single-year snapshots to control for bank-specific heterogeneity across macroeconomic cycles.",
    contribution:
      "Compiled the 10-bank dataset (2016–2025) and executed panel regression plus diagnostic tests in R across ROA, NPL, CAR, SIZE, LIQ, and COST.",
    deliverables: "Undergraduate Econometric Thesis & R Diagnostic Analysis.",
    outcome:
      "Confirmed a statistically significant negative relationship between Non-Performing Loans (NPL) and Return on Assets (ROA).",
  },
};

export const THESIS_VARIABLES: ThesisVariable[] = [
  { symbol: "ROA", label: "Profitability", role: "Dependent" },
  { symbol: "NPL", label: "Asset Risk", role: "Significant (-)" },
  { symbol: "CAR", label: "Capital Adequacy", role: "Solvency" },
  { symbol: "SIZE", label: "Total Assets", role: "Scale" },
  { symbol: "LIQ", label: "Liquidity", role: "Buffer" },
  { symbol: "COST", label: "Cost Ratio", role: "Efficiency" },
];

export const FINANCE_COMPETENCIES: CompetencyColumn[] = [
  {
    title: "Finance & Modelling",
    description:
      "Valuation, MOIC/IRR attribution, 3–5 year projections, break-even scenarios, budgeting, and financial reporting.",
    items: ["Valuation", "MOIC / IRR", "3–5 Yr Models", "Budgeting"],
  },
  {
    title: "Software & Data",
    description:
      "Microsoft Excel financial models, Tableau reporting, R panel regression & diagnostics, and MS Office Suite.",
    items: ["Excel", "Tableau", "R Studio", "MS Office"],
  },
  {
    title: "Equity & Credit",
    description:
      "Bank & NBFI screening (EPS, NAV, P/E, NPL), credit assessment SOPs, DSE & annual report due diligence.",
    items: ["DSE Screening", "Credit SOP", "NPL Analysis", "Due Diligence"],
  },
  {
    title: "Leadership & Languages",
    description:
      "Process documentation, club treasury governance, public speaking. English (Fluent), Bengali (Native), German (A1).",
    items: ["Treasury", "Documentation", "English", "German (A1)"],
  },
];
