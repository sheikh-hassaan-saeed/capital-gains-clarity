import { Tool } from "../types";

export const aiTokenCalculator: Tool = {
  type: "tool",
  slug: "ai-token-calculator",
  path: "/tools/ai-token-calculator",
  title: "AI Token & API Cost Calculator — GPT, Claude, Gemini, DeepSeek",
  description: "Calculate precise token usage and API costs for GPT-4o, Claude Opus, Gemini, and DeepSeek. Compare billing across models in real time with a live cost breakdown.",
  category: "ai",
  subcategory: "AI API Pricing",
  accentColor: "indigo",
  keywords: ["ai token calculator", "gpt api cost calculator", "token to word ratio", "llm pricing calculator"],
  concepts: ["tokenization", "api-pricing", "input-output-cost-asymmetry"],
  tags: ["ai", "cost-estimation", "developer-tool"],
  journeyStage: "action",
  complementaryTo: ["context-window-estimator", "embedding-cost-calculator", "fine-tuning-cost-calculator"],
  hero: {
    badge: "AI API Pricing",
    titleMain: "AI Token &",
    titleHighlight: "API Cost Calculator",
    subtitle: "Estimate token usage and API billing for GPT-4o, Claude Opus, Gemini, and DeepSeek. Compare costs across models instantly.",
  },
  // No separate long intro paragraph on this page — the "Quick Answer" callout
  // fills that role visually and stays in page.tsx's `children` (it isn't a
  // plain paragraph, so it doesn't fit the `intro` field).
  intro: "",
  howToUse: [],
  formulas: [
    { label: "Token Calculation Logic", title: "Words → Tokens", expression: "words × 1.35", example: "Standard approximation for modern LLMs. Technical or code-heavy content typically runs 1.4–1.6 tokens/word." },
    { title: "Input Cost", label: "Token Calculation Logic", expression: "(input_tokens / 1M) × input_rate", example: "Charged per million input tokens. Processed in parallel — lower cost than output." },
    { title: "Output Cost", label: "Token Calculation Logic", expression: "(output_tokens / 1M) × output_rate", example: "Generated sequentially. Always 3–10x more expensive per token than input." },
  ],
  faqs: [
    { q: "How do you convert words to tokens?", a: "The standard approximation for modern LLMs is 1 word ≈ 1.35 tokens. English text with common vocabulary is closer to 1.3 tokens/word; technical content with rare terms runs higher. For exact counts, use model-specific tokenizers: tiktoken for OpenAI models, the Anthropic tokenizer API for Claude." },
    { q: "Why are input and output tokens priced differently?", a: "Output tokens require the model to generate each token sequentially through the full forward pass. Input tokens are processed in parallel via attention. Generation is computationally more expensive, so providers charge 3–10x more per output token than input token." },
    { q: "What is a context window?", a: "The context window is the total number of tokens a model can process in a single request — both input and output combined. GPT-4o and Claude Sonnet support 128k–200k tokens. Exceeding this limit causes the API to return an error or silently truncate earlier content." },
    { q: "Which AI model is cheapest for API calls?", a: "DeepSeek V3 is currently the lowest-cost option among capable frontier models. For tasks that require strong reasoning without maximum capability, Claude Haiku and GPT-4o Mini offer the best cost-to-performance ratio. Use this calculator to compare exact costs for your specific prompt volume." },
  ],
  commonMistakes: [
    { mistake: "Budgeting only for input tokens", detail: "Output tokens typically cost 3–10x more per token than input tokens. Estimating cost from input length alone can undercount the real bill by an order of magnitude — always price the expected output length too." },
    { mistake: "Using one flat token ratio for every content type", detail: "The 1.35 tokens/word approximation holds for plain English prose. Code, JSON, and non-English text tokenize at a meaningfully different rate — check a real tokenizer output before committing to a budget for those workloads." },
    { mistake: "Forgetting repeated context in multi-turn chat", detail: "Each new turn in a conversation resends the full prior history to the API, not just the newest message. A 20-turn conversation can cost far more than 20x a single request once that repetition is accounted for." },
  ],
  relatedTools: ["context-window-estimator", "embedding-cost-calculator", "fine-tuning-cost-calculator"],
};
