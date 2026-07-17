# AI Content Pipeline

Source: [`src/lib/content-pipeline/pipeline.ts`](../src/lib/content-pipeline/pipeline.ts),
[`types.ts`](../src/lib/content-pipeline/types.ts)

## Framework only — read this before implementing a stage

Every stage below is a real, typed function signature. Every stage's body
(except `resolveBlueprint`) throws `PipelineStageNotImplementedError` when
called. This is intentional, not incomplete: the Phase 2 brief was explicit
— "implement the framework only, do not integrate AI APIs." A stub that
silently returned placeholder text would be worse than one that fails
loudly, because nobody could accidentally publish it by mistake.

**To implement a stage:** replace its body, keep its signature exactly.
`runPipeline()` and every stage downstream of it are already correct
against that signature — implementing `generateContent`, for instance,
requires no changes to `validateContent`, `optimizeSeo`, or anything after.

## The stages

```
Topic → resolveBlueprint → gatherResearchContext → buildPrompts →
generateContent → validateContent → optimizeSeo → planInternalLinks →
generateSchema → publish → queueForIndex
```

| Stage | Input | Output | Status |
|---|---|---|---|
| `resolveBlueprint` | `Topic` | `ContentBlueprint` | **real** — looks up `BLUEPRINTS` by content type |
| `gatherResearchContext` | `Topic` | `ResearchContext` | stub |
| `buildPrompts` | `Topic`, `ContentBlueprint`, `ResearchContext` | `BuiltPrompt[]` | stub — would call [prompts.ts](./prompt-library.md) |
| `generateContent` | `BuiltPrompt[]` | `GeneratedContent` | stub — where an AI API would eventually be called |
| `validateContent` | `GeneratedContent` | `ValidationResult` | stub — would check against [content-quality-framework.md](./content-quality-framework.md) |
| `optimizeSeo` | `GeneratedContent` | `SeoOptimizedContent` | stub |
| `planInternalLinks` | `SeoOptimizedContent` | `InternalLinkPlan` | stub — would eventually call `relations.ts`, which already works |
| `generateSchema` | `SeoOptimizedContent` | `SchemaPlan` | stub — would eventually call `seo-service.ts`, which already works |
| `publish` | `PublishRequest` | `PublishResult` | stub — writing files is a real, deliberately-not-automated action |
| `queueForIndex` | `PublishResult` | `IndexQueueEntry` | stub — no search-engine indexing API integrated |

`ResearchContext.facts` is `{ claim: string; source: string }[]` —
structurally, a generator can never produce a fact without a traceable
source, because there's nowhere else for facts to come from. This is the
mechanism behind the `no-invented-facts` quality criterion; see
[content-quality-framework.md](./content-quality-framework.md).

## Why `planInternalLinks` and `generateSchema` are stubs despite the real work existing

`relations.ts` and `seo-service.ts` are fully working, Phase-1-hardened
systems. The pipeline stages that would call them are still stubs because
the pipeline as a whole can't run past `generateContent` — there's no point
half-wiring a downstream stage when nothing upstream produces real input for
it yet. When `generateContent` is implemented, wiring `planInternalLinks`
to call `getRelatedTools`/`getRelatedArticles` and `generateSchema` to call
`buildContentJsonLd` is close to a one-line change each — the hard part
(building those systems) is already done.

## Where this is actually exercised today

`publishing-workflow.ts` (see [publishing-workflow.md](./publishing-workflow.md))
calls `resolveBlueprint`-equivalent lookups and the *other* real Phase 1
systems directly, without going through the full pipeline — a new tool's
metadata/schema/internal-links/sitemap-entry don't need AI generation, so
they don't route through this file at all.
