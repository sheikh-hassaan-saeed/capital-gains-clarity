import { Glossary } from "../types";

export const systemPrompt: Glossary = {
  type: "glossary",
  slug: "system-prompt",
  path: "/glossary/system-prompt",
  title: "System Prompt",
  term: "System Prompt",
  definition: "A system prompt is a set of instructions sent with every request that defines how a model should behave — its role, tone, constraints, and output format — separate from the user's actual message. It counts against the same token budget as everything else in the request, so a longer system prompt leaves less room for conversation and output.",
  description: "What a system prompt is, how it differs from a user message, and why it counts against the same token budget as the rest of the request.",
  category: "ai",
  keywords: ["what is a system prompt", "system prompt definition"],
  relatedTools: ["ai-token-calculator"],
};
