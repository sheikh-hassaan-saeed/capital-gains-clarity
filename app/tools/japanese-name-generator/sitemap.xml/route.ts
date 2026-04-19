import { JAPANESE_BLOG_POSTS } from "@/lib/config";

export async function GET() {
  const baseUrl = "https://www.utilitymania.com";
  
  const pages = [
    { url: "/tools/japanese-name-generator", priority: "1.0" },
    { url: "/tools/japanese-name-generator/blog", priority: "0.8" },
    { url: "/tools/japanese-name-generator/about", priority: "0.5" },
    { url: "/tools/japanese-name-generator/contact", priority: "0.5" },
    { url: "/tools/japanese-name-generator/privacy-policy", priority: "0.5" },
    ...JAPANESE_BLOG_POSTS.map(post => ({
      url: post.path,
      priority: "0.7"
    }))
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${pages
        .map(
          (page) => `
        <url>
          <loc>${baseUrl}${page.url}</loc>
          <lastmod>${new Date().toISOString()}</lastmod>
          <changefreq>weekly</changefreq>
          <priority>${page.priority}</priority>
        </url>
      `
        )
        .join("")}
    </urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
