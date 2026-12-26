import type { MetadataRoute } from "next";
import { siteCopy } from "@/data/site-copy";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteCopy.meta.siteUrl}/sitemap.xml`,
  };
}
