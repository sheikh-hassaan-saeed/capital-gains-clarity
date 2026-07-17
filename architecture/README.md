# Utilitymania Architecture

This folder documents the architecture behind Utilitymania's growth from a
22-tool site into a platform designed to hold 5,000+ tools and 100,000+ SEO
pages. Three phases so far:

## Phase 1 — Platform architecture (stable foundation)

1. [content-model.md](./content-model.md) — the data shapes everything else builds on
2. [category-system.md](./category-system.md) — how tools/articles are taxonomized
3. [relationship-engine.md](./relationship-engine.md) — how "related tools" links are generated
4. [seo-pipeline.md](./seo-pipeline.md) — how metadata and JSON-LD get produced
5. [rendering-flow.md](./rendering-flow.md) — what actually happens when a tool page renders
6. [routing-flow.md](./routing-flow.md) — folder structure and URL → file mapping

## Phase 2 — SEO content engine (framework, not yet generating content)

7. [topical-silos.md](./topical-silos.md) — the topic-authority layer above categories
8. [cluster-system.md](./cluster-system.md) — tools + supporting content grouped by topic
9. [content-blueprint.md](./content-blueprint.md) — the reusable section sequence every page follows
10. [ai-content-pipeline.md](./ai-content-pipeline.md) — the generation framework (stubs only, no AI API integrated)
11. [prompt-library.md](./prompt-library.md) — reusable prompt templates (text only, nothing calls them yet)
12. [content-quality-framework.md](./content-quality-framework.md) — the quality gate every page must satisfy
13. [publishing-workflow.md](./publishing-workflow.md) — the process for shipping a new tool
14. [growth-roadmap.md](./growth-roadmap.md) — every silo scored and ranked
15. [reference-silos.md](./reference-silos.md) — Finance/Math/Conversions/AI fully designed as templates for all future expansion

16. [future-automation.md](./future-automation.md) — what's ready now vs. what's next, across both phases

## Phase 3 — First topical silo, fully designed (AI)

Nothing published; a complete, validated plan for the first silo, and a
reusable playbook for every silo after it.

17. [silo-blueprint.md](./silo-blueprint.md) — **start here** — the reusable 8-step playbook every future silo should follow, distilled from doing it once
18. [ai-silo-blueprint.md](./ai-silo-blueprint.md) — the complete AI silo design: hierarchy, 28 pages, principles applied
19. [ai-silo-prioritization.md](./ai-silo-prioritization.md) — launch / supporting / expansion tiers, with reasoning
20. [ai-silo-gap-analysis.md](./ai-silo-gap-analysis.md) — existing vs. missing assets, and the routing gap that blocks everything
21. [ai-silo-implementation-queue.md](./ai-silo-implementation-queue.md) — the ordered build sequence
22. [ai-silo-seo-validation.md](./ai-silo-seo-validation.md) — cannibalization, duplication, and thin-content findings, resolved before build (2 pages cut here)

## Phase 4 — AI silo, actually built

23. [phase-4-implementation-notes.md](./phase-4-implementation-notes.md) — what's live, what deviated from the Phase 3 blueprint and why, what's still open

## The one-sentence version

A tool page is `page.tsx` (metadata + JSON-LD + calculator, ~15 lines) +
a data file in `src/lib/content/tools/{slug}.ts` (the tool's content) +
a `*Client.tsx` (the untouched interactive calculator). Everything else —
hero, FAQ, formulas, related content, SEO — is rendered by shared code that
reads the data file. **Adding tool #23 means writing one data file, not
copying a page.** Phase 2 adds the topic strategy (silos, clusters) and
generation framework (pipeline, prompts, quality gate) that will eventually
turn "write one data file" into "approve one generated data file" — but
Phase 2 does not generate anything. See
[ai-content-pipeline.md](./ai-content-pipeline.md) for exactly what's real
vs. stubbed.

## What this explicitly is not

A page builder or generic block/CMS system. Content types hold metadata and
relationships; genuinely bespoke long-form sections (a handful of tax tools
have comparison tables and compliance callouts that don't reduce to clean
fields) stay as JSX passed through `extraContent`/`footerContent` slots. See
[content-model.md](./content-model.md#why-not-a-page-builder) for the
reasoning — this was a deliberate call made and approved during the Phase 1.1
migration, and re-confirmed in Phase 2 (the legal-page duplication cleanup
kept 3 genuinely distinct designs rather than building one component to
imitate all 3).

It's also not an autonomous publishing system yet. Every Phase 2 pipeline
stage that would touch an AI API, write a file, or submit to a search
engine is a stub that throws when called. Nothing in this phase can
accidentally publish anything — see
[ai-content-pipeline.md](./ai-content-pipeline.md#framework-only--read-this-before-implementing-a-stage).

Phase 3 doesn't publish anything either — it's a design and planning phase.
26 pages are fully specified for the AI silo; zero exist as new routes, and
the routing gap required to build any of them is itself one of Phase 3's
documented findings, not something Phase 3 fixed. See
[ai-silo-gap-analysis.md](./ai-silo-gap-analysis.md).
