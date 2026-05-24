import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.utilitymania.com/tools/review-intelligence";
  const lastModified = new Date();
  return [{ url: base, lastModified, changeFrequency: "weekly", priority: 1 }];
}
