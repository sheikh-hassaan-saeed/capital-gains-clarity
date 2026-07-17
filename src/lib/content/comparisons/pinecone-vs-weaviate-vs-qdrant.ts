import { Comparison } from "../types";

/**
 * Pricing figures match VECTOR_DB_PROVIDERS in
 * app/tools/vector-database-cost-calculator/VectorDatabaseCostCalculatorClient.tsx
 * exactly — update both together if either changes. Same convention note
 * as gpt-vs-claude-vs-gemini-pricing.ts.
 */
export const pineconeVsWeaviateVsQdrant: Comparison = {
  type: "comparison",
  slug: "pinecone-vs-weaviate-vs-qdrant",
  path: "/comparisons/pinecone-vs-weaviate-vs-qdrant",
  title: "Pinecone vs. Weaviate vs. Qdrant: Vector Database Pricing Compared",
  description: "Compare Pinecone, Weaviate, and Qdrant storage and query pricing side by side, at the same vector count and dimension, to see which is cheapest for your workload.",
  category: "ai",
  subjects: ["Pinecone Serverless", "Weaviate Cloud", "Qdrant Cloud"],
  intro: "All three price on the same two axes — storage (per million vectors, scaling with dimension count) and queries (per million reads) — but at different rates. The cheapest option depends on whether your workload is storage-heavy (many vectors, low query volume) or query-heavy (fewer vectors, high query volume).",
  rows: [
    {
      criterion: "Storage rate (per 1M vectors, 768-dim)",
      values: { "Pinecone Serverless": "$8.00", "Weaviate Cloud": "$6.50", "Qdrant Cloud": "$5.00" },
    },
    {
      criterion: "Query rate (per 1M queries)",
      values: { "Pinecone Serverless": "$0.40", "Weaviate Cloud": "$0.35", "Qdrant Cloud": "$0.30" },
      note: "Qdrant Cloud has both the lowest storage rate and the lowest query rate of the three.",
    },
    {
      criterion: "Best for",
      values: { "Pinecone Serverless": "Teams prioritizing managed simplicity over lowest cost", "Weaviate Cloud": "A middle ground between Pinecone's simplicity and Qdrant's price", "Qdrant Cloud": "Cost-sensitive workloads at any storage-to-query ratio" },
    },
  ],
  faqs: [
    { q: "Which is cheapest for a storage-heavy workload?", a: "Qdrant Cloud has the lowest storage rate of the three ($5.00 per million vectors at 768 dimensions), making it the cheapest option for indexes with a large vector count relative to query volume." },
    { q: "Which is cheapest for a query-heavy workload?", a: "Qdrant Cloud again — it has the lowest rate on both axes in this comparison, not just storage. Use the Vector Database Cost Calculator with your actual vector count and query volume to confirm the gap for your specific numbers." },
    { q: "Does a lower price mean lower quality or reliability?", a: "Not inherently — these are pricing comparisons, not quality comparisons. Retrieval accuracy, latency, and operational reliability depend on your specific configuration and workload, and should be evaluated separately from cost." },
  ],
  relatedTools: ["vector-database-cost-calculator"],
};
