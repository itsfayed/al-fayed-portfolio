import type { Metadata } from "next";
import { CvDocumentSwitcher } from "@/components/cv/CvDocumentSwitcher";
import { parseTrackParam } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "Printable executive CVs for Al Fayed — Marketing & Creatives and Finance & Fintech tracks.",
  alternates: {
    canonical: "/cv",
  },
};

interface CvPageProps {
  searchParams: Promise<{ track?: string }>;
}

export default async function CvPage({ searchParams }: CvPageProps) {
  const resolved = await searchParams;
  const initialTrack = parseTrackParam(resolved.track);

  return <CvDocumentSwitcher initialTrack={initialTrack} />;
}
