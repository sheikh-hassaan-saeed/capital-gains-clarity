# AI Silo — SEO Validation (Phase 3, Step 8)

Issues found reviewing the 28-page plan, and how each is resolved *before*
anything gets built — per the brief, resolve before implementation, not
during.

## 1. Keyword cannibalization risk: "token" cluster (3 pages)

`/tools/ai-token-calculator`, `/glossary/token`, and
`/formulas/token-cost-formula` all touch token-cost territory. Left
undifferentiated, these would compete against each other for the same
searches instead of each owning a distinct one.

**Resolution — enforce intent separation:**
- Tool page owns *transactional* intent ("ai token calculator").
- Glossary owns *definitional* intent ("what is a token").
- The guide (`ai-token-costs-explained`) owns the *explanatory* intent
  ("how does token pricing work").
- The formula page is the redundant one here — see finding 4.

Same pattern, same resolution, applies to the "context window" cluster
(`context-window-estimator` / `glossary/context-window` /
`llm-context-windows-explained` / `formulas/context-window-usage-formula`).

## 2. Keyword cannibalization risk: the two API comparison pages

`/comparisons/gpt-vs-claude-vs-gemini-pricing` and
`/comparisons/openai-vs-anthropic-api` both answer "which AI API should I
use" — the second is close to a subset of the first (minus Gemini).

**Resolution — differentiate by scope, not just provider count.** The
first page is priced-focused and hooks directly into the token calculator
(quick answer: cost). The second should NOT be a pricing comparison at
all — reposition it around the *building* decision (rate limits, tool-use/
function-calling support, context window ceilings, ecosystem/SDK maturity),
explicitly cross-linking to the pricing comparison for the cost dimension
instead of repeating it. Updated in
[ai-silo-blueprint.md](./ai-silo-blueprint.md)'s scope, not the page count —
still 3 comparison pages, but `openai-vs-anthropic-api`'s brief changes.

## 3. Content duplication risk: FAQ hub vs. per-tool FAQs

`/guides/ai-tools-faq` depends on all 3 core tools and was designed to
"aggregate" their FAQs — read literally, that's a `no-duplication` quality
criterion violation (see [content-quality-framework.md](./content-quality-framework.md)).

**Resolution:** the FAQ hub must cover only *cross-tool* questions no
single tool's FAQ section answers (e.g. "which of these AI tools should I
use together," "how do token costs and context window limits interact") —
not restate any existing tool's FAQ. This is a content brief constraint to
enforce at write time, not a structural change.

## 4. Thin-content risk: the 2 formula pages

`/formulas/token-cost-formula` and `/formulas/context-window-usage-formula`
scored lowest of any pages in the plan (the latter is 1/1/1 across
business value, ranking likelihood, and authority contribution — the only
page in the silo scored that low on every dimension). A standalone page
whose entire content is "here's the formula, here's a link to the
calculator" is a textbook thin/doorway-page pattern once separated from a
tool page that already has a formula-explanation section.

**Resolution — do not build these as separate pages.** Fold both into
their parent tool's existing `formula-explanation` section (already a
working `FormulaBlock` component, per [content-blueprint.md](./content-blueprint.md)) instead
of a new `/formulas/[slug]` route. This removes 2 pages from the plan,
removes a route-building task from
[ai-silo-gap-analysis.md](./ai-silo-gap-analysis.md)'s checklist, and
removes the lowest-value content type from the silo entirely.
**`ai-silo-map.ts`'s 2 formula-page entries stay in the data as a record of
this decision (status `"planned"`, but superseded — see the file's inline
note) rather than being deleted, so the next silo doesn't re-propose the
same pattern without knowing it was already tried and rejected.**

## 5. Weak internal linking: formula pages, FAQ hub

Both formula pages had only 2 outbound links — resolved by finding 4
(they no longer exist as pages). The FAQ hub linked only to the 3 tools,
not to any supporting guide or glossary term — **resolution:** its
`internalLinks` should include at least the 2 live guides once content is
actually written, since a cross-tool FAQ answer naturally cites the guides
that go deeper on each sub-topic.

## 6. Crawl efficiency: `/blog/` vs. `/guides/` split

3 existing guides live at `/blog/[slug]` (legacy, unchanged per Phase 1's
"preserve every URL" rule); 4 new guides are planned at `/guides/[slug]`.
This is an accepted, intentional split (documented in
[future-automation.md](./future-automation.md)), not a new problem — flagged
here only so it's explicit that both prefixes need to be in `app/sitemap.ts`
once the new route exists, and that internal links should never assume one
prefix covers all guide content.

## 7. Schema gap: no dedicated schema.org type for comparisons

`Table`/`ItemList` is the closest fit for comparison pages; there's no
`Comparison` type in schema.org. **Resolved in Phase 4**: `seo-service.ts`'s
`buildComparisonJsonLd()` uses `ItemList` with one `ListItem` per subject,
each carrying its row values as `additionalProperty` (`PropertyValue`)
entries — the comparison table's actual content is machine-readable, not
just the subject names. Comparison pages still won't get the same
rich-result treatment as `SoftwareApplication` or `FAQPage` content, since
Google has no comparison-specific rich result either, but the structured
data is no longer a generic `CreativeWork` placeholder.

## Net effect on the plan

Formula pages removed (28 → 26 planned pages), one comparison page's brief
narrowed to avoid overlap, and 3 content-authoring constraints (intent
separation, FAQ-hub non-duplication, FAQ-hub cross-linking) recorded for
whoever writes the actual content. No structural/route changes beyond
dropping `/formulas/[slug]` from the Phase 0 checklist in
[ai-silo-gap-analysis.md](./ai-silo-gap-analysis.md).
