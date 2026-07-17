import { ALL_BLOG_POSTS } from "@/lib/config";
import { ContentEntity, ContentType, Article } from "./types";
import { TOOLS_FULL } from "./tools";
import { TOOL_SLUG_CATEGORY } from "./tool-categories";
import { GLOSSARY_ENTRIES } from "./glossary";
import { COMPARISONS } from "./comparisons";
import { NEW_GUIDES } from "./guides";

/**
 * Adapts the existing `BlogPost` shape (src/lib/config.ts) into the shared
 * `Article` content type, so blog posts show up in the same registry as
 * tools without the 19 existing blog page.tsx files having to change.
 */
function adaptLegacyArticle(post: (typeof ALL_BLOG_POSTS)[number]): Article {
  const relatedSlug = post.relatedTool.path.split("/").pop() ?? "";
  return {
    type: "article",
    slug: post.slug,
    path: post.path,
    title: post.title,
    shortTitle: post.shortTitle,
    description: post.description,
    category: TOOL_SLUG_CATEGORY[relatedSlug] ?? "math",
    readTime: post.readTime,
    publishedAt: post.publishedAt,
    relatedTool: post.relatedTool,
  };
}

const ARTICLES: Article[] = [...ALL_BLOG_POSTS.map(adaptLegacyArticle), ...NEW_GUIDES];

/**
 * The unified content registry. Every content type (tools today; guides,
 * comparisons, glossary entries, etc. as they're built) is discoverable from
 * one place, so search, sitemap generation, RSS, and internal linking can
 * all operate on `ContentEntity[]` instead of reaching into per-type arrays.
 */
export function getAllContent(): ContentEntity[] {
  return [...TOOLS_FULL, ...ARTICLES, ...GLOSSARY_ENTRIES, ...COMPARISONS];
}

export function getContentByType<T extends ContentEntity["type"]>(type: T): Extract<ContentEntity, { type: T }>[] {
  return getAllContent().filter((c): c is Extract<ContentEntity, { type: T }> => c.type === type);
}

export function getContentBySlug(type: ContentType, slug: string): ContentEntity | undefined {
  return getAllContent().find((c) => c.type === type && c.slug === slug);
}

export function getContentByCategory(categoryId: string): ContentEntity[] {
  return getAllContent().filter((c) => c.category === categoryId);
}

// ---------------------------------------------------------------------------
// Search readiness (Step 6) — every content entity reduces to one shape a
// future search index (client-side fuse.js, Algolia, whatever) can consume
// without any of the content types changing.
// ---------------------------------------------------------------------------

export interface SearchDocument {
  id: string;
  type: ContentType;
  title: string;
  description: string;
  path: string;
  category: string;
  keywords: string[];
  aliases: string[];
  tags: string[];
}

function toSearchDocument(entity: ContentEntity): SearchDocument {
  return {
    id: `${entity.type}:${entity.slug}`,
    type: entity.type,
    title: entity.title,
    description: entity.description,
    path: entity.path,
    category: entity.category,
    keywords: entity.keywords ?? [],
    aliases: entity.aliases ?? [],
    tags: entity.tags ?? [],
  };
}

export function getSearchIndex(): SearchDocument[] {
  return getAllContent().map(toSearchDocument);
}
