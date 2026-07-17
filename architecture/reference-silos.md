# Reference Silos

Per [growth-roadmap.md](./growth-roadmap.md), 4 silos were selected as fully
designed reference implementations: **Finance, Math, Conversions, AI**. Every
future silo expansion should follow the shape established here rather than
being redesigned from scratch.

**Selection logic:** Math and Conversions are the top 2 by composite score
(cheapest to scale, zero editorial risk) — they validate the content
blueprint and quality framework at the lowest possible cost of being wrong.
Finance is the site's existing largest and highest-monetization cluster —
any reference set that excluded it would be validating the pipeline against
silos that don't resemble the site's actual core. AI was selected over the
mechanically higher-scoring Time and Construction because it's the site's
only genuine strategic differentiator (see growth-roadmap.md's scoring
caveat) — a reference set of purely "easy" silos wouldn't prove the pipeline
works under AI's specific constraint (fast-changing factual data requiring
active maintenance, not just one-time authorship).

Health, Time, Construction, Education, and Everyday Life are *not* reference
silos — not because they're unimportant, but because Finance/Math/AI/
Conversions between them already cover every distinct challenge shape on the
roadmap (high-compliance, template-scale, fast-changing-facts, and
commodity-competition respectively). Extending any of the other 5 later
means following whichever reference silo shares its challenge shape (Time →
Math's pattern; Construction → Finance's pattern minus the compliance
overhead; Health → do not extend without a new editorial-review reference
implementation first, since none of the 4 here validate YMYL content).

---

## Finance

**Categories:** `business`, `tax` · **Existing clusters:** `business-finance`, `tax-payroll` (`src/lib/content/clusters.ts`)

### Structure

```
Finance
├── Business & SaaS (category: business)
│   ├── Unit economics — saas-calculator
│   ├── Revenue metrics — mrr-arr-calculator
│   ├── Cash management — burn-rate-simulator
│   ├── Entity tax elections — s-corp-tax-calculator
│   └── Review/fraud intelligence — review-intelligence
└── Tax & Payroll (category: tax)
    ├── Supplemental withholding — bonus-tax-calculator
    ├── VAT (travel) — france-vat-refund-calculator
    └── VAT (standard) — vat-calculator-ireland
```

### Supporting page types (illustrative, not a queue)

- **Guides:** already 5 published (LTV:CAC, MRR vs ARR, burn rate/runway, 2 "best tools" roundups). Real gap: zero guides support the entire `tax-payroll` cluster — no "how bonus withholding works," no VAT refund walkthrough, despite 3 live tools there.
- **Glossary:** ARPU, NRR, QBI, FICA, supplemental wages, value-added tax, gross margin, churn, self-employment tax, reasonable compensation — ~15 terms already implied by existing FAQ copy, none built yet.
- **Comparisons:** S Corp vs. Sole Proprietorship vs. LLC (data already exists inside `s-corp-tax-calculator`'s FAQ/extraContent, never extracted into its own page), VAT rates by EU country.
- **FAQ pages:** standalone FAQ hubs aren't needed yet — FAQ density per tool is already high (4–5 per tool); a dedicated FAQ page makes sense only once a topic (e.g. "S Corp election") has enough cross-tool questions to outgrow one tool's FAQ section.

### Internal linking relationships

Finance already has the richest manual `relatedTools` graph in the codebase
(saas-calculator ↔ burn-rate-simulator ↔ ai-token-calculator, s-corp-tax-calculator
↔ saas-calculator ↔ burn-rate-simulator). The `tax-payroll` cluster is
under-linked to `business-finance` — a freelancer using `s-corp-tax-calculator`
never gets pointed at `bonus-tax-calculator` even though both are common
questions for the same solo-founder persona. **Concrete fix:** add
`complementaryTo` pairings (Phase 2's new field) between `s-corp-tax-calculator`
and the tax-payroll tools once a real "founder tax checklist" journey is
defined.

### Content gaps (highest priority first)

1. Zero guides for the `tax-payroll` cluster despite 3 live tools.
2. No glossary at all — highest-value silo for glossary investment given
   acronym density (ARR, MRR, NRR, QBI, FICA...).
3. S Corp vs. LLC vs. Sole Prop comparison content exists as prose inside a
   tool page but isn't a dedicated, linkable comparison page.

### Future scale estimate

25–40 additional tools plausible before diminishing returns (self-employment
tax, quarterly estimated tax, 1099 vs. W2, home office deduction, mileage
deduction, state-by-state payroll tax, SaaS churn/rule-of-40/magic-number
calculators). This is the only silo where tool count alone could plausibly
exceed 50 within the existing two categories — likely candidate to split
`business` into narrower categories (e.g. "SaaS Metrics" vs. "Business
Formation") once past ~20 tools, using the many-clusters-per-category
support already built into the `Cluster` model.

---

## Math

**Category:** `math` · **Existing cluster:** `math-numbers`

### Structure

```
Math
├── Percentages — percentage-increase-calculator
├── Fractions & Decimals — decimal-to-fraction-calculator
├── Ratios & Proportions (planned)
├── Averages (mean/median/mode) (planned)
├── Algebra (planned — quadratic formula, linear equations)
├── Geometry (planned — area/perimeter/volume, overlaps Construction's use-case but different audience: students vs. builders)
└── Statistics (planned — standard deviation, percentile rank)
```

### Supporting page types

- **Guides:** 2 published, both well-built. Every planned child topic above
  is a guide-shaped opportunity (evergreen "how to calculate X" content —
  the exact shape the site already does well).
- **Glossary:** ratio, proportion, mean/median/mode, standard deviation,
  quadratic formula, percentile — dense and genuinely useful, since these
  are exactly the terms a student searches mid-homework.
- **Comparisons:** low-value here — math concepts don't have "vs." framing
  the way products or entity types do. Mean vs. median vs. mode is close to
  the only legitimate comparison shape in this silo.
- **FAQ:** highest FAQ density of any silo — math questions are almost
  entirely FAQ-shaped ("why can't the denominator be zero," "is 0 a
  percentage").

### Internal linking relationships

Currently thin (2 tools, minimal cross-linking need). The main
forward-looking pattern to establish: **`prerequisites`** (Phase 2's new
field) matters more here than anywhere else — e.g. a future "standard
deviation calculator" should list "mean/average calculator" as a
prerequisite, since the formula depends on it. This silo is the best
candidate for validating the `prerequisiteMatch` scorer in `relations.ts`
once 3+ tools exist with a genuine dependency chain.

### Content gaps

1. No averages calculator (mean/median/mode) despite being one of the
   single most-searched basic-math queries — clear first expansion target.
2. No ratio/proportion calculator, a natural sibling to the two
   percentage/fraction tools that already exist.
3. Zero glossary and zero prerequisite relationships — this silo is the
   cheapest place to build both systems out for the first time.

### Future scale estimate

20–30 tools realistic long-term (basic arithmetic through introductory
statistics). Recommend treating "Algebra," "Geometry," and "Statistics" as
three future sub-clusters under the existing `math` category rather than
new categories — each is cohesive enough to eventually deserve its own
`Cluster` entry once it has 3+ tools, following the "many clusters per
category" pattern.

---

## Conversions

**Category:** `unit-conversion` · **Existing cluster:** `conversions`

### Structure

```
Conversions
├── Temperature — temperature-converter (live)
├── Length (planned)
├── Weight/Mass (planned)
├── Volume (planned)
├── Speed (planned)
├── Data Storage (planned — KB/MB/GB/TB, genuinely different audience than physical units)
└── Cooking Measurements (planned — cups/tbsp/grams, high search volume, distinct from general volume)
```

### Supporting page types

- **Guides:** 1 published (Celsius↔Fahrenheit). Every planned child topic
  is the same guide shape, mechanically repeatable.
- **Glossary:** lower value than Math/AI — unit names (Celsius, Kelvin,
  liter) rarely need a dedicated definition page; skip unless a specific
  term proves to have real search volume of its own.
- **Comparisons:** essentially none — there's no "vs." framing for units.
- **FAQ:** very high density ("how many grams in a cup," "is 0°C the same
  as 32°F") — this silo's FAQ pages could realistically be some of the
  highest-traffic pages on the site given query volume, even at low
  monetization per visit.

### Internal linking relationships

This silo is the best candidate for **cross-linking every converter to
every other converter** in a single "Unit Converters" hub — unlike other
silos, users converting temperature are plausibly also converting length or
weight in the same session (e.g. a recipe or a construction project). This
is a `sameCategory`-driven relationship the existing scorer already
supports at full strength; no new relationship type needed here, just more
tools to link between.

### Content gaps

Everything except temperature is a gap. This is intentional — Conversions
is the cheapest silo to build in, so it was deliberately kept thin until the
content blueprint and quality framework were validated elsewhere first
(Math). Once validated, this is the fastest silo to bring to 15–20 tools.

### Future scale estimate

15–25 tools. Recommend building **Length, Weight, and Volume** first (the
three most commonly co-searched with Temperature) before Data Storage or
Cooking Measurements, since those two serve meaningfully different search
intent (developer vs. home cook) and are better sequenced after the core
physical-unit set proves the pattern.

---

## AI

**Category:** `ai` · **Existing cluster:** `ai-tools`

### Structure

```
AI
├── Token & API Cost — ai-token-calculator
├── Context Window Sizing — context-window-estimator
├── AI-Facing SEO — llms-txt-generator
├── Embeddings & Vector Storage Cost (planned)
├── Fine-Tuning Cost (planned)
└── Prompt Engineering Reference (planned — not a calculator, a reference/glossary-heavy sub-topic)
```

### Supporting page types

- **Guides:** 3 published, all strong (token costs, context windows, best
  AI tools roundup). Real gap: no guide on embeddings/vector DB costs
  despite that being an increasingly common RAG-adjacent question.
- **Glossary:** the single highest-value glossary opportunity on the
  site — context window, token, embedding, fine-tuning, RAG, temperature,
  top-p, system prompt — dense, high-search, and genuinely novel
  terminology that didn't widely exist 2–3 years ago (low incumbent
  competition, unlike Math/Conversions glossary terms).
- **Comparisons:** the single highest-value comparison opportunity on the
  site — "GPT vs. Claude vs. Gemini pricing" is a real, frequently-searched
  query with no calculator-attached answer currently in the SERP the way
  this site could provide (a comparison page that links directly to the
  live token-cost calculator, not just a static table).
- **FAQ:** growing steadily alongside genuine new-technology questions
  ("do reasoning models charge for thinking tokens," "what's a cache hit
  discount").

### Internal linking relationships

Best candidate for validating `journeyStage` (Phase 2's new field): a reader
typically hits this silo in sequence — **awareness** (what is a token /
context window — glossary), **consideration** (comparing model pricing —
comparison page), **action** (the calculator itself). All three stages
already exist or are gapped in this exact order, making AI the cleanest
silo to prove the `journeyAdjacency` scorer actually surfaces useful "next
step" links once the comparison and glossary pages are built.

### Content gaps

1. No comparison page, despite being the single most valuable comparison
   opportunity identified across all 9 silos.
2. No glossary, despite the highest terminology density on the site.
3. Pricing data inside `ai-token-calculator`'s client component needs the
   most frequent factual maintenance of any tool on the site — the
   `ResearchContext.facts` sourcing discipline in the content pipeline
   matters most here; this silo should be the first to actually exercise
   the `no-invented-facts` quality criterion once generation exists.

### Future scale estimate

10–15 tools — the smallest ceiling of the 4 reference silos by tool count,
but the highest strategic value per page given low incumbent competition.
Growth here should track the AI tooling market itself rather than a fixed
schedule; revisit this estimate whenever a new class of AI cost/capacity
question becomes common (e.g. agent/tool-call cost calculators, as agentic
workflows standardize pricing models).
