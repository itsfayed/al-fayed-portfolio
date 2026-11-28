import type { ApproachStage } from "@/types/portfolio";

export const APPROACH_STAGES: ApproachStage[] = [
  {
    index: "01",
    title: "Understand the Commercial Reality",
    premise:
      "Before designing a visual system or screening an asset, establish how the organization creates, prices, and retains value.",
    analyticalLens:
      "Review revenue drivers, balance-sheet constraints, cost ratios, and regulatory boundaries.",
    creativeLens:
      "Identify where brand perception currently helps or hinders buyer trust and pricing power.",
  },
  {
    index: "02",
    title: "Research & Ground Truth",
    premise:
      "Replace assumption with primary filings, market benchmarks, customer friction logs, and competitor audits.",
    analyticalLens:
      "Extract verified indicators—DSE filings, Amarstock series, NPL trends, and historical financial statements.",
    creativeLens:
      "Audit category visual clichés to locate clean white space in tone, layout, and storytelling format.",
  },
  {
    index: "03",
    title: "Isolate the Core Bottleneck",
    premise:
      "Distinguish symptoms from structural causes so effort concentrates on the single lever that moves outcomes.",
    analyticalLens:
      "Separate cyclical noise from fundamental distress—as in isolating NPL drag on bank profitability or unit-economics sensitivity.",
    creativeLens:
      "Pinpoint whether conversion fails from unclear offer hierarchy, weak visual authority, or audience-message mismatch.",
  },
  {
    index: "04",
    title: "Architect the Strategy",
    premise:
      "Build a coherent operating plan where positioning, financial viability, and audience sequencing reinforce each other.",
    analyticalLens:
      "Model three-scenario pathways (conservative, normal, high-growth), MOIC/IRR bands, and governance SOPs.",
    creativeLens:
      "Structure the campaign ladder: master lookbook or product thesis down into modular social, video, and conversion formats.",
  },
  {
    index: "05",
    title: "Crafted Execution",
    premise:
      "Ship disciplined work—where typography, motion pacing, financial schedules, and documentation meet the same standard.",
    analyticalLens:
      "Deliver clean Excel models, R regression diagnostics, borrower checklists, and decision-ready investment memos.",
    creativeLens:
      "Produce art-directed key visuals, 16:9 SaaS commercials, and 9:16 Reels with zero filler frames.",
  },
  {
    index: "06",
    title: "Evaluate & Refine",
    premise:
      "Interrogate outputs under stress—testing whether assumptions hold in live audiences or adverse financial scenarios.",
    analyticalLens:
      "Run multi-variable sensitivity checks, break-even stress tests, and panel regression diagnostics.",
    creativeLens:
      "Review retention hooks, scannability in mobile feeds, and conversion clarity across paid campaign placements.",
  },
];

export const DUAL_LENS_COMPARISON = {
  heading: "Two Disciplines, One Operating Lens",
  subheading:
    "Whether structuring a private equity memo or directing a debut outerwear launch, the underlying discipline remains identical: verify reality, clarify the thesis, and execute with precision.",
  left: {
    label: "Analytical Lens · GoldKinen PE Case",
    caseSlug: "goldkinen-private-equity",
    title: "Quantifying Digital Gold Fintech Viability",
    steps: [
      "Screened business model mechanics, gold custody structure, and fintech adoption drivers.",
      "Constructed valuation and MOIC / IRR return schedules across holding horizons.",
      "Stress-tested downside cases via sensitivity tables before issuing an investment recommendation.",
    ],
  },
  right: {
    label: "Creative Lens · SHIFTS+ Winter '26",
    caseSlug: "shifts-editorial-launch",
    title: "Architecting Debut Apparel Authority",
    steps: [
      "Diagnosed cluttered local streetwear advertising to position SHIFTS+ around calm editorial restraint.",
      "Engineered a 4-piece collection line sheet paired with per-garment studio specification posters.",
      "Unified dark slate and soft studio contrast palettes so fabric drape and hardware carry the brand.",
    ],
  },
} as const;
