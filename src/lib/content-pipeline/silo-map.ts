import { SearchIntent } from "@/lib/content/types";

/**
 * The Phase 3 "silo map" model — one `PlannedPage` per URL in a fully
 * designed topical silo. This is planning data: nothing in the app reads
 * it, no route renders from it, and `status: "planned"` pages don't exist.
 * It exists so a silo can be designed completely (Phase 3's brief) before
 * any of it is built (Phase 4+).
 *
 * `pageType` is intentionally a superset of the core `ContentType` used
 * elsewhere in the app (types.ts). "faq" and "formula" don't have a
 * `ContentType`/route yet — seeing where those show up in a real, fully
 * designed silo is what tells us whether they need one. See
 * architecture/silo-blueprint.md and architecture/ai-silo-gap-analysis.md.
 */
export type PageType = "pillar" | "tool" | "guide" | "glossary" | "faq" | "comparison" | "formula";

export type LaunchTier = "launch" | "supporting" | "expansion";

export interface PlannedPage {
  url: string;
  pageType: PageType;
  title: string;
  status: "published" | "planned";
  searchIntent: SearchIntent;
  primaryKeyword: string;
  supportingKeywords: string[];
  /** url of the page one level up in the hierarchy, or null for the pillar itself. */
  parentPage: string | null;
  /** urls of pages one level down in the hierarchy. */
  childPages: string[];
  /** Lateral links — same-level or cross-branch pages this page links to, beyond the parent/child hierarchy. */
  internalLinks: string[];
  /** schema.org @type this page's JSON-LD would use, or a plain description where no clean schema.org type applies. */
  schemaType: string;
  launchTier: LaunchTier;
  /** 1 (low) – 5 (high). See architecture/ai-silo-prioritization.md for the scoring rationale per page. */
  businessValue: number;
  rankingLikelihood: number;
  topicalAuthorityContribution: number;
  /** urls of pages that should exist first — read by the implementation queue (Step 7). */
  dependsOn: string[];
}
