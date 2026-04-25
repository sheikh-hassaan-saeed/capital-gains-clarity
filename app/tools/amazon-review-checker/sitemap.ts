import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.utilitymania.com";
  const toolRoot = "/tools/amazon-review-checker";

  const guides = [
    "5-signs-product-is-scam",
    "product-types-fake-reviews",
    "amazon-star-rating-wrong",
    "review-hijacking-explained",
  ];

  const routes = [
    "",
    "/guides",
    "/contact",
    "/about",
    "/privacy-policy",
    "/terms-of-service",
    "/disclaimer",
    ...guides.map((slug) => `/guides/${slug}`),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${toolRoot}${route}`,
    lastModified: new Date(),
    changeFrequency: route.includes("/guides/") ? "monthly" : "weekly",
    priority: route === "" ? 1.0 : route.includes("/guides") ? 0.8 : 0.5,
  }));
}
