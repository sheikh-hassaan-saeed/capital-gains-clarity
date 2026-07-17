import { Glossary } from "../types";

export const vectorDatabase: Glossary = {
  type: "glossary",
  slug: "vector-database",
  path: "/glossary/vector-database",
  title: "Vector Database",
  term: "Vector Database",
  definition: "A vector database is a database purpose-built for storing embeddings and searching them by similarity rather than exact match — given a query vector, it returns the stored vectors closest to it in meaning. This is what makes semantic search and RAG retrieval fast at scale, where comparing a query against millions of vectors one by one would be too slow.",
  description: "What a vector database is, how it differs from a regular database, and why it's the backbone of RAG retrieval at scale.",
  category: "ai",
  keywords: ["what is a vector database", "vector database definition"],
  relatedTools: ["vector-database-cost-calculator"],
};
