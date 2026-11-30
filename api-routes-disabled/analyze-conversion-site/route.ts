export const runtime = "nodejs";

const USER_AGENT = "Mozilla/5.0 (compatible; UtilitymaniaBot/1.0)";
const FETCH_TIMEOUT_MS = 8_000;
const MAX_CONTENT_LENGTH_BYTES = 5_000_000;
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 60_000;

/**
 * In-memory, per-instance rate limit. Resets on cold start and isn't shared
 * across serverless instances — a soft speed bump against casual abuse of a
 * public URL-fetching endpoint, not a substitute for real infra-level
 * rate limiting.
 */
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  requestLog.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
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

function extractTitle(html: string): string {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? match[1].replace(/\s+/g, " ").trim() : "";
}

function hasMetaDescription(html: string): boolean {
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  return metaTags.some((tag) => /\bname\s*=\s*["']description["']/i.test(tag) && /\bcontent\s*=\s*["'][^"']+["']/i.test(tag));
}

function hasViewportMeta(html: string): boolean {
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  return metaTags.some((tag) => /\bname\s*=\s*["']viewport["']/i.test(tag));
}

function hasAnalyticsScript(html: string): boolean {
  return /googletagmanager\.com|google-analytics\.com|gtag\(|connect\.facebook\.net\/.*\/fbevents|plausible\.io|hotjar\.com|clarity\.ms|cdn\.segment\.com/i.test(html);
}

function hasContactSignal(html: string): boolean {
  return /href\s*=\s*["']tel:/i.test(html) || /href\s*=\s*["']mailto:/i.test(html) || /href\s*=\s*["'][^"']*contact[^"']*["']/i.test(html);
}

function hasTestimonialSignal(html: string): boolean {
  return /testimonial|"@type"\s*:\s*"Review"|"@type"\s*:\s*"AggregateRating"|case stud(y|ies)|what our customers say/i.test(html);
}

function hasFaqSignal(html: string): boolean {
  return /"@type"\s*:\s*"FAQPage"|<h[1-4][^>]*>\s*(frequently asked questions|faqs?)\s*<\/h[1-4]>/i.test(html);
}

/** Counts fillable inputs in the first <form> found — a rough proxy for form friction, not a precise DOM-accurate count. */
function firstFormFieldCount(html: string): number | null {
  const formMatch = html.match(/<form\b[\s\S]*?<\/form>/i);
  if (!formMatch) return null;
  const formHtml = formMatch[0];
  const inputs = [...formHtml.matchAll(/<input\b[^>]*>/gi)].filter((m) => !/\btype\s*=\s*["'](hidden|submit|button)["']/i.test(m[0]));
  const textareas = formHtml.match(/<textarea\b/gi) || [];
  const selects = formHtml.match(/<select\b/gi) || [];
  return inputs.length + textareas.length + selects.length;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (isRateLimited(ip)) {
    return Response.json({ error: "Too many requests. Please wait a minute and try again." }, { status: 429 });
  }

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

  let targetUrl: URL;
  try {
    targetUrl = new URL(candidateUrl);
  } catch {
    return Response.json({ error: "That doesn't look like a valid URL." }, { status: 400 });
  }

  if (targetUrl.protocol !== "http:" && targetUrl.protocol !== "https:") {
    return Response.json({ error: "Only http and https URLs are supported." }, { status: 400 });
  }

  if (isPrivateOrLocalHost(targetUrl.hostname)) {
    return Response.json({ error: "That host cannot be analyzed." }, { status: 400 });
  }

  const startTime = Date.now();
  let html: string;
  let finalUrl: string;
  try {
    const res = await fetchWithTimeout(targetUrl.toString(), FETCH_TIMEOUT_MS);
    finalUrl = res.url || targetUrl.toString();

    // Re-check the post-redirect host: a public URL can redirect to a
    // private/internal one, which would otherwise bypass the SSRF guard above.
    const resolvedHost = new URL(finalUrl).hostname;
    if (isPrivateOrLocalHost(resolvedHost)) {
      return Response.json({ error: "That host cannot be analyzed." }, { status: 400 });
    }

    if (!res.ok) {
      return Response.json({ error: `The site responded with status ${res.status}. It may be blocking automated requests.` }, { status: 502 });
    }

    const contentLength = Number(res.headers.get("content-length") || 0);
    if (contentLength > MAX_CONTENT_LENGTH_BYTES) {
      return Response.json({ error: "That page is too large to analyze." }, { status: 413 });
    }

    html = await res.text();
    if (html.length > MAX_CONTENT_LENGTH_BYTES) html = html.slice(0, MAX_CONTENT_LENGTH_BYTES);
  } catch {
    return Response.json({ error: "Could not reach that website. Check the URL and try again." }, { status: 502 });
  }
  const responseTimeMs = Date.now() - startTime;

  const title = extractTitle(html);

  return Response.json({
    url: finalUrl,
    https: new URL(finalUrl).protocol === "https:",
    responseTimeMs,
    title,
    hasTitle: title.length > 0,
    hasMetaDescription: hasMetaDescription(html),
    hasViewport: hasViewportMeta(html),
    formFieldCount: firstFormFieldCount(html),
    signals: {
      tracking: hasAnalyticsScript(html),
      contact: hasContactSignal(html),
      testimonials: hasTestimonialSignal(html),
      faq: hasFaqSignal(html),
    },
  });
}
