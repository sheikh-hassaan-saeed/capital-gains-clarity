import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.utilitymania.com";
  const toolRoot = "/tools/ama-citation-generator";

  const blogPosts = [
    "how-to-cite-ama-11th-edition",
    "how-to-cite-a-website-ama",
    "ama-works-cited-vs-reference-list",
    "5-common-ama-citation-mistakes",
  ];

  const routes = [
    "",
    "/blog",
    "/contact",
    "/about",
    "/privacy-policy",
    "/terms-of-service",
    "/disclaimer",
    ...blogPosts.map((slug) => `/blog/${slug}`),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${toolRoot}${route}`,
    lastModified: new Date(),
    changeFrequency: route.includes("/blog/") ? "monthly" : "weekly",
    priority: route === "" ? 1.0 : route.includes("/blog") ? 0.8 : 0.5,
  }));
}
