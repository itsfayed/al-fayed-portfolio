import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { getAllCaseSlugs } from "@/data/cases";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = ["", "/marketing", "/finance-fintech", "/cv"].map(
    (route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.85,
    })
  );

  const caseRoutes = getAllCaseSlugs().map((slug) => ({
    url: `${SITE_URL}/work/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...caseRoutes];
}
