import { THESIS_PDF_HREF } from "@/lib/constants";
import type {
  FinanceMandate,
  MetricStat,
  ThesisCrisisMilestone,
  ThesisNplBucket,
  ThesisProvisionRow,
  ThesisRobustnessRow,
  ThesisVariable,
} from "@/types/portfolio";

export const FINANCE_KPIS: MetricStat[] = [
  { value: "15 / 142", label: "DSE Banks & Bank-Years Thesis Panel" },
  { value: "30", label: "Banks & NBFIs Screened (Vertex LLC)" },
  { value: "20K+", label: "MFS Queries Resolved (bKash)" },
  { value: "BDT 170K+", label: "Institutional Budgets Governed" },
];

export const FINANCE_EXPERTISE_AREAS = [
  {
    index: "01",
    title: "Private Equity & Valuation",
    description:
      "Deal screening, commercial due diligence, valuation structuring, MOIC/IRR scenario modeling, and sensitivity testing for Bangladeshi fintech & consumer ventures.",
    tags: ["GoldKinen PE", "MOIC / IRR", "Forge Global BD"],
  },
  {
    index: "02",
    title: "Banking & NBFI Sector Screening",
    description:
      "Multi-factor equity benchmarking across 15 banks and 15 NBFIs via EPS, NAV, P/E, dividend history, NPL ratios, and balance-sheet turnaround diagnostics.",
    tags: ["15 Banks + 15 NBFIs", "Turnaround Analysis", "DSE / Amarstock"],
  },
  {
    index: "03",
    title: "Financial Modelling & Credit SOPs",
    description:
      "3–5 year operating projections, pricing structures, conservative/normal/high-growth break-even models, and borrower credit assessment checklists.",
    tags: ["EdTech P2P Model", "Credit Rating SOP", "BSEC / BB Framing"],
  },
  {
    index: "04",
    title: "Python & R Econometrics",
    description:
      "Bank fixed-effects panel regressions, 9,999-repetition Wild-Cluster Bootstrapping, and 32-version robustness testing in Python & R across audited annual reports.",
    tags: ["Python 3.14.4", "Panel Fixed Effects", "R Diagnostics"],
  },
] as const;

export const FINANCE_MANDATES: FinanceMandate[] = [
  {
    slug: "goldkinen-private-equity",
    indexLabel: "MANDATE 01 · PRIVATE EQUITY",
    financeCategory: "pe-valuation",
    portfolioCategory: "fintech-analysis",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Private Equity & Fintech Valuation",
    organization: "Vertex LLC · Fin Scholars Program",
    period: "Jul 2026 – Present",
    title: "GoldKinen — Private Equity Investment Case",
    summary:
      "End-to-end PE investment memo & Excel valuation model for Bangladesh's digital gold savings fintech covering deal screening, due diligence, MOIC/IRR returns, and sensitivity analysis.",
    tags: ["PE Valuation", "MOIC / IRR", "GoldKinen ALL.xlsx", "Due Diligence"],
    metrics: [
      { label: "Target Company", value: "GoldKinen (Digital Gold)" },
      { label: "Return Metrics", value: "MOIC & IRR Scenarios" },
      { label: "Deliverables", value: "3 Memos + Excel Model" },
    ],
    externalLinks: [
      {
        label: "Open PE Project Folder",
        href: "https://drive.google.com/drive/folders/1h1UKoIsdAURbYF-7DqvF7UTgJXr5vT5O",
      },
      {
        label: "GoldKinen ALL.xlsx",
        href: "https://drive.google.com/file/d/1NlZWM_WPLIuXWsn0Oc9EBx3EasD78Yaj/view?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Completed under Vertex LLC's Fin Scholars Program across three progressive private equity write-ups paired with a full multi-tab Excel workbook (GoldKinen ALL.xlsx).",
      objective:
        "Evaluate GoldKinen as a private equity investment opportunity within Bangladesh's emerging digital micro-savings and gold fintech market.",
      role: "Financial Analyst Intern",
      strategicThinking:
        "Structured the deal thesis around unit-economics scalability, regulatory compliance, and downside protection across macro gold-price and user-retention bands.",
      contribution:
        "Conducted deal screening, competitive due diligence, financial valuation modeling, MOIC/IRR return attribution, and multi-variable sensitivity testing.",
      deliverables:
        "Private Equity Project Memos 1–3 & Valuation Workbook (GoldKinen ALL.xlsx).",
      outcome:
        "Produced an institutional-grade investment recommendation backed by quantified upside and downside cases.",
    },
  },
  {
    slug: "dse-bank-nbfi-screening",
    indexLabel: "MANDATE 02 · EQUITY & TURNAROUND",
    financeCategory: "banking-credit",
    portfolioCategory: "finance-research",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Equity Screening & Banking Turnaround",
    organization: "Vertex LLC · DSE & Amarstock",
    period: "Jul 2026 – Present",
    title: "15 Banks & 15 NBFIs Sector Screening",
    summary:
      "Screened 30 listed financial institutions via Amarstock, DSE, and annual reports using EPS, NAV, P/E, dividend, and NPL metrics, followed by turnaround analysis on the Least Performing Banks.",
    tags: ["15 Banks + 15 NBFIs", "NPL Diagnostics", "Turnaround Strategy"],
    metrics: [
      { label: "Universe Covered", value: "15 Banks + 15 NBFIs" },
      { label: "Data Sources", value: "DSE, Amarstock, ARs" },
      { label: "Deep Dive", value: "Least Performing Banks" },
    ],
    externalLinks: [
      {
        label: "Bank & NBFI Folder",
        href: "https://drive.google.com/drive/folders/1Ip-IHIgK7udGV99eOraRALgMD_FFmaQ_",
      },
      {
        label: "Screening Sheet (Task 5)",
        href: "https://docs.google.com/spreadsheets/d/1G39ahNgBRN9ZyzlPDgZ2xW5qSIindKO_Ll_rNXmpNec/edit?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Executed across 30 Dhaka Stock Exchange-listed financial institutions using audited annual reports alongside Amarstock and DSE disclosures, compiled with dedicated Bank & NBFI Process and Least Performing Banks reports.",
      objective:
        "Benchmark relative valuation, asset quality, and earnings resilience across 30 Dhaka Stock Exchange financial institutions.",
      role: "Financial Analyst Intern",
      strategicThinking:
        "Combined market multiples (P/E, NAV) with fundamental asset-quality indicators (NPL ratios, dividend consistency) to isolate structural distress.",
      contribution:
        "Built the 30-institution screening matrix in Google Sheets and executed a targeted turnaround diagnostic on the weakest commercial banks.",
      deliverables:
        "Bank & NBFI Screening Workbook, Process Doc & Least Performing Banks Diagnostic.",
      outcome:
        "Identified key balance-sheet restructuring levers across capital adequacy and non-performing asset recovery.",
    },
  },
  {
    slug: "edtech-financial-model",
    indexLabel: "MANDATE 03 · FINTECH MODELLING",
    financeCategory: "fintech-strategy",
    portfolioCategory: "fintech-analysis",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Operating Model & P2P Architecture",
    organization: "Vertex LLC · Education Funding",
    period: "Jul 2026 – Present",
    title: "P2P EdTech Financing Platform & 3–5 Yr Model",
    summary:
      "Designed a BSEC/Bangladesh Bank-aligned P2P education financing model connecting educator-investors with private educational institutions, complete with 3–5 year forecasts and break-even scenarios.",
    tags: ["3–5 Yr Forecast", "Pricing Structure", "P2P EdTech", "Break-Even"],
    metrics: [
      { label: "Horizon", value: "3 to 5 Years" },
      { label: "Scenarios", value: "Conservative / Normal / High" },
      { label: "Regulatory", value: "BSEC & Bangladesh Bank" },
    ],
    externalLinks: [
      {
        label: "Fintech Platform Doc",
        href: "https://docs.google.com/document/d/1hX-TqJ7T0ji_AORjfjemwVoR1I5De9zxo9ycblRINRw/edit?usp=drive_web",
      },
      {
        label: "Platform Financial Model",
        href: "https://docs.google.com/spreadsheets/d/1kS6KD-7RwroT9_ct5ayVULPDJHJSy4rj3mah9Fz7KeU/edit?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Private educational institutions in Bangladesh frequently face bank-loan friction from limited collateral, while educators lack higher-return fixed-income alternatives. This mandate bridges both sides via licensed banking/payment rails.",
      objective:
        "Establish commercial viability, regulatory pathway, unit pricing, and capital runway requirements for an education-sector funding platform.",
      role: "Financial Modeling Analyst",
      strategicThinking:
        "Anchored revenue assumptions to realistic cohort adoption curves and explicit break-even thresholds under conservative, normal, and high-growth stress.",
      contribution:
        "Authored the Fintech Platform architecture doc and built the 3–5 year projection, pricing schedule, and break-even sensitivity sheet.",
      deliverables:
        "Fintech Platform Strategy Doc & Dynamic 3–5 Year Financial Model Sheet.",
      outcome:
        "Equipped decision-makers with transparent break-even timelines alongside compliant licensed settlement structure.",
    },
  },
  {
    slug: "credit-assessment-sop",
    indexLabel: "MANDATE 04 · CREDIT GOVERNANCE",
    financeCategory: "banking-credit",
    portfolioCategory: "finance-research",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Credit Assessment & Rating Benchmarks",
    organization: "Vertex LLC · Credit Policy",
    period: "Jul 2026 – Present",
    title: "Credit Assessment SOP & Rating Systems",
    summary:
      "Standardized end-to-end credit underwriting SOP with borrower documentation checklists and sample forms across a 3-part benchmark comparing global vs. Bangladeshi credit rating systems.",
    tags: ["Credit SOP", "Borrower Checklists", "Global vs. BD Ratings"],
    metrics: [
      { label: "Process Output", value: "3-Part Credit Series" },
      { label: "Toolkit", value: "Checklists & Sample Forms" },
      { label: "Benchmark", value: "Global vs. BD Ratings" },
    ],
    externalLinks: [
      {
        label: "Open Credit Ratings Folder",
        href: "https://drive.google.com/drive/folders/1RQ1fW4i-b1VMJDhkU17Om6bufkz17jCj",
      },
      {
        label: "Credit Rating 1 Doc",
        href: "https://docs.google.com/document/d/1oZW_kvANxZKu34SlzZnfONAupTECBwDhNP5_0JrLK9o/edit?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Compiled across three progressive Fin Scholars research documents (Credit Rating 1, Credit Ratings 2, Credit Ratings 3) establishing institutional borrower screening standards.",
      objective:
        "Standardize borrower underwriting documentation and contextualize local Bangladeshi credit ratings against international frameworks.",
      role: "Credit Governance Analyst",
      strategicThinking:
        "Reduced underwriting ambiguity by mapping required borrower verification artifacts alongside rating-scale alignment.",
      contribution:
        "Authored the credit assessment SOP, structured borrower checklists and sample forms, and benchmarked global vs. Bangladeshi rating systems.",
      deliverables: "Credit Ratings Process Series (Docs 1–3) & Underwriting SOP.",
      outcome:
        "Delivered a repeatable, audit-ready credit review workflow.",
    },
  },
  {
    slug: "forge-global-bd-perspective",
    indexLabel: "MANDATE 05 · PRIVATE MARKETS STRATEGY",
    financeCategory: "pe-valuation",
    portfolioCategory: "fintech-analysis",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Private Equity Platform Localization",
    organization: "Vertex LLC · Fin Scholars Program",
    period: "Jul 2026 – Present",
    title: "Forge Global — Bangladesh Investor Perspective",
    summary:
      "Analyzed Bangladeshi investor trust psychology (BSEC custody, founder accountability, financial transparency) for adapting secondary private-equity marketplaces beyond FDR, DPS, Gold, and DSE stocks.",
    tags: ["Forge Global", "Investor Trust", "BSEC Custody", "Private Equity"],
    metrics: [
      { label: "Core Barrier", value: "Trust & Custody Clarity" },
      { label: "Familiar Assets", value: "FDR, DPS, Gold, DSE" },
      { label: "Go-to-Market", value: "Educate Before Selling" },
    ],
    externalLinks: [
      {
        label: "Open Strategy Doc",
        href: "https://docs.google.com/document/d/1jMXbi_sh07AKdJxYiBp4ZJdg6HU4z1_HXwQX1em4w3U/edit?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Bangladeshi retail and HNWI investors heavily anchor around familiar instruments—FDR, DPS, Gold, Real Estate, and listed DSE stocks—requiring structural trust assurances before participating in private equity.",
      objective:
        "Map the core questions Bangladeshi investors ask before allocating capital into private companies via a Forge Global-style marketplace.",
      role: "Market & Fintech Localization Analyst",
      strategicThinking:
        "Structured the localized trust framework around seven investor verification pillars: ownership disclosure, BSEC registration, share custody, legal agreements, audited diligence, credible co-investors, and return realism.",
      contribution:
        "Developed the Forge Global BD investor trust matrix and 'Educate Before Selling' market-entry positioning.",
      deliverables: "Forge Global BD Perspective Strategy Brief.",
      outcome:
        "Defined concrete product-trust requirements for introducing secondary private equity in Bangladesh.",
    },
  },
  {
    slug: "p2p-fintech-client-acquisition-bd",
    indexLabel: "MANDATE 06 · FINTECH GROWTH STRATEGY",
    financeCategory: "fintech-strategy",
    portfolioCategory: "fintech-analysis",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "P2P Marketplace Acquisition",
    organization: "Vertex LLC · Fin Scholars Program",
    period: "Jul 2026 – Present",
    title: "P2P Fintech Client Acquisition Strategy — BD",
    summary:
      "Segmented lender & borrower acquisition blueprint across salaried professionals, SME wholesalers, Probashi diaspora corridors (UK/UAE/KSA/NA), corporate groups, and university ecosystems.",
    tags: ["Client Acquisition", "Probashi Corridor", "SME Lending", "Bangladesh"],
    metrics: [
      { label: "Core Model", value: "Two-Sided P2P Marketplace" },
      { label: "Lender Segments", value: "5 Target Cohorts" },
      { label: "Diaspora Reach", value: "UK, UAE, KSA & NA" },
    ],
    externalLinks: [
      {
        label: "Open Acquisition Strategy Doc",
        href: "https://docs.google.com/document/d/138iCEUEe0ZxJSISViUu6_d98P8cJRScEvy-0_iaoGlk/edit?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Scaling a two-sided P2P lending marketplace in Bangladesh requires synchronized acquisition across liquid lender segments and creditworthy SME/individual borrowers.",
      objective:
        "Design a channel-specific client acquisition strategy tailored to trusted financial, commercial, and diaspora networks in Bangladesh.",
      role: "Fintech Strategy Analyst",
      strategicThinking:
        "Paired digital acquisition for doctors, bankers, engineers, and Probashi investors with direct B2B market visits for wholesalers, distributors, and factory ecosystems.",
      contribution:
        "Mapped five primary lender cohorts alongside tailored outreach channels and campus/case-competition awareness funnels.",
      deliverables: "P2P Fintech Client Acquisition Strategy Document.",
      outcome:
        "Delivered an actionable multi-segment distribution playbook bridging finance and commercial growth.",
    },
  },
  {
    slug: "prosper-bd-lending-perspective",
    indexLabel: "MANDATE 07 · DIGITAL LENDING LOCALIZATION",
    financeCategory: "banking-credit",
    portfolioCategory: "fintech-analysis",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Consumer Lending Model Adaptation",
    organization: "Vertex LLC · Fin Scholars Program",
    period: "Jul 2026 – Present",
    title: "Prosper Marketplace — Bangladesh Lending Adaptation",
    summary:
      "Evaluated behavioral attitudes toward digital P2P credit in Bangladesh—translating transparent brokerage, rapid bank-beating disbursement, partner NBFI trust, and public repayment histories.",
    tags: ["Prosper Model", "Digital Lending", "Bank / NBFI Trust", "Pricing"],
    metrics: [
      { label: "Value Prop", value: "Faster Than Bank Credit" },
      { label: "Trust Anchor", value: "Bank / NBFI Partnerships" },
      { label: "Transparency", value: "Open Brokerage & History" },
    ],
    externalLinks: [
      {
        label: "Open Prosper BD Doc",
        href: "https://docs.google.com/document/d/13i1W5OzVD3prNedd0gG5gGYFaYD0nvhCAU-h3XANCo4/edit?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Adapting US peer-to-peer lending models like Prosper to Bangladesh requires overcoming widespread skepticism around digital credit pricing and unfamiliar online intermediaries.",
      objective:
        "Identify seven key Bangladeshi borrower/investor attitudes and design concrete platform responses for trust and conversion.",
      role: "Fintech Product & Risk Analyst",
      strategicThinking:
        "Linked price sensitivity and unfamiliarity with institutional co-branding (bank/NBFI partners), transparent fee brokerage, and visible borrower repayment track records.",
      contribution:
        "Authored the attitude-to-solution matrix mapping institutional trust, application speed, competitive rates, and proof mechanisms.",
      deliverables: "Prosper BD Lending Perspective Localization Brief.",
      outcome:
        "Clarified the product-market trust architecture needed to launch compliant peer lending locally.",
    },
  },
];

export const ECONOMETRIC_THESIS: FinanceMandate = {
  slug: "bangladesh-bank-profitability-thesis",
  indexLabel: "BBA HONOURS THESIS · OCTOBER 2026",
  financeCategory: "econometrics",
  portfolioCategory: "finance-research",
  relatedDiscipline: "finance-fintech",
  categoryLabel: "Empirical Econometrics · 75 Pages",
  organization: "United International University · School of Business & Economics",
  period: "Oct 2026",
  title:
    "Determinants of Bank Profitability in Bangladesh: A Panel Data Analysis of Listed Commercial Banks, 2016–2025",
  summary:
    "75-page empirical thesis supervised by Zinnatun Nesa across 15 DSE-listed commercial banks (142 bank-years, 1,482 manually verified figures) using Python Fixed Effects, Wild-Cluster Bootstrapping (9,999 reps), and a 32-version specification robustness grid.",
  tags: [
    "15 DSE Banks",
    "142 Bank-Years",
    "Python 3.14.4",
    "32-Model Grid",
    "Provision Forbearance",
  ],
  metrics: [
    { label: "Sample Panel", value: "15 DSE Banks · 142 Bank-Years" },
    { label: "Model Fit (M2)", value: "Within R² = 0.730 (Bank FE)" },
    { label: "Robustness Checks", value: "32 Versions · 9,999 Bootstrap" },
  ],
  externalLinks: [
    {
      label: "Read Full Thesis PDF (75 Pages)",
      href: THESIS_PDF_HREF,
    },
  ],
  brief: {
    background:
      "Submitted October 31, 2026 in partial fulfillment of the BBA (Major in Finance & Fintech, ID: 111211017) at United International University under Assistant Professor Zinnatun Nesa. Examines how bank-solo fundamentals interact with ROA through the 2024–2025 Bangladeshi banking stress.",
    objective:
      "Test how Non-Performing Loans (NPL), Capital Adequacy (CAR), Bank Size (SIZE), Liquidity (LIQ), and Cost-to-Income (COST) explain Return on Assets (ROA) across 15 listed commercial banks—and whether delayed loan-loss provisioning distorts reported profitability.",
    role: "Sole Researcher & Quantitative Author",
    strategicThinking:
      "Ensured strict bank-solo alignment (not group-level consolidation mismatches), ran 9,999-repetition Webb wild-cluster bootstrap p-values suited for small N=15 panels, and executed a 32-specification robustness grid alongside provision-shortfall what-if simulations.",
    contribution:
      "Collected 1,482 bank-solo values from 35 audited annual report extracts (2016–2025), scripted all fixed-effects models and bootstrap inference in Python 3.14.4 (linearmodels 7.1, statsmodels 0.15.0, pandas, NumPy, SciPy), and documented regulatory provision shortfalls.",
    deliverables:
      "75-Page Empirical Honours Thesis PDF with Full Bank-Solo Dataset & Python Analysis Plan.",
    outcome:
      "Capital Adequacy (+0.043, positive in 32/32 versions, significant in 27/32) and Cost Efficiency (-0.029 capped, negative in 24/24 versions) emerge as the most consistent profitability drivers, while disclosed provision deficits (e.g., IFIC BDT 215,784.80M waiver, One Bank BDT 39,030.37M deficit) mask the headline NPL drag until extreme distressed banks are excluded (-0.032, p < 0.001).",
  },
};

export const THESIS_SCOPE_CHIPS: string[] = [
  "15 DSE Banks",
  "142 Bank-Years",
  "1,482 Audited Figures",
  "Within R² = 0.730",
  "9,999 Bootstrap Reps",
  "Python 3.14.4",
];

export const THESIS_VARIABLES: ThesisVariable[] = [
  {
    symbol: "ROA",
    label: "Profitability (Dependent)",
    role: "Mean 0.69%",
    hypothesis: "Dependent Variable",
    descriptiveStat: "Mean 0.69% · Median 0.64% · Range −4.37% to +1.88%",
    m2Estimate: "Within R² = 0.730 (Bank Fixed Effects Model M2)",
    effectSize: "Benchmark across 13 conventional & 2 Islamic DSE banks",
    takeaway:
      "Return on Assets declined from 0.85% median (2016) to 0.38% (2024) and 0.60% (2025; mean 0.11%) as banking stress deepened.",
    tone: "ochre",
  },
  {
    symbol: "CAR",
    label: "Capital Adequacy (H2)",
    role: "+0.043 · 27/32",
    hypothesis: "H2 · Expected +",
    descriptiveStat: "Mean 13.58% · Median 13.67% · Range 1.82%–18.07%",
    m2Estimate: "+0.043** (p = 0.014, wild-cluster bootstrap p = 0.064)",
    effectSize: "+2 pts CAR → +0.09 pts ROA (~13% of sample median ROA)",
    takeaway:
      "Positive across all 32/32 specifications and statistically significant in 27/32 — the most consistent profitability driver.",
    tone: "emerald",
  },
  {
    symbol: "COST",
    label: "Cost-to-Income (H5)",
    role: "-0.029 · 15/24",
    hypothesis: "H5 · Expected −",
    descriptiveStat: "Median 49.26% · Mean 56.30% · Max 807.69% (Premier 2025)",
    m2Estimate: "−0.0035*** raw / −0.029*** capped (bootstrap p < 0.001)",
    effectSize: "+10 pts COST → −0.29 pts ROA (~45% of sample median ROA)",
    takeaway:
      "Negative in 24/24 versions (8/8 capped COST, 7/8 raw COST, 0/8 OPEXTA), confirming operating inefficiency sharply erodes earnings.",
    tone: "coral",
  },
  {
    symbol: "NPL",
    label: "Bad Loans Ratio (H1)",
    role: "-0.032 excl. Distress",
    hypothesis: "H1 · Expected −",
    descriptiveStat: "Median 4.88% · Mean 7.21% · Max 61.47% (IFIC 2025)",
    m2Estimate: "−0.0039 (p = 0.363) → −0.032*** (p < 0.001) excl. IFIC & IBBL",
    effectSize: "+5 pts NPL → −0.16 pts ROA (~25% of sample median ROA)",
    takeaway:
      "Masked in full-sample FE by delayed loss recognition and regulatory provision forbearance until extreme distressed outliers are excluded.",
    tone: "coral",
  },
  {
    symbol: "SIZE",
    label: "Log Total Assets (H3)",
    role: "-0.305 · Baseline",
    hypothesis: "H3 · Expected ±",
    descriptiveStat: "Mean 26.74 (natural log of bank-solo total assets)",
    m2Estimate: "−0.305*** (bootstrap p = 0.002) → −0.014 (p = 0.965) w/ year FE",
    effectSize: "21/32 significant without year fixed effects; 0/32 with year trend",
    takeaway:
      "Captures common sector-wide asset expansion alongside falling margins rather than structural diseconomies of scale.",
    tone: "muted",
  },
  {
    symbol: "LIQ",
    label: "Loan-to-Deposit (H4)",
    role: "-0.010 · Baseline",
    hypothesis: "H4 · Expected ±",
    descriptiveStat: "Mean 94.91% bank-solo loan-to-deposit ratio",
    m2Estimate: "−0.010*** (bootstrap p = 0.003) in full M2 baseline",
    effectSize: "Significant in only 6/32 models; vanishes when excluding 2025",
    takeaway:
      "Baseline negative link is fragile and disappears once 2025 stress observations or common year fixed effects are controlled.",
    tone: "muted",
  },
];

export const THESIS_ROBUSTNESS_SUMMARY: ThesisRobustnessRow[] = [
  {
    symbol: "CAR",
    variable: "CAR (Capital Adequacy)",
    expected: "+",
    coefficient: "+0.043** [p=0.064]",
    significantCount: "27 / 32",
    significantNum: 27,
    totalModels: 32,
    signConsistency: "Positive 32/32",
    verdict: "Supported (Most Consistent)",
    tone: "emerald",
  },
  {
    symbol: "COST",
    variable: "COST (Cost-to-Income)",
    expected: "−",
    coefficient: "−0.0035 / −0.029 capped",
    significantCount: "15 / 24",
    significantNum: 15,
    totalModels: 24,
    signConsistency: "Negative 24/24",
    verdict: "Partly Supported (Negative 24/24)",
    tone: "ochre",
  },
  {
    symbol: "SIZE",
    variable: "SIZE (Log Assets)",
    expected: "±",
    coefficient: "−0.305*** [p=0.002]",
    significantCount: "21 / 32",
    significantNum: 21,
    totalModels: 32,
    signConsistency: "Negative 30/32",
    verdict: "Baseline Only (Time Trend)",
    tone: "muted",
  },
  {
    symbol: "NPL",
    variable: "NPL (Classified Loans)",
    expected: "−",
    coefficient: "−0.0039 (−0.032 Excl. IFIC/IBBL)",
    significantCount: "9 / 32",
    significantNum: 9,
    totalModels: 32,
    signConsistency: "Negative 29/32",
    verdict: "Masked by Provision Forbearance",
    tone: "coral",
  },
  {
    symbol: "LIQ",
    variable: "LIQ (Loan-to-Deposit)",
    expected: "±",
    coefficient: "−0.010*** [p=0.003]",
    significantCount: "6 / 32",
    significantNum: 6,
    totalModels: 32,
    signConsistency: "Negative 27/32",
    verdict: "Baseline Only (Fragile)",
    tone: "muted",
  },
];

export const THESIS_PROVISION_SHORTFALLS: ThesisProvisionRow[] = [
  {
    bank: "One Bank (2025)",
    disclosure: "BDT 39,030.37M provision deficit disclosed (180× net profit)",
    adjustedImpact: "Reported ROA +0.06% vs. −10.78% if deficit charged",
    reportedRoa: 0.06,
    annualChargeRoa: -5.79,
    fullDeficitRoa: -10.78,
    annualChargeNote: "Charging 2025 deficit increase (BDT 21,055.83M)",
    fullDeficitNote: "Charging full year-end deficit (BDT 39,030.37M)",
  },
  {
    bank: "Southeast Bank (2024)",
    disclosure: "BDT 15,394.25M provision deficit disclosed (31× net profit)",
    adjustedImpact: "Reported ROA +0.09% vs. −2.74% if deficit charged",
    reportedRoa: 0.09,
    annualChargeRoa: -2.19,
    fullDeficitRoa: -2.74,
    annualChargeNote: "Charging 2024 deficit increase (BDT 12,394.25M)",
    fullDeficitNote: "Charging full year-end deficit (BDT 15,394.25M)",
  },
  {
    bank: "IFIC Bank (2025)",
    disclosure: "BDT 215,784.80M waiver (2.91% provision coverage on 61.47% NPL)",
    adjustedImpact: "Reported ROA −4.37%; omitting IFIC & IBBL yields NPL p < 0.001",
    reportedRoa: -4.37,
    annualChargeRoa: null,
    fullDeficitRoa: null,
    annualChargeNote: "Under Bangladesh Bank deferral waiver; 2.91% coverage kept",
    fullDeficitNote: "BDT 215,784.80M regulatory forbearance on BDT 272,505.35M NPL",
    waiverMetric: "2.91% coverage (BDT 7,928.51M kept on BDT 272,505.35M NPL) · BDT 215,784.80M BB waiver",
  },
];

export const THESIS_NPL_BUCKETS: ThesisNplBucket[] = [
  {
    bucket: "NPL ≤ 5%",
    sampleLabel: "76 bank-years · 15 banks",
    meanRoa: 0.88,
    medianRoa: 0.9,
    meanCar: 14.48,
    negativeRoaShare: "0% negative ROA",
    tone: "emerald",
  },
  {
    bucket: "5% < NPL ≤ 10%",
    sampleLabel: "49 bank-years · 12 banks",
    meanRoa: 0.71,
    medianRoa: 0.63,
    meanCar: 13.4,
    negativeRoaShare: "0% negative ROA",
    tone: "ochre",
  },
  {
    bucket: "NPL > 10%",
    sampleLabel: "17 bank-years · 8 banks",
    meanRoa: -0.22,
    medianRoa: 0.09,
    meanCar: 10.05,
    negativeRoaShare: "18% negative ROA",
    tone: "coral",
  },
];

export const THESIS_CRISIS_MILESTONES: ThesisCrisisMilestone[] = [
  {
    year: "2016",
    medianRoa: 0.85,
    medianNpl: 5.17,
    note: "Pre-stress baseline · stable capital & earnings",
    isCrisis: false,
  },
  {
    year: "2023",
    medianRoa: 0.51,
    medianNpl: 5.5,
    note: "Margin compression ahead of 2024 recognition shock",
    isCrisis: false,
  },
  {
    year: "2024",
    medianRoa: 0.38,
    medianNpl: 11.4,
    note: "Crisis shock · mean NPL spikes to 15.16%",
    isCrisis: true,
  },
  {
    year: "2025",
    medianRoa: 0.6,
    medianNpl: 7.95,
    note: "Bifurcated market · mean ROA plunges to 0.11%, mean NPL 16.53%",
    isCrisis: true,
  },
];
