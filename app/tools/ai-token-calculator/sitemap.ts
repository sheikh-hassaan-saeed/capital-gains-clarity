import { MetadataRoute } from "next";
import { buildToolLegalSitemap } from "@/lib/content/legal-sitemap";

// Required for `output: "export"`: metadata routes must be marked static.
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return buildToolLegalSitemap("/tools/ai-token-calculator");
}
