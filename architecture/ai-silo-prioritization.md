# AI Silo — Content Prioritization (Phase 3, Step 4)

Every page in [`ai-silo-map.ts`](../src/lib/content-pipeline/silos/ai-silo-map.ts)
carries `businessValue`, `rankingLikelihood`, `topicalAuthorityContribution`
(1–5 each) and a `launchTier`. This doc explains the tiering, not just
states it.

## Tier definitions

- **Launch (7 pages)** — ship first. Either already live, or a page whose
  absence would make the live pages look incomplete/unsupported.
- **Supporting (8 pages)** — ship second. Rounds the silo out; not launch-
  blocking, but each closes a specific gap identified in
  [ai-silo-gap-analysis.md](./ai-silo-gap-analysis.md).
- **Expansion (13 pages)** — ship opportunistically. Real, designed, and
  correctly placed in the hierarchy, but lower business value, lower
  ranking likelihood, or dependent on a supporting-tier page existing first.

## Launch tier (7)

| Page | Why launch |
|---|---|
| `/category/ai` | The pillar has to exist before "no orphan pages" is actually true in production — every other launch page's parent link points here. |
| `/tools/ai-token-calculator` | Live. Highest business value and ranking likelihood in the silo — the flagship tool. |
| `/tools/context-window-estimator` | Live. Second-highest value; directly complementary to the token calculator. |
| `/tools/llms-txt-generator` | Live. Lower business value than the other two tools but nothing blocks it from launching immediately. |
| `/blog/ai-token-costs-explained` | Live, already supports the flagship tool. |
| `/blog/llm-context-windows-explained` | Live, already supports the second tool. |
| `/comparisons/gpt-vs-claude-vs-gemini-pricing` | Not live, but scored 5/5 business value and 4/5 ranking likelihood — the single highest-value comparison identified in [reference-silos.md](./reference-silos.md). Launching without it leaves the silo's best opportunity on the table. |

3 of 7 launch pages are net-new work (the pillar + the one comparison); the
other 4 already exist. **The launch tier is achievable almost immediately**
once the missing routes exist (see gap analysis) — this was a deliberate
choice, not a coincidence: a silo whose "launch" tier requires building 10
new pages isn't validating anything faster than building the whole thing.

## Supporting tier (8)

`embedding-cost-calculator`, `fine-tuning-cost-calculator` (new tools),
`best-ai-tools-for-saas-startups` (live), `llms-txt-vs-robots-txt`,
`how-to-reduce-ai-api-costs` (guides), `glossary/token`,
`glossary/context-window`, `glossary/llms-txt` (glossary). These round out
every launch-tier tool with the glossary support it's missing and add the
2 next-most-valuable new tools. None blocks launch; all should follow
shortly after.

## Expansion tier (13)

Everything with `businessValue` ≤ 3 and no launch-blocking role:
`vector-database-cost-calculator` and its supporting content, the 2 formula
pages (lowest scores in the entire map — `/formulas/context-window-usage-formula`
is the single lowest at 1/1/1 across all three scores, since a dedicated
formula page adds little beyond what the tool page's own formula-explanation
section already covers), the 2 secondary comparisons, and the FAQ hub
(depends on 3 other pages existing first, and per-tool FAQ sections already
cover most of its value).

## Dependency-driven ordering within tiers

`fine-tuning-cost-calculator` depends on `ai-token-calculator` (shares cost
mechanics, should launch after the pattern is proven once). Every glossary
term, guide, comparison, and formula page for a *planned* tool inherits
that tool's dependency — you cannot publish `/glossary/embedding` usefully
before `/tools/embedding-cost-calculator` exists to link to it. This is
mechanical, not a judgment call: see `dependsOn` on each `PlannedPage` and
[ai-silo-implementation-queue.md](./ai-silo-implementation-queue.md) for how
it resolves into a build order.
