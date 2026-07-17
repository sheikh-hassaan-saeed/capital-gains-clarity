import SaaSCalculatorView from "@/views/SaaSCalculatorView";
import Link from "next/link";
import { saasCalculator } from "@/lib/content/tools/saas-calculator";
import { buildContentMetadata, buildContentJsonLd } from "@/lib/content/seo-service";

export const metadata = buildContentMetadata(saasCalculator);

const jsonLd = buildContentJsonLd(saasCalculator);

export default function SaaSCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <main className="bg-[#0f172a] min-h-screen">
        {/* Header */}
        <div className="container mx-auto max-w-7xl px-4 pt-12 pb-4 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest">
            SaaS Finance
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            SaaS <span className="text-emerald-400">Unit Economics</span> Calculator
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Calculate LTV, CAC, and payback period. Model churn impact on lifetime value and simulate growth scenarios in real time.
          </p>
        </div>

        {/* Quick Answer */}
        <div className="container mx-auto max-w-7xl px-4 pt-4 pb-8">
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5">
            <p className="text-sm text-emerald-200 leading-relaxed">
              <strong>Quick Formulas:</strong> LTV = (ARPU × Gross Margin) ÷ Churn Rate. CAC = Sales & Marketing Spend ÷ New Customers. Payback = CAC ÷ (ARPU × Gross Margin). Target LTV:CAC ≥ 3x and payback ≤ 18 months.
            </p>
          </div>
        </div>

        {/* Tool */}
        <SaaSCalculatorView />

        {/* Content section */}
        <div className="container mx-auto max-w-4xl px-4 py-20 space-y-16">

          {/* Formulas table */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Key SaaS Metrics</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse rounded-2xl overflow-hidden">
                <thead>
                  <tr className="bg-slate-800 border-b border-slate-700">
                    <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Metric</th>
                    <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Formula</th>
                    <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Healthy Benchmark</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-800/50">
                  {[
                    { metric: "LTV", formula: "(ARPU × Gross Margin) ÷ Churn", bench: "≥ 3× CAC" },
                    { metric: "CAC", formula: "S&M Spend ÷ New Customers", bench: "< LTV ÷ 3" },
                    { metric: "LTV:CAC Ratio", formula: "LTV ÷ CAC", bench: "3:1 to 5:1" },
                    { metric: "CAC Payback", formula: "CAC ÷ (ARPU × GM%)", bench: "< 12–18 months" },
                    { metric: "ARPU", formula: "MRR ÷ Total Customers", bench: "Depends on segment" },
                  ].map((row) => (
                    <tr key={row.metric} className="hover:bg-slate-700/30">
                      <td className="px-6 py-4 font-bold text-white">{row.metric}</td>
                      <td className="px-6 py-4 font-mono text-emerald-400 text-xs">{row.formula}</td>
                      <td className="px-6 py-4 text-slate-300">{row.bench}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* FAQ */}
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-white">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {saasCalculator.faqs.map((faq) => (
                <div key={faq.q} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                  <h3 className="font-bold text-white mb-2">{faq.q}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Internal links */}
          <section className="bg-slate-800/50 border border-slate-700 rounded-3xl p-8">
            <h2 className="text-lg font-bold text-white mb-4">Related Tools</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <Link href="/tools/burn-rate-simulator" className="bg-slate-900 border border-slate-700 hover:border-rose-500/50 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-white group-hover:text-rose-400 text-sm mb-1">Burn Rate & Runway</p>
                <p className="text-slate-500 text-xs">Project cash burn and funding exhaustion</p>
              </Link>
              <Link href="/tools/ai-token-calculator" className="bg-slate-900 border border-slate-700 hover:border-indigo-500/50 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-white group-hover:text-indigo-400 text-sm mb-1">AI Token Calculator</p>
                <p className="text-slate-500 text-xs">Estimate AI API costs for your product</p>
              </Link>
              <Link href="/tools/context-window-estimator" className="bg-slate-900 border border-slate-700 hover:border-violet-500/50 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-white group-hover:text-violet-400 text-sm mb-1">Context Window Estimator</p>
                <p className="text-slate-500 text-xs">Measure prompt payload and model capacity</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
