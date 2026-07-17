# AI Silo — Gap Analysis & Manual Review (Phase 3, Steps 5 & 6)

## Existing assets

- 3 live tools (`ai-token-calculator`, `context-window-estimator`,
  `llms-txt-generator`), each with working `*Client.tsx` calculators,
  FAQs, and `relatedTools`.
- 3 live guides, already following the working `BlogArticleLayout` pattern.
- The `ai-tools` `Cluster` entry (Phase 2) already tracks all of the above
  plus flags `llms-txt-vs-robots-txt` and a GPT/Claude/Gemini comparison as
  gaps — this silo's design confirms and formalizes what Phase 2 already
  suspected, rather than starting from zero.
- `relations.ts`'s relationship engine, `seo-service.ts`, and `TOOL_BLUEPRINT`
  work today and need no changes to support the 3 new tools.

## Reusable assets

- The `Tool` data shape and `ToolPageLayout` component handle all 3 planned
  tools (embedding cost, fine-tuning cost, vector database cost) with zero
  changes — each is structurally identical to the 3 that already exist
  (inputs → calculation → formula explanation → FAQ).
- `GUIDE_BLUEPRINT` (added this phase) matches what `BlogArticleLayout`
  already does — the 4 planned guides need no new component, just content
  in the existing pattern.
- Existing per-tool FAQ sections are a direct source for the FAQ hub page's
  content — no new research needed there, just aggregation.

## Missing pages (by type)

| Type | Live | Planned | Gap |
|---|---|---|---|
| Pillar | 0 | 1 | `/category/ai` route doesn't exist |
| Tools | 3 | 3 | embedding cost, fine-tuning cost, vector database cost |
| Guides | 3 | 4 | see [ai-silo-blueprint.md](./ai-silo-blueprint.md) |
| Glossary | 0 | 8 | entire content type unbuilt |
| Comparisons | 0 | 3 | entire content type unbuilt |
| Formula pages | 0 | 2 | entire content type unbuilt |
| FAQ hub | 0 | 1 | — |

## Missing tools — what each needs beyond content

All 3 planned tools need a real `*Client.tsx` calculator built (interactive
logic, not just a data file) — this is real engineering work, same scope as
any Phase 1 tool, not a content gap. Sourcing their pricing data (OpenAI/
Cohere embedding rates, fine-tuning per-token rates, Pinecone/Weaviate/Qdrant
pricing tiers) is the `ResearchContext.facts` work the content pipeline
(Phase 2) is designed for but doesn't yet execute — someone has to gather
and source these facts by hand until `gatherResearchContext()` has a real
implementation.

## Missing relationships

None inside the data — `getOrphanPages()` confirms zero orphans in the
28-page map. The actual missing relationship is structural: **the routes
these relationships would render through don't exist.** A `parentPage`/
`childPages` link to `/glossary/token` is correct data, but nothing in
`app/` resolves that URL today.

## Missing routes — the critical implementation gap

This is the single most important finding of Step 5. Before *any* planned
page in this silo can go live, these route segments need to exist:

| Route | Needed for | Exists today? |
|---|---|---|
| `/category/[slug]` | the pillar | No — sketched in Phase 1's future-automation.md, never built |
| `/glossary/[slug]` | 8 glossary pages | No |
| `/comparisons/[slug]` | 3 comparison pages | No |
| `/guides/[slug]` | 4 new guides (distinct from legacy `/blog/[slug]`) | No |
| `/formulas/[slug]` | 2 formula pages | No — not anticipated in Phase 1/2 planning at all |

**This is not a redesign** — `getContentBySlug()`/`buildContentMetadata()`/
`buildContentJsonLd()` in the Phase 1/2 registry and SEO service already
work for any `ContentEntity`, including the new `guide`/`glossary`/
`comparison` types. Building these routes is the "one dynamic route reads
from the registry" pattern already documented in
[future-automation.md](./future-automation.md#programmatic-seo-routes) — a
rendering exercise, not an architecture decision. It just hasn't happened
yet, and per this phase's brief, still shouldn't — no pages should be
published in Phase 3.

## Manual review — does every planned page have what it needs? (Step 6)

Audited all 28 pages in `ai-silo-map.ts` against the required fields:

| Requirement | Coverage |
|---|---|
| Keyword target (`primaryKeyword` + `supportingKeywords`) | 28/28 |
| Search intent (`searchIntent`) | 28/28 |
| Relationship map (`parentPage`/`childPages`/`internalLinks`) | 28/28, zero orphans |
| Blueprint | 28/28 — tools → `TOOL_BLUEPRINT`, guides → `GUIDE_BLUEPRINT`, glossary → `GLOSSARY_BLUEPRINT`, comparisons → `COMPARISON_BLUEPRINT`, formula/FAQ pages → documented as blueprint subsets (see blueprint.ts) |
| Quality expectations | 28/28 — every page type is bound by [content-quality-framework.md](./content-quality-framework.md), which is content-type-agnostic |

**Every planned page passes review.** Nothing in this silo is ready to
generate content from without a human filling in `ResearchContext.facts`
first (per the `no-invented-facts` quality criterion) — that's expected;
Phase 3 designs, it doesn't research or write.

## Implementation checklist

- [ ] Build `/category/[slug]` route (reads `CATEGORIES`, already fully populated)
- [ ] Build `/glossary/[slug]` route + `GlossaryPageLayout` (or reuse `GUIDE_BLUEPRINT`'s renderer, thinned down)
- [ ] Build `/comparisons/[slug]` route + comparison table component
- [ ] Build `/guides/[slug]` route (new guides only — `/blog/[slug]` stays as-is for legacy posts)
- ~~Build `/formulas/[slug]` route~~ — resolved during SEO validation ([ai-silo-seo-validation.md](./ai-silo-seo-validation.md) finding 4): standalone formula pages are a thin-content risk and were dropped in favor of each tool's existing formula-explanation section. No route needed.
- [ ] Build 3 new `*Client.tsx` calculators (embedding cost, fine-tuning cost, vector database cost)
- [ ] Source and document `ResearchContext.facts` for each planned page (pricing data, formulas, citations)
- [ ] Only then: begin content per [ai-silo-implementation-queue.md](./ai-silo-implementation-queue.md)
