import { Glossary } from "../types";

export const contextWindow: Glossary = {
  type: "glossary",
  slug: "context-window",
  path: "/glossary/context-window",
  title: "Context Window",
  term: "Context Window",
  definition: "The context window is the maximum number of tokens a model can process in a single request — the system prompt, conversation history, retrieved documents, the current message, and the model's own output all draw from this same shared budget. Content beyond the limit is truncated or the request is rejected.",
  description: "What a context window is, what counts against it, and why exceeding it causes truncated or failed responses.",
  category: "ai",
  keywords: ["context window definition", "what does context window mean"],
  relatedTools: ["context-window-estimator"],
};
