import { Glossary } from "../types";

export const token: Glossary = {
  type: "glossary",
  slug: "token",
  path: "/glossary/token",
  title: "Token (LLM)",
  term: "Token",
  definition: "A token is the basic unit of text an LLM processes — roughly ¾ of a word for common English, though punctuation, numbers, and rare or technical words can each become their own token. Every API request is priced and limited by token count, not word or character count.",
  description: "What a token is in the context of LLM APIs, and why AI providers price and limit usage by token count instead of words or characters.",
  category: "ai",
  keywords: ["what is a token in ai", "llm token definition"],
  relatedTools: ["ai-token-calculator"],
};
