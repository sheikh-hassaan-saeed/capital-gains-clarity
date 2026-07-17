# Future Automation

What's deliberately built ahead of need, and what actually plugging it in
looks like when that phase starts.

## Programmatic SEO routes

Not generated yet. When ready, each new content type is one dynamic route
that reads from the registry — it plugs into the existing architecture
instead of becoming a separate system:

```tsx
// app/guides/[slug]/page.tsx (future)
import { getContentBySlug } from "@/lib/content/registry";
import { buildContentMetadata, buildContentJsonLd } from "@/lib/content/seo-service";

export async function generateStaticParams() {
  return getContentByType("guide").map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }) {
  return buildContentMetadata(getContentBySlug("guide", params.slug));
}
```

Same pattern for `/comparisons/[slug]`, `/glossary/[slug]`,
`/alternatives/[slug]`, `/best/[slug]`. `/category/[slug]` is the same idea
but reads from `CATEGORIES` instead of the content registry, using each
category's `featuredTools`/`featuredArticles`.

None of `registry.ts`, `relations.ts`, or `seo-service.ts` need to change to
add these — they already operate on `ContentEntity`, not `Tool` specifically.

## Search

`getSearchIndex()` in `src/lib/content/registry.ts` already reduces every
tool and article to `{ id, type, title, description, path, category,
keywords, aliases, tags }`. Wiring in real search (client-side fuse.js,
Algolia, Meilisearch, whatever) means feeding that array in — no content
type needs new fields.

## Analytics

`src/lib/analytics/events.ts` defines the event contract
(`tool_view` / `calculator_submit` / `outbound_click` / `search` /
`category_visit`) and a `track()` function that's currently a no-op.
`ToolViewTracker` already calls it on every tool page. Wiring in a real
provider is a one-file change inside `track()` — no page or shared component
needs to change.

Not yet wired: `calculator_submit` (would live inside each `*Client.tsx`,
intentionally left untouched by this migration since the brief called for
calculator logic to stay untouched) and `outbound_click` (would need
`RelatedContent`'s `<Link>` to become a small `TrackedLink` client component
— skipped for now since it converts a currently-server component to client
for every page that renders related content, which is a real enough
rendering-strategy change that it shouldn't happen as a side effect of an
analytics stub).

## config.ts going forward

`src/lib/config.ts`'s `TOOLS`/`ALL_BLOG_POSTS` arrays are still the source
`app/sitemap.ts`, `Footer.tsx`, `ToolsGrid.tsx`, and `app/page.tsx` read
from, and were deliberately **not** collapsed into a projection of
`TOOLS_FULL` even after every tool was migrated. The reason: `TOOLS.name` is
a short, nav/card-friendly label (e.g. "AI Token Calculator"), while `Tool`
only has `title` (the longer SEO title) and `hero.titleMain`/`titleHighlight`
(the H1, split for the accent-colored span — e.g. "AI Token &" / "API Cost
Calculator"). Concatenating the hero fields does not reliably reproduce the
short name — it was checked against all 22 tools and differs for several
(`ai-token-calculator`, `s-corp-tax-calculator`, `bmi-calculator`,
`review-intelligence`, at minimum). Deriving `TOOLS` from `TOOLS_FULL` today
would have silently changed the homepage tool grid, footer links, and nav
copy for those tools.

The correct fix is additive, not a derivation hack: add a proper
`displayName?: string` field to `BaseContent` (falling back to `title` when
unset) the next time the `Tool` type is touched, populate it once from the
current `TOOLS` array, and only then make `config.ts` project from
`TOOLS_FULL`. Until that field exists, treat `config.ts`'s `TOOLS` as the
authoritative short-name source and keep both arrays in sync by hand when a
migrated tool's name needs to change. `ALL_BLOG_POSTS` stays as-is either
way; `registry.ts` already adapts it.

## How to add tool #23

1. Write `src/lib/content/tools/{slug}.ts` conforming to the `Tool` interface.
2. Add it to the `TOOLS_FULL` array in `src/lib/content/tools/index.ts`.
3. Write `app/tools/{slug}/page.tsx`: import the data, call
   `buildContentMetadata`, render `<ToolPageLayout tool={...}><Client /></ToolPageLayout>`.
4. Write the `*Client.tsx` calculator.

No shared file needs editing unless the tool needs `extraContent` for a
bespoke section.
