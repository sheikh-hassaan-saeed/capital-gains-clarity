/**
 * Single source of truth for what Google should and shouldn't index.
 *
 * Both `constructMetadata` (robots meta) and `app/sitemap.ts` read from here,
 * so a URL can never be noindexed yet listed in the sitemap, or the reverse.
 * Pages stay live; they're just kept out of the index so Google's picture of
 * the site is the paycheck & work-time niche instead of 50 loosely related
 * pages. See architecture/niche-strategy.md.
 */

const NOINDEX_BLOG_SLUGS = [
  "ai-token-costs-explained",
  "llm-context-windows-explained",
  "mrr-vs-arr-guide",
  "ltv-cac-ratio-guide",
  "burn-rate-runway-explained",
  "best-saas-tools-for-startups",
  "best-ai-tools-for-saas-startups",
  "best-saas-seo-tools",
  "understanding-capital-gains-taxes-2026",
  "how-to-calculate-square-footage-of-a-room",
  "how-to-calculate-percentage-increase",
  "how-to-convert-celsius-to-fahrenheit",
  "how-much-to-tip-at-a-restaurant",
  "how-to-calculate-age-from-date-of-birth",
  "how-to-calculate-days-between-two-dates",
  "how-to-calculate-gpa",
  "how-to-calculate-bmi",
  "how-to-convert-decimal-to-fraction",
];

const NOINDEX_GUIDE_SLUGS = ["how-to-reduce-ai-api-costs", "llms-txt-vs-robots-txt"];

/** Exact paths that are noindexed. `/glossary` (the index) is included because it only lists noindexed terms. */
const NOINDEX_EXACT = new Set<string>([
  "/glossary",
  ...NOINDEX_BLOG_SLUGS.map((s) => `/blog/${s}`),
  ...NOINDEX_GUIDE_SLUGS.map((s) => `/guides/${s}`),
]);

/** Whole sections that are noindexed: thin glossary terms, category archives, off-niche comparisons. */
const NOINDEX_PREFIXES = ["/glossary/", "/category/", "/comparisons/"];

/**
 * Rich glossary entries that are indexable despite the /glossary/ prefix.
 * A slug belongs here ONLY if its entry carries formula + worked examples
 * + FAQs (see Glossary type) — i.e. it is not a thin definition page.
 * Added 2026-12-01 for Week 1 pSEO pilot (#1 blended-rate, #2 double-time).
 * Thin glossary terms stay noindexed, as before.
 */
const INDEXABLE_GLOSSARY_SLUGS = new Set<string>(["blended-rate", "double-time", "pto-accrual", "spread-of-hours", "8-and-80-rule", "hsa-contribution-limits-2026", "regular-rate-of-pay", "supplemental-wages", "social-security-wage-base-2026", "gross-pay-vs-net-pay", "overtime-threshold", "401k-contribution-limits-2026", "take-home-pay"]);

/**
 * Rich comparison entries that are indexable despite the /comparisons/ prefix.
 * A slug belongs here ONLY if its entry carries worked-example sections +
 * FAQs (see Comparison.sections) — i.e. it is not a bare table page.
 * Added 2026-12-04 for Week 4 pSEO (10 comparisons). The two pre-existing
 * AI comparisons (gpt-vs-claude-vs-gemini-pricing, pinecone-vs-weaviate-vs-qdrant)
 * stay noindexed, as before.
 */
const INDEXABLE_COMPARISON_SLUGS = new Set<string>(["w-2-vs-1099", "california-vs-texas-overtime", "biweekly-vs-semimonthly-pay", "overtime-vs-holiday-pay", "california-vs-new-york-overtime", "hourly-vs-salary-for-nurses", "weekly-vs-biweekly-pay", "pto-payout-vs-using-pto", "overtime-vs-comp-time", "weekly-vs-monthly-pay"]);

/** Paths that now 301 somewhere else and so must never appear in the sitemap or in internal links. */
const REDIRECTED_EXACT = new Set<string>(["/racine-carree-calculator"]);

function normalize(path: string): string {
  const p = path.split("?")[0].split("#")[0];
  return p.length > 1 ? p.replace(/\/+$/, "") : p;
}

export function isNoindexPath(path: string): boolean {
  const p = normalize(path);
  if (p.startsWith("/glossary/")) {
    const slug = p.replace("/glossary/", "");
    if (INDEXABLE_GLOSSARY_SLUGS.has(slug)) return false;
  }
  if (p.startsWith("/comparisons/")) {
    const slug = p.replace("/comparisons/", "");
    if (INDEXABLE_COMPARISON_SLUGS.has(slug)) return false;
  }
  return NOINDEX_EXACT.has(p) || NOINDEX_PREFIXES.some((prefix) => p.startsWith(prefix));
}

export function isRedirectedPath(path: string): boolean {
  return REDIRECTED_EXACT.has(normalize(path));
}

/** True when the URL belongs in the sitemap: live, self-canonical, and not noindexed. */
export function isIndexablePath(path: string): boolean {
  return !isNoindexPath(path) && !isRedirectedPath(path);
}
