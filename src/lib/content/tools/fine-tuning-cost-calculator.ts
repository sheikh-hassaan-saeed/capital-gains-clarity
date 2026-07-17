import { Tool } from "../types";

export const fineTuningCostCalculator: Tool = {
  type: "tool",
  slug: "fine-tuning-cost-calculator",
  path: "/tools/fine-tuning-cost-calculator",
  title: "Fine-Tuning Cost Calculator — LLM Training Price Estimator",
  description: "Calculate the training cost of fine-tuning an LLM on your own dataset. Compare rates across fine-tunable model tiers by example count, length, and epochs.",
  category: "ai",
  subcategory: "AI API Pricing",
  accentColor: "indigo",
  keywords: ["fine-tuning cost calculator", "gpt fine-tuning price calculator", "llm fine-tuning cost estimator"],
  concepts: ["tokenization", "fine-tuning", "api-pricing"],
  tags: ["ai", "cost-estimation", "developer-tool"],
  journeyStage: "action",
  prerequisites: ["ai-token-calculator"],
  hero: {
    badge: "AI API Pricing",
    titleMain: "Fine-Tuning Cost",
    titleHighlight: "Calculator",
    subtitle: "Estimate the one-time training cost of fine-tuning an LLM on your own dataset, and compare rates across model tiers.",
  },
  intro:
    "Fine-tuning trains a model on your own examples so it doesn't need the instructions repeated in every prompt, but the training run itself is billed per token — every example in your dataset gets processed once per epoch, and epochs typically run 3 or more times over the full dataset. This calculator estimates that one-time training cost from your example count, average example length, and epoch count, and compares it across the model tiers providers currently open to fine-tuning.",
  howToUse: [
    { step: "1. Enter your training example count", detail: "The number of input/output pairs in your fine-tuning dataset." },
    { step: "2. Enter average tokens per example", detail: "Combined length of a typical input and its expected output." },
    { step: "3. Set your epoch count", detail: "How many full passes over the dataset the training run will make. 3–4 is a common default." },
    { step: "4. Choose a model and read the training cost", detail: "Compare the same dataset's cost across every model tier in the table below." },
  ],
  formulas: [
    { label: "How It Works", expression: "(example_count × avg_tokens_per_example × epochs / 1M) × training_rate", example: "1,000 examples at 300 tokens each, trained for 3 epochs, is 900,000 tokens. At $8.00/1M tokens, that's a $7.20 total training cost." },
  ],
  commonMistakes: [
    { mistake: "Comparing fine-tuning cost to prompting cost without counting requests saved", detail: "Fine-tuning has an upfront training cost, but it can shrink your prompt on every subsequent request by removing instructions and examples the model no longer needs repeated. Compare training cost against the per-request savings multiplied by expected request volume, not against $0." },
    { mistake: "Using too few examples to justify the training cost", detail: "Fine-tuning generally needs a meaningfully sized, high-quality dataset to reliably outperform a well-written prompt on the base model. A tiny dataset can cost more in training than it saves in reduced prompt length." },
    { mistake: "Forgetting that fine-tuned inference usually costs more per token than the base model", detail: "Most providers charge a surcharge for running a fine-tuned model versus the base model it was built from. Factor that ongoing surcharge into the total cost comparison, not just the one-time training run." },
  ],
  faqs: [
    { q: "How is fine-tuning priced differently from regular API usage?", a: "Regular API usage bills you per token for each request at inference time. Fine-tuning adds a separate, one-time training cost billed per token processed during the training run, in addition to the (usually higher) per-token inference rate you'll pay afterward to use the fine-tuned model." },
    { q: "What counts as one epoch?", a: "One epoch is one complete pass of your training dataset through the model. Training for 3 epochs means every example in your dataset is processed 3 times, which triples the total training tokens billed compared to a single pass." },
    { q: "Does a larger dataset always produce a better fine-tuned model?", a: "Not necessarily past a certain point — dataset quality and consistency generally matter more than raw size. A smaller, carefully curated dataset often outperforms a larger, noisier one, and costs less to train." },
    { q: "Is fine-tuning worth it compared to just writing a longer prompt?", a: "It depends on your request volume. If you make relatively few requests, the ongoing cost of a longer prompt on the base model is usually cheaper than fine-tuning's upfront training cost. At high request volume, fine-tuning can pay for itself by shrinking the per-request prompt." },
  ],
  relatedTools: ["ai-token-calculator", "embedding-cost-calculator"],
};
