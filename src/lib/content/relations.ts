import { AccentColor, BaseContent, Glossary, Tool } from "./types";
import { TOOLS_FULL, getToolBySlug } from "./tools";
import { TOOLS as LEGACY_TOOLS, ALL_BLOG_POSTS } from "@/lib/config";
import { GLOSSARY_ENTRIES } from "./glossary";
import { NEW_GUIDES } from "./guides";

/**
 * Reusable internal-linking engine. A page asks "what's related to me?" and
 * gets back cards to render — it never hardcodes a Link to another page.
 *
 * Resolution order for tools: explicit `relatedTools` slugs (manual curation)
 * > auto-discovery by weighted scoring. Slugs that haven't been migrated to
 * `TOOLS_FULL` yet still resolve, via the legacy `TOOLS` array in
 * `src/lib/config.ts`, so related-tool links keep working mid-migration.
 */
export interface LinkCard {
  name: string;
  path: string;
  description: string;
  accentColor?: AccentColor;
}

function toolToCard(tool: Tool): LinkCard {
  return {
    name: `${tool.hero.titleMain} ${tool.hero.titleHighlight}`.trim(),
    path: tool.path,
    description: tool.description,
    accentColor: tool.accentColor,
  };
}

function legacyToolToCard(slug: string): LinkCard | null {
  const legacy = LEGACY_TOOLS.find((t) => t.slug === slug);
  return legacy ? { name: legacy.name, path: legacy.path, description: legacy.description } : null;
}

export function resolveTool(slug: string): LinkCard | null {
  const full = getToolBySlug(slug);
  if (full) return toolToCard(full);
  return legacyToolToCard(slug);
}

// ---------------------------------------------------------------------------
// Scoring: a relatedness score is the sum of independent "scorers", each
// worth its own weight. Adding a new relatedness signal later (search
// intent, an embedding-similarity model, whatever) means adding one function
// to this array — nothing else in the engine changes.
// ---------------------------------------------------------------------------

type Scorer = (a: BaseContent, b: BaseContent) => number;

const sameCategory: Scorer = (a, b) => (a.category === b.category ? 2 : 0);

const sameSubcategory: Scorer = (a, b) => (a.subcategory && a.subcategory === b.subcategory ? 3 : 0);

const sharedKeywords: Scorer = (a, b) => {
  const aSet = new Set(a.keywords ?? []);
  return (b.keywords ?? []).filter((k) => aSet.has(k)).length;
};

const sharedTags: Scorer = (a, b) => {
  const aSet = new Set(a.tags ?? []);
  return (b.tags ?? []).filter((t) => aSet.has(t)).length * 1.5;
};

const sharedConcepts: Scorer = (a, b) => {
  const aSet = new Set(a.concepts ?? []);
  return (b.concepts ?? []).filter((c) => aSet.has(c)).length * 2;
};

const sameDifficulty: Scorer = (a, b) => (a.difficulty && a.difficulty === b.difficulty ? 0.5 : 0);

const sharedSearchIntent: Scorer = (a, b) => {
  const aSet = new Set(a.searchIntent ?? []);
  return (b.searchIntent ?? []).filter((i) => aSet.has(i)).length * 0.5;
};

const sharedFormulas: Scorer = (a, b) => {
  if (a.type !== "tool" || b.type !== "tool") return 0;
  const aIds = new Set((a as Tool).formulas?.map((f) => f.id).filter(Boolean) ?? []);
  return ((b as Tool).formulas?.filter((f) => f.id && aIds.has(f.id)).length ?? 0) * 2;
};

/** "Used together" — a workflow relationship, not similarity. Symmetric: either side listing the other counts. */
const complementaryMatch: Scorer = (a, b) => {
  const isComplementary = (a.complementaryTo ?? []).includes(b.slug) || (b.complementaryTo ?? []).includes(a.slug);
  return isComplementary ? 3 : 0;
};

/** Directional — surfaces B when B is a listed prerequisite for A, so "related content for A" includes what the reader should already know. */
const prerequisiteMatch: Scorer = (a, b) => ((a.prerequisites ?? []).includes(b.slug) ? 4 : 0);

const JOURNEY_ORDER: NonNullable<BaseContent["journeyStage"]>[] = ["awareness", "consideration", "action"];

/** Adjacent stages (e.g. "consideration" next to "action") score higher than the same stage or a distant one — the point is to surface the reader's *next* step, not more of the same. */
const journeyAdjacency: Scorer = (a, b) => {
  if (!a.journeyStage || !b.journeyStage) return 0;
  const distance = Math.abs(JOURNEY_ORDER.indexOf(a.journeyStage) - JOURNEY_ORDER.indexOf(b.journeyStage));
  return distance === 1 ? 1.5 : 0;
};

/**
 * Every relatedness signal the engine currently knows about. Not all
 * content has values for every field yet (e.g. `concepts`/`searchIntent`
 * are mostly unset today) — scorers for empty fields just contribute 0,
 * so this is safe to leave wired up ahead of the data being filled in.
 */
const SCORERS: Scorer[] = [
  sameCategory,
  sameSubcategory,
  sharedKeywords,
  sharedTags,
  sharedConcepts,
  complementaryMatch,
  prerequisiteMatch,
  journeyAdjacency,
  sameDifficulty,
  sharedSearchIntent,
  sharedFormulas,
];

function relationScore(a: BaseContent, b: BaseContent): number {
  return SCORERS.reduce((total, score) => total + score(a, b), 0);
}

export function getRelatedTools(tool: Tool, limit = 3): LinkCard[] {
  if (tool.relatedTools?.length) {
    return tool.relatedTools
      .map(resolveTool)
      .filter((c): c is LinkCard => c !== null)
      .slice(0, limit);
  }

  return TOOLS_FULL
    .filter((t) => t.slug !== tool.slug)
    .map((t) => ({ t, score: relationScore(tool, t) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => toolToCard(x.t));
}

export function getRelatedArticles(tool: Tool, limit = 3): LinkCard[] {
  if (tool.relatedArticles?.length) {
    return tool.relatedArticles
      .map((slug) => ALL_BLOG_POSTS.find((p) => p.slug === slug) ?? NEW_GUIDES.find((g) => g.slug === slug))
      .filter((p): p is NonNullable<typeof p> => !!p)
      .map((p) => ({ name: p.shortTitle, path: p.path, description: p.description }))
      .slice(0, limit);
  }

  const legacyMatches = ALL_BLOG_POSTS
    .filter((p) => p.relatedTool.path === tool.path)
    .map((p) => ({ name: p.shortTitle, path: p.path, description: p.description }));
  const newGuideMatches = NEW_GUIDES
    .filter((g) => g.relatedTool?.path === tool.path || (g.relatedTools ?? []).includes(tool.slug))
    .map((g) => ({ name: g.shortTitle, path: g.path, description: g.description }));

  return [...legacyMatches, ...newGuideMatches].slice(0, limit);
}

function glossaryToCard(entry: Glossary): LinkCard {
  return { name: entry.term, path: entry.path, description: entry.definition };
}

/** Generic — usable for any BaseContent, not just tools, e.g. a glossary entry's "related terms." */
export function getRelatedGlossaryEntries(entity: BaseContent, limit = 3): LinkCard[] {
  return GLOSSARY_ENTRIES
    .filter((g) => g.slug !== entity.slug)
    .map((g) => ({ g, score: relationScore(entity, g) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => glossaryToCard(x.g));
}
