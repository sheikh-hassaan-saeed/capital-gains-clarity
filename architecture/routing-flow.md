# Routing Flow

## Tools

`app/tools/{slug}/page.tsx` — one folder per tool, static route. Each folder
also holds that tool's `*Client.tsx` calculator (untouched by this
migration) and, for 3 legacy tools, their own hand-rolled legal pages (see
below — being collapsed).

`app/tools/[slug]/{about,contact,disclaimer,privacy-policy,terms-of-service}/page.tsx`
— shared dynamic legal pages, used by every tool that doesn't override them.

## Legal page duplication — what was and wasn't collapsed

3 of 22 tools (`ai-token-calculator`, `saas-calculator`, `review-intelligence`)
hand-roll their own `about/contact/disclaimer/privacy-policy/terms-of-service`
pages instead of using the generic `[slug]/about` etc. pages every other tool
falls back to. Two different things were happening here, and only one of
them was actual duplication:

**Real duplication (collapsed):** each tool had its own trivial pass-through
`layout.tsx` (just `<>{children}</>`) and its own `sitemap.ts` re-deriving
the same 6-URL, same-priorities shape. The pass-through layouts were deleted
outright — the parent `app/tools/layout.tsx` already applies without them.
The sitemap shape is now one function, `buildToolLegalSitemap()` in
`src/lib/content/legal-sitemap.ts`, that each tool's (now 3-line)
`sitemap.ts` calls with its own path. Fixed a real bug in the process:
`review-intelligence`'s sitemap only listed its tool root, silently missing
all 5 legal pages — it now matches the other two.

**Not duplication (left alone):** each tool's `LegalLayout.tsx` is a
genuinely distinct, bespoke design — different icon, different header/footer
structure, different copy ("Technical Documentation" vs "Legal
Documentation" vs a "SaaS Lab" footer with its own copyright line). Forcing
these into one parameterized component would mean a prop surface covering
header markup, footer presence, icon, and prose theme per tool — at that
point it's not simpler than 3 files, just less legible. This was a direct
instance of the "don't build a page-builder" guidance from the Phase 1.1
brief: 3 real, working, distinct designs are cheaper to keep than one
abstraction built to imitate 3 real, working, distinct designs.

## Blog

`app/blog/{slug}/page.tsx` — one folder per article, unchanged by this
migration. Metadata/dates/related-tool pulled from `ALL_BLOG_POSTS` in
`src/lib/config.ts`; prose body is JSX in the page, wrapped in
`BlogArticleLayout`.

## Root

`app/page.tsx` (hub home), `app/sitemap.ts`, `app/robots.ts`, and the
site-wide `/about /contact /disclaimer /privacy-policy /terms-of-service`
pages are unchanged.

## Not yet routed (see future-automation.md)

`/category/[slug]`, `/guides/[slug]`, `/comparisons/[slug]`,
`/glossary/[slug]`, `/alternatives/[slug]`, `/best/[slug]` — data model and
registry are ready for these; no route files exist yet.
