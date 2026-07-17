import { Comparison } from "../types";
import { gptVsClaudeVsGeminiPricing } from "./gpt-vs-claude-vs-gemini-pricing";
import { pineconeVsWeaviateVsQdrant } from "./pinecone-vs-weaviate-vs-qdrant";

export const COMPARISONS: Comparison[] = [gptVsClaudeVsGeminiPricing, pineconeVsWeaviateVsQdrant];

export function getComparisonBySlug(slug: string): Comparison | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
