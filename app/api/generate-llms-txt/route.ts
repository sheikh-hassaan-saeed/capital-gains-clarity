export const runtime = "nodejs";

const USER_AGENT = "Mozilla/5.0 (compatible; UtilitymaniaBot/1.0)";
const PAGE_TIMEOUT_MS = 10_000;
const MAX_LINKS_FOUND = 50;
const MAX_PAGES_CRAWLED = 20;
const FETCH_DELAY_MS = 500;
const GLOBAL_BUDGET_MS = 45_000;

interface PageData {
  url: string;
  title: string;
  description: string;
  h1: string;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .trim();
}

function stripHtml(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ")).trim();
}

function extractTitle(html: string): string {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? stripHtml(match[1]) : "";
}

function extractMetaDescription(html: string): string {
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  let fallback = "";
  for (const tag of metaTags) {
    const nameMatch = tag.match(/\bname\s*=\s*["']([^"']+)["']/i);
    const propertyMatch = tag.match(/\bproperty\s*=\s*["']([^"']+)["']/i);
    const contentMatch = tag.match(/\bcontent\s*=\s*["']([^"']*)["']/i);
    const key = (nameMatch?.[1] || propertyMatch?.[1] || "").toLowerCase();
    if (!contentMatch) continue;
    if (key === "description") return decodeEntities(contentMatch[1]);
    if (key === "og:description" && !fallback) fallback = decodeEntities(contentMatch[1]);
  }
  return fallback;
}

function extractH1(html: string): string {
  const match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  return match ? stripHtml(match[1]) : "";
}

function extractH2s(html: string): string[] {
  const matches = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)];
  return matches.map((m) => stripHtml(m[1])).filter(Boolean);
}

function isPrivateOrLocalHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  if (h === "localhost" || h === "0.0.0.0" || h === "::1") return true;
  if (/^127\./.test(h)) return true;
  if (/^10\./.test(h)) return true;
  if (/^192\.168\./.test(h)) return true;
  if (/^169\.254\./.test(h)) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(h)) return true;
  return false;
}

function extractInternalLinks(html: string, baseUrl: URL): string[] {
  const hrefMatches = [...html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi)];
  const seen = new Set<string>();
  const links: string[] = [];

  for (const m of hrefMatches) {
    const raw = m[1].trim();
    if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:") || raw.startsWith("javascript:")) {
      continue;
    }
    let resolved: URL;
    try {
      resolved = new URL(raw, baseUrl);
    } catch {
      continue;
    }
    if (resolved.protocol !== "http:" && resolved.protocol !== "https:") continue;
    if (resolved.hostname !== baseUrl.hostname) continue;

    resolved.hash = "";
    const normalized = resolved.toString().replace(/\/$/, "");
    const baseNormalized = baseUrl.toString().replace(/\/$/, "");
    if (normalized === baseNormalized || seen.has(normalized)) continue;

    seen.add(normalized);
    links.push(normalized);
    if (links.length >= MAX_LINKS_FOUND) break;
  }

  return links;
}

async function fetchWithTimeout(url: string, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      headers: { "User-Agent": USER_AGENT },
      signal: controller.signal,
      redirect: "follow",
    });
  } finally {
    clearTimeout(timeout);
  }
}

function buildLlmsTxt(opts: {
  siteName: string;
  summary: string;
  description: string;
  baseUrl: string;
  pages: PageData[];
  generatedDate: string;
}): string {
  const lines: string[] = [];
  lines.push(`# ${opts.siteName}`);
  lines.push("");
  lines.push(`> ${opts.summary}`);
  lines.push("");
  if (opts.description) {
    lines.push(opts.description);
    lines.push("");
  }
  lines.push("## Pages");
  lines.push("");
  for (const page of opts.pages) {
    lines.push(`- [${page.title || page.url}]: ${page.url}`);
    if (page.description) {
      lines.push(`  ${page.description}`);
    }
    lines.push("");
  }
  lines.push("## Key Information");
  lines.push("");
  lines.push(`- Website: ${opts.baseUrl}`);
  lines.push(`- Generated: ${opts.generatedDate}`);
  lines.push("- Generator: Utilitymania LLMs.txt Generator (https://www.utilitymania.com/tools/llms-txt-generator)");
  lines.push("");

  return lines.join("\n");
}

export async function POST(request: Request) {
  const startTime = Date.now();

  let body: { url?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const rawUrl = (body.url || "").trim();
  if (!rawUrl) {
    return Response.json({ error: "Please enter a website URL." }, { status: 400 });
  }

  const candidateUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;

  let baseUrl: URL;
  try {
    baseUrl = new URL(candidateUrl);
  } catch {
    return Response.json({ error: "That doesn't look like a valid URL." }, { status: 400 });
  }

  if (baseUrl.protocol !== "http:" && baseUrl.protocol !== "https:") {
    return Response.json({ error: "Only http and https URLs are supported." }, { status: 400 });
  }

  if (isPrivateOrLocalHost(baseUrl.hostname)) {
    return Response.json({ error: "That host cannot be crawled." }, { status: 400 });
  }

  let homepageHtml = "";
  try {
    const res = await fetchWithTimeout(baseUrl.toString(), PAGE_TIMEOUT_MS);
    if (!res.ok) {
      return Response.json(
        { error: `The site responded with status ${res.status}. It may be blocking automated requests.` },
        { status: 502 }
      );
    }
    homepageHtml = await res.text();
  } catch {
    return Response.json(
      { error: "Could not reach that website. Check the URL and try again." },
      { status: 502 }
    );
  }

  const homepageTitle = extractTitle(homepageHtml) || baseUrl.hostname;
  const homepageDescription = extractMetaDescription(homepageHtml);
  const homepageH1 = extractH1(homepageHtml);
  extractH2s(homepageHtml);
  const internalLinks = extractInternalLinks(homepageHtml, baseUrl);

  const siteName = homepageTitle;
  const summary = homepageDescription || homepageH1 || `A website at ${baseUrl.hostname}.`;
  const description = homepageH1 && homepageH1 !== summary ? homepageH1 : "";

  const pages: PageData[] = [
    {
      url: baseUrl.toString(),
      title: homepageTitle,
      description: homepageDescription || homepageH1,
      h1: homepageH1,
    },
  ];

  let skippedCount = 0;
  const linksToCrawl = internalLinks.slice(0, MAX_PAGES_CRAWLED);

  for (let i = 0; i < linksToCrawl.length; i++) {
    if (Date.now() - startTime > GLOBAL_BUDGET_MS) {
      skippedCount += linksToCrawl.length - i;
      break;
    }

    const link = linksToCrawl[i];
    try {
      const res = await fetchWithTimeout(link, PAGE_TIMEOUT_MS);
      if (!res.ok) {
        skippedCount++;
      } else {
        const html = await res.text();
        const title = extractTitle(html) || link;
        const description = extractMetaDescription(html);
        const h1 = extractH1(html);
        pages.push({ url: link, title, description: description || h1, h1 });
      }
    } catch {
      skippedCount++;
    }

    if (i < linksToCrawl.length - 1) {
      await sleep(FETCH_DELAY_MS);
    }
  }

  const generatedDate = new Date().toISOString().slice(0, 10);
  const content = buildLlmsTxt({
    siteName,
    summary,
    description,
    baseUrl: baseUrl.toString(),
    pages,
    generatedDate,
  });

  const partial = skippedCount > 0;

  return Response.json({
    content,
    pageCount: pages.length,
    skippedCount,
    partial,
    message: partial ? "Some pages could not be accessed. Partial llms.txt generated." : null,
  });
}
