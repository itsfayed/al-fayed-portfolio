import { PracticeHub } from "@/features/portfolio/PracticeHub";
import { parseTrackParam } from "@/lib/utils";

interface HomePageProps {
  searchParams: Promise<{ track?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolved = await searchParams;
  const initialTrack = parseTrackParam(resolved.track);
  return <PracticeHub initialTrack={initialTrack} />;
}
