# AI Silo — Complete Design (Phase 3, Step 2)

Source data: [`src/lib/content-pipeline/silos/ai-silo-map.ts`](../src/lib/content-pipeline/silos/ai-silo-map.ts) (28 pages, fully specified)

This is the first fully designed topical silo — see
[growth-roadmap.md](./growth-roadmap.md) and the Phase 3 conversation for why
AI was selected over the higher-raw-score Math/Conversions/Finance silos
(competition, not volume, was the deciding factor for a new site). Nothing
described here is built or published. See
[silo-blueprint.md](./silo-blueprint.md) for the reusable methodology this
work distills for the *next* silo.

## Hierarchy

```
/category/ai  (pillar — planned)
│
├── /tools/ai-token-calculator  (live)
│   ├── /blog/ai-token-costs-explained  (live)
│   ├── /guides/how-to-reduce-ai-api-costs  (planned)
│   ├── /glossary/token  (planned)
│   ├── /glossary/system-prompt  (planned)
│   └── /formulas/token-cost-formula  (planned)
│
├── /tools/context-window-estimator  (live)
│   ├── /blog/llm-context-windows-explained  (live)
│   ├── /glossary/context-window  (planned)
│   └── /formulas/context-window-usage-formula  (planned)
│
├── /tools/llms-txt-generator  (live)
│   ├── /guides/llms-txt-vs-robots-txt  (planned)
│   └── /glossary/llms-txt  (planned)
│
├── /tools/embedding-cost-calculator  (planned)
│   ├── /guides/embeddings-and-vector-search-explained  (planned)
│   ├── /glossary/embedding  (planned)
│   └── /glossary/retrieval-augmented-generation  (planned)
│
├── /tools/fine-tuning-cost-calculator  (planned)
│   ├── /guides/fine-tuning-vs-prompt-engineering  (planned)
│   └── /glossary/fine-tuning  (planned)
│
├── /tools/vector-database-cost-calculator  (planned)
│   └── /glossary/vector-database  (planned)
│
├── /comparisons/gpt-vs-claude-vs-gemini-pricing  (planned)
├── /comparisons/openai-vs-anthropic-api  (planned)
├── /comparisons/pinecone-vs-weaviate-vs-qdrant  (planned)
├── /blog/best-ai-tools-for-saas-startups  (live)
└── /guides/ai-tools-faq  (planned)
```

28 pages total: 1 pillar, 6 tools (3 live, 3 planned), 7 guides (3 live, 4
planned), 8 glossary entries (0 live), 3 comparisons (0 live), 2 formula
pages (0 live), 1 FAQ hub. **11 pages exist today; 17 are designed and
gapped.**

## Design principles applied

**Every tool anchors a branch, not a leaf.** The 3 live tools already had
zero glossary entries, zero formula pages, and (for 2 of 3) exactly one
supporting guide each. A tool page with no supporting content around it is
a leaf with no way to accumulate topical authority beyond its own single
page — the design attaches at least one guide and one glossary term to
every tool.

**Comparisons and the FAQ hub sit at the pillar level, not under one tool.**
"GPT vs. Claude vs. Gemini pricing" isn't about any single tool — it's
about the decision the tools help answer. Attaching it to one tool would
misrepresent what the page is for and orphan its relevance to the other two
tools it also serves.

**No orphan pages** — verified, not assumed. `getOrphanPages()` in
`ai-silo-map.ts` walks every page's `childPages`/`internalLinks` and
confirms every non-pillar page is reachable from at least one other page.
Ran against this data: zero orphans.

**New tools were scoped from real adjacent search demand, not invented.**
Embedding cost, fine-tuning cost, and vector database cost are the three
most obvious calculator-shaped gaps next to what the site's 3 existing AI
tools already cover (token cost, context sizing, AI-facing SEO) — each is a
distinct, real cost question builders on top of LLM APIs actually have.

## What's genuinely new vs. what reuses existing architecture

- **Reused as-is:** the `tool` content type, `ToolPageLayout`, the
  relationship engine, the SEO service, the `Cluster`/`Silo` model from
  Phase 2 (this silo's tools already lived in the `ai-tools` cluster).
- **Extended:** `blueprint.ts` gained `GUIDE_BLUEPRINT`, `GLOSSARY_BLUEPRINT`,
  and `COMPARISON_BLUEPRINT` — the first two real content-type gaps this
  silo's design surfaced (see [ai-silo-gap-analysis.md](./ai-silo-gap-analysis.md)).
- **Not yet extended, flagged for Step 8:** no route exists for
  `/category/[slug]`, `/glossary/[slug]`, `/comparisons/[slug]`,
  `/guides/[slug]` (distinct from the legacy `/blog/[slug]`), or
  `/formulas/[slug]`. This silo's plan is complete; the routes it would
  render into are not — see [ai-silo-gap-analysis.md](./ai-silo-gap-analysis.md).
