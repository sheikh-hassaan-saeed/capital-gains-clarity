# AI Silo — Implementation Queue (Phase 3, Step 7)

> **Phase 4 status (2026-07-16):** Phases 0–5 below are built and live.
> Phase 6 (vector-database-cost-calculator and its dependents) is not —
> it was the lowest-scored item in the entire silo map (see
> [ai-silo-prioritization.md](./ai-silo-prioritization.md)) and was
> deliberately left for a future pass rather than built just to hit 100%
> completion. See [phase-4-implementation-notes.md](./phase-4-implementation-notes.md)
> for what was built, what deviated from this plan and why, and what's left.

Ordered to maximize topical authority as early as possible: finish
supporting the 3 tools that are *already live* before spending effort on
net-new tools, since a fully-supported live tool contributes authority
immediately while a new tool needs its own build cycle regardless of
sequencing.

## Phase 0 — Prerequisite infrastructure (not silo content)

Not a content phase — the routing gap from
[ai-silo-gap-analysis.md](./ai-silo-gap-analysis.md) blocks everything
after it:

1. `/category/[slug]` route
2. `/glossary/[slug]` route
3. `/comparisons/[slug]` route
4. `/guides/[slug]` route (new guides; `/blog/[slug]` unaffected)

## Phase 1 — Core tools

| Page | Status | Action |
|---|---|---|
| `/tools/ai-token-calculator` | live | none |
| `/tools/context-window-estimator` | live | none |
| `/tools/llms-txt-generator` | live | none |
| `/tools/embedding-cost-calculator` | planned | build `*Client.tsx` + `Tool` data; source embedding pricing facts |
| `/tools/fine-tuning-cost-calculator` | planned | same; depends on nothing structurally, sequenced after the token calculator by convention (shares cost mechanics) |

## Phase 2 — Supporting guides

| Page | Status |
|---|---|
| `/blog/ai-token-costs-explained` | live |
| `/blog/llm-context-windows-explained` | live |
| `/blog/best-ai-tools-for-saas-startups` | live |
| `/guides/how-to-reduce-ai-api-costs` | planned — no dependency beyond the live token calculator |
| `/guides/llms-txt-vs-robots-txt` | planned — no dependency beyond the live llms.txt tool |
| `/guides/embeddings-and-vector-search-explained` | planned — depends on `embedding-cost-calculator` (Phase 1) |
| `/guides/fine-tuning-vs-prompt-engineering` | planned — depends on `fine-tuning-cost-calculator` (Phase 1) |

## Phase 3 — Glossary

| Page | Depends on |
|---|---|
| `/glossary/token` | (live tool) |
| `/glossary/context-window` | (live tool) |
| `/glossary/system-prompt` | (live tool) |
| `/glossary/llms-txt` | (live tool) |
| `/glossary/embedding` | Phase 1 |
| `/glossary/retrieval-augmented-generation` | Phase 1 |
| `/glossary/fine-tuning` | Phase 1 |

## Phase 4 — Comparisons

| Page | Depends on |
|---|---|
| `/comparisons/gpt-vs-claude-vs-gemini-pricing` | live token calculator — **highest business-value page not yet built; do not let this slip past Phase 4** |
| `/comparisons/openai-vs-anthropic-api` | the pricing comparison above (references it) |

## Phase 5 — FAQ

| Page | Depends on |
|---|---|
| `/guides/ai-tools-faq` | all 3 originally-live tools (Phase 1 tier, already satisfied) |

## Phase 6 — Expansion

Everything gated behind `vector-database-cost-calculator`, plus the two
lowest-scored formula pages — see
[ai-silo-prioritization.md](./ai-silo-prioritization.md) for why these are
last, not just last-alphabetically:

1. `/tools/vector-database-cost-calculator`
2. `/glossary/vector-database`
3. `/comparisons/pinecone-vs-weaviate-vs-qdrant`

(The 2 formula pages originally planned here were dropped during SEO
validation — see [ai-silo-seo-validation.md](./ai-silo-seo-validation.md)
finding 4 — in favor of each tool's existing formula-explanation section.)

## What "done" looks like at the end of this queue

All 26 active pages in `ai-silo-map.ts` published (the 2 superseded formula-page entries excluded — see Phase 6 above), `status` flipped to
`"published"`, zero orphans (already verified against the plan;
re-verify against the live site once built), and every `dependsOn`
relationship satisfied before its dependent shipped. At that point the AI
silo is the platform's first *complete* topical authority hub — the
reference point every future silo gets compared against.
