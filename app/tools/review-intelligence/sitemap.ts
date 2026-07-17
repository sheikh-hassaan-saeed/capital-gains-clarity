import { MetadataRoute } from "next";
import { buildToolLegalSitemap } from "@/lib/content/legal-sitemap";

export default function sitemap(): MetadataRoute.Sitemap {
  // Previously only listed the tool root — the 5 legal subpages exist and
  // are indexable but weren't in the sitemap. Fixed to match the other two
  // tools with bespoke legal pages.
  return buildToolLegalSitemap("/tools/review-intelligence");
}
