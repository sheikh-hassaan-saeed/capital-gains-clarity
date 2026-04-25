import { MetadataRoute } from "next";
import { SAAS_BLOG_POSTS } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.utilitymania.com";
  const toolRoot = "/tools/saas-calculator";

  const blogSlugs = SAAS_BLOG_POSTS.map(post => post.slug);

  const routes = [
    "",
    "/blog",
    "/contact",
    "/about",
    "/privacy-policy",
    "/terms-of-service",
    "/disclaimer",
    ...blogSlugs.map((slug) => `/blog/${slug}`),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${toolRoot}${route}`,
    lastModified: new Date(),
    changeFrequency: route.includes("/blog/") ? "monthly" : "weekly",
    priority: route === "" ? 1.0 : route.includes("/blog") ? 0.8 : 0.5,
  }));
}
