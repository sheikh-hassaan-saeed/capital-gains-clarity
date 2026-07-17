import { mrrArrCalculator } from "@/lib/content/tools/mrr-arr-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import MRRCalculatorClient from "./MRRCalculatorClient";

export const metadata = buildContentMetadata(mrrArrCalculator);

export default function MRRCalculatorPage() {
  return (
    <ToolPageLayout
      tool={mrrArrCalculator}
      extraContent={
        <>
          {/* MRR components table */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">The Four MRR Components</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Component</th>
                    <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Definition</th>
                    <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Impact on Net New MRR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {[
                    { comp: "New MRR", def: "Revenue from customers who did not exist last month", impact: "+ Positive", color: "text-emerald-600" },
                    { comp: "Expansion MRR", def: "Additional revenue from existing customers (upsells, seat adds, plan upgrades)", impact: "+ Positive", color: "text-sky-600" },
                    { comp: "Contraction MRR", def: "Lost revenue from existing customers who downgraded plans", impact: "− Negative", color: "text-amber-600" },
                    { comp: "Churned MRR", def: "Revenue from customers who fully cancelled their subscription", impact: "− Negative", color: "text-red-600" },
                  ].map((row) => (
                    <tr key={row.comp} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-bold text-slate-800">{row.comp}</td>
                      <td className="px-6 py-4 text-slate-600">{row.def}</td>
                      <td className={`px-6 py-4 font-bold ${row.color}`}>{row.impact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* NRR benchmarks */}
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">NRR & Growth Benchmarks</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { label: "Pre-$1M ARR", mrr: "15–20% MoM", nrr: "≥ 100% NRR", churn: "< 5% MRR churn" },
                { label: "$1M–$10M ARR", mrr: "10–15% MoM", nrr: "≥ 110% NRR", churn: "< 2% MRR churn" },
                { label: "$10M+ ARR", mrr: "5–8% MoM", nrr: "≥ 120% NRR", churn: "< 1% MRR churn" },
              ].map((bench) => (
                <div key={bench.label} className="bg-white border border-slate-100 rounded-2xl p-6">
                  <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">{bench.label}</p>
                  <ul className="space-y-1.5 text-sm text-slate-600">
                    <li>MoM Growth: <strong>{bench.mrr}</strong></li>
                    <li>Target NRR: <strong>{bench.nrr}</strong></li>
                    <li>Churn: <strong>{bench.churn}</strong></li>
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </>
      }
    >
      <div className="container mx-auto max-w-5xl px-4 pt-6 pb-2">
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
          <p className="text-sm text-emerald-800 leading-relaxed">
            <strong>Quick Formula:</strong> Net New MRR = New MRR + Expansion MRR − Contraction MRR − Churned MRR. ARR = End-of-Month MRR × 12. NRR = (Starting + Expansion − Contraction − Churn) ÷ Starting × 100. Target NRR ≥ 100% and MRR churn &lt; 2%.
          </p>
        </div>
      </div>

      <MRRCalculatorClient />
    </ToolPageLayout>
  );
}
