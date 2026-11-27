import type { Metadata } from "next";
import { PracticeHub } from "@/features/portfolio/PracticeHub";

export const metadata: Metadata = {
  title: "Finance & Fintech",
  description:
    "Private equity valuation (GoldKinen), 30-institution DSE equity screening, 3–5 year financial modeling, credit SOPs, and R panel econometrics by Al Fayed.",
  alternates: {
    canonical: "/finance-fintech",
  },
};

export default function FinanceFintechPage() {
  return <PracticeHub initialTrack="finance-fintech" />;
}
