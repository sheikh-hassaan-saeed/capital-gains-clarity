import { aiTokenCalculator } from "@/lib/content/tools/ai-token-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import AITokenCalculatorClient from "./AITokenCalculatorClient";

export const metadata = buildContentMetadata(aiTokenCalculator);

export default function AITokenCalculatorPage() {
  return (
    <ToolPageLayout
      tool={aiTokenCalculator}
      extraContent={
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">Real-World Use Cases</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Application</th>
                  <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Typical Tokens/Call</th>
                  <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Cost at Scale (1M calls)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[
                  { app: "Customer support chatbot", tokens: "~2,000 in + 500 out", cost: "$5–$15 depending on model" },
                  { app: "Document summarizer", tokens: "~8,000 in + 1,000 out", cost: "$20–$80 depending on model" },
                  { app: "Code review assistant", tokens: "~5,000 in + 2,000 out", cost: "$15–$60 depending on model" },
                  { app: "RAG Q&A system", tokens: "~6,000 in + 500 out", cost: "$15–$50 depending on model" },
                  { app: "Content generation", tokens: "~500 in + 2,000 out", cost: "$10–$168 (output-heavy)" },
                ].map((row) => (
                  <tr key={row.app} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 font-medium text-slate-700">{row.app}</td>
                    <td className="px-6 py-4 font-mono text-slate-500 text-xs">{row.tokens}</td>
                    <td className="px-6 py-4 text-slate-600">{row.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      }
    >
      <div className="container mx-auto max-w-6xl px-4 pt-6 pb-2">
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5">
          <p className="text-sm text-indigo-800 leading-relaxed">
            <strong>Quick Answer:</strong> 1,000 words ≈ 1,350 tokens. At GPT-4o Standard rates, 1M input tokens costs $2.50 and 1M output tokens costs $10. DeepSeek V3 is ~10x cheaper for equivalent throughput. Always account for output tokens — they cost 3–8x more than input.
          </p>
        </div>
      </div>

      <AITokenCalculatorClient />

      <div className="container mx-auto max-w-4xl px-4 pt-8">
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 flex gap-3">
          <span className="text-amber-500 text-lg shrink-0">⚠</span>
          <p className="text-xs text-amber-800 leading-relaxed">
            <strong>Pricing Disclaimer:</strong> Rates shown are approximate public API pricing for developer access. Enterprise contracts, volume discounts, and promotional rates will differ. Always verify current pricing on the provider&apos;s official pricing page before production budgeting.
          </p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
