# Content Quality Framework

Source: [`src/lib/content-pipeline/quality-criteria.ts`](../src/lib/content-pipeline/quality-criteria.ts)

Every page this site ever publishes — hand-written or, eventually,
pipeline-generated — must satisfy these. They're the quality gate
`validateContent()` in [pipeline.ts](./ai-content-pipeline.md) will check
once it's implemented; today they're the standard a human reviewer checks
by hand, same as Phase 1's tool migration was reviewed by hand.

## The rules

**Blocking** (a page cannot ship if it fails these):

1. **Never invent statistics, figures, or data points** not present in the
   supplied research context.
2. **Never invent or alter a formula.** Formulas come only from `Tool`/
   `Cluster` data — a generator does not get to "helpfully" simplify or
   correct one.
3. **Never fabricate a reference or citation.** If a claim needs a source
   and none was supplied, cut the claim.
4. **Never repeat information** already stated elsewhere on the same page,
   and never substantially duplicate an existing published page.
5. **Solve the real problem the topic exists for** — a page that talks
   around its own subject without answering it fails regardless of how
   well-written it is.
6. **Every page must provide unique value** existing pages don't already
   provide. A thin rewrite of another page on the same site is a failure,
   not a new page.

**Warning** (should be fixed, doesn't automatically block):

7. **No filler.** No generic scene-setting paragraphs, no restating the
   question before answering it.
8. **Concise over long.** The shorter accurate answer beats the longer one
   covering the same ground.
9. **User-first, SEO second.** Optimize for the reader's actual task; SEO
   value follows from that, not the other way around.
10. **No generic AI phrasing** ("in today's fast-paced world," "unlock the
    power of," "it's important to note").

## Why blocking vs. warning

The 6 blocking criteria are all *factual/structural integrity* failures —
things that make a page actively wrong or actively redundant, not just
weaker than it could be. The 4 warnings are *quality* failures — a page
that trips one isn't false or duplicative, it's just worse writing than the
bar the site holds itself to. A human (or eventually an automated check)
should be able to publish over a warning with a documented reason; nothing
should ever publish over a blocking violation.

## How this connects to the rest of the pipeline

- [`prompts.ts`](./prompt-library.md)'s `QUALITY_DIRECTIVES` constant is
  the prompt-side expression of these same rules — keep both in sync by
  convention when either changes.
- `ResearchContext.facts` (see [ai-content-pipeline.md](./ai-content-pipeline.md))
  is the structural mechanism behind criteria 1–3: a generator that only
  ever receives sourced facts has no path to inventing one.
- Each `QualityCriterion.check` field describes what an automated validator
  would test — none are implemented (`validateContent()` is a stub), but
  the descriptions exist so implementing validation later is filling in a
  function, not redesigning the rule set.
