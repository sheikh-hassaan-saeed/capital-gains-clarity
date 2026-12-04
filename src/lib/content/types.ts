/**
 * Structured content model for Utilitymania.
 *
 * This is the foundation the site scales on: every tool page (and, later,
 * every guide/comparison/glossary page) renders from data shaped like this
 * instead of hand-written JSX. Add fields as new content types need them —
 * existing content stays valid because every extra field is optional.
 *
 * Deliberately NOT a page builder: content types hold metadata and
 * relationships, not layout. Bespoke long-form sections stay as JSX in the
 * page (via `extraContent`/`footerContent`, or plain prose for articles) —
 * see architecture/content-model.md for the reasoning.
 */

// ---------------------------------------------------------------------------
// Taxonomy
// ---------------------------------------------------------------------------

/** Top-level category a piece of content belongs to. Extend as new verticals are added. */
export type CategoryId =
  | "ai"
  | "business"
  | "math"
  | "time"
  | "health"
  | "tax"
  | "unit-conversion"
  | "education"
  | "home"
  | "dining";

/** Tailwind color family used for a category's accent (badge, bullets, formula blocks). */
export type AccentColor =
  | "purple" | "indigo" | "pink" | "amber" | "rose" | "violet" | "teal"
  | "yellow" | "orange" | "emerald" | "fuchsia" | "sky" | "cyan" | "lime" | "blue";

export interface SeoFields {
  /** Overrides the content's own title for <title>/OG/Twitter, if it needs different framing. */
  title?: string;
  description?: string;
}

export interface Category {
  id: CategoryId;
  slug: string;
  title: string;
  description: string;
  icon?: string;
  color: AccentColor;
  seo?: SeoFields;
  /** For future subcategory hierarchies (e.g. "tax" -> "vat"). None of the current 10 nest. */
  parentCategory?: CategoryId;
  /** Manually curated slugs shown on the future /category/[slug] landing page. */
  featuredTools?: string[];
  featuredArticles?: string[];
}

// ---------------------------------------------------------------------------
// Content-type system (Step 5: architecture must not assume only "tools" exist)
// ---------------------------------------------------------------------------

export type ContentType =
  | "tool"
  | "article"
  | "guide"
  | "comparison"
  | "best-of"
  | "alternative"
  | "glossary"
  | "tutorial";

/** A lightweight pointer to any piece of content, used by the relationship engine. */
export interface ContentRef {
  type: ContentType;
  slug: string;
}

export type SearchIntent = "transactional" | "informational" | "comparison" | "navigational";

/** Where this content sits in a reader's path from learning about a topic to acting on it. */
export type JourneyStage = "awareness" | "consideration" | "action";

export interface FAQ {
  q: string;
  a: string;
  /** Appends that program's one-line text link after the answer (hidden until the link is configured). Not part of the FAQPage schema. */
  affiliate?: AffiliateProgram;
}

export interface HowToStep {
  step: string;
  detail: string;
}

export interface CommonMistake {
  mistake: string;
  detail: string;
}

/** A computed examples table rendered after the formula block (see tool-page/WorkedExamples). */
export interface WorkedExamples {
  heading: string;
  intro?: string;
  columns: string[];
  rows: string[][];
  note?: string;
}

/** Keys of the affiliate programs configured in src/config/affiliates.ts. */
export type AffiliateProgram = "payroll" | "timekeeping";

export interface Formula {
  /** Stable id for cross-tool "shares a formula" matching, e.g. "percentage-change". Optional — only needed for relatedness. */
  id?: string;
  /** Section heading — only `formulas[0].label` is rendered, as the section's single `<h2>`. */
  label: string;
  /** Optional per-card `<h3>` above the expression, for tools with multiple named formulas (e.g. "Imperial Formula" / "Metric Formula"). */
  title?: string;
  expression: string;
  example?: string;
}

/**
 * Fields shared by every content type (tool, article, future guide/
 * comparison/etc). This is the interface the content registry, the
 * relationship engine, the SEO service, and future search/analytics all
 * operate on — none of them need to know about `Tool` or `Article`
 * specifically.
 */
export interface BaseContent {
  type: ContentType;
  slug: string;
  path: string;
  title: string;
  description: string;
  category: CategoryId;
  /** Display label shown in the hero badge, e.g. "AI API Pricing". Falls back to the category title. */
  subcategory?: string;

  // Search readiness (Step 6) — every field a future search index needs,
  // already populated, no refactor required to turn it on.
  keywords?: string[];
  /** Alternate names/phrasings a search could match, e.g. "percent change calculator". */
  aliases?: string[];
  tags?: string[];

  // Relationship engine inputs (Step 3 of this phase) — optional signals
  // beyond category/subcategory that the scorer in relations.ts can weigh.
  difficulty?: "beginner" | "intermediate" | "advanced";
  searchIntent?: SearchIntent[];
  /** Broader semantic concepts for relatedness, e.g. "self-employment-tax", distinct from SEO `keywords`. */
  concepts?: string[];
  journeyStage?: JourneyStage;
  /** Slugs of content commonly used *together* with this one (a sequence/workflow relationship, not similarity — e.g. burn-rate-simulator + saas-calculator for a fundraising narrative). */
  complementaryTo?: string[];
  /** Slugs of content a reader should understand first. Directional: if A lists B as a prerequisite, B is surfaced when showing "related" content for A, not the reverse. */
  prerequisites?: string[];

  icon?: string;
  featured?: boolean;
  publishedAt?: string;
  lastUpdated?: string;
  seo?: SeoFields;

  /** Manual override for the internal-linking engine. If omitted, links are auto-discovered. */
  relatedTools?: string[];
  relatedArticles?: string[];
}

// ---------------------------------------------------------------------------
// Tool content type
// ---------------------------------------------------------------------------

export interface Tool extends BaseContent {
  type: "tool";
  accentColor: AccentColor;
  hero: {
    /** Badge text — usually equals `subcategory`, kept separate in case copy needs to diverge. */
    badge: string;
    /** First part of the H1, rendered in the default text color. */
    titleMain: string;
    /** Second part of the H1, rendered in the tool's accent color. */
    titleHighlight: string;
    subtitle: string;
  };
  /** Long intro paragraph rendered under the hero, above the calculator. */
  intro: string;
  howToUse: HowToStep[];
  /** Heading above the howToUse steps. Defaults to "How to Use This Calculator" — override for tools reusing this shape for something else (e.g. "Three Analysis Methods"). */
  howToUseHeading?: string;
  formulas?: Formula[];
  faqs: FAQ[];
  commonMistakes?: CommonMistake[];
  /** Heading text above the related-tools grid. Defaults to "Related Tools". */
  relatedToolsHeading?: string;
  /**
   * Marks the tool as part of the paycheck & work-time niche the site is
   * built around. Niche tools get the FinanceApplication schema type, the
   * "Calculators" breadcrumb, a fuller related-links block, and the
   * estimates-only disclaimer.
   */
  niche?: "paycheck";
  workedExamples?: WorkedExamples;
  /** Which affiliate block to show. It stays hidden until a real link is set in src/config/affiliates.ts. */
  affiliate?: AffiliateProgram;
  /** Overrides the default estimates-only disclaimer shown at the bottom of niche tool pages. */
  disclaimer?: string;
}

// ---------------------------------------------------------------------------
// Article content type (mirrors the existing blog post shape)
// ---------------------------------------------------------------------------

export interface Article extends BaseContent {
  type: "article";
  shortTitle: string;
  readTime: string;
  relatedTool?: { name: string; path: string };
}

// ---------------------------------------------------------------------------
// Future content types (Step 5 — programmatic SEO). Not generated yet; these
// shapes exist so the registry/relations/SEO service already have somewhere
// to plug them in when a real batch of guides/comparisons/etc gets written.
// ---------------------------------------------------------------------------

export interface Guide extends BaseContent {
  type: "guide";
}

export interface ComparisonRow {
  criterion: string;
  /** Keyed by the same strings as `Comparison.subjects`. */
  values: Record<string, string>;
  note?: string;
}

export interface ComparisonSection {
  heading: string;
  paragraphs: string[];
}

export interface Comparison extends BaseContent {
  type: "comparison";
  /** Names of what's being compared — the keys `ComparisonRow.values` uses. */
  subjects: string[];
  intro: string;
  rows: ComparisonRow[];
  /**
   * Optional long-form sections rendered between the table and the verdict.
   * Added 2026-12-04 for Week 4 pSEO comparisons: the layout used to render
   * only an intro + table + FAQs, which would have made every comparison a
   * thin page. Sections carry the worked examples and rules that make a
   * comparison genuinely distinct from the guides/tools it links to.
   */
  sections?: ComparisonSection[];
  /** Overall takeaway, if the comparison actually has one — per COMPARISON_BLUEPRINT, omit rather than force a false "winner" when the honest answer is "depends." */
  verdict?: string;
  faqs?: FAQ[];
}

export interface BestOf extends BaseContent {
  type: "best-of";
  /** Slugs or external items being ranked. */
  items?: string[];
}

export interface Glossary extends BaseContent {
  type: "glossary";
  term: string;
  definition: string;
  /** Optional rich sections — added 2026-12-01 for Week 1 pSEO pilot.
   * Glossary pages must not be thin: when present, the layout renders
   * formula + worked examples + FAQs below the definition, reusing the
   * tool-page components. Existing entries without these fields stay
   * exactly as they were. */
  formulas?: Formula[];
  workedExamples?: WorkedExamples;
  faqs?: FAQ[];
}

export interface Tutorial extends BaseContent {
  type: "tutorial";
}

/** The union every content-agnostic system (registry, relations, SEO, search) operates on. */
export type ContentEntity = Tool | Article | Guide | Comparison | BestOf | Glossary | Tutorial;
