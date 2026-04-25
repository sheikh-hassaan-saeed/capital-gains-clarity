import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Token & API Cost Estimator 2026: GPT-5.2 & Claude 4.6",
  description: "Calculate precise token usage and API billing for GPT-5.2, Claude 4.6, and Gemini 3.1 based on April 2026 rates. Most accurate AI token to word converter.",
  keywords: "AI token calculator, API cost estimator, GPT-5.2 tokens to words, Claude 4.6 pricing, Gemini 3.1 cost, token limit checker",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/ai-token-calculator",
  },
  openGraph: {
    title: "AI Token & API Cost Estimator 2026",
    description: "Master your 2026 AI API budget with precision token and cost estimates.",
    type: "website",
  },
};

export default function AITokenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
    </>
  );
}
