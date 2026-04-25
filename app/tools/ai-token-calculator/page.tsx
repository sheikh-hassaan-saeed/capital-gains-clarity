import { constructMetadata } from "@/lib/seo";
import AITokenCalculatorClient from "./AITokenCalculatorClient";

export const metadata = constructMetadata({
  title: "AI Token & API Cost Estimator 2026",
  description: "Calculate precise token usage and API billing for GPT-5.2, Claude 4.6, and Gemini 3.1. Most accurate AI token to word converter.",
  path: "/tools/ai-token-calculator",
});

export default function Page() {
  return <AITokenCalculatorClient />;
}
