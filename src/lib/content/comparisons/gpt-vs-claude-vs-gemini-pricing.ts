import { Comparison } from "../types";

/**
 * Pricing figures match MODELS in
 * app/tools/ai-token-calculator/AITokenCalculatorClient.tsx exactly — this
 * page and the live calculator must never disagree on the same numbers.
 * Update both together if either changes.
 */
export const gptVsClaudeVsGeminiPricing: Comparison = {
  type: "comparison",
  slug: "gpt-vs-claude-vs-gemini-pricing",
  path: "/comparisons/gpt-vs-claude-vs-gemini-pricing",
  title: "GPT vs. Claude vs. Gemini: API Pricing Compared",
  description: "Compare GPT-5.2, Claude 4.6, and Gemini 3.1 API pricing side by side — input cost, output cost, and which workloads each is cheapest for.",
  category: "ai",
  subjects: ["GPT-5.2 Standard", "Claude 4.6 Sonnet", "Gemini 3.1 Pro"],
  intro: "Input and output tokens are priced separately by every provider, and the gap between the two matters more than the headline rate — a model that looks expensive on input can still be the cheapest choice for an output-light workload. These are the current standard-tier rates for each provider's mainstream model, per million tokens.",
  rows: [
    {
      criterion: "Provider",
      values: { "GPT-5.2 Standard": "OpenAI", "Claude 4.6 Sonnet": "Anthropic", "Gemini 3.1 Pro": "Google" },
    },
    {
      criterion: "Input cost (per 1M tokens)",
      values: { "GPT-5.2 Standard": "$1.75", "Claude 4.6 Sonnet": "$3.00", "Gemini 3.1 Pro": "$2.00" },
    },
    {
      criterion: "Output cost (per 1M tokens)",
      values: { "GPT-5.2 Standard": "$14.00", "Claude 4.6 Sonnet": "$15.00", "Gemini 3.1 Pro": "$12.00" },
      note: "Output is always the larger share of the bill for most workloads — weight this row more than input cost when comparing.",
    },
    {
      criterion: "Output-to-input price ratio",
      values: { "GPT-5.2 Standard": "8.0x", "Claude 4.6 Sonnet": "5.0x", "Gemini 3.1 Pro": "6.0x" },
      note: "Lower is better for output-heavy workloads (long-form generation, code). Claude 4.6 Sonnet has the smallest output premium of the three.",
    },
  ],
  // No single winner across every dimension — see the row notes above for
  // which one wins on which axis. A forced overall verdict would misstate
  // what the data actually shows.
  faqs: [
    { q: "Which is cheapest for a typical chatbot workload?", a: "For a short-input, short-output workload, GPT-5.2 Standard has the lowest input cost and a competitive output cost, making it the cheapest of the three for high-volume, low-length requests." },
    { q: "Which is cheapest for long-form generation?", a: "Gemini 3.1 Pro has the lowest output cost per token ($12.00/1M), which matters most for output-heavy workloads like long-form content generation or code generation where output volume dominates the bill." },
    { q: "Does a lower output-to-input ratio always mean cheaper overall?", a: "No — it means the output premium is smaller relative to that model's own input price, not that the model is cheaper in absolute terms. Claude 4.6 Sonnet's ratio is lowest, but its absolute input and output prices are both higher than GPT-5.2 Standard's. Use the AI Token Calculator to compare exact costs for your actual prompt volume." },
  ],
  relatedTools: ["ai-token-calculator"],
};
