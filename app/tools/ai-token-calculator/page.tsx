import { constructMetadata } from "@/lib/seo";
import AITokenCalculatorClient from "./AITokenCalculatorClient";

export const metadata = constructMetadata({
  title: "AI Token & API Cost Estimator 2026",
  description: "Calculate precise token usage and API billing for GPT-5.2, Claude 4.6, and Gemini 3.1. Most accurate AI token to word converter.",
  path: "/tools/ai-token-calculator",
});

export default function Page() {
  return (
    <main className="bg-[#f8fafc]">
      <div className="container mx-auto max-w-6xl px-4 pt-12 md:pt-20 text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
          AI Token & <span className="text-indigo-600">API Cost Estimator</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-medium">
          Calculate precise token usage and API billing for GPT-5.2, Claude 4.6, and Gemini 3.1 based on April 2026 rates.
        </p>
      </div>
      <AITokenCalculatorClient />
    </main>
  );
}

