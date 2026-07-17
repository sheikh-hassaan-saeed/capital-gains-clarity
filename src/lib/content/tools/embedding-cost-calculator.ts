import { Tool } from "../types";

export const embeddingCostCalculator: Tool = {
  type: "tool",
  slug: "embedding-cost-calculator",
  path: "/tools/embedding-cost-calculator",
  title: "Embedding Cost Calculator — RAG & Vector Search Pricing",
  description: "Calculate the cost of embedding your documents for RAG or semantic search. Compare rates across OpenAI, Google, Cohere, and DeepSeek embedding models.",
  category: "ai",
  subcategory: "AI API Pricing",
  accentColor: "indigo",
  keywords: ["embedding cost calculator", "openai embedding pricing calculator", "vector embedding cost estimator"],
  concepts: ["tokenization", "embeddings", "retrieval-augmented-generation"],
  tags: ["ai", "cost-estimation", "developer-tool"],
  journeyStage: "action",
  complementaryTo: ["vector-database-cost-calculator"],
  prerequisites: ["ai-token-calculator"],
  hero: {
    badge: "AI API Pricing",
    titleMain: "Embedding Cost",
    titleHighlight: "Calculator",
    subtitle: "Calculate the cost of embedding your documents for RAG or semantic search, and compare rates across providers.",
  },
  intro:
    "Every document you embed for a RAG pipeline or semantic search index gets converted into a vector by an embedding model, and that conversion is billed per token just like a chat completion — except embeddings have no separate output cost, since the model produces a fixed-size vector rather than generated text. This calculator estimates the total cost of embedding a document set given your document count and average length, and compares that cost across the major embedding providers so you can see which is cheapest before committing to one at scale.",
  howToUse: [
    { step: "1. Enter your document count", detail: "The total number of documents, chunks, or passages you plan to embed." },
    { step: "2. Enter average tokens per document", detail: "Use a real average from your dataset if you have one; typical passages run 100–800 tokens." },
    { step: "3. Choose an embedding model", detail: "Select a provider to see its total cost, or scan the comparison table below for the cheapest option." },
    { step: "4. Read your total cost and per-1,000-document rate", detail: "Use the per-1,000-document figure to estimate cost at a different scale without re-entering numbers." },
  ],
  formulas: [
    { label: "How It Works", expression: "(document_count × avg_tokens_per_doc / 1M) × rate_per_million", example: "10,000 documents at 500 tokens each is 5M tokens. At $0.02/1M tokens, that's a $0.10 total embedding cost — a one-time cost per document, not a recurring one, unless the underlying documents change." },
  ],
  commonMistakes: [
    { mistake: "Re-embedding unchanged documents on every run", detail: "Embedding is billed per token every time it runs. Cache embeddings for documents that haven't changed instead of regenerating them on every indexing job — most vector databases are built around exactly this assumption." },
    { mistake: "Ignoring chunking overhead", detail: "Splitting one long document into many small chunks increases total token count slightly (due to per-chunk overhead) and significantly increases the number of vectors stored, which affects vector database cost more than embedding cost — see the Vector Database Cost Calculator." },
    { mistake: "Assuming the most expensive embedding model is always most accurate for retrieval", detail: "Embedding quality for retrieval doesn't scale with price as directly as generation quality does. Benchmark retrieval accuracy on your own data before assuming the priciest option is worth the cost." },
  ],
  faqs: [
    { q: "Why don't embedding models charge separately for input and output?", a: "An embedding model doesn't generate text — it converts input text into a fixed-size numerical vector. There's no output token stream to bill separately, so embedding pricing is a single per-token rate applied to the input only." },
    { q: "Is embedding a one-time cost or a recurring one?", a: "Embedding a document costs once, at the time you embed it. It becomes a recurring cost only if you re-embed the same content repeatedly (for example, re-indexing your entire dataset on every deploy instead of only embedding new or changed documents)." },
    { q: "Do I need to re-embed my documents if I switch embedding models?", a: "Yes. Vectors from different embedding models are not compatible with each other — switching models means re-embedding your entire document set and rebuilding your vector index from scratch." },
    { q: "How does chunk size affect embedding cost?", a: "Smaller chunks mean more chunks for the same total text, and each chunk carries a small fixed overhead in addition to its content tokens. Very small chunking strategies can noticeably increase total token count compared to fewer, larger chunks covering the same source text." },
  ],
  relatedTools: ["ai-token-calculator", "vector-database-cost-calculator"],
};
