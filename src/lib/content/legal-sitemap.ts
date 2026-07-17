import { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/seo";

/**
 * The 3 tools with their own bespoke legal pages (ai-token-calculator,
 * saas-calculator, review-intelligence — see architecture/routing-flow.md)
 * each need a `sitemap.ts` because Next.js sitemaps are per-route-segment
 * files, but the 6-URL shape (tool root + 5 legal pages, same priorities)
 * was identical in all 3. This is the one place that shape is defined.
 */
export function buildToolLegalSitemap(toolPath: string): MetadataRoute.Sitemap {
  const base = `${BASE_URL}${toolPath}`;
  const lastModified = new Date();

  return [
    { url: base, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, lastModified, changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, lastModified, changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/disclaimer`, lastModified, changeFrequency: "monthly", priority: 0.2 },
    { url: `${base}/privacy-policy`, lastModified, changeFrequency: "monthly", priority: 0.2 },
    { url: `${base}/terms-of-service`, lastModified, changeFrequency: "monthly", priority: 0.2 },
  ];
}
