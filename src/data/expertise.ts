import type { DisciplineDetail, DisciplineSlug } from "@/types/portfolio";

export const DISCIPLINES: DisciplineDetail[] = [
  {
    slug: "finance-fintech",
    index: "01",
    title: "Finance & Fintech",
    shortTitle: "Finance & Fintech",
    headline:
      "Institutional financial modelling, sector screening, and fintech underwriting.",
    thesis:
      "Strong commercial strategy starts inside the P&L, balance sheet, and risk architecture—long before creative execution begins.",
    overview:
      "Grounded in a BBA in Finance & Fintech at United International University alongside active analyst experience at Vertex LLC (Fin Scholars Program) and operational fintech service at bKash Limited, this practice focuses on rigorous equity screening, private equity valuation, credit SOP governance, and R panel econometrics.",
    methodologyNote:
      "Every financial deliverable pairs quantitative market data (DSE, Amarstock, annual reports) with structured downside testing and clear board-level recommendations.",
    tools: [
      "Microsoft Excel (Valuation & 3-Statement Models)",
      "R Studio (Panel Econometrics & Diagnostics)",
      "Tableau",
      "DSE & Amarstock Filings",
      "Credit Underwriting Frameworks",
    ],
    capabilities: [
      {
        title: "Private Equity & Fintech Valuation",
        description:
          "Deal screening, commercial due diligence, valuation structuring, MOIC/IRR return attribution, and downside sensitivity analysis.",
        focusAreas: ["GoldKinen PE Case", "MOIC / IRR", "Sensitivity Bands"],
      },
      {
        title: "Bank & NBFI Equity Screening",
        description:
          "Cross-sectional comparison across EPS, NAV, P/E, dividend history, and NPL ratios using Dhaka Stock Exchange and annual report disclosures.",
        focusAreas: ["15 Banks + 15 NBFIs", "DSE / Amarstock", "Multiples"],
      },
      {
        title: "Turnaround & Asset-Quality Diagnostics",
        description:
          "Structural diagnosis of distressed commercial banks focusing on non-performing asset exposure, capital buffers, and liquidity.",
        focusAreas: ["3-Bank Turnaround", "NPL Exposure", "Balance Sheet Repair"],
      },
      {
        title: "3–5 Year Financial & Pricing Models",
        description:
          "Multi-year revenue projections, tiered pricing schedules, and conservative/normal/high-growth break-even scenarios for digital platforms.",
        focusAreas: ["EdTech Platform", "Pricing Structure", "Break-Even Modeling"],
      },
      {
        title: "Credit Risk SOP & Rating Benchmarks",
        description:
          "End-to-end credit assessment standard operating procedures, borrower verification checklists, and global vs. domestic credit rating alignment.",
        focusAreas: ["Credit SOP", "Borrower Checklists", "Rating Comparison"],
      },
      {
        title: "Econometric Research & MFS Operations",
        description:
          "Longitudinal panel regression in R across commercial bank profitability paired with frontline mobile financial services discrepancy analysis.",
        focusAreas: ["R Panel Data", "100 Bank-Year Obs.", "20K+ MFS Queries"],
      },
    ],
    relatedCaseSlugs: [
      "goldkinen-private-equity",
      "dse-bank-nbfi-screening",
      "edtech-financial-model",
      "credit-assessment-sop",
      "bangladesh-bank-profitability-thesis",
    ],
  },
  {
    slug: "brand-marketing",
    index: "02",
    title: "Brand & Marketing Strategy",
    shortTitle: "Brand & Marketing",
    headline:
      "Commercial positioning, campaign architecture, and acquisition systems.",
    thesis:
      "A brand is a commercial asset—visual identity only compounds when aligned with buyer psychology, pricing context, and acquisition channels.",
    overview:
      "At Vector Dynamic and across apparel launch, B2B SaaS, and international education campaigns, this practice translates product complexity into sharp positioning, scannable offer hierarchies, and repeatable digital marketing assets.",
    methodologyNote:
      "Combining analytical budget governance (UIU Debate Club treasury and campaign planning) with paid social and brand storytelling ensures creative work serves measurable growth.",
    tools: [
      "Meta Ads Campaign Systems",
      "Competitive Brand Positioning",
      "B2B SaaS Value Messaging",
      "Conversion Hierarchy Design",
      "Campaign Budgeting & Attribution",
    ],
    capabilities: [
      {
        title: "Brand Positioning & Launch Architecture",
        description:
          "Defining market whitespace, visual codes, and launch sequencing for emerging consumer and apparel labels.",
        focusAreas: ["SHIFTS+ WW'26", "Launch Roadmaps", "Brand Grammar"],
      },
      {
        title: "B2B SaaS Commercial Messaging",
        description:
          "Structuring founder pain points and operational product modules into crisp widescreen sales narratives.",
        focusAreas: ["Oakebase V3 ERP", "SmartSchool ERP", "Product Framing"],
      },
      {
        title: "Paid Social & Direct-Response Systems",
        description:
          "Feed-stopping 4:5 static creatives and 9:16 Reels engineered around proof points, scannable eligibility badges, and clear CTAs.",
        focusAreas: ["NextGen Voice", "Meta / Instagram Ads", "Lead Acquisition"],
      },
      {
        title: "Audience & Market Intelligence",
        description:
          "Diagnosing student documentation friction, SME retail bottlenecks, or apparel buyer comparison needs before scripting creative.",
        focusAreas: ["Consumer Friction", "Proof Hierarchy", "Competitive Review"],
      },
      {
        title: "Multi-Market Campaign Cohesion",
        description:
          "Unifying distinct service lines—such as UK, Australia, and Norway admission destinations—into single architectural key visuals.",
        focusAreas: ["Multi-Country KV", "Consultancy Branding", "Visual Unity"],
      },
      {
        title: "Strategic Budgeting & Competition Pitching",
        description:
          "Disciplined resource allocation and integrated brand pitching validated in Brand Master 3.0 and BDT 170K+ event governance.",
        focusAreas: ["Brand Master 3.0", "Budget Governance", "Campaign ROI Focus"],
      },
    ],
    relatedCaseSlugs: [
      "shifts-editorial-launch",
      "oakebase-erp",
      "smartschool-erp",
      "poster-norway-oslo",
      "poster-study-abroad-gateway",
      "poster-study-uk-oxford",
    ],
  },
  {
    slug: "creative-strategy",
    index: "03",
    title: "Creative Strategy & Execution",
    shortTitle: "Creative Direction",
    headline:
      "Art-directed lookbooks, commercial film, and high-retention motion storytelling.",
    thesis:
      "Execution quality signals brand authority instantaneously—discipline in typography, pacing, sound, and light earns trust before a word is read.",
    overview:
      "Spanning editorial apparel lookbooks, 4-piece product architecture sheets, widescreen SaaS motion UI commercials, investigative video essays, and vertical Reels, every frame is built with deliberate visual restraint.",
    methodologyNote:
      "Whether framing heavyweight cotton texture on a dark slate studio backdrop or designing classified archival dossier thumbnails, creative craft always serves narrative clarity.",
    tools: [
      "Art & Studio Lookbook Direction",
      "Commercial Film & UI Motion",
      "Vertical 9:16 Reel Editing",
      "Editorial Thumbnail Systems",
      "AI-Assisted Visual Production",
    ],
    capabilities: [
      {
        title: "Editorial Lookbooks & Collection Sheets",
        description:
          "Minimalist fashion art direction uniting atmospheric portraiture with scannable front-and-back garment specification layouts.",
        focusAreas: ["WW'26 Lookbook", "4-Piece Palette", "Garment Specs"],
      },
      {
        title: "Studio Product Key Visuals",
        description:
          "Contrast-calibrated backgrounds and micro-labeled technical callouts highlighting weave, piping contrast, and hardware.",
        focusAreas: ["Mocha Essential", "Contrast Piping", "Half-Zip Fleece"],
      },
      {
        title: "Motion UI & SaaS Product Films",
        description:
          "Synchronizing interface screen choreography, bilingual typography, and founder storytelling into lucid B2B walkthroughs.",
        focusAreas: ["16:9 Commercials", "Dashboard Motion", "Explainer Pacing"],
      },
      {
        title: "Long-Form Documentary Video Essays",
        description:
          "High-retention investigative narratives pairing archival HUD overlays, behavioral finance storytelling, and serif key art.",
        focusAreas: ["MONK Dossiers", "The Raise Trap", "Live Memory Tests"],
      },
      {
        title: "Short-Form 9:16 Hook Engineering",
        description:
          "Vertical narrative films using tactile 3-second visual hooks, Economist-inspired tactical graphics, and tight acoustic pacing.",
        focusAreas: ["3s Hook Design", "Data Journalism HUD", "Soundscaping"],
      },
      {
        title: "Visual Packaging & High-CTR Key Art",
        description:
          "Distinctive editorial thumbnail architecture engineered to rise above cluttered social and video feeds.",
        focusAreas: ["Archival Key Art", "Typographic Restraint", "Feed Contrast"],
      },
    ],
    relatedCaseSlugs: [
      "shifts-4piece-palette",
      "shifts-moody-hoodie",
      "gta6-dossier",
      "mandela-live-test",
      "the-raise-trap",
      "study-abroad-reel",
      "axis-of-malice",
      "the-silence-odesa",
      "alarm-in-your-heart",
    ],
  },
];

export function getDisciplineBySlug(slug: string): DisciplineDetail | null {
  return DISCIPLINES.find((d) => d.slug === slug) ?? null;
}

export function getAllDisciplineSlugs(): DisciplineSlug[] {
  return DISCIPLINES.map((d) => d.slug);
}
