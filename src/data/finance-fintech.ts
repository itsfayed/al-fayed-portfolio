import { THESIS_PDF_HREF } from "@/lib/constants";
import type {
  FinanceEducationItem,
  FinanceExperienceItem,
  FinanceLeadershipItem,
  FinanceMandate,
  MetricStat,
  ThesisCrisisMilestone,
  ThesisNplBucket,
  ThesisProvisionRow,
  ThesisRobustnessRow,
  ThesisVariable,
} from "@/types/portfolio";

export const FINANCE_KPIS: MetricStat[] = [
  { value: "15", label: "DSE banks in thesis panel" },
  { value: "30", label: "Banks & NBFIs screened" },
  { value: "20,000+", label: "Queries resolved at bKash" },
  { value: "BDT 170K+", label: "Debate Club funds tracked" },
];

export const FINANCE_PILLARS = [
  {
    id: "valuation",
    title: "Company valuation",
    caption: "Private equity cases, MOIC/IRR and scenarios",
  },
  {
    id: "banking",
    title: "Banking & NBFI",
    caption: "Listed bank screening and turnaround reviews",
  },
  {
    id: "credit",
    title: "Credit & risk",
    caption: "Borrower SOPs, rating systems and data checks",
  },
  {
    id: "modelling",
    title: "Modelling & data",
    caption: "Excel models, Python panel regression and Tableau",
  },
] as const;

export const FINANCE_EXPERTISE_AREAS = [
  {
    index: "01",
    title: "Finance",
    description:
      "Core training in valuation, financial modelling, credit assessment and statement analysis.",
    tags: [
      "Financial analysis",
      "Financial modelling",
      "Company valuation",
      "Due diligence",
      "Budgeting",
      "Financial reporting",
      "Ratio analysis",
      "Credit assessment",
    ],
  },
  {
    index: "02",
    title: "Data and technology",
    description:
      "Spreadsheet models in Excel, panel regressions in Python, plus Tableau and basic R.",
    tags: [
      "Microsoft Excel",
      "Python (pandas, statsmodels)",
      "Tableau",
      "R (Basic)",
    ],
  },
  {
    index: "03",
    title: "Other tools",
    description:
      "Everyday writing, decks and research workflows paired with practical AI tools.",
    tags: ["Microsoft Word", "PowerPoint", "AI tools", "Prompt writing"],
  },
  {
    index: "04",
    title: "Financial operations",
    note: "Areas of knowledge & tool familiarity",
    description:
      "Working knowledge of billing, receivables, ageing reports, payroll reporting, bookkeeping and bank reconciliation.",
    tags: [
      "Invoicing",
      "Accounts receivable",
      "Debtor ageing",
      "Payroll reporting",
      "Bookkeeping",
      "Bank reconciliation",
      "Xero",
      "QuickBooks",
    ],
  },
] as const;

export const FINANCE_PROJECTS: FinanceMandate[] = [
  {
    slug: "goldkinen-private-equity",
    indexLabel: "PROJECT 01 · PRIVATE EQUITY CASE",
    financeCategory: "pe-valuation",
    portfolioCategory: "fintech-analysis",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Private equity investment case",
    organization: "Vertex LLC · Fin Scholars Program",
    period: "2026",
    title: "GoldKinen: Private equity investment case",
    summary:
      "Analyst training case for GoldKinen, a digital gold savings platform in Bangladesh. Modelled valuation, MOIC/IRR and sensitivity scenarios; recommended \"Invest, subject to conditions.\"",
    workedOn: [
      "Due diligence and business review",
      "Company valuation and Excel model",
      "MOIC and IRR calculations",
      "Scenario and sensitivity analysis",
    ],
    keyOutcome:
      "Recommended \"Invest, subject to conditions\" pending audited financials, verified 1:1 gold backing and regulatory clarity. Base case modelled 3.88x MOIC (40.3% IRR) on a proposed BDT 20.0M ticket.",
    tags: ["Microsoft Excel", "Company valuation", "MOIC & IRR", "Due diligence"],
    metrics: [
      { label: "Recommendation", value: "Invest, subject to conditions" },
      { label: "Base case", value: "3.88x MOIC · 40.3% IRR" },
      { label: "Deliverables", value: "3 memos + Excel model" },
    ],
    externalLinks: [
      {
        label: "PE project folder",
        href: "https://drive.google.com/drive/folders/1h1UKoIsdAURbYF-7DqvF7UTgJXr5vT5O",
      },
      {
        label: "GoldKinen ALL.xlsx",
        href: "https://drive.google.com/file/d/1NlZWM_WPLIuXWsn0Oc9EBx3EasD78Yaj/view?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Completed through the Vertex LLC Fin Scholars Program across three progressive write-ups and a multi-sheet Excel model (GoldKinen ALL.xlsx). Presented as an analyst training case rather than an actual investment.",
      objective:
        "Review GoldKinen's digital gold savings model in Bangladesh, estimate potential returns and identify the conditions needed before investing.",
      role: "Financial Analyst Intern (Fin Scholars Program)",
      strategicThinking:
        "Looked closely at unit economics, revenue growth (BDT 3.2M to BDT 26.4M modelled from 2024 to 2026), custody risks around physical gold backing and how retention or gold price shifts affect downside returns.",
      contribution:
        "Completed business and financial due diligence, built the valuation model, calculated MOIC and IRR under multiple exit scenarios, ran sensitivity tests and wrote the three case memos.",
      deliverables:
        "Three private equity case memos and the GoldKinen ALL.xlsx valuation workbook.",
      outcome:
        "Concluded with an \"Invest, subject to conditions\" recommendation subject to audited financial statements, independent verification of 1:1 gold backing, regulatory confirmation and standard investor protections.",
    },
  },
  {
    slug: "dse-bank-nbfi-screening",
    indexLabel: "PROJECT 02 · BANKING & NBFI",
    financeCategory: "banking-credit",
    portfolioCategory: "finance-research",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Banking and NBFI screening",
    organization: "Vertex LLC · Fin Scholars Program",
    period: "2026",
    title: "Banking and NBFI sector screening",
    summary:
      "Screened 15 listed banks and 15 NBFIs on EPS, NAV, P/E, dividends and NPL ratios to shortlist weaker banks for turnaround review.",
    workedOn: [
      "Collected EPS, NAV, P/E ratio, dividend history and NPL ratios for 30 institutions",
      "Compared financial performance using DSE, Amarstock and annual report figures",
      "Reviewed the weakest-performing banks for further turnaround analysis",
    ],
    keyOutcome:
      "Shortlisted AB Bank PLC, Global Islami Bank PLC and United Commercial Bank PLC based on high NPL ratios, losses and capital pressure, then outlined a four-stage turnaround plan.",
    tags: ["Google Sheets", "DSE & Amarstock", "Ratio analysis", "NPL review"],
    metrics: [
      { label: "Screened", value: "15 banks + 15 NBFIs" },
      { label: "Core ratios", value: "EPS, NAV, P/E, dividends, NPL" },
      { label: "Follow-up", value: "3 weaker banks reviewed" },
    ],
    externalLinks: [
      {
        label: "Bank & NBFI folder",
        href: "https://drive.google.com/drive/folders/1Ip-IHIgK7udGV99eOraRALgMD_FFmaQ_",
      },
      {
        label: "Screening sheet",
        href: "https://docs.google.com/spreadsheets/d/1G39ahNgBRN9ZyzlPDgZ2xW5qSIindKO_Ll_rNXmpNec/edit?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Completed during the Vertex Fin Scholars Program using Dhaka Stock Exchange disclosures, Amarstock figures and published annual reports.",
      objective:
        "Compare profitability, market valuation and asset quality across 15 listed banks and 15 NBFIs, then study why the weakest banks fell behind.",
      role: "Financial Analyst Intern (Fin Scholars Program)",
      strategicThinking:
        "Paired market ratios (P/E, NAV, dividend history) with balance-sheet risk metrics (NPL ratios, net losses and capital adequacy) so low share prices were not misread as cheap value.",
      contribution:
        "Compiled the 30-institution screening sheet in Google Sheets, wrote the screening process note and prepared a turnaround review covering AB Bank PLC, Global Islami Bank PLC and United Commercial Bank PLC.",
      deliverables:
        "Task 5 screening spreadsheet, Bank and NBFI process document and Least Performing Banks review.",
      outcome:
        "Organized turnaround priorities into four stages: asset and liquidity stabilization, recapitalization and governance, operational improvement and sustainable growth.",
    },
  },
  {
    slug: "edtech-financial-model",
    indexLabel: "PROJECT 03 · FINANCIAL MODELLING",
    financeCategory: "fintech-strategy",
    portfolioCategory: "fintech-analysis",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Fintech operating model",
    organization: "Vertex LLC · Fin Scholars Program",
    period: "2026",
    title: "P2P education financing model",
    summary:
      "3–5 year financial model, pricing and break-even scenarios for a platform connecting educators with private schools lacking bank collateral.",
    workedOn: [
      "Built three-to-five-year financial projections",
      "Structured pricing and fee assumptions",
      "Ran break-even analysis across conservative, normal and high-growth scenarios",
    ],
    keyOutcome:
      "Mapped unit economics and break-even timelines across three growth scenarios. Any actual launch would require establishing a regulatory route with BSEC and Bangladesh Bank and working through licensed banking and payment partners.",
    tags: ["Google Sheets", "3–5 year projections", "Break-even analysis", "Scenarios"],
    metrics: [
      { label: "Horizon", value: "3 to 5 years" },
      { label: "Scenarios", value: "Conservative, normal, high" },
      { label: "Focus", value: "Pricing & break-even" },
    ],
    externalLinks: [
      {
        label: "Platform concept doc",
        href: "https://docs.google.com/document/d/1hX-TqJ7T0ji_AORjfjemwVoR1I5De9zxo9ycblRINRw/edit?usp=drive_web",
      },
      {
        label: "Financial model sheet",
        href: "https://docs.google.com/spreadsheets/d/1kS6KD-7RwroT9_ct5ayVULPDJHJSy4rj3mah9Fz7KeU/edit?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Private schools, colleges and training centres in Bangladesh often struggle to qualify for bank loans because of limited collateral, while educators have few simple savings options beyond bank deposits.",
      objective:
        "Test whether a peer-to-peer education financing platform can reach break-even under practical onboarding, fee and cost assumptions.",
      role: "Financial Analyst Intern (Fin Scholars Program)",
      strategicThinking:
        "Kept revenue forecasts tied to clear borrower and lender onboarding numbers, and noted clearly that launching in practice would depend on establishing a regulatory route with BSEC and Bangladesh Bank alongside licensed banking and payment partners.",
      contribution:
        "Wrote the platform concept note and built the three-to-five-year financial model with pricing tables, break-even thresholds and three growth scenarios.",
      deliverables:
        "Fintech Platform concept document and 3–5 year financial model spreadsheet.",
      outcome:
        "Showed how onboarding volume, pricing and acquisition costs affect break-even timing across conservative, normal and high-growth cases.",
    },
  },
  {
    slug: "credit-assessment-sop",
    indexLabel: "PROJECT 04 · CREDIT GOVERNANCE",
    financeCategory: "banking-credit",
    portfolioCategory: "finance-research",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Credit assessment & governance",
    organization: "Vertex LLC · Fin Scholars Program",
    period: "2026",
    title: "Credit assessment SOP and rating systems",
    summary:
      "12-step credit assessment workflow, borrower documentation checklists, sample forms and a global vs. Bangladeshi credit rating comparison.",
    workedOn: [
      "Created five-stage borrower documentation checklists and sample assessment forms",
      "Mapped a 12-stage credit assessment workflow from inquiry to senior review",
      "Compared global credit rating systems with Bangladeshi rating agencies",
    ],
    keyOutcome:
      "Brought KYC verification, bank statements, CIB credit history and collateral checks into one clear review sequence.",
    tags: ["Credit SOP", "Borrower checklists", "Sample forms", "Rating systems"],
    metrics: [
      { label: "Workflow", value: "12-step credit process" },
      { label: "Toolkit", value: "Checklists & sample forms" },
      { label: "Comparison", value: "Global vs. BD ratings" },
    ],
    externalLinks: [
      {
        label: "Credit ratings folder",
        href: "https://drive.google.com/drive/folders/1RQ1fW4i-b1VMJDhkU17Om6bufkz17jCj",
      },
      {
        label: "Credit rating overview",
        href: "https://docs.google.com/document/d/1oZW_kvANxZKu34SlzZnfONAupTECBwDhNP5_0JrLK9o/edit?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Prepared across three Fin Scholars Program assignments (Credit Rating 1, Credit Ratings 2 and Credit Ratings 3) focused on credit assessment and credit governance.",
      objective:
        "Document what a lender checks before approving a business loan and explain how local Bangladeshi credit ratings compare with global rating systems.",
      role: "Financial Analyst Intern (Fin Scholars Program)",
      strategicThinking:
        "Split document collection into clear stages (initial inquiry, identity and business checks, financial review, credit analysis preparation and legal security) so files are complete before risk scoring.",
      contribution:
        "Drafted the 12-stage credit workflow, created borrower documentation checklists and sample assessment forms and compared Bangladeshi rating practices with global agency frameworks.",
      deliverables:
        "Three credit assessment and rating documents stored in the Credit Ratings Process folder.",
      outcome:
        "Provided a step-by-step reference for borrower screening, documentation control and internal credit review.",
    },
  },
  {
    slug: "transaction-ip-risk-reporting",
    indexLabel: "PROJECT 05 · RISK DATA ANALYTICS",
    financeCategory: "data-operations",
    portfolioCategory: "fintech-analysis",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Data quality & risk reporting",
    organization: "Practical Risk Analytics Assessment",
    period: "2026",
    title: "Transaction data quality and IP risk reporting",
    summary:
      "Python and Excel audit of 600 transactions (2022–2023) flagging 84 non-global IPs as data-quality indicators needing log review, not confirmed fraud.",
    workedOn: [
      "Checked 600 records for missing values, duplicate emails, duplicate IPs and mixed date formats",
      "Classified every IPv4 address against IANA ranges using Python's ipaddress module",
      "Tested transaction amounts with the 1.5xIQR rule and reviewed non-global IP rates by channel",
    ],
    keyOutcome:
      "Flagged 84 non-global IP records (14.0%: 42 Reserved, 34 Multicast, 4 Loopback, 3 Private RFC1918, 1 Other) and zero amount outliers. Reported strictly as data-quality anomalies and risk indicators needing raw log checks, not confirmed fraud.",
    availabilityNote:
      "Assessment dataset and report are confidential and not published.",
    tags: ["Python (pandas)", "ipaddress", "Microsoft Excel", "Data quality"],
    metrics: [
      { label: "Records audited", value: "600 transactions" },
      { label: "Non-global IPs", value: "84 records (14.0%)" },
      { label: "Amount outliers", value: "0 (1.5xIQR check)" },
    ],
    brief: {
      background:
        "Completed as a practical risk and data-quality assessment covering 600 transaction records across four services, five payment methods, four membership tiers and 41 locations.",
      objective:
        "Check the dataset for capture issues, classify customer IP addresses against standard internet routing rules and outline next steps without overstating what the data shows.",
      role: "Analyst (Practical Risk Assessment)",
      strategicThinking:
        "Kept data anomalies separate from confirmed fraud. Because the dataset had no chargeback, refund or fraud outcome labels, non-global IPs were reported as logging and validation signals that need raw server and payment-gateway log checks first.",
      contribution:
        "Wrote a Python script (pandas and ipaddress) to clean fields, classify IPv4 blocks, audit date formatting (227 Excel dates mixed with 373 text strings), run 1.5xIQR amount checks and produce an analysis-ready Excel file and summary report.",
      deliverables:
        "Python risk script, analysis-ready Excel workbook and risk review report (confidential files withheld).",
      outcome:
        "Found that 90.5% of the 84 non-global IPs fell into Reserved (42) and Multicast (34) ranges, with higher rates in specific payment and service channels, giving clear priorities for IP-capture and ingestion checks.",
    },
  },
  {
    slug: "financial-operations-credit-control",
    indexLabel: "PROJECT 06 · KNOWLEDGE & TOOLS",
    financeCategory: "data-operations",
    portfolioCategory: "finance-research",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Financial operations knowledge",
    organization: "Accounting & Receivables Study",
    period: "Foundational",
    title: "Financial operations and credit control",
    summary:
      "Working knowledge of invoicing, accounts receivable, debtor ageing, payroll reporting, bookkeeping and reconciliation (Excel, Xero, QuickBooks familiarity).",
    workedOn: [
      "Client invoicing, billing and accounts receivable tracking",
      "Outstanding invoice monitoring, debtor follow-ups and ageing reports",
      "Payroll reporting, gross payment reporting, cost analysis and payment reporting",
      "Bookkeeping fundamentals and bank reconciliation workflows",
    ],
    keyOutcome:
      "Presented clearly as areas of study, workflow knowledge and tool familiarity (Microsoft Excel, Xero and QuickBooks), not prior accounting employment or advanced software proficiency.",
    availabilityNote:
      "Knowledge area and tool familiarity summary (no public client files).",
    tags: [
      "Microsoft Excel",
      "Xero (familiarity)",
      "QuickBooks (familiarity)",
      "Ageing reports",
    ],
    metrics: [
      { label: "Receivables", value: "Invoicing, AR & ageing" },
      { label: "Reporting", value: "Payroll, costs & reconciliation" },
      { label: "Tools", value: "Excel, Xero, QuickBooks" },
    ],
    brief: {
      background:
        "Built through finance coursework, student club treasury record-keeping and structured study of billing, receivables and bookkeeping workflows.",
      objective:
        "Build practical readiness for entry-level finance, billing, receivables and bookkeeping support roles.",
      role: "Finance & Fintech Graduate (Knowledge & Tool Familiarity)",
      strategicThinking:
        "Focuses on clean routine records: matching invoices to payments, monitoring overdue balances by ageing bucket and reconciling bank statements before reporting.",
      contribution:
        "Covers client invoicing and billing, accounts receivable, outstanding invoice monitoring, debtor follow-ups and ageing reports, payroll and gross payment reporting, cost analysis, payment reporting, bookkeeping and bank reconciliation.",
      deliverables:
        "Working familiarity with Microsoft Excel, Xero and QuickBooks workflows.",
      outcome:
        "Provides a clear starting base for junior financial operations and credit control work.",
    },
  },
];

export const ADDITIONAL_FINTECH_NOTES: FinanceMandate[] = [
  {
    slug: "forge-global-bd-perspective",
    indexLabel: "RESEARCH NOTE · PRIVATE MARKETS",
    financeCategory: "pe-valuation",
    portfolioCategory: "fintech-analysis",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Private markets localization",
    organization: "Vertex LLC · Fin Scholars Program",
    period: "2026",
    isSupplementary: true,
    title: "Forge Global: Bangladesh investor perspective",
    summary:
      "Short note on the trust questions Bangladeshi investors raise before considering private company shares instead of familiar options like FDRs, DPS, gold or DSE stocks.",
    workedOn: [
      "Listed seven core investor trust questions covering ownership, BSEC registration and custody",
      "Outlined an \"educate before selling\" approach and basic platform fee structure",
    ],
    keyOutcome:
      "Highlighted that asset protection, transparent custody and audited diligence matter more locally than growth claims.",
    tags: ["Private markets", "Investor trust", "BSEC custody"],
    metrics: [
      { label: "Core barrier", value: "Trust & custody clarity" },
      { label: "Familiar assets", value: "FDR, DPS, gold, DSE" },
      { label: "Approach", value: "Educate before selling" },
    ],
    externalLinks: [
      {
        label: "Strategy note",
        href: "https://docs.google.com/document/d/1jMXbi_sh07AKdJxYiBp4ZJdg6HU4z1_HXwQX1em4w3U/edit?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Written during the Fin Scholars Program to examine how a secondary private-equity marketplace like Forge Global would be received in Bangladesh.",
      objective:
        "List the main trust and legal questions Bangladeshi investors ask before putting money into private shares.",
      role: "Financial Analyst Intern (Fin Scholars Program)",
      strategicThinking:
        "Compared private shares against instruments local investors already know (FDR, DPS, gold, real estate and listed stocks) and focused on custody, audit proof and legal agreements.",
      contribution:
        "Drafted a seven-question investor trust checklist and summarized typical management, performance and deal fee lines.",
      deliverables: "Forge Global BD Perspective document.",
      outcome:
        "Clarified the basic transparency and legal checks needed before introducing private-market platforms locally.",
    },
  },
  {
    slug: "p2p-fintech-client-acquisition-bd",
    indexLabel: "RESEARCH NOTE · FINTECH GROWTH",
    financeCategory: "fintech-strategy",
    portfolioCategory: "fintech-analysis",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "P2P marketplace acquisition",
    organization: "Vertex LLC · Fin Scholars Program",
    period: "2026",
    isSupplementary: true,
    title: "P2P fintech client acquisition strategy",
    summary:
      "Channel breakdown for reaching lenders and borrowers on a two-sided peer-to-peer lending platform in Bangladesh across salaried professionals, SMEs, diaspora communities and campuses.",
    workedOn: [
      "Segmented lender groups across salaried professionals, SME wholesalers and diaspora corridors (UK, UAE, KSA, North America)",
      "Mapped borrower outreach across tuition, medical, employee and small-shop working capital needs",
    ],
    keyOutcome:
      "Matched each lender and borrower segment to practical offline and digital outreach channels.",
    tags: ["P2P lending", "Client segments", "Bangladesh market"],
    metrics: [
      { label: "Model", value: "Two-sided P2P lending" },
      { label: "Lender groups", value: "Salaried, SMEs & diaspora" },
      { label: "Borrower needs", value: "SMEs, tuition & medical" },
    ],
    externalLinks: [
      {
        label: "Acquisition note",
        href: "https://docs.google.com/document/d/138iCEUEe0ZxJSISViUu6_d98P8cJRScEvy-0_iaoGlk/edit?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Prepared during the Fin Scholars Program to map how a local P2P lending platform could build both sides of its marketplace.",
      objective:
        "Group realistic lender and borrower segments in Bangladesh and match them to practical outreach channels.",
      role: "Financial Analyst Intern (Fin Scholars Program)",
      strategicThinking:
        "Paired digital channels for salaried professionals and overseas Bangladeshis with direct market visits and partnerships for SMEs and workers.",
      contribution:
        "Mapped primary lender segments and borrower needs with concrete outreach methods.",
      deliverables: "P2P Fintech Client Acquisition Strategy document.",
      outcome:
        "Produced a clear channel reference covering both lender supply and borrower demand.",
    },
  },
  {
    slug: "prosper-bd-lending-perspective",
    indexLabel: "RESEARCH NOTE · DIGITAL LENDING",
    financeCategory: "banking-credit",
    portfolioCategory: "fintech-analysis",
    relatedDiscipline: "finance-fintech",
    categoryLabel: "Consumer lending adaptation",
    organization: "Vertex LLC · Fin Scholars Program",
    period: "2026",
    isSupplementary: true,
    title: "Prosper Marketplace: Bangladesh lending adaptation",
    summary:
      "Short review of local borrower and investor attitudes toward online peer-to-peer credit, focusing on bank and NBFI partnerships, fee clarity and plain Bangla and English explanations.",
    workedOn: [
      "Mapped seven common local concerns around digital lending into practical product responses",
      "Summarized origination, servicing and data-service revenue lines",
    ],
    keyOutcome:
      "Showed that partner bank or NBFI credibility, visible repayment records and competitive fees are central to adoption.",
    tags: ["Digital lending", "Bank partnerships", "Fee structure"],
    metrics: [
      { label: "Trust anchor", value: "Bank & NBFI partners" },
      { label: "Main friction", value: "Fees & unfamiliarity" },
      { label: "Communication", value: "Plain Bangla & English" },
    ],
    externalLinks: [
      {
        label: "Prosper BD note",
        href: "https://docs.google.com/document/d/13i1W5OzVD3prNedd0gG5gGYFaYD0nvhCAU-h3XANCo4/edit?usp=drive_web",
      },
    ],
    brief: {
      background:
        "Completed during the Fin Scholars Program to study what would need to change if a US peer-to-peer lender like Prosper operated in Bangladesh.",
      objective:
        "Identify key local attitudes toward online credit and define straightforward ways to address them.",
      role: "Financial Analyst Intern (Fin Scholars Program)",
      strategicThinking:
        "Focused on practical trust builders: known bank or NBFI partners, transparent fees, published repayment records and simple bilingual explanations.",
      contribution:
        "Built an attitude-to-approach matrix, summarized platform revenue streams and outlined an initial acquisition sequence.",
      deliverables: "Prosper BD Lending Perspective document.",
      outcome:
        "Outlined the basic trust, pricing and educational steps required for local peer-to-peer lending.",
    },
  },
];

export const FINANCE_MANDATES: FinanceMandate[] = [
  ...FINANCE_PROJECTS,
  ...ADDITIONAL_FINTECH_NOTES,
];

export const ECONOMETRIC_THESIS: FinanceMandate = {
  slug: "bangladesh-bank-profitability-thesis",
  indexLabel: "UNDERGRADUATE THESIS · 2026",
  financeCategory: "econometrics",
  portfolioCategory: "finance-research",
  relatedDiscipline: "finance-fintech",
  categoryLabel: "Panel data research · 75 pages",
  organization: "United International University",
  period: "2026",
  title:
    "Determinants of Bank Profitability in Bangladesh: A Panel Data Analysis of Listed Commercial Banks",
  summary:
    "Panel study of 15 DSE-listed commercial banks across 142 audited bank-years (2016–2025) using Python fixed-effects regressions and 32 model specifications. Capital adequacy showed the most consistent positive association with profitability, while the baseline model found no statistically significant NPL effect (association, not causation).",
  workedOn: [
    "Collected 142 bank-year observations (1,482 figures) by hand from audited annual reports",
    "Estimated fixed-effects panel regressions in Python (within R² = 0.73)",
    "Ran 9,999-repetition bootstrap tests and 32 model specifications",
    "Reviewed disclosed loan-loss provision shortfalls and regulatory waivers at distressed banks",
  ],
  keyOutcome:
    "Capital adequacy was the most consistent positive factor associated with bank profitability across tested models (positive in 32 of 32 specifications, significant in 27 of 32). The baseline model did not find a statistically significant NPL effect. Results show statistical association rather than proven causation.",
  tags: [
    "Python (pandas, statsmodels)",
    "Fixed effects",
    "9,999 bootstrap reps",
    "32 specifications",
  ],
  metrics: [
    { label: "Sample", value: "15 DSE banks · 142 bank-years" },
    { label: "Baseline fit", value: "Within R² = 0.73" },
    { label: "Testing", value: "32 models · 9,999 bootstrap" },
  ],
  externalLinks: [
    {
      label: "Read full thesis PDF (75p)",
      href: THESIS_PDF_HREF,
    },
  ],
  brief: {
    background:
      "Undergraduate thesis completed in 2026 for the BBA in Finance & Fintech at United International University, supervised by Assistant Professor Zinnatun Nesa. Covers 13 conventional and 2 Islamic DSE-listed commercial banks from 2016 to 2025.",
    objective:
      "Examine how non-performing loans (NPL), capital adequacy (CAR), bank size (SIZE), loan-to-deposit ratio (LIQ) and cost-to-income ratio (COST) relate to return on assets (ROA) across 2016–2025.",
    role: "Author (Undergraduate Thesis)",
    strategicThinking:
      "Used bank-only figures from audited annual reports rather than mixed group statements, added wild-cluster bootstrap testing suited for the 15-bank panel and checked 32 alternative model specifications.",
    contribution:
      "Collected 1,482 figures by hand from audited annual reports (2016–2025), wrote all cleaning, fixed-effects regression and bootstrap scripts in Python (pandas, statsmodels, linearmodels) and compiled provision-shortfall disclosures.",
    deliverables:
      "75-page undergraduate thesis PDF with full dataset documentation, 32-model robustness tables and provision-shortfall sensitivity checks.",
    outcome:
      "Capital adequacy was the most consistent positive factor associated with ROA (positive in all 32 specifications, significant in 27), though part of this link may run from profit to capital. The baseline model did not find a statistically significant NPL effect; audited annual reports show large provision shortfalls or deferral waivers at some distressed banks. The study reports associations and does not claim causation.",
  },
};

export const THESIS_SCOPE_CHIPS: string[] = [
  "15 DSE banks",
  "142 bank-years",
  "2016–2025 audited reports",
  "Within R² = 0.73",
  "9,999 bootstrap reps",
  "32 model specifications",
];

export const THESIS_VARIABLES: ThesisVariable[] = [
  {
    symbol: "ROA",
    label: "Return on assets",
    role: "Mean 0.69%",
    hypothesis: "Dependent variable",
    descriptiveStat: "Mean 0.69% · Median 0.64% · Range −4.37% to +1.88%",
    m2Estimate: "Within R² = 0.730 (bank fixed effects model M2)",
    effectSize: "13 conventional and 2 Islamic DSE commercial banks",
    takeaway:
      "Median ROA fell from 0.85% in 2016 to 0.38% in 2024 and 0.60% in 2025 (mean 0.11%) as banking stress widened.",
    tone: "ochre",
  },
  {
    symbol: "CAR",
    label: "Capital adequacy",
    role: "+0.043 · 27/32",
    hypothesis: "Expected positive",
    descriptiveStat: "Mean 13.58% · Median 13.67% · Range 1.82% to 18.07%",
    m2Estimate: "+0.043 (p = 0.014; bootstrap p = 0.064)",
    effectSize: "+2 pp CAR associates with +0.09 pp ROA",
    takeaway:
      "Positive in all 32 specifications and significant in 27. The most consistent positive factor associated with profitability, though part of the link may run from profit to capital rather than the reverse.",
    tone: "emerald",
  },
  {
    symbol: "COST",
    label: "Cost-to-income",
    role: "−0.029 · 15/24",
    hypothesis: "Expected negative",
    descriptiveStat: "Median 49.26% · Mean 56.30% · Max 807.69% (Premier 2025)",
    m2Estimate: "−0.0035 raw / −0.029 capped (bootstrap p < 0.001)",
    effectSize: "+10 pp COST associates with −0.29 pp ROA (capped)",
    takeaway:
      "Negative in all 24 versions where tested (significant in 15), though significance depends on using the cost-to-income ratio and is sensitive to loss-making bank-years.",
    tone: "coral",
  },
  {
    symbol: "NPL",
    label: "Bad loans ratio",
    role: "Not sig. in baseline",
    hypothesis: "Expected negative",
    descriptiveStat: "Median 4.88% · Mean 7.21% · Max 61.47% (IFIC 2025)",
    m2Estimate: "−0.0039 (p = 0.363) baseline; −0.032 excl. IFIC & IBBL",
    effectSize: "Negative in 29 of 32 versions; significant in 9 of 32",
    takeaway:
      "Not statistically significant in the baseline model. Becomes significant mostly when the two highest-NPL banks are excluded; disclosed provision shortfalls may partly explain the weak baseline result.",
    tone: "coral",
  },
  {
    symbol: "SIZE",
    label: "Log total assets",
    role: "−0.305 w/o year FE",
    hypothesis: "Uncertain sign",
    descriptiveStat: "Mean 26.74 (natural log of bank-only total assets)",
    m2Estimate: "−0.305 (bootstrap p = 0.002); −0.014 (p = 0.965) with year FE",
    effectSize: "Significant in 21 of 32 models (0 with year effects)",
    takeaway:
      "Mainly reflects falling sector profitability during a decade of growing balance sheets rather than a pure size penalty.",
    tone: "muted",
  },
  {
    symbol: "LIQ",
    label: "Loan-to-deposit",
    role: "−0.010 baseline only",
    hypothesis: "Uncertain sign",
    descriptiveStat: "Mean 94.91% bank-only loan-to-deposit ratio",
    m2Estimate: "−0.010 (bootstrap p = 0.003) in baseline model",
    effectSize: "Significant in 6 of 32 specifications",
    takeaway:
      "Significant in the baseline model, but fragile across alternative specifications and disappears once 2025 or year effects are controlled.",
    tone: "muted",
  },
];

export const THESIS_ROBUSTNESS_SUMMARY: ThesisRobustnessRow[] = [
  {
    symbol: "CAR",
    variable: "CAR (Capital adequacy)",
    expected: "+",
    coefficient: "+0.043 (boot p = 0.064)",
    significantCount: "27 / 32",
    significantNum: 27,
    totalModels: 32,
    signConsistency: "Positive in 32/32",
    verdict: "Most consistent positive link",
    tone: "emerald",
  },
  {
    symbol: "COST",
    variable: "COST (Cost-to-income)",
    expected: "−",
    coefficient: "−0.0035 / −0.029 capped",
    significantCount: "15 / 24",
    significantNum: 15,
    totalModels: 24,
    signConsistency: "Negative in 24/24",
    verdict: "Consistent negative sign",
    tone: "ochre",
  },
  {
    symbol: "SIZE",
    variable: "SIZE (Log assets)",
    expected: "±",
    coefficient: "−0.305 (boot p = 0.002)",
    significantCount: "21 / 32",
    significantNum: 21,
    totalModels: 32,
    signConsistency: "Negative in 30/32",
    verdict: "Disappears with year effects",
    tone: "muted",
  },
  {
    symbol: "NPL",
    variable: "NPL (Classified loans)",
    expected: "−",
    coefficient: "−0.0039 (p = 0.363)",
    significantCount: "9 / 32",
    significantNum: 9,
    totalModels: 32,
    signConsistency: "Negative in 29/32",
    verdict: "Not significant in baseline",
    tone: "coral",
  },
  {
    symbol: "LIQ",
    variable: "LIQ (Loan-to-deposit)",
    expected: "±",
    coefficient: "−0.010 (boot p = 0.003)",
    significantCount: "6 / 32",
    significantNum: 6,
    totalModels: 32,
    signConsistency: "Negative in 27/32",
    verdict: "Baseline only (fragile)",
    tone: "muted",
  },
];

export const THESIS_PROVISION_SHORTFALLS: ThesisProvisionRow[] = [
  {
    bank: "One Bank (2025)",
    disclosure: "Disclosed BDT 39,030.37M provision deficit (180x net profit)",
    adjustedImpact: "Reported ROA +0.06% vs. −10.78% if full deficit charged",
    reportedRoa: 0.06,
    annualChargeRoa: -5.79,
    fullDeficitRoa: -10.78,
    annualChargeNote: "If 2025 deficit increase (BDT 21,055.83M) were charged",
    fullDeficitNote: "If full year-end deficit (BDT 39,030.37M) were charged",
  },
  {
    bank: "Southeast Bank (2024)",
    disclosure: "Disclosed BDT 15,394.25M provision deficit (31x net profit)",
    adjustedImpact: "Reported ROA +0.09% vs. −2.74% if full deficit charged",
    reportedRoa: 0.09,
    annualChargeRoa: -2.19,
    fullDeficitRoa: -2.74,
    annualChargeNote: "If 2024 deficit increase (BDT 12,394.25M) were charged",
    fullDeficitNote: "If full year-end deficit (BDT 15,394.25M) were charged",
  },
  {
    bank: "IFIC Bank (2025)",
    disclosure:
      "BDT 215,784.80M regulatory waiver (2.91% coverage on 61.47% NPL)",
    adjustedImpact: "Reported ROA −4.37% under Bangladesh Bank deferral waiver",
    reportedRoa: -4.37,
    annualChargeRoa: null,
    fullDeficitRoa: null,
    annualChargeNote: "Deferral waiver in place; 2.91% provision coverage held",
    fullDeficitNote:
      "BDT 215,784.80M deferral waiver on BDT 272,505.35M classified loans",
    waiverMetric:
      "BDT 7,928.51M provision kept on BDT 272,505.35M NPL under BB waiver",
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
    note: "Pre-stress baseline with steadier earnings and lower bad loans",
    isCrisis: false,
  },
  {
    year: "2023",
    medianRoa: 0.51,
    medianNpl: 5.5,
    note: "Lower profitability ahead of the 2024 asset-quality shock",
    isCrisis: false,
  },
  {
    year: "2024",
    medianRoa: 0.38,
    medianNpl: 11.4,
    note: "Median NPL rose to 11.40% while median ROA fell to 0.38%",
    isCrisis: true,
  },
  {
    year: "2025",
    medianRoa: 0.6,
    medianNpl: 7.95,
    note: "Wide gap across banks: median ROA 0.60%, mean ROA 0.11%, mean NPL 16.53%",
    isCrisis: true,
  },
];

export const FINANCE_EXPERIENCE: FinanceExperienceItem[] = [
  {
    period: "July 2026 – Present",
    role: "Financial Analyst Intern",
    subtitle: "Fin Scholars Program",
    organization: "Vertex LLC",
    summary:
      "Working on private equity valuation and due diligence cases, bank and NBFI screening, credit assessment documentation, financial modelling and fintech research.",
    points: [
      "Completed a private equity valuation and due diligence case on GoldKinen with MOIC, IRR and sensitivity analysis.",
      "Screened 15 listed banks and 15 NBFIs on earnings, multiples, dividends and NPL ratios, followed by turnaround notes on weaker banks.",
      "Prepared credit assessment workflows, borrower documentation checklists, sample forms and a comparison of global and Bangladeshi rating systems.",
      "Built a three-to-five-year P2P education financing model and wrote market research notes on local fintech models.",
    ],
  },
  {
    period: "July 2023 – December 2023",
    role: "Customer Service Representative",
    organization: "bKash Limited",
    summary:
      "Resolved more than 20,000 customer queries in six months, handling mobile financial service transaction issues and investigating discrepancies and complaints.",
    points: [
      "Resolved more than 20,000 customer queries across six months.",
      "Handled mobile financial service transaction-related issues.",
      "Investigated transaction discrepancies and customer complaints, building practical understanding of digital financial operations.",
    ],
  },
];

export const FINANCE_EDUCATION: FinanceEducationItem[] = [
  {
    institution: "United International University",
    program: "BBA in Finance & Fintech",
    period: "2021–2026",
    cgpa: "CGPA: 3.05/4.00",
  },
  {
    institution: "International Islamic University Chittagong",
    program: "BBA studies (transferred to UIU)",
    period: "June 2020 – December 2020",
    cgpa: "CGPA: 3.49/4.00",
    note: "Transferred to United International University; not a separate completed degree.",
  },
];

export const FINANCE_LEADERSHIP: FinanceLeadershipItem[] = [
  {
    role: "Treasurer",
    organization: "UIU Debate Club",
    period: "July 2023 – September 2025",
    summary:
      "Tracked more than BDT 170,220 in club funds across events and tournaments.",
  },
  {
    role: "Accounts Executive Planner",
    organization: "UIU Business Club",
    period: "December 2023 – November 2024",
    summary: "Prepared financial statements for club activities.",
  },
];

export const FINANCE_JOURNEY_STEPS = [
  {
    step: "01",
    period: "Jun – Dec 2020",
    title: "IIUC",
    role: "BBA studies (transferred to UIU)",
    detail: "CGPA 3.49/4.00 before transferring to UIU.",
  },
  {
    step: "02",
    period: "2021 – 2026",
    title: "United International University",
    role: "BBA in Finance & Fintech",
    detail: "CGPA 3.05/4.00 · Thesis on 15 DSE banks · Club treasury.",
  },
  {
    step: "03",
    period: "Jul – Dec 2023",
    title: "bKash Limited",
    role: "Customer Service Representative",
    detail: "Resolved 20,000+ MFS queries and transaction discrepancies.",
  },
  {
    step: "04",
    period: "Jul 2026 – Present",
    title: "Vertex LLC",
    role: "Financial Analyst Intern",
    detail: "Fin Scholars Program: PE valuation, bank screening & models.",
  },
] as const;
