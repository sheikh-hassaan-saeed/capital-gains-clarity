import { MetadataRoute } from "next";
import { buildToolLegalSitemap } from "@/lib/content/legal-sitemap";

export default function sitemap(): MetadataRoute.Sitemap {
  return buildToolLegalSitemap("/tools/ai-token-calculator");
}
