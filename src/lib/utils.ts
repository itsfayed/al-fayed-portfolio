import type { PracticeTrack } from "@/types/portfolio";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function parseTrackParam(value: string | null | undefined): PracticeTrack {
  if (!value) return "finance-fintech";
  const normalized = value.toLowerCase().trim();
  if (
    normalized === "marketing" ||
    normalized === "creatives" ||
    normalized === "marketing-creatives"
  ) {
    return "marketing";
  }
  return "finance-fintech";
}
