import { Tool } from "../types";

export const contextWindowEstimator: Tool = {
  type: "tool",
  slug: "context-window-estimator",
  path: "/tools/context-window-estimator",
  title: "Context Window Estimator — Prompt Payload & Capacity Calculator",
  description: "Estimate your prompt payload size by segment — system prompt, chat history, RAG chunks, and output reservation. Detect context overflow before it hits production.",
  category: "ai",
  subcategory: "Context Management",
  accentColor: "violet",
  keywords: ["context window calculator", "llm context limit", "prompt token budget"],
  concepts: ["context-window", "tokenization"],
  tags: ["ai", "cost-estimation", "developer-tool"],
  journeyStage: "action",
  complementaryTo: ["ai-token-calculator"],
  prerequisites: ["ai-token-calculator"],
  hero: {
    badge: "Context Management",
    titleMain: "Context Window",
    titleHighlight: "Estimator",
    subtitle: "Break down your prompt payload by segment and detect context overflow before it reaches production.",
  },
  // No plain intro paragraph — this slot is a colored "Quick Answer" callout
  // box, kept as JSX in page.tsx's `children` (before the calculator).
  intro: "",
  // No "How to Use" steps section exists on the original page.
  howToUse: [],
  // No block cleanly matches the Formula shape — "How Context Windows Work"
  // is a paragraph + 4-card grid, and "Real-World Use Cases" is a table.
  // Both kept as verbatim JSX in extraContent; `formulas` is omitted.
  faqs: [
    { q: "What is a context window in AI models?", a: "A context window is the maximum number of tokens an AI model can process in a single request. It includes everything: system prompts, conversation history, retrieved documents, the current user message, and the model's output. Exceeding this limit causes the model to truncate or reject the request." },
    { q: "How do I calculate how many tokens my prompt uses?", a: "A reliable approximation is 1 word ≈ 1.35 tokens and 1 character ≈ 0.25 tokens. This estimator uses the word-based ratio. For production precision, use the tokenizer library specific to your model (tiktoken for OpenAI, the Anthropic tokenizer for Claude)." },
    { q: "What happens when a prompt exceeds the context window?", a: "The API returns a context length exceeded error and the request fails. In chat applications, the oldest messages are often silently truncated, causing the model to lose earlier conversation context and produce incoherent or incorrect responses." },
    { q: "How much context should I reserve for output?", a: "A common rule is to reserve at least 10–20% of the context window for output. For a 128k token model, that's 12,800–25,600 tokens. If your task requires long structured outputs (reports, code files), reserve more aggressively — 30–40%." },
  ],
  commonMistakes: [
    { mistake: "Filling the whole window with input and leaving no output room", detail: "If input tokens consume 95% of the context window, the model has too little space left to generate a full response and truncates mid-answer. Always reserve headroom for output before maximizing input." },
    { mistake: "Treating a bigger context window as free performance", detail: "Longer contexts cost more and add latency, and information placed in the middle of a very long context can be retrieved less reliably than information near the start or end — even though it's technically within the limit." },
    { mistake: "Forgetting the system prompt counts against the budget", detail: "System instructions and prior conversation turns consume the same token budget as the current message. A large system prompt paired with a smaller-context-window model can leave surprisingly little room for everything else." },
  ],
  relatedTools: ["ai-token-calculator", "saas-calculator", "burn-rate-simulator"],
};
