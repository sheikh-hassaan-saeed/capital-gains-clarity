# SEO Pipeline

Source: [`src/lib/content/seo-service.ts`](../src/lib/content/seo-service.ts),
[`src/lib/seo.ts`](../src/lib/seo.ts)

## The rule

No page builds its own `<title>`, `<meta description>`, or
`<script type="application/ld+json">`. It hands its content-entity object to
the SEO service and renders what comes back.

```ts
export const metadata = buildContentMetadata(myTool);   // Metadata: title/description/canonical/OG/Twitter
const jsonLd = buildContentJsonLd(myTool);               // object[]: schema.org blocks
```

`buildContentMetadata` delegates to `constructMetadata()` in `src/lib/seo.ts`
(pre-existing, unchanged), which applies the root layout's `"%s | Utilitymania"`
title template. **Tool/article data must never include the "| Utilitymania"
suffix in its own `title` field** — the layout adds it once. (Every
pre-migration tool page had this suffix hardcoded into its title string,
which the root layout's template then appended to a second time, producing
doubled titles like `"...Percent Tool | Utilitymania | Utilitymania"` in
production. Migrating through this service fixes that as a side effect.)

## JSON-LD by content type

`buildContentJsonLd` switches on `entity.type`:

- **tool** → `SoftwareApplication` + `BreadcrumbList` + `FAQPage` (if the tool has FAQs)
- **article** → `Article` + `BreadcrumbList`
- **glossary** → `DefinedTerm`
- everything else (guide/comparison/best-of/tutorial) → generic `CreativeWork`, until those types get real routes and more specific schema

## Canonical URLs

`buildCanonicalUrl(path)` is the one function that knows the site's base URL
(`https://www.utilitymania.com`, from `BASE_URL` in `src/lib/seo.ts`). Never
hardcode it elsewhere.

## Sitemap

`app/sitemap.ts` is unchanged and still reads from `src/lib/config.ts`'s
`TOOLS`/`ALL_BLOG_POSTS` arrays. Once every tool is migrated, those legacy
arrays are derived from `TOOLS_FULL` (see
[future-automation.md](./future-automation.md#config-ts-going-forward)) —
the sitemap itself doesn't need to change.
