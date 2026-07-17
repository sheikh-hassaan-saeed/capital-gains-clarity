# Category System

Source: [`src/lib/content/categories.ts`](../src/lib/content/categories.ts),
[`src/lib/content/tool-categories.ts`](../src/lib/content/tool-categories.ts)

## Model

```ts
interface Category {
  id: CategoryId;
  slug: string;
  title: string;
  description: string;
  icon?: string;
  color: AccentColor;          // default accent for a future category page — tools keep their own accentColor
  seo?: SeoFields;
  parentCategory?: CategoryId; // none of the current 10 nest; the field exists for when one does
  featuredTools?: string[];    // curated slugs for the future /category/[slug] page
  featuredArticles?: string[];
}
```

10 categories cover all 22 tools today: `ai`, `business`, `math`, `time`,
`health`, `tax`, `unit-conversion`, `education`, `home`, `dining`. This is
wider than the brief's example list (AI/Finance/Math/Time/Health/Tax/
Business/Unit Conversion) because the real site has GPA, square footage, and
tip calculators that don't fit those 8 — see the Phase 1 audit for the full
accounting.

`TOOL_SLUG_CATEGORY` in `tool-categories.ts` is a slug → category lookup
kept separate from each tool's own data file, used by code that only has a
slug and shouldn't have to import every tool's full data (currently: the
legacy-blog-post adapter in `registry.ts`).

## Per-tool accent color vs. category color

Individual tools currently use ~15 different accent colors that don't map
cleanly to 10 categories (two "Dates & Time" tools use purple and teal
respectively). Rather than force a repaint during migration, `Tool.accentColor`
stayed per-tool so migrated pages are pixel-identical to the originals.
`Category.color` is a separate, sensible default for content that doesn't
have its own accent yet — i.e. the future category landing pages.

## What's not built yet

`/category/[slug]` pages don't exist. The category registry is fully
populated (title, description, SEO fields, featured tools) specifically so
that route is a rendering exercise, not a data-modeling one, when it gets
built — see [future-automation.md](./future-automation.md).
