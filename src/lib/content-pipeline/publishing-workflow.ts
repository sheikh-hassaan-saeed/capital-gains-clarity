import { CategoryId, Tool } from "@/lib/content/types";
import { Cluster, getClusterForCategory } from "@/lib/content/clusters";
import { buildContentJsonLd, buildContentMetadata } from "@/lib/content/seo-service";
import { getRelatedArticles, getRelatedTools } from "@/lib/content/relations";
import { PipelineStageNotImplementedError, PublishResult, Topic } from "./types";

/**
 * The higher-level workflow for shipping a *new tool*, as distinct from
 * pipeline.ts (which generates one piece of content). This is deliberately
 * thin: most of its stages just call systems that already exist and are
 * stable (metadata, schema, internal links) rather than reinventing them —
 * only the stages that require judgment or writing files are stubs. See
 * architecture/publishing-workflow.md for the full stage list and which of
 * these are real today vs. still framework.
 *
 * New Tool -> Assign Cluster -> Generate Supporting Content -> Metadata ->
 * Schema -> Internal Links -> Sitemap Entry -> Quality Validation ->
 * Publish -> Queue for Indexing
 */

export interface NewToolSubmission {
  slug: string;
  categoryId: CategoryId;
}

export interface ClusterAssignment {
  cluster: Cluster;
  isNewCluster: boolean;
}

/** Real implementation — cluster-per-category already exists, this is a lookup, not generation. Falls back to "needs a new cluster" for a category with none yet. */
export function assignCluster(submission: NewToolSubmission): ClusterAssignment {
  const cluster = getClusterForCategory(submission.categoryId);
  if (!cluster) {
    throw new Error(`No cluster exists for category "${submission.categoryId}" yet — this tool needs a new Cluster entry in src/lib/content/clusters.ts before it can be assigned.`);
  }
  return { cluster, isNewCluster: false };
}

/** Real implementation — reads the cluster's own `planned` entries as content gaps. Doesn't generate anything, just surfaces what's already known to be missing. */
export function identifySupportingContentGaps(cluster: Cluster): Topic[] {
  const gaps: Topic[] = [];
  const collections: { type: Topic["contentType"]; entries: Cluster["supportingGuides"] }[] = [
    { type: "article", entries: cluster.supportingGuides },
    { type: "glossary", entries: cluster.glossaryEntries },
    { type: "comparison", entries: cluster.comparisonPages },
    { type: "guide", entries: cluster.faqPages },
  ];
  for (const { type, entries } of collections) {
    for (const entry of entries) {
      if (entry.status === "planned") {
        gaps.push({
          slug: entry.slug,
          contentType: type,
          clusterId: cluster.id,
          workingTitle: entry.title,
          rationale: `Closes a known content gap in the "${cluster.title}" cluster (${cluster.parentTopic}).`,
        });
      }
    }
  }
  return gaps;
}

/** Stub — generating each gap's actual content means running pipeline.ts's runPipeline(), which is itself unimplemented past the blueprint-resolution stage. */
export function generateSupportingContent(_gaps: Topic[]): void {
  throw new PipelineStageNotImplementedError("generateSupportingContent");
}

/** Real implementation — delegates to the existing, stable SEO service from Phase 1. */
export function generateMetadataForTool(tool: Tool) {
  return buildContentMetadata(tool);
}

/** Real implementation — same. */
export function generateSchemaForTool(tool: Tool) {
  return buildContentJsonLd(tool);
}

/** Real implementation — same, using the Phase 2-expanded relationship engine. */
export function generateInternalLinksForTool(tool: Tool) {
  return { relatedTools: getRelatedTools(tool), relatedArticles: getRelatedArticles(tool) };
}

export interface SitemapEntryPlan {
  url: string;
  changeFrequency: "daily" | "weekly" | "monthly";
  priority: number;
}

/** Real implementation — same shape app/sitemap.ts already builds for every tool, just computed from one Tool instead of iterating the legacy TOOLS array. */
export function generateSitemapEntry(tool: Tool): SitemapEntryPlan {
  return { url: tool.path, changeFrequency: "weekly", priority: 0.9 };
}

/** Stub — tool-completeness validation (does every required blueprint section have data?) isn't built; today that's a manual review, same as Phase 1's tool migration was. */
export function validateTool(_tool: Tool): void {
  throw new PipelineStageNotImplementedError("validateTool");
}

/** Stub — actually publishing means writing a new file under src/lib/content/tools/ and app/tools/{slug}/page.tsx and adding one line to the TOOLS_FULL barrel. Deliberately not automated — see architecture/publishing-workflow.md for why file generation stays a stub even though the shape is simple. */
export function publishTool(_tool: Tool): PublishResult {
  throw new PipelineStageNotImplementedError("publishTool");
}

/** Stub — no search-engine indexing API is integrated. */
export function queueForIndexing(_result: PublishResult): void {
  throw new PipelineStageNotImplementedError("queueForIndexing");
}
