import { Tool } from "../types";

export const vectorDatabaseCostCalculator: Tool = {
  type: "tool",
  slug: "vector-database-cost-calculator",
  path: "/tools/vector-database-cost-calculator",
  title: "Vector Database Cost Calculator — Pinecone, Weaviate & Qdrant Pricing",
  description: "Estimate the monthly cost of storing and querying your vectors across Pinecone, Weaviate, and Qdrant. Compare storage and query costs by vector count and dimension.",
  category: "ai",
  subcategory: "AI API Pricing",
  accentColor: "indigo",
  keywords: ["vector database cost calculator", "pinecone pricing calculator", "vector db cost estimator"],
  concepts: ["embeddings", "vector-database", "retrieval-augmented-generation"],
  tags: ["ai", "cost-estimation", "developer-tool"],
  journeyStage: "action",
  complementaryTo: ["embedding-cost-calculator"],
  prerequisites: ["embedding-cost-calculator"],
  hero: {
    badge: "AI API Pricing",
    titleMain: "Vector Database Cost",
    titleHighlight: "Calculator",
    subtitle: "Estimate the monthly cost of storing and querying your vectors across Pinecone, Weaviate, and Qdrant.",
  },
  intro:
    "Once your documents are embedded, the resulting vectors have to live somewhere queryable — a vector database. Unlike embedding, which is a one-time cost, vector database costs are ongoing: providers typically charge for storage based on how many vectors you store and how many dimensions each one has, plus a separate rate for queries against the index. This calculator estimates your monthly bill across the major managed vector database providers from your vector count, embedding dimension, and expected query volume.",
  howToUse: [
    { step: "1. Enter your vector count", detail: "One vector per embedded document or chunk in your index." },
    { step: "2. Enter your embedding dimension", detail: "Set by whichever embedding model produced your vectors — check its documentation if you're unsure." },
    { step: "3. Enter expected monthly queries", detail: "How many searches against the index you expect per month." },
    { step: "4. Compare the cheapest option", detail: "The table ranks every provider by total estimated monthly cost for your exact numbers." },
  ],
  formulas: [
    { label: "How It Works", expression: "(vectors / 1M × storage_rate × dimension_multiplier) + (queries / 1M × query_rate)", example: "1M vectors at 768 dimensions with 100K monthly queries on a provider charging $8.00/1M vectors storage and $0.40/1M queries: (1 × $8.00 × 1.0) + (0.1 × $0.40) = $8.04/month." },
  ],
  commonMistakes: [
    { mistake: "Forgetting that dimension count directly drives storage cost", detail: "A 1536-dimension vector takes roughly twice the storage of a 768-dimension vector for the same document count. Switching to a higher-dimension embedding model to squeeze out marginally better retrieval quality can meaningfully increase your ongoing storage bill." },
    { mistake: "Not accounting for re-indexing cost when switching embedding models", detail: "Every vector in your database has to be regenerated and re-stored if you switch embedding models, since vectors from different models aren't compatible — budget for a full storage-cost cycle, not just the marginal cost of new documents." },
    { mistake: "Ignoring query cost when comparing providers", detail: "A provider with the cheapest storage rate isn't automatically the cheapest overall if your application is query-heavy rather than storage-heavy. Compare total monthly cost for your actual usage pattern, not storage rate alone." },
  ],
  faqs: [
    { q: "Is vector database cost a one-time or recurring expense?", a: "Recurring. Unlike embedding (a one-time cost per document), storing vectors in a managed vector database is billed monthly for as long as the vectors remain stored and queryable." },
    { q: "Why does the number of dimensions affect cost?", a: "Each dimension is a floating-point number in the vector. More dimensions means a physically larger vector to store, which is why storage cost scales with dimension count for the same number of vectors — a 1536-dimension index costs roughly double a 768-dimension index at the same vector count." },
    { q: "Is self-hosting always cheaper than a managed vector database?", a: "Not necessarily. Self-hosting (for example with pgvector on your own Postgres instance) removes per-vector and per-query fees, but shifts the cost to your own infrastructure, plus the engineering time to operate and scale it. At small to moderate scale, a managed provider's usage-based pricing is often cheaper than running dedicated infrastructure." },
    { q: "Do all providers price storage and queries the same way?", a: "No. The rates modeled here follow the common storage-plus-query shape most providers use, but exact pricing structures, minimum commitments, and included free tiers vary by provider — treat this as a comparative estimate, not a quote." },
  ],
  relatedTools: ["embedding-cost-calculator", "ai-token-calculator"],
};
