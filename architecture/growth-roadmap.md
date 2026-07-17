# Growth Roadmap

Analysis of all 9 silos (see [topical-silos.md](./topical-silos.md)) against
today's 22 tools, ranking expansion opportunity. This is analysis, not a
commitment — no content generation happens from this document. See
[reference-silos.md](./reference-silos.md) for the 4 silos selected for full
reference-implementation design.

## Method

Each silo scored 1–5 on five criteria (5 = best in every column, including
"Ease," which is inverted implementation complexity so higher is always
better):

| Silo | Tools today | Topical authority | Scalability | Evergreen value | Monetization | Ease (inv. complexity) | Composite |
|---|---|---|---|---|---|---|---|
| Math | 2 | 5 | 5 | 5 | 2 | 5 | **22** |
| Conversions | 1 | 5 | 5 | 5 | 2 | 5 | **22** |
| Finance | 8 | 5 | 4 | 3 | 5 | 2 | **19** |
| Time | 4 | 3 | 4 | 5 | 2 | 4 | **18** |
| Construction | 1 | 4 | 3 | 4 | 4 | 3 | **18** |
| AI | 3 | 4 | 3 | 3 | 4 | 3 | **17** |
| Education | 1 | 2 | 4 | 4 | 1 | 5 | **16** |
| Health | 1 | 5 | 2 | 4 | 3 | 1 | **15** |
| Everyday Life | 1 | 1 | 3 | 4 | 1 | 4 | **13** |

## Per-silo estimate (potential new pages, rough order of magnitude)

| Silo | Potential tools | Guides | Glossary | Comparisons | FAQ pages |
|---|---|---|---|---|---|
| Finance | 25–40 | 30+ | 40–60 | 10–15 | 30+ |
| Math | 20–30 | 30+ | 30+ | 3–5 | 40+ |
| AI | 10–15 | 20+ | 40+ | 10–15 | 20+ |
| Time | 10–15 | 15+ | 10–15 | 2–5 | 20+ |
| Construction | 15–20 | 15+ | 10–15 | 5–10 | 15+ |
| Health | 10–15 | 15+ | 15+ | 3–5 | 30+ |
| Education | 8–10 | 10+ | 10 | 2–3 | 15+ |
| Conversions | 15–25 | 20+ | 15 | 2–3 | 40+ |
| Everyday Life | 5–8 | 5–8 | 2–3 | ~0 | 10 |

These are directional (order-of-magnitude, not a commitment or a queue) —
their purpose is comparing silos against each other, not sizing a backlog.

## Why each score looks the way it does

**Math and Conversions tie for highest composite** — both are the cheapest
content to produce (formulas are public, unambiguous, and don't need
citations beyond "this is arithmetic"), have the widest possible long-tail
keyword surface, and never go stale. Their weakness is monetization: math
and unit-conversion traffic is high-volume but low commercial intent, and
Conversions specifically competes against entrenched, well-optimized
incumbents (unitconverters.net, RapidTables) that have owned this space for
over a decade.

**Finance scores lower on "ease" than its composite might suggest** —
tax-adjacent content requires the most factual rigor on the site (wrong tax
math is a real user harm, not just a bad experience) and needs yearly
maintenance as brackets/rates change. It still ranks #3 because it's already
the site's largest, most mature cluster and by far the strongest
monetization vertical (SaaS tooling and small-business tax audiences convert
well on ads and affiliate placements).

**AI ranks lower than its strategic importance would suggest** — this is the
one place the ranking methodology undersells a silo. AI content needs active
maintenance (model pricing changes every few months) and is a smaller
addressable long-tail than Math or Finance today. But it's the only silo
where Utilitymania isn't competing against 15-year-old incumbents — the
"how much does GPT-5 cost per million tokens" query space barely existed two
years ago. Composite score is a starting point, not the final word; see
[reference-silos.md](./reference-silos.md) for why AI was selected as a
reference silo despite ranking 6th here.

**Health ranks near the bottom on ease specifically because of YMYL
(Your Money or Your Life) risk** — Google scrutinizes health content quality
and sourcing far harder than any other vertical, and a calculator error here
is a worse failure mode (a wrong BMI category recommendation) than a wrong
unit conversion. Scaling this silo without a genuinely higher editorial bar
(medical review, primary-source citations) is not recommended in the near
term.

**Everyday Life ranks lowest and is not recommended for further
investment** — a thin, low-differentiation vertical (tip calculators, bill
splitting) with no realistic path to topical authority. Leave as-is.

## Recommended near-term priority order

1. **Math** — cheapest to scale, start here to validate the content
   blueprint and quality framework against real production before spending
   effort anywhere higher-risk.
2. **Conversions** — same cost profile as Math; low monetization is an
   accepted tradeoff for volume and near-zero editorial risk.
3. **Finance** — highest absolute business value; scale deliberately, not
   fastest, given the accuracy/maintenance bar.
4. **AI** — strategic bet; scale opportunistically as the model-pricing
   landscape stabilizes enough that content doesn't need constant upkeep.
5. Time, Construction, Education — sustaining investment, not a growth
   priority; expand when a specific tool idea is validated, not on a
   schedule.
6. Health — do not scale without first raising the editorial/citation bar
   for the whole silo above what the rest of the site currently uses.
7. Everyday Life — no further investment recommended.
