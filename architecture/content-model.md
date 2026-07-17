# Content Model

Source: [`src/lib/content/types.ts`](../src/lib/content/types.ts)

## BaseContent

Every content type — `Tool`, `Article`, and the not-yet-populated `Guide` /
`Comparison` / `BestOf` / `Glossary` / `Tutorial` — extends one interface:

```ts
interface BaseContent {
  type: ContentType;           // "tool" | "article" | "guide" | "comparison" | "best-of" | "alternative" | "glossary" | "tutorial"
  slug: string;
  path: string;
  title: string;
  description: string;
  category: CategoryId;
  subcategory?: string;

  // search readiness
  keywords?: string[];
  aliases?: string[];
  tags?: string[];

  // relationship engine inputs
  difficulty?: "beginner" | "intermediate" | "advanced";
  searchIntent?: SearchIntent[];
  concepts?: string[];

  icon?: string;
  featured?: boolean;
  publishedAt?: string;
  lastUpdated?: string;
  seo?: SeoFields;

  relatedTools?: string[];
  relatedArticles?: string[];
}
```

This is what makes the content registry, relationship engine, and SEO
service type-agnostic: none of them import `Tool` or `Article` — they operate
on `BaseContent` (or the `ContentEntity` union) and work for any content type
that gets added later, with zero changes to those three systems.

## Tool

Adds the fields a tool page's layout actually renders: `hero` (badge/title/
subtitle), `intro`, `howToUse`, `formulas`, `faqs`, `accentColor`. See
[`src/lib/content/tools/percentage-increase-calculator.ts`](../src/lib/content/tools/percentage-increase-calculator.ts)
for a fully-worked simple example.

## Article

Mirrors the pre-existing `BlogPost` shape from `src/lib/config.ts`. Blog
posts were **not** migrated into `src/lib/content/` — they already follow a
good data-driven pattern (`BlogArticleLayout` + `ALL_BLOG_POSTS` metadata +
JSX prose body) and migrating 19 working articles carried real regression
risk for no benefit. Instead, `src/lib/content/registry.ts` adapts
`BlogPost → Article` at read time, so blog posts appear in the unified
registry, search index, and relationship engine without their page.tsx files
changing.

## Guide / Comparison / BestOf / Glossary / Tutorial

Minimal type definitions only — no content exists yet, no routes exist yet.
They're defined now so `ContentEntity`, the registry, and the SEO service
already type-check against them. Adding real content later means: write data
conforming to one of these interfaces, add it to the registry, and (per
[future-automation.md](./future-automation.md)) add one dynamic route. No
change to registry.ts, relations.ts, or seo-service.ts is needed.

## Why not a page builder

The brief asked for the architecture to support 5,000+ tools without
becoming more complex, and explicitly rejected an "overly abstract content
system." A generic block/section schema (heading/paragraph/table/callout
blocks assembled from JSON) was considered and rejected: roughly 4 of the
first 22 tools (S Corp, VAT, weighted overtime) have long bespoke sections —
comparison tables, IRS compliance callouts, reference lists — that would
either get flattened into a lossy generic schema or require the block system
to grow blocks for every one-off case, at which point it's just JSX with
extra steps.

Instead, `ToolPageLayout` takes two escape-hatch slots:

- `extraContent` — bespoke JSX rendered between the formula block and the FAQ
- `footerContent` — bespoke JSX rendered after related content (e.g. an
  E-E-A-T references list)

~18 of 22 tools need neither and render entirely from data. The ~4 that do
keep a page.tsx with real JSX in it — same tradeoff blog posts already made
for their prose bodies. This is the pattern to keep using as new tools are
added: reach for structured fields first, reach for `extraContent` only when
a section genuinely doesn't reduce to data.
