import { getClusterById } from "@/lib/content/clusters";
import { getBlueprint } from "./blueprint";
import {
  BuiltPrompt,
  GeneratedContent,
  IndexQueueEntry,
  InternalLinkPlan,
  PipelineStageNotImplementedError,
  PromptBuilderInput,
  PublishRequest,
  PublishResult,
  ResearchContext,
  SchemaPlan,
  SeoOptimizedContent,
  Topic,
  ValidationResult,
} from "./types";

/**
 * The content pipeline: Topic -> Blueprint -> PromptBuilder -> Research ->
 * Generator -> Validation -> SEO -> Internal Linking -> Schema -> Publish ->
 * Index Queue. Every stage below is a real, typed function signature with a
 * stub body — calling any of them throws `PipelineStageNotImplementedError`.
 * That's deliberate: Phase 2's brief is "implement the framework only, do
 * not integrate AI APIs." A stub that silently returned fake data would be
 * worse than one that fails loudly — nobody should be able to accidentally
 * "publish" placeholder content.
 *
 * To implement a stage later: replace its body, keep its signature. The
 * orchestrator (`runPipeline`) and every stage after it are already correct
 * against that signature.
 */

export function resolveBlueprint(topic: Topic) {
  const blueprint = getBlueprint(topic.contentType);
  if (!blueprint) {
    throw new Error(`No content blueprint registered for content type "${topic.contentType}"`);
  }
  return blueprint;
}

export function buildPrompts(_input: PromptBuilderInput): BuiltPrompt[] {
  throw new PipelineStageNotImplementedError("buildPrompts");
}

export function gatherResearchContext(_topic: Topic): ResearchContext {
  throw new PipelineStageNotImplementedError("gatherResearchContext");
}

export function generateContent(_prompts: BuiltPrompt[]): GeneratedContent {
  throw new PipelineStageNotImplementedError("generateContent");
}

export function validateContent(_content: GeneratedContent): ValidationResult {
  throw new PipelineStageNotImplementedError("validateContent");
}

export function optimizeSeo(_content: GeneratedContent): SeoOptimizedContent {
  throw new PipelineStageNotImplementedError("optimizeSeo");
}

export function planInternalLinks(_content: SeoOptimizedContent): InternalLinkPlan {
  throw new PipelineStageNotImplementedError("planInternalLinks");
}

export function generateSchema(_content: SeoOptimizedContent): SchemaPlan {
  throw new PipelineStageNotImplementedError("generateSchema");
}

export function publish(_request: PublishRequest): PublishResult {
  throw new PipelineStageNotImplementedError("publish");
}

export function queueForIndex(_result: PublishResult): IndexQueueEntry {
  throw new PipelineStageNotImplementedError("queueForIndex");
}

/**
 * Runs every stage in order. Not called anywhere in the app today — this
 * exists so the *shape* of end-to-end generation is settled and typechecked
 * before any stage has a real implementation. Calling it throws at the
 * first stub (`buildPrompts`).
 */
export async function runPipeline(topic: Topic): Promise<PublishResult> {
  const blueprint = resolveBlueprint(topic);
  const research = gatherResearchContext(topic);
  const prompts = buildPrompts({ topic, blueprint, research });
  const generated = generateContent(prompts);
  const validation = validateContent(generated);
  if (!validation.passed) {
    throw new Error(`Content for "${topic.slug}" failed quality validation: ${validation.violations.map((v) => v.message).join("; ")}`);
  }
  const seoOptimized = optimizeSeo(generated);
  planInternalLinks(seoOptimized);
  generateSchema(seoOptimized);
  const cluster = getClusterById(topic.clusterId);
  if (!cluster) throw new Error(`Topic "${topic.slug}" references unknown cluster "${topic.clusterId}"`);
  const result = publish({ content: seoOptimized, category: cluster.categoryId, path: `/${topic.contentType}/${topic.slug}` });
  queueForIndex(result);
  return result;
}
