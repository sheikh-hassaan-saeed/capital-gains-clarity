import { MetadataRoute } from "next";
import { JAPANESE_BLOG_POSTS } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.utilitymania.com";
  const toolBase = "/tools/japanese-name-generator";

  // Japanese Tool Static Pages
  const staticPages = [
    "",
    "/blog",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${toolBase}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Japanese Blog Posts
  const blogRoutes = JAPANESE_BLOG_POSTS.map((post) => ({
    url: `${baseUrl}${post.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...blogRoutes];
}
