import type { Metadata } from "next";
import { SinglePagePortfolio } from "@/features/portfolio/SinglePagePortfolio";
import { parseTrackParam } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Al Fayed | Finance & Fintech",
  description:
    "Finance & Fintech portfolio of Al Fayed: company valuation, banking and NBFI screening, undergraduate bank profitability research, credit assessment and financial modelling.",
  alternates: {
    canonical: "/",
  },
};

interface HomePageProps {
  searchParams: Promise<{ track?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolved = await searchParams;
  const initialTrack = parseTrackParam(resolved.track);

  return <SinglePagePortfolio initialTrack={initialTrack} />;
}
