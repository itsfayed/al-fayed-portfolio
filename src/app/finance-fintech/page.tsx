import type { Metadata } from "next";
import { SinglePagePortfolio } from "@/features/portfolio/SinglePagePortfolio";

export const metadata: Metadata = {
  title: "Finance & Fintech",
  description:
    "Finance & Fintech portfolio of Al Fayed covering private equity valuation, bank and NBFI screening, panel data research, credit assessment and financial modelling.",
  alternates: {
    canonical: "/finance-fintech",
  },
};

export default function FinanceFintechPage() {
  return <SinglePagePortfolio initialTrack="finance-fintech" />;
}
