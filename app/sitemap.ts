import { MetadataRoute } from "next";
import { ALL_BLOG_POSTS } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.utilitymania.com";

  // Base Pages
  const staticPages = [
    "",
    "/blog",
    "/calculators",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/disclaimer",
    "/tools/fraction-to-percentage-calculator",
    "/tools/fraction-to-percentage-calculator/blog",
    "/tools/japanese-name-generator",
    "/tools/japanese-name-generator/blog",
    "/tools/japanese-name-generator/about",
    "/tools/japanese-name-generator/contact",
    "/tools/japanese-name-generator/privacy-policy",
    "/tools/japanese-name-generator/terms-of-service",
    "/tools/japanese-name-generator/disclaimer",
    "/tools/chronological-age-calculator",
    "/tools/chronological-age-calculator/blog",
    "/tools/ama-citation-generator",
    "/tools/ama-citation-generator/about",
    "/tools/ama-citation-generator/contact",
    "/tools/ama-citation-generator/privacy-policy",
    "/tools/ama-citation-generator/terms-of-service",
    "/tools/ama-citation-generator/disclaimer",
    "/tools/amazon-review-checker",
    "/tools/amazon-review-checker/guides",
    "/tools/amazon-review-checker/about",
    "/tools/amazon-review-checker/contact",
    "/tools/amazon-review-checker/privacy-policy",
    "/tools/amazon-review-checker/terms-of-service",
    "/tools/amazon-review-checker/disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Tool Blog Posts
  const blogRoutes = ALL_BLOG_POSTS.map((post) => ({
    url: `${baseUrl}${post.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...blogRoutes];
}
