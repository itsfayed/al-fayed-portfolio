import type { Metadata } from "next";
import { SinglePagePortfolio } from "@/features/portfolio/SinglePagePortfolio";

export const metadata: Metadata = {
  title: "Finance & Fintech",
  description:
    "Single-page Finance & Fintech portfolio of Al Fayed — 15-bank panel data thesis, GoldKinen private equity valuation, DSE bank/NBFI screening, credit SOPs, and P2P fintech strategy.",
  alternates: {
    canonical: "/finance-fintech",
  },
};

export default function FinanceFintechPage() {
  return <SinglePagePortfolio initialTrack="finance-fintech" />;
}
