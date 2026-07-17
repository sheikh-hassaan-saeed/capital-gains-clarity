# Silo Blueprint — The Reusable Playbook (Phase 3, Step 9)

This is the permanent reference for building the *next* topical silo,
distilled from actually doing it once for AI (see `ai-silo-*.md` in this
folder for the worked example). Follow these 8 steps in order; each links
to the AI silo's version as a concrete example of that step's output.

## 1. Confirm the silo is worth building next

Don't default to the highest-scoring silo in
[growth-roadmap.md](./growth-roadmap.md) — re-score against **your current
site's competitive position**, not just the silo's abstract potential.
Search demand and monetization matter less than whether *this specific
site*, at its current authority level, can realistically rank. See
"[Step 1 in the Phase 3 conversation]" for how AI was chosen over the
higher-raw-score Math/Conversions/Finance.

## 2. Design the complete ecosystem

One pillar page, tools as first-level branches, every tool's guides/
glossary/formula-explanation attached as its children, comparisons and any
cross-cutting FAQ hub attached to the pillar directly (they span multiple
tools, so they don't belong under one). See
[ai-silo-blueprint.md](./ai-silo-blueprint.md).

**Rule: no page without a reason to exist beyond "the page type list said
to have one."** New tools should come from real adjacent search demand next
to what already exists, not be invented to hit a round number.

## 3. Build the content map as real data, not prose

One typed `PlannedPage` record per page (see
[`silo-map.ts`](../src/lib/content-pipeline/silo-map.ts)): URL, page type,
search intent, primary/supporting keywords, parent/child pages, internal
links, schema type. Prose descriptions of a silo drift from reality; a
data file with a `getOrphanPages()` function you actually run doesn't. See
[`ai-silo-map.ts`](../src/lib/content-pipeline/silos/ai-silo-map.ts).

## 4. Prioritize into launch / supporting / expansion

Score every page (business value, ranking likelihood, topical-authority
contribution, 1–5 each). Launch tier should be **achievable almost
immediately** — mostly pages that already exist plus the single highest-
value net-new page. If your launch tier requires building most of the silo
from scratch, it isn't validating anything faster than building the whole
thing. See [ai-silo-prioritization.md](./ai-silo-prioritization.md).

## 5. Run a real gap analysis — including routes, not just content

Existing assets, reusable assets, missing pages — and critically, **check
whether the routes those pages would render into actually exist.** A
complete content plan for a route that doesn't exist yet isn't a content
gap, it's an infrastructure gap, and the two need different owners/timelines.
See [ai-silo-gap-analysis.md](./ai-silo-gap-analysis.md) — the AI silo's
routing gap (5 missing dynamic routes) was the single most important
finding of that step.

## 6. Manually verify every page against the requirement list

Keyword target, search intent, relationship map, blueprint, quality
expectations — audit all five for every planned page before moving on. If
a content type in your silo doesn't have a blueprint yet
([content-blueprint.md](./content-blueprint.md)), write one now, but only
because this silo gave you a real page that needs it — see how
`GUIDE_BLUEPRINT`/`GLOSSARY_BLUEPRINT`/`COMPARISON_BLUEPRINT` got added
during this exact step for AI, not speculatively during Phase 2.

## 7. Order the implementation queue by type, not raw dependency

Cluster confirmation → core tools → supporting guides → glossary →
comparisons → FAQ → expansion. Within each phase, respect real
dependencies (`dependsOn`), but the phase order itself should front-load
**finishing what's already live** before spending effort on net-new tools —
a fully-supported live tool contributes authority immediately; a new tool
needs its own build cycle regardless of when you start it. See
[ai-silo-implementation-queue.md](./ai-silo-implementation-queue.md).

## 8. Validate before building anything

Specifically check for: keyword cannibalization (multiple pages targeting
the same intent — common around a tool + its glossary term + its formula
explanation), content duplication (a "hub" page restating what its
children already say instead of adding something new), thin-content risk
(does a page type add real value beyond "here's a link to the actual
content," or is it a doorway page in disguise?), and schema gaps (does
schema.org even have a type for this page?). **Be willing to cut planned
pages at this stage** — the AI silo's formula pages were fully designed
and then correctly dropped here. Cutting a bad page before it's built costs
nothing; cutting it after costs a de-indexing cycle. See
[ai-silo-seo-validation.md](./ai-silo-seo-validation.md).

## What "done" means for a silo design phase

A queue ready to execute, zero orphan pages, zero unresolved
cannibalization/duplication/thin-content findings, and an explicit list of
infrastructure (routes, components) that has to exist before content work
starts. Nothing published. That's the bar every future silo's design phase
should clear before its own Phase 4 (implementation) begins.
