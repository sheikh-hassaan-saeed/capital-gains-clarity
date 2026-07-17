/**
 * The structured form of architecture/content-quality-framework.md — a
 * `QualityCriterion` per rule, each with a `check` a real validator could
 * run. `validateContent()` in pipeline.ts is a stub, so nothing calls
 * `check` yet; the shape exists so implementing validation later means
 * filling in `check` functions, not designing the criteria from scratch.
 */

export type QualitySeverity = "blocking" | "warning";

export interface QualityCriterion {
  id: string;
  description: string;
  severity: QualitySeverity;
  /** What a validator would actually test. Not implemented — descriptive only until Phase 3. */
  check: string;
}

export const QUALITY_CRITERIA: QualityCriterion[] = [
  { id: "no-invented-facts", description: "Never invent statistics, figures, or data points not present in the supplied research context.", severity: "blocking", check: "Every numeric claim in generated text must trace to a ResearchContext.facts entry." },
  { id: "no-invented-formulas", description: "Never invent or alter a formula. Formulas come only from Tool/Cluster data.", severity: "blocking", check: "Any formula expression in generated text must exact-match a Formula.expression already in the content registry." },
  { id: "no-fabricated-references", description: "Never cite a source that wasn't supplied.", severity: "blocking", check: "Every citation/link in generated text must match a ResearchContext.facts[].source." },
  { id: "no-duplication", description: "Never repeat information already stated elsewhere on the same page, or substantially duplicate an existing published page.", severity: "blocking", check: "Diff generated sections against each other and against ResearchContext.existingContent for near-duplicate passages." },
  { id: "solves-real-problem", description: "The page must answer the specific question implied by its topic, not talk around it.", severity: "blocking", check: "Manual/LLM-judge review against the Topic.rationale." },
  { id: "no-filler", description: "No generic background paragraphs, no restating the question before answering it.", severity: "warning", check: "Flag generated openings matching known filler patterns (see QUALITY_DIRECTIVES in prompts.ts)." },
  { id: "concise-over-long", description: "Shorter accurate answer beats a longer one covering the same ground.", severity: "warning", check: "Flag sections exceeding a per-type length budget defined on the ContentBlueprint." },
  { id: "user-first", description: "Optimize for the reader's task first, search engines second.", severity: "warning", check: "Manual/LLM-judge review." },
  { id: "no-generic-ai-phrasing", description: "Avoid stock AI phrasing (\"in today's fast-paced world,\" \"unlock the power of,\" etc).", severity: "warning", check: "Pattern-match against a maintained denylist of stock phrases." },
  { id: "unique-value", description: "Every page must provide value the site's existing pages don't already provide — no thin rewrites of another page on the same site.", severity: "blocking", check: "Similarity score against every existing ContentEntity in the same cluster; block above a threshold." },
];

export function getCriterion(id: string): QualityCriterion | undefined {
  return QUALITY_CRITERIA.find((c) => c.id === id);
}

export function getBlockingCriteria(): QualityCriterion[] {
  return QUALITY_CRITERIA.filter((c) => c.severity === "blocking");
}
