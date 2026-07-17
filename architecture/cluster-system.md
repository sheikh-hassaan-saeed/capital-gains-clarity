# Cluster System

Source: [`src/lib/content/clusters.ts`](../src/lib/content/clusters.ts)

## What a cluster is

A `Cluster` is one content-strategy unit: a parent topic, its child topics,
the tools that live there today, and every supporting content type
(guides, glossary entries, comparisons, FAQ pages) that does or should
exist around them. It's the bridge between the *taxonomy* (silos/categories,
which classify) and the *content pipeline* (Phase 2's generation framework,
which needs to know what's missing before it can be asked to fill a gap).

```ts
interface Cluster {
  id: string;
  siloId: SiloId;
  categoryId: CategoryId;
  title: string;
  parentTopic: string;
  childTopics: string[];
  tools: string[];              // slugs into TOOLS_FULL
  supportingGuides: SupportingContentRef[];
  glossaryEntries: SupportingContentRef[];
  comparisonPages: SupportingContentRef[];
  faqPages: SupportingContentRef[];
  relatedFormulas: string[];    // Formula.id values shared across the cluster
  relatedConcepts: string[];
}
```

`SupportingContentRef` has a `status: "published" | "planned"`.
**"planned" entries are the actual content backlog** — every gap identified
in [reference-silos.md](./reference-silos.md) is (or should become) a
`planned` entry somewhere in `CLUSTERS`. Nothing links to a planned entry;
`getClusterCoverage()` just counts them for the roadmap.

## One cluster per category today, not a hard rule

10 categories, 10 clusters, 1:1 — the natural grouping at 22 tools. The
schema supports more than one cluster per category on purpose:
[reference-silos.md](./reference-silos.md) recommends splitting the
`business` category into narrower clusters once Finance passes ~20 tools.
When that happens: add a new `Cluster` with the same `categoryId`, split
`tools`/`supportingGuides`/etc between the two — no type change required.

## How the publishing workflow uses this

`identifySupportingContentGaps(cluster)` in
[`publishing-workflow.ts`](../src/lib/content-pipeline/publishing-workflow.ts)
is a **real, working function** (not a stub) — it reads a cluster's
`planned` entries and turns them into `Topic` objects the content pipeline
could act on. This is the one place Phase 2's "framework only" boundary is
crossed deliberately: reading already-known gaps isn't generation, so there
was no reason to stub it.
