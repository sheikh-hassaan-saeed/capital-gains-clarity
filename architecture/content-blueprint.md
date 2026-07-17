# Content Blueprint

Source: [`src/lib/content-pipeline/blueprint.ts`](../src/lib/content-pipeline/blueprint.ts)

## What it is

A `ContentBlueprint` is the reusable section sequence a content type is
built from: `overview → how-to-use → examples → formula-explanation → faq →
common-mistakes → related-tools → related-guides → glossary-terms →
comparison-opportunities → schema → metadata`. `TOOL_BLUEPRINT` is the one
blueprint defined today, applying to `type: "tool"`.

Every section names the file that renders it — or `null` if none exists
yet:

| Section | Component | Status |
|---|---|---|
| overview | `ToolIntro.tsx` | built (Phase 1) |
| how-to-use | `HowToUse.tsx` | built (Phase 1) |
| examples | — | **gap** |
| formula-explanation | `FormulaBlock.tsx` | built (Phase 1) |
| faq | `FAQSection.tsx` | built (Phase 1) |
| common-mistakes | — | **gap** (used ad hoc via `extraContent` on ~6 tools today) |
| related-tools | `RelatedContent.tsx` | built (Phase 1) |
| related-guides | `RelatedContent.tsx` | built (Phase 1) |
| glossary-terms | — | **gap** (no glossary content exists yet) |
| comparison-opportunities | — | **gap** (no comparison content exists yet) |
| schema | `seo-service.ts` | built (Phase 1) |
| metadata | `seo-service.ts` | built (Phase 1) |

8 of 12 sections already render from data. The 4 gaps are real content types
with no dedicated component — not because they were forgotten, but because
Phase 1 had no `examples`/`common-mistakes`/`glossary-terms`/
`comparison-opportunities` content to build a component against yet.
Building a component with no real content to validate it against is how you
end up with an untested abstraction — the [content-model.md](./content-model.md)
`extraContent` escape hatch already covers this need adequately for the
handful of tools that currently want a "common mistakes" section, so there
was no pressure to guess at a shared component's shape prematurely.

## Multi-blueprint by design

`BLUEPRINTS: Record<string, ContentBlueprint>` is keyed by content type, not
hardcoded to `tool`. Guide/comparison/glossary/etc blueprints aren't written
yet — deliberately: a blueprint written against zero real examples of that
content type is a guess, and Phase 2's brief was explicit that quality
matters more than speed. Write a content type's blueprint when
[reference-silos.md](./reference-silos.md) identifies the first real content
gap that content type would fill (e.g. AI's comparison-page gap), not
speculatively.

## How the pipeline uses this

`resolveBlueprint(topic)` in
[`pipeline.ts`](../src/lib/content-pipeline/pipeline.ts) looks up a topic's
blueprint by content type — this is the first (and only fully working)
stage in the pipeline; see [ai-content-pipeline.md](./ai-content-pipeline.md).
