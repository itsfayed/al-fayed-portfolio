import type { Metadata } from "next";
import { PracticeHub } from "@/features/portfolio/PracticeHub";

export const metadata: Metadata = {
  title: "Marketing & Creatives",
  description:
    "SHIFTS+ Winter '26 launch campaign, B2B SaaS product commercials, editorial video essays, and paid ad creative systems by Al Fayed.",
  alternates: {
    canonical: "/marketing",
  },
};

export default function MarketingPage() {
  return <PracticeHub initialTrack="marketing" />;
}
