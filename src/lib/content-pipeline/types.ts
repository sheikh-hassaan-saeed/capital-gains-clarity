import { CategoryId, ContentEntity, ContentType } from "@/lib/content/types";
import { BlueprintSectionType, ContentBlueprint } from "./blueprint";

/**
 * Shared types for the AI content pipeline. This file has no implementation
 * logic — it's the contract every stage in pipeline.ts is typed against, so
 * a real generator/validator/publisher can be dropped in later without
 * touching the orchestration or any calling code. See
 * architecture/ai-content-pipeline.md.
 */

/** A single piece of content someone (or something) wants written. */
export interface Topic {
  slug: string;
  contentType: ContentType;
  clusterId: string;
  workingTitle: string;
  /** Why this topic — the content gap it closes. Traceable back to a Cluster's `supportingGuides`/etc `planned` entries. */
  rationale: string;
}

/** Grounding material the generator must work from — never invent beyond this. */
export interface ResearchContext {
  /** Verified facts/figures, each with a source. No fact without a source belongs here. */
  facts: { claim: string; source: string }[];
  /** Existing site content this new piece must stay consistent with and not duplicate. */
  existingContent: ContentEntity[];
  /** Formula ids / concept tags this content should reference (from the owning Cluster). */
  relatedFormulas: string[];
  relatedConcepts: string[];
}

export interface PromptBuilderInput {
  topic: Topic;
  blueprint: ContentBlueprint;
  research: ResearchContext;
}

/** One built prompt per blueprint section, ready to hand to a generator. */
export interface BuiltPrompt {
  section: BlueprintSectionType;
  prompt: string;
}

/** Raw generator output, one entry per section, pre-validation. */
export interface GeneratedSection {
  section: BlueprintSectionType;
  content: string;
}

export interface GeneratedContent {
  topic: Topic;
  sections: GeneratedSection[];
}

export interface QualityViolation {
  criterionId: string;
  section: BlueprintSectionType | null;
  message: string;
}

export interface ValidationResult {
  passed: boolean;
  violations: QualityViolation[];
}

export interface SeoOptimizedContent extends GeneratedContent {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
}

export interface InternalLinkPlan {
  relatedTools: string[];
  relatedArticles: string[];
  /** New backlinks this content should add to *existing* pages, keyed by target slug. Reciprocal linking is part of what makes a cluster an authority hub, not just a set of isolated pages. */
  backlinkTargets: string[];
}

export interface SchemaPlan {
  jsonLd: object[];
}

export interface PublishRequest {
  content: SeoOptimizedContent;
  category: CategoryId;
  path: string;
}

export interface PublishResult {
  published: boolean;
  path: string;
  publishedAt: string;
}

export interface IndexQueueEntry {
  path: string;
  queuedAt: string;
}

/** Thrown by every stub stage in pipeline.ts. Framework only — Phase 2 does not implement generation. */
export class PipelineStageNotImplementedError extends Error {
  constructor(stageName: string) {
    super(`Pipeline stage "${stageName}" is not implemented (Phase 2 built the framework only — see architecture/ai-content-pipeline.md).`);
    this.name = "PipelineStageNotImplementedError";
  }
}
