# Relationship Engine

Source: [`src/lib/content/relations.ts`](../src/lib/content/relations.ts)

## Resolution order

1. **Manual curation.** If a tool's data sets `relatedTools: ["slug-a", "slug-b"]`,
   those exact slugs are used, in order. This is how the pilot tools (and any
   tool where the "obvious" related tool isn't the highest-scoring one) stay
   correct.
2. **Auto-discovery.** If `relatedTools` is unset, every other tool is scored
   against the current one and the top-scoring matches win.

Slugs that haven't been migrated into `src/lib/content/tools/` yet still
resolve correctly — `resolveTool()` falls back to the legacy `TOOLS` array in
`src/lib/config.ts` — so related-tool links never 404 mid-migration.

## Scoring

`relationScore(a, b)` is the sum of independent scorer functions, each
contributing its own weight:

| Scorer | Signal | Weight |
|---|---|---|
| `sameCategory` | `a.category === b.category` | 2 |
| `sameSubcategory` | `a.subcategory === b.subcategory` | 3 |
| `sharedKeywords` | keyword overlap | 1 per shared keyword |
| `sharedTags` | tag overlap | 1.5 per shared tag |
| `sharedConcepts` | concept overlap | 2 per shared concept |
| `complementaryMatch` | either lists the other in `complementaryTo` (workflow relationship, not similarity) | 3 |
| `prerequisiteMatch` | `a.prerequisites` includes `b.slug` (directional — surfaces what the reader should know first) | 4 |
| `journeyAdjacency` | `journeyStage`s are adjacent (awareness↔consideration↔action) — surfaces the reader's *next* step | 1.5 |
| `sameDifficulty` | `a.difficulty === b.difficulty` | 0.5 |
| `sharedSearchIntent` | search-intent overlap | 0.5 per shared intent |
| `sharedFormulas` | tools sharing a `Formula.id` | 2 per shared formula |

The last 3 rows (`complementaryMatch`, `prerequisiteMatch`, `journeyAdjacency`)
were added in Phase 2 to support topical-authority linking beyond pure
similarity — see [reference-silos.md](./reference-silos.md) for where each
is expected to matter first (`prerequisiteMatch` → Math, `journeyAdjacency`
→ AI). `prerequisiteMatch` is the one asymmetric scorer in the array: it's
evaluated as `score(a, b)`, not `score(b, a)`, so listing B as A's
prerequisite surfaces B when showing related content *for A*, not the
reverse — a reader who already found B doesn't need to be told to look at B.

Each scorer is a pure `(a: BaseContent, b: BaseContent) => number` function
in a `SCORERS` array. **Adding a new relatedness signal — including a future
embedding-similarity model — means writing one function and adding it to
that array.** Nothing else in the engine, or in any page that calls
`getRelatedTools`/`getRelatedArticles`, needs to change.

Most tools today only populate `category`/`subcategory`/`keywords` — the
`tags`/`concepts`/`searchIntent`/formula-id fields are optional and mostly
unset, so those scorers currently contribute 0 for most pairs. That's
intentional: the fields and the scoring logic exist ahead of the data being
filled in, so populating them later (or plugging in AI-generated concepts)
is additive, not a refactor.

## What this is explicitly not

Not a recommendation ML system, not calling out to any AI service. It's a
deterministic, debuggable weighted sum — you can always explain why tool A
linked to tool B by printing each scorer's contribution.
