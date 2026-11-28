import type { Metadata } from "next";
import { SinglePagePortfolio } from "@/features/portfolio/SinglePagePortfolio";

export const metadata: Metadata = {
  title: "Marketing & Creatives",
  description:
    "Single-page Marketing & Creatives portfolio of Al Fayed — brand positioning, SHIFTS+ WW'26 lookbooks, SaaS commercials, paid social, and 9:16 narrative Reels.",
  alternates: {
    canonical: "/marketing",
  },
};

export default function MarketingPage() {
  return <SinglePagePortfolio initialTrack="marketing" />;
}
