import { ContentType } from "@/lib/content/types";

/**
 * The reusable section sequence every piece of content is built from.
 * `component` points at the file that renders it today, or is `null` for
 * section types that don't have one yet (framework only — Phase 2 does not
 * build these components, just names the gap so Phase 3 doesn't have to
 * rediscover it).
 */
export type BlueprintSectionType =
  | "overview"
  | "how-to-use"
  | "examples"
  | "formula-explanation"
  | "faq"
  | "common-mistakes"
  | "related-tools"
  | "related-guides"
  | "glossary-terms"
  | "comparison-opportunities"
  | "schema"
  | "metadata";

export interface BlueprintSection {
  type: BlueprintSectionType;
  required: boolean;
  description: string;
  /** Where this renders today. `null` = no component exists yet. */
  component: string | null;
}

export interface ContentBlueprint {
  id: string;
  appliesTo: ContentType;
  sections: BlueprintSection[];
}

/**
 * The blueprint every tool page follows. Order matches the Phase 2 brief.
 * `ToolPageLayout` renders 9 of these 12 sections from `Tool` data (see the
 * `component` column) — `common-mistakes` got a real component in Phase 4
 * once the AI silo's tools had genuine, non-generic mistakes to document
 * (see architecture/ai-silo-blueprint.md). `examples`, `glossary-terms`,
 * and `comparison-opportunities` still have none. Where a tool needs one of
 * those 3 today, it goes in `extraContent` (see architecture/content-model.md)
 * rather than blocking on a new component — same pattern established in
 * Phase 1.
 */
export const TOOL_BLUEPRINT: ContentBlueprint = {
  id: "tool-blueprint-v1",
  appliesTo: "tool",
  sections: [
    { type: "overview", required: true, description: "What the tool computes and who it's for — one paragraph.", component: "src/components/tool-page/ToolIntro.tsx" },
    { type: "how-to-use", required: false, description: "Numbered steps for operating the calculator.", component: "src/components/tool-page/HowToUse.tsx" },
    { type: "examples", required: false, description: "One or more fully worked examples with real numbers, distinct from the formula's inline example.", component: null },
    { type: "formula-explanation", required: false, description: "The underlying formula(s), in plain notation, with a plugged-in example.", component: "src/components/tool-page/FormulaBlock.tsx" },
    { type: "faq", required: true, description: "Direct answers to the questions people actually search alongside this tool.", component: "src/components/tool-page/FAQSection.tsx" },
    { type: "common-mistakes", required: false, description: "Errors users predictably make with this calculation — not generic caveats.", component: "src/components/tool-page/CommonMistakes.tsx" },
    { type: "related-tools", required: true, description: "Other tools relevant to the same task or adjacent step.", component: "src/components/tool-page/RelatedContent.tsx" },
    { type: "related-guides", required: false, description: "Articles that go deeper than the tool page can.", component: "src/components/tool-page/RelatedContent.tsx" },
    { type: "glossary-terms", required: false, description: "Domain terms used on the page that deserve their own definition page.", component: null },
    { type: "comparison-opportunities", required: false, description: "Where this tool sits relative to alternatives worth a dedicated comparison page.", component: null },
    { type: "schema", required: true, description: "JSON-LD (SoftwareApplication/Article/etc + BreadcrumbList + FAQPage).", component: "src/lib/content/seo-service.ts" },
    { type: "metadata", required: true, description: "Title, description, canonical, OG, Twitter.", component: "src/lib/content/seo-service.ts" },
  ],
};

/**
 * Guide blueprint. Unlike TOOL_BLUEPRINT, this one describes an *existing,
 * working* pattern — `BlogArticleLayout` + `ALL_BLOG_POSTS` metadata already
 * does this for all 19 current blog posts (see architecture/content-model.md).
 * Written now because Phase 3's AI silo plan calls for 4 new guides, making
 * this the first real content gap for the "guide" type — per Phase 2's own
 * rule, blueprints get written when a real gap needs one, not speculatively.
 */
export const GUIDE_BLUEPRINT: ContentBlueprint = {
  id: "guide-blueprint-v1",
  appliesTo: "article",
  sections: [
    { type: "overview", required: true, description: "What question this guide answers and why it matters, 1-2 paragraphs.", component: "src/components/BlogArticleLayout.tsx" },
    { type: "examples", required: false, description: "Worked example(s) illustrating the concept.", component: "src/components/BlogArticleLayout.tsx" },
    { type: "faq", required: false, description: "A short FAQ block closing the article.", component: "src/components/BlogArticleLayout.tsx" },
    { type: "related-tools", required: true, description: "The tool this guide supports — every guide ties back to at least one live tool.", component: "src/components/BlogToolCTA.tsx" },
    { type: "related-guides", required: false, description: "Sibling guides in the same cluster.", component: "src/components/BlogArticleLayout.tsx" },
    { type: "schema", required: true, description: "Article + BreadcrumbList JSON-LD.", component: "src/lib/content/seo-service.ts" },
    { type: "metadata", required: true, description: "Title, description, canonical, OG, Twitter.", component: "src/lib/content/seo-service.ts" },
  ],
};

/**
 * Glossary blueprint. Net new — no glossary content or route exists yet
 * (see architecture/ai-silo-gap-analysis.md). Deliberately the thinnest
 * blueprint on the site: a glossary entry that needs more than a definition
 * and one tie-back sentence should probably be a guide instead.
 */
export const GLOSSARY_BLUEPRINT: ContentBlueprint = {
  id: "glossary-blueprint-v1",
  appliesTo: "glossary",
  sections: [
    { type: "overview", required: true, description: "The definition itself — 1-2 sentences, no padding.", component: null },
    { type: "related-tools", required: true, description: "The tool(s) where this term appears.", component: null },
    { type: "glossary-terms", required: false, description: "Related terms worth cross-linking.", component: null },
    { type: "schema", required: true, description: "DefinedTerm JSON-LD.", component: "src/lib/content/seo-service.ts" },
    { type: "metadata", required: true, description: "Title, description, canonical, OG, Twitter.", component: "src/lib/content/seo-service.ts" },
  ],
};

/**
 * Comparison blueprint. Net new. schema.org has no dedicated "comparison"
 * type — `Table`/`ItemList` is the closest fit; see
 * architecture/ai-silo-seo-validation.md for the tradeoff.
 */
export const COMPARISON_BLUEPRINT: ContentBlueprint = {
  id: "comparison-blueprint-v1",
  appliesTo: "comparison",
  sections: [
    { type: "overview", required: true, description: "What's being compared and for whom the answer differs.", component: null },
    { type: "formula-explanation", required: false, description: "A comparison table across the defined criteria, one row per criterion — see prompt-library's buildComparisonPagePrompt output shape.", component: null },
    { type: "faq", required: false, description: "Common follow-up questions the comparison itself doesn't resolve.", component: null },
    { type: "related-tools", required: true, description: "The tool(s) that let a reader act on the comparison.", component: null },
    { type: "schema", required: true, description: "Table/ItemList + BreadcrumbList JSON-LD.", component: "src/lib/content/seo-service.ts" },
    { type: "metadata", required: true, description: "Title, description, canonical, OG, Twitter.", component: "src/lib/content/seo-service.ts" },
  ],
};

/**
 * Every blueprint the pipeline knows about, keyed by the content type it
 * applies to. Add one entry per new content type as it's built out.
 * "formula" and "faq" pages (Phase 3's `PageType`, see silo-map.ts) don't
 * have their own blueprint — a formula page is a strict subset of
 * GUIDE_BLUEPRINT (overview + formula-explanation only) and a FAQ hub page
 * is GUIDE_BLUEPRINT with only the `faq` section populated. Neither
 * earned a 6th/7th blueprint on their own; see
 * architecture/ai-silo-gap-analysis.md.
 */
export const BLUEPRINTS: Record<string, ContentBlueprint> = {
  tool: TOOL_BLUEPRINT,
  article: GUIDE_BLUEPRINT,
  glossary: GLOSSARY_BLUEPRINT,
  comparison: COMPARISON_BLUEPRINT,
};

export function getBlueprint(id: string): ContentBlueprint | undefined {
  return BLUEPRINTS[id];
}
