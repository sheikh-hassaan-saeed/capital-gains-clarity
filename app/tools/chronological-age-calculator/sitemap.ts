import { MetadataRoute } from "next";
import { AGE_BLOG_POSTS } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.utilitymania.com";

  // Age Calculator Pages
  const toolPages = [
    "/tools/chronological-age-calculator",
    "/tools/chronological-age-calculator/blog",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "/tools/chronological-age-calculator" ? 1.0 : 0.8,
  }));

  // Age Blog Posts
  const blogRoutes = AGE_BLOG_POSTS.map((post) => ({
    url: `${baseUrl}${post.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...toolPages, ...blogRoutes];
}
