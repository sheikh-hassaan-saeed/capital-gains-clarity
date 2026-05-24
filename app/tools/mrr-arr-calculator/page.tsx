import type { Metadata } from "next";
import MRRCalculatorClient from "./MRRCalculatorClient";
import Link from "next/link";

export const metadata: Metadata = {
  title: "MRR & ARR Calculator — Monthly Recurring Revenue Growth Model",
  description: "Calculate net new MRR, ARR, MoM growth rate, and Net Revenue Retention. Model new, expansion, contraction, and churned MRR with month-by-month projections.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/mrr-arr-calculator",
  },
  openGraph: {
    title: "MRR & ARR Calculator | Utilitymania",
    description: "Model net new MRR, ARR, NRR, and MoM growth with full MRR movement breakdown and multi-month projections.",
    url: "https://www.utilitymania.com/tools/mrr-arr-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MRR & ARR Calculator | Utilitymania",
    description: "SaaS MRR growth model with new, expansion, contraction, and churned MRR inputs.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "MRR & ARR Growth Calculator",
    "description": "Calculate net new MRR, ARR, MoM growth, and Net Revenue Retention. Model new, expansion, contraction, and churned MRR with multi-month projections.",
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/mrr-arr-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "MRR & ARR Calculator", "item": "https://www.utilitymania.com/tools/mrr-arr-calculator" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the difference between MRR and ARR?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "MRR (Monthly Recurring Revenue) is the normalized monthly revenue from all active subscriptions. ARR (Annual Recurring Revenue) is MRR × 12. ARR is the primary valuation metric for SaaS companies; MRR is the operational metric used for monthly reporting and forecasting."
        }
      },
      {
        "@type": "Question",
        "name": "What is Net New MRR?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Net New MRR = New MRR + Expansion MRR − Contraction MRR − Churned MRR. It represents the total net change in recurring revenue for the month. A positive net new MRR means revenue grew; negative means it shrank."
        }
      },
      {
        "@type": "Question",
        "name": "What is Net Revenue Retention (NRR)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "NRR measures revenue retained from existing customers including upsells and minus downgrades and churn. Formula: (Starting MRR + Expansion − Contraction − Churn) ÷ Starting MRR × 100. NRR > 100% means your existing customer base is growing revenue on its own — a key signal for efficient SaaS growth. Best-in-class SaaS companies maintain NRR of 120–150%."
        }
      },
      {
        "@type": "Question",
        "name": "What is a good MoM MRR growth rate for SaaS?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Early-stage SaaS (pre-$1M ARR) should target 15–20% MoM growth. Growth-stage SaaS ($1M–$10M ARR) typically sees 10–15% MoM. At $10M+ ARR, 5–8% MoM is excellent. The 'Triple Triple Double Double Double' (T2D3) framework describes a $1B ARR path: 3× growth for 2 years, then 2× for 3 years."
        }
      },
      {
        "@type": "Question",
        "name": "What is MRR churn rate vs customer churn rate?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Customer churn rate counts the percentage of customers who cancel. MRR churn rate counts the percentage of revenue lost to cancellations. They differ when customers have different plan sizes — losing a $10k/month customer hurts more than losing a $50/month customer, even though both are 'one customer churned.'"
        }
      },
    ],
  },
];

const faqs = [
  {
    q: "What is the difference between MRR and ARR?",
    a: "MRR (Monthly Recurring Revenue) is the normalized monthly revenue from all active subscriptions. ARR (Annual Recurring Revenue) is MRR × 12. ARR is the primary valuation metric for SaaS companies; MRR is the operational metric used for monthly reporting and forecasting.",
  },
  {
    q: "What is Net New MRR?",
    a: "Net New MRR = New MRR + Expansion MRR − Contraction MRR − Churned MRR. It represents the total net change in recurring revenue for the month. A positive net new MRR means revenue grew; negative means it shrank.",
  },
  {
    q: "What is Net Revenue Retention (NRR)?",
    a: "NRR measures revenue retained from existing customers including upsells and minus downgrades and churn. NRR > 100% means your existing customer base is growing revenue on its own. Best-in-class SaaS companies maintain NRR of 120–150%.",
  },
  {
    q: "What is a good MoM MRR growth rate for SaaS?",
    a: "Early-stage SaaS (pre-$1M ARR) should target 15–20% MoM. Growth-stage ($1M–$10M ARR) typically sees 10–15% MoM. At $10M+ ARR, 5–8% MoM is excellent.",
  },
  {
    q: "What is MRR churn rate vs customer churn rate?",
    a: "Customer churn counts the percentage of customers who cancel. MRR churn counts the percentage of revenue lost. They diverge when customers have very different plan sizes — losing one $10k/month enterprise customer is far more damaging than losing ten $50/month customers.",
  },
];

export default function MRRCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        {/* Header */}
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-xs font-bold uppercase tracking-widest">
            SaaS Finance
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            MRR & <span className="text-emerald-600">ARR Calculator</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Model net new MRR, ARR, and NRR from new, expansion, contraction, and churned revenue. Project growth over 1–36 months.
          </p>
        </div>

        {/* Quick answer */}
        <div className="container mx-auto max-w-5xl px-4 pt-6 pb-2">
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
            <p className="text-sm text-emerald-800 leading-relaxed">
              <strong>Quick Formula:</strong> Net New MRR = New MRR + Expansion MRR − Contraction MRR − Churned MRR. ARR = End-of-Month MRR × 12. NRR = (Starting + Expansion − Contraction − Churn) ÷ Starting × 100. Target NRR ≥ 100% and MRR churn &lt; 2%.
            </p>
          </div>
        </div>

        {/* Tool */}
        <MRRCalculatorClient />

        {/* Content */}
        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">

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

          {/* FAQ */}
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-white border border-slate-100 rounded-2xl p-6">
                  <h3 className="font-bold text-slate-800 mb-2">{faq.q}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Internal links */}
          <section className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Related Tools</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <Link href="/tools/saas-calculator" className="bg-white border border-slate-100 hover:border-emerald-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-emerald-600 text-sm mb-1">SaaS Unit Economics</p>
                <p className="text-slate-400 text-xs">LTV, CAC, and payback period calculator</p>
              </Link>
              <Link href="/tools/burn-rate-simulator" className="bg-white border border-slate-100 hover:border-rose-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-rose-600 text-sm mb-1">Burn Rate & Runway</p>
                <p className="text-slate-400 text-xs">Project cash burn and funding exhaustion date</p>
              </Link>
              <Link href="/tools/ai-token-calculator" className="bg-white border border-slate-100 hover:border-indigo-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-indigo-600 text-sm mb-1">AI Token Calculator</p>
                <p className="text-slate-400 text-xs">Estimate AI API costs for your product</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
