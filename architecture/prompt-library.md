# Prompt Library

Source: [`src/lib/content-pipeline/prompts.ts`](../src/lib/content-pipeline/prompts.ts)

## What exists

11 prompt-template builder functions — plain string builders, zero API
calls. Each takes a small, narrowly-typed input object and returns a
prompt string:

`buildToolOverviewPrompt`, `buildHowToGuidePrompt`, `buildFormulaExplanationPrompt`,
`buildFaqPrompt`, `buildWorkedExamplePrompt`, `buildComparisonPagePrompt`,
`buildGlossaryEntryPrompt`, `buildMetaTitlePrompt`, `buildMetaDescriptionPrompt`,
`buildOpenGraphDescriptionPrompt`, `buildSchemaGenerationPrompt`.

Every template composes a shared `QUALITY_DIRECTIVES` block (facts-only, no
filler, no generic AI phrasing, answer-first) with task-specific
instructions and the caller's data. No template invents its own quality
rules — `QUALITY_DIRECTIVES` is the single source, kept in sync with
[content-quality-framework.md](./content-quality-framework.md) by
convention (there's no automated check tying them together yet; if the
framework doc changes, update `QUALITY_DIRECTIVES` in the same change).

## Design choices worth knowing

**Narrow, per-template input types instead of one shared context object** —
a formula-explanation prompt needs an expression and variables; a
meta-title prompt needs a topic and a keyword. Forcing every template
through one large "everything a prompt might need" object would mean most
fields are unused most of the time, and it's easy to silently pass the
wrong field to the wrong template. Each function's TypeScript signature is
its own contract.

**Facts are always passed in, never inferred** — every template that could
plausibly need a factual claim takes a `facts: { claim, source }[]` array
and explicitly instructs "use only these." This is the prompt-side half of
the `no-invented-facts` quality criterion; `ResearchContext` (see
[ai-content-pipeline.md](./ai-content-pipeline.md)) is the pipeline-side
half.

**Output format is specified per template** — some ask for plain text
(overview, formula explanation), some for a JSON array (FAQ, comparison,
worked examples). This anticipates `generateContent()` needing structured
output for anything that maps onto a typed field (`FAQ[]`, comparison rows)
and plain prose only for genuinely free-text sections.

## Not built yet

No prompt exists for `examples`/`common-mistakes`/`glossary-terms`/
`comparison-opportunities` as *page sections* beyond what's listed above —
`buildWorkedExamplePrompt` and `buildGlossaryEntryPrompt` cover 2 of the 4
blueprint gaps identified in [content-blueprint.md](./content-blueprint.md);
`common-mistakes` and `comparison-opportunities`-as-a-full-page don't have
templates yet because (per that doc) no component exists to render them
into, so a template would be speculative.
