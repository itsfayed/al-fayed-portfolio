import type { PracticeTrack } from "@/types/portfolio";

export interface TrackPresentation {
  id: PracticeTrack;
  label: string;
  shortLabel: string;
  roleTitle: string;
  roleDescription: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  navItems: Array<{ label: string; count?: string; href: string }>;
  footerWordmark: string;
  capabilityChips: string[];
}

export const TRACK_PRESENTATIONS: Record<PracticeTrack, TrackPresentation> = {
  marketing: {
    id: "marketing",
    label: "Marketing & Creatives",
    shortLabel: "01 · Marketing & Creatives",
    roleTitle: "Marketing & Creatives",
    roleDescription:
      "Designing brand systems, launch campaigns, and visual storytelling built for commercial traction.",
    primaryCtaLabel: "Explore Works",
    primaryCtaHref: "#mkt-outcomes",
    navItems: [
      { label: "Work", count: "[18]", href: "#archive" },
      { label: "Process", count: "[04]", href: "#workflow" },
      { label: "Background", href: "#mkt-experience" },
      { label: "Contact", href: "#contact" },
    ],
    footerWordmark: "BRAND ARCHITECT",
    capabilityChips: [
      "Brand Positioning",
      "Launch Campaigns",
      "Product Key Visuals",
      "Commercial Film & Reels",
      "Paid Social Systems",
    ],
  },
  "finance-fintech": {
    id: "finance-fintech",
    label: "Finance & Fintech",
    shortLabel: "02 · Finance & Fintech",
    roleTitle: "Finance & Fintech",
    roleDescription:
      "Private equity valuation, DSE equity screening, financial modelling, and R econometric analysis.",
    primaryCtaLabel: "Explore Mandates",
    primaryCtaHref: "#fin-cases",
    navItems: [
      { label: "Mandates", count: "[05]", href: "#fin-cases" },
      { label: "Competencies", count: "[04]", href: "#fin-skills" },
      { label: "Background", href: "#fin-experience" },
      { label: "Contact", href: "#contact" },
    ],
    footerWordmark: "FINANCE & FINTECH",
    capabilityChips: [
      "PE Valuation (MOIC/IRR)",
      "Bank & NBFI Screening",
      "3–5 Yr Financial Models",
      "Credit Risk SOPs",
      "R Panel Econometrics",
    ],
  },
};

export const MOSAIC_SHOWCASE_IMAGES = [
  { src: "/projects/shifts/editorial_launch.jpg", alt: "SHIFTS+ Winter '26 Editorial Lookbook" },
  { src: "/projects/shifts/palette_4piece_sheet.jpg", alt: "SHIFTS+ 4-Piece Product Palette" },
  { src: "/projects/thumbs/gta6.jpg", alt: "MONK Archival Dossier Key Art" },
  { src: "/projects/shifts/moody_hoodie.jpg", alt: "SHIFTS+ Heavyweight Hoodie Campaign" },
  { src: "/projects/posters/norway_oslo.jpg", alt: "NextGen Voice Norway Study Abroad Ad" },
  { src: "/projects/shifts/olive_hoodie_poster.jpg", alt: "SHIFTS+ Contrast Piping Hoodie Spec" },
] as const;
