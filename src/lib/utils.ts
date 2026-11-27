import type { PracticeTrack } from "@/types/portfolio";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function parseTrackParam(value: string | null | undefined): PracticeTrack {
  if (!value) return "marketing";
  const normalized = value.toLowerCase().trim();
  if (
    normalized === "finance" ||
    normalized === "finance-fintech" ||
    normalized === "finance_fintech"
  ) {
    return "finance-fintech";
  }
  return "marketing";
}
