/**
 * Prompt template library. These are plain string builders — nothing here
 * calls an AI API. `generateContent()` in pipeline.ts is where a real
 * generator would eventually consume a `BuiltPrompt`; until then these
 * templates are only ever read by a human deciding what Phase 3 should send
 * a model, or exercised by pipeline.ts's stub (which throws before using
 * them for real).
 *
 * Every template composes `QUALITY_DIRECTIVES` — the constraints every
 * generation request carries regardless of section type — with a
 * section-specific instruction and the caller's research/topic data. Facts
 * are always passed in, never invented by the template.
 */

/** Shared across every prompt. Mirrors the standards in architecture/content-quality-framework.md — keep the two in sync. */
export const QUALITY_DIRECTIVES = `
Rules:
- Use only the facts and figures provided below. Do not invent statistics, formulas, or citations.
- If a claim needs a source and none was provided, omit the claim rather than inventing one.
- Solve a real user problem — do not pad with generic background.
- Never repeat information already stated elsewhere in the same page.
- Prefer the shortest accurate explanation over a longer one.
- Write for a person trying to get an answer, not for a search engine.
- Avoid generic AI phrasing ("in today's fast-paced world," "it's important to note," "unlock the power of").
- State the answer or result before explaining the reasoning behind it.
`.trim();

interface Fact {
  claim: string;
  source: string;
}

function factsBlock(facts: Fact[]): string {
  if (facts.length === 0) return "No verified facts were provided — do not generate content that requires any.";
  return facts.map((f) => `- ${f.claim} (source: ${f.source})`).join("\n");
}

// ---------------------------------------------------------------------------
// Tool Overview
// ---------------------------------------------------------------------------

export function buildToolOverviewPrompt(input: { toolName: string; whatItComputes: string; audience: string; facts: Fact[] }): string {
  return `${QUALITY_DIRECTIVES}

Task: Write a one-paragraph overview for the "${input.toolName}" tool page.
It computes: ${input.whatItComputes}
Primary audience: ${input.audience}

Known facts (use only these, cite none you weren't given):
${factsBlock(input.facts)}

Output: a single paragraph. State what the tool does and who it's for in the first sentence. No heading, no bullet points.`;
}

// ---------------------------------------------------------------------------
// How-To Guide
// ---------------------------------------------------------------------------

export function buildHowToGuidePrompt(input: { toolName: string; steps: number; facts: Fact[] }): string {
  return `${QUALITY_DIRECTIVES}

Task: Write ${input.steps} numbered steps for using "${input.toolName}".
Each step: a short imperative title (max 8 words) and one sentence of detail. No step should restate what a previous step already said.

Known facts:
${factsBlock(input.facts)}

Output format: a JSON array of {"step": string, "detail": string}.`;
}

// ---------------------------------------------------------------------------
// Formula Explanation
// ---------------------------------------------------------------------------

export function buildFormulaExplanationPrompt(input: { formulaLabel: string; expression: string; variables: { name: string; meaning: string }[] }): string {
  return `${QUALITY_DIRECTIVES}

Task: Explain the formula "${input.formulaLabel}": ${input.expression}
Variables: ${input.variables.map((v) => `${v.name} = ${v.meaning}`).join(", ")}

Output: one worked example using realistic numbers, showing the substitution and the result. Do not explain what a formula is in general — assume the reader already knows to plug numbers in. State the result, then the substitution that produced it.`;
}

// ---------------------------------------------------------------------------
// FAQ Generation
// ---------------------------------------------------------------------------

export function buildFaqPrompt(input: { topicName: string; knownQuestions: string[]; facts: Fact[]; count: number }): string {
  return `${QUALITY_DIRECTIVES}

Task: Write ${input.count} FAQ entries for "${input.topicName}".
Base them on these real search questions where possible, and only add a new question if it's genuinely distinct from all of these:
${input.knownQuestions.map((q) => `- ${q}`).join("\n")}

Known facts:
${factsBlock(input.facts)}

Output: a JSON array of {"q": string, "a": string}. Each answer 2-4 sentences, direct answer first.`;
}

// ---------------------------------------------------------------------------
// Worked Examples
// ---------------------------------------------------------------------------

export function buildWorkedExamplePrompt(input: { toolName: string; scenario: string; facts: Fact[] }): string {
  return `${QUALITY_DIRECTIVES}

Task: Write one fully worked example for "${input.toolName}" using this scenario: ${input.scenario}

Known facts:
${factsBlock(input.facts)}

Output: realistic input values, the calculation shown step by step, and the final result stated plainly. No narrative framing ("Let's imagine...") — start with the inputs.`;
}

// ---------------------------------------------------------------------------
// Comparison Pages
// ---------------------------------------------------------------------------

export function buildComparisonPagePrompt(input: { subjectA: string; subjectB: string; comparisonCriteria: string[]; facts: Fact[] }): string {
  return `${QUALITY_DIRECTIVES}

Task: Compare "${input.subjectA}" and "${input.subjectB}" across: ${input.comparisonCriteria.join(", ")}.

Known facts:
${factsBlock(input.facts)}

Output: a JSON array, one entry per criterion, {"criterion": string, "a": string, "b": string, "verdict": string}. "verdict" states which is better for that criterion and why, in one sentence, or "depends" with the deciding factor if there's no universal answer. Do not declare an overall winner unless every criterion agrees.`;
}

// ---------------------------------------------------------------------------
// Glossary Entries
// ---------------------------------------------------------------------------

export function buildGlossaryEntryPrompt(input: { term: string; usedInTools: string[]; facts: Fact[] }): string {
  return `${QUALITY_DIRECTIVES}

Task: Define "${input.term}" for someone who just encountered it on: ${input.usedInTools.join(", ")}.

Known facts:
${factsBlock(input.facts)}

Output: a definition in 1-2 sentences, followed by one sentence on why it matters for the tools listed above. No etymology, no "in general terms" framing.`;
}

// ---------------------------------------------------------------------------
// Meta Title / Description / OpenGraph
// ---------------------------------------------------------------------------

export function buildMetaTitlePrompt(input: { pageTopic: string; primaryKeyword: string }): string {
  return `${QUALITY_DIRECTIVES}

Task: Write a page <title> for content about "${input.pageTopic}".
Primary keyword to include naturally: "${input.primaryKeyword}"
Constraints: 50-60 characters. Do not append a site name — that's added automatically. No clickbait, no ALL CAPS words.

Output: the title string only.`;
}

export function buildMetaDescriptionPrompt(input: { pageTopic: string; primaryKeyword: string; uniqueValue: string }): string {
  return `${QUALITY_DIRECTIVES}

Task: Write a meta description for content about "${input.pageTopic}".
Primary keyword to include naturally: "${input.primaryKeyword}"
What makes this page worth clicking over a competitor's: ${input.uniqueValue}
Constraints: 140-160 characters. State what the reader gets, not what the topic "is."

Output: the description string only.`;
}

export function buildOpenGraphDescriptionPrompt(input: { pageTopic: string; uniqueValue: string }): string {
  return `${QUALITY_DIRECTIVES}

Task: Write an OpenGraph description for a social share card about "${input.pageTopic}".
What makes this worth sharing: ${input.uniqueValue}
Constraints: under 110 characters, written for someone scrolling a feed, not a search results page.

Output: the description string only.`;
}

// ---------------------------------------------------------------------------
// Schema Generation
// ---------------------------------------------------------------------------

export function buildSchemaGenerationPrompt(input: { contentType: string; title: string; description: string; facts: Fact[] }): string {
  return `${QUALITY_DIRECTIVES}

Task: Propose the schema.org @type and required properties for a "${input.contentType}" page titled "${input.title}".
Description: ${input.description}

Known facts:
${factsBlock(input.facts)}

Output: valid JSON-LD. Only include properties you can populate from the title, description, or known facts above — omit any property you'd otherwise have to guess at.`;
}
