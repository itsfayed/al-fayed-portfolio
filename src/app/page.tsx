import type { Metadata } from "next";
import { SinglePagePortfolio } from "@/features/portfolio/SinglePagePortfolio";
import { parseTrackParam } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Al Fayed — Finance & Fintech · Marketing & Creatives",
  description:
    "Single-page dual-track portfolio of Al Fayed — Finance & Fintech valuation, DSE banking screening, and 15-bank empirical thesis paired with Marketing & Creatives Direction.",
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
