import { CRCL_BLOG_POSTS } from "@/lib/config";

export async function GET() {
  const baseUrl = "https://www.utilitymania.com";
  const crclPath = "/tools/crcl-calculator";

  const staticPages = [
    "",
    "/blog",
    "/about",
    "/contact",
    "/medical-disclaimer",
    "/privacy-policy",
    "/terms-of-service",
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticPages
    .map((page) => {
      return `
    <url>
      <loc>${baseUrl}${crclPath}${page}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>${page === "" ? "1.0" : "0.8"}</priority>
    </url>`;
    })
    .join("")}
  ${CRCL_BLOG_POSTS.map((post) => {
    return `
    <url>
      <loc>${baseUrl}${post.path}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.7</priority>
    </url>`;
  }).join("")}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
