import { Article } from "../types";
import { howToReduceAiApiCosts } from "./how-to-reduce-ai-api-costs";
import { llmsTxtVsRobotsTxt } from "./llms-txt-vs-robots-txt";

/**
 * New guides at `/guides/[slug]` — distinct from the 19 legacy posts at
 * `/blog/[slug]` (see architecture/routing-flow.md). Metadata lives here;
 * prose lives in each guide's own `app/guides/{slug}/page.tsx`, same
 * division as the legacy blog (guide prose is bespoke content, not
 * templatable data — see the note in routing-flow.md on why `/guides/[slug]`
 * ended up as one static file per guide rather than a single dynamic route,
 * a deliberate deviation from the Phase 3 blueprint's assumption).
 */
export const NEW_GUIDES: Article[] = [howToReduceAiApiCosts, llmsTxtVsRobotsTxt];

export function getNewGuideBySlug(slug: string): Article | undefined {
  return NEW_GUIDES.find((g) => g.slug === slug);
}
