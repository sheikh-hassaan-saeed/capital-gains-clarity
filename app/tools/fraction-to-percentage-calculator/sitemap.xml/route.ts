import { BLOG_CONTENT } from "@/lib/blog-content";

export async function GET() {
  const baseUrl = "https://www.utilitymania.com";
  const toolBase = "/tools/fraction-to-percentage-calculator";
  
  const urls = [
    { loc: `${baseUrl}${toolBase}`, priority: "1.0", changefreq: "daily" },
    { loc: `${baseUrl}${toolBase}/about`, priority: "0.5", changefreq: "monthly" },
    { loc: `${baseUrl}${toolBase}/contact`, priority: "0.5", changefreq: "monthly" },
    { loc: `${baseUrl}${toolBase}/privacy-policy`, priority: "0.5", changefreq: "monthly" },
    { loc: `${baseUrl}${toolBase}/terms-of-service`, priority: "0.5", changefreq: "monthly" },
    { loc: `${baseUrl}${toolBase}/disclaimer`, priority: "0.5", changefreq: "monthly" },
    { loc: `${baseUrl}${toolBase}/blog`, priority: "0.8", changefreq: "weekly" },
  ];

  // Add all math blogs
  Object.keys(BLOG_CONTENT).forEach((slug) => {
    urls.push({
      loc: `${baseUrl}${toolBase}/blog/${slug}`,
      priority: "0.7",
      changefreq: "monthly",
    });
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls
    .map(
      (u) => `
    <url>
      <loc>${u.loc}</loc>
      <changefreq>${u.changefreq}</changefreq>
      <priority>${u.priority}</priority>
    </url>`
    )
    .join("")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
