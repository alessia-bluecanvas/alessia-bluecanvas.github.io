import type { MetadataRoute } from "next";
import { siteCopy } from "@/data/site-copy";
import { caseStudies } from "@/data/case-studies";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteCopy.meta.siteUrl;
  const now = new Date();

  const workRoutes: MetadataRoute.Sitemap = caseStudies.map((study) => ({
    url: `${baseUrl}/work/${study.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/cv`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...workRoutes,
  ];
}
