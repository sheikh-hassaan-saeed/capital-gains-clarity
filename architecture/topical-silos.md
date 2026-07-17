# Topical Silo Architecture

Source: [`src/lib/content/silos.ts`](../src/lib/content/silos.ts)

## Silos vs. categories

`Category` (Phase 1) groups tools by what they compute — flat, 10 entries,
drives every tool page's badge/accent color today. `Silo` (Phase 2) groups
*categories* by topic, for content strategy and future `/topics/[slug]` hub
pages — nothing renders from `Silo` yet. The relationship is one-directional
and additive: every `Category` belongs to exactly one `Silo`
(`getSiloForCategory()`), but no existing code path was changed to require
a silo. This was a deliberate choice to avoid touching the stable Phase 1
foundation per the Phase 2 brief ("prefer building on the current
foundation rather than redesigning it").

## The 9 silos

| Silo | Categories | Tools today |
|---|---|---|
| Finance | business, tax | 8 |
| Math | math | 2 |
| Construction | home | 1 |
| Health | health | 1 |
| Time | time | 4 |
| AI | ai | 3 |
| Education | education | 1 |
| Conversions | unit-conversion | 1 |
| Everyday Life | dining | 1 |

Finance is the only silo spanning more than one category — `business` and
`tax` are different calculations (SaaS metrics vs. withholding/VAT) but the
same audience and topical territory (small-business and founder finance),
which is exactly the "authority hub, not just grouped similar tools"
distinction the Phase 2 brief asked for.

Two silos exist that weren't in the brief's example list (`education`,
`conversions`, `everyday-life`) because 3 of the site's 10 categories don't
map to Finance/Math/Construction/Health/Time/AI — see the Phase 1 audit for
why those categories exist. Forcing GPA and tip calculators into an
unrelated silo to match the example list exactly would have been less
honest than adding two small silos for them.

## How this feeds the rest of Phase 2

- [clusters.ts](../src/lib/content/clusters.ts) — one `Cluster` per category
  today, each tagged with its `siloId`.
- [growth-roadmap.md](./growth-roadmap.md) — every silo scored and ranked.
- [reference-silos.md](./reference-silos.md) — the 4 selected for full
  design (Finance, Math, Conversions, AI).

## Extending this

Adding a new silo: one entry in `SILOS`, done — no other file needs to
change. Splitting a silo (e.g. `business` outgrowing "Finance" into its own
silo once Finance nears 50 tools, per reference-silos.md's estimate) means
moving a `CategoryId` from one silo's `childCategories` to another's; every
category's tools stay exactly where they are since `Tool.category` never
referenced `Silo` directly.
