# Publishing Workflow

Source: [`src/lib/content-pipeline/publishing-workflow.ts`](../src/lib/content-pipeline/publishing-workflow.ts)

## How this differs from the content pipeline

[`pipeline.ts`](./ai-content-pipeline.md) generates *one piece of content*.
`publishing-workflow.ts` is the higher-level process for shipping a *new
tool* — assigning it to a cluster, identifying what supporting content it
needs, and producing its metadata/schema/internal-links/sitemap entry. It
calls the content pipeline for the "generate supporting content" step, but
most of its own stages don't need generation at all.

## Stage-by-stage status

```
New Tool → assignCluster → identifySupportingContentGaps →
generateSupportingContent → generateMetadataForTool → generateSchemaForTool →
generateInternalLinksForTool → generateSitemapEntry → validateTool →
publishTool → queueForIndexing
```

| Stage | Status | Why |
|---|---|---|
| `assignCluster` | **real** | Looks up `getClusterForCategory()` — a lookup, not a decision that needs judgment |
| `identifySupportingContentGaps` | **real** | Reads a cluster's `planned` entries — see [cluster-system.md](./cluster-system.md) |
| `generateSupportingContent` | stub | Delegates to `pipeline.ts`'s `runPipeline()`, itself unimplemented past blueprint resolution |
| `generateMetadataForTool` | **real** | Calls `buildContentMetadata()` — Phase 1, stable |
| `generateSchemaForTool` | **real** | Calls `buildContentJsonLd()` — Phase 1, stable |
| `generateInternalLinksForTool` | **real** | Calls `getRelatedTools()`/`getRelatedArticles()` — Phase 1 + Phase 2 scorers |
| `generateSitemapEntry` | **real** | Pure data construction, same shape `app/sitemap.ts` already builds |
| `validateTool` | stub | No automated check yet for "does this Tool object have every required blueprint field populated" |
| `publishTool` | stub | Writing `src/lib/content/tools/{slug}.ts` + `app/tools/{slug}/page.tsx` + a barrel-file line, deliberately not automated (see below) |
| `queueForIndexing` | stub | No search-engine indexing API integrated |

**5 of 10 stages are real, working code today** — more than half.
Everything that's deterministic and already existed from Phase 1 (metadata,
schema, internal links, sitemap entries, cluster lookup) is wired for real;
only the stages that require either AI generation or judgment/file-writing
are stubs.

## Why `publishTool` stays a stub even though the file shape is simple

Phase 1's tool migration proved the "one data file + one thin page.tsx"
pattern is simple enough to template. It was left as a stub anyway because
automating repo file writes is a different risk class than everything else
in this phase — a bad `generateContent()` stub just throws; a bad
`publishTool()` implementation writes wrong files into a real codebase.
Automate this only after `validateTool` exists and has actually caught a
few bad `Tool` objects in practice.

## Extending this

Adding a real `assignCluster` fallback for a brand-new category (today it
throws if no cluster exists yet) means adding a `Cluster` entry first — see
[cluster-system.md](./cluster-system.md). Nothing in this file needs to
change.
