# Phase 4 Implementation Notes

What actually got built against the [AI silo blueprint](./ai-silo-blueprint.md),
where implementation deviated from the plan and why, and what's still open.
Treat the blueprint docs as the design and this doc as the as-built record.

## Built (Phases 0–5 of the implementation queue)

- **Infrastructure**: `/category/[slug]`, `/glossary/[slug]` (+ index),
  `/comparisons/[slug]` routes — all real, working, statically generated.
- **3 existing tools strengthened**: `ai-token-calculator`,
  `context-window-estimator`, `llms-txt-generator` each gained
  `commonMistakes` (a real blueprint gap filled — see below), and
  relationship-engine fields (`keywords`/`concepts`/`tags`/`journeyStage`/
  `complementaryTo`/`prerequisites`) per this phase's explicit instruction
  to improve existing tools before adding new ones.
- **2 new tools, fully built**: `embedding-cost-calculator`,
  `fine-tuning-cost-calculator` — real interactive `*Client.tsx` calculators
  (not stubs), `Tool` data with FAQs/formulas/common-mistakes, added to
  `TOOLS_FULL`, `config.ts`'s legacy `TOOLS`, the homepage tool grid, and
  the footer nav.
- **6 glossary entries**: token, context-window, system-prompt, llms-txt
  (launch/supporting tier) plus embedding, fine-tuning (unblocked once
  their tools existed).
- **1 comparison**: GPT vs. Claude vs. Gemini pricing, using the exact
  figures already live in `AITokenCalculatorClient.tsx` — never a second,
  possibly-drifting set of numbers for the same models.
- **2 new guides**: "How to Reduce Your AI API Costs," "llms.txt vs.
  robots.txt" — real prose, grounded in facts already established
  elsewhere on the site (token cost asymmetry, provider pricing, the
  llms.txt/robots.txt purpose split).

## Deviations from the blueprint, and why

**Formula pages were never built.** This was decided in Phase 3's SEO
validation, before Phase 4 started — noted here only so the two docs read
consistently together.

**`/guides/[slug]` ended up as one static file per guide, not a single
dynamic route reading from data.** The Phase 3 gap analysis assumed a
dynamic route (same shape as glossary/comparisons). Once actually writing
guide content, it became clear guide prose is bespoke long-form writing,
not structured data — forcing it into a data field would be worse than
just writing JSX, which is exactly the precedent the 19 legacy `/blog/[slug]`
posts already set in Phase 1. `src/lib/content/guides/{slug}.ts` holds
metadata only; `app/guides/{slug}/page.tsx` holds the prose, one file per
guide.

**No separate `/guides` index page was built.** The blueprint implied one.
Building it would have meant a second guide-listing hub duplicating
`/blog`'s existing, working index for 2 items — thinner than just
extending `/blog`'s listing to include new guides too, which is what
happened instead (`app/blog/page.tsx` now merges `ALL_BLOG_POSTS` and
`NEW_GUIDES`). `GuidePageLayout`'s "back to guides" link points at `/blog`.

**`CommonMistakes` got a real component**, closing a gap Phase 2 deliberately
left open ("build it when there's real content to validate it against").
Writing 3 tools' worth of genuine, specific mistakes (not generic caveats)
was that real content. `blueprint.ts`'s `common-mistakes` section now
points at `src/components/tool-page/CommonMistakes.tsx` instead of `null`.

**Comparison pages got a real `ItemList` JSON-LD** instead of the generic
`CreativeWork` placeholder Phase 2/3 flagged as a known gap. Building the
first real comparison page made the concrete shape ("one `ListItem` per
subject, `additionalProperty` per row") obvious in a way that was only
theoretical before there was real comparison data to model it against.

## What's still open

- **`vector-database-cost-calculator`** and everything gated behind it
  (`glossary/vector-database`, `comparisons/pinecone-vs-weaviate-vs-qdrant`)
  — Phase 6 of the implementation queue, the lowest-scored content in the
  entire silo map. Not built; not blocking anything else.
- **`guides/embeddings-and-vector-search-explained`** and
  **`guides/fine-tuning-vs-prompt-engineering`** — expansion-tier guides for
  the 2 new tools. The tools themselves ship with full FAQ/formula/
  common-mistakes content, so they're not thin without these guides, but
  the guides would add depth.
- **Pricing data currency** — `embedding-cost-calculator` and
  `fine-tuning-cost-calculator`'s rates are modeled/illustrative, explicitly
  documented as such in their `*Client.tsx` files, consistent with the same
  "2026 fictional forward-dated pricing" convention `AITokenCalculatorClient.tsx`
  already established. Not live-sourced; update alongside that file if the
  convention changes.
