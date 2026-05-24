import type { Metadata } from "next";
import BurnRateClient from "./BurnRateClient";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Burn Rate & Runway Simulator — Startup Cash Flow Calculator",
  description: "Model gross burn, net burn, and funding runway month by month. Forecast your cash exhaustion date with revenue growth assumptions and planned funding rounds.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/burn-rate-simulator",
  },
  openGraph: {
    title: "Burn Rate & Runway Simulator | Utilitymania",
    description: "Model startup burn rate, net burn, and funding runway with dynamic monthly projections.",
    url: "https://www.utilitymania.com/tools/burn-rate-simulator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Burn Rate & Runway Simulator | Utilitymania",
    description: "Forecast startup runway with gross burn, net burn, and funding round modeling.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Burn Rate & Runway Simulator",
    "description": "Model startup gross burn, net burn, and funding runway with monthly cash flow projections and optional funding round inputs.",
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/burn-rate-simulator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Burn Rate & Runway Simulator", "item": "https://www.utilitymania.com/tools/burn-rate-simulator" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is gross burn rate?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Gross burn rate is the total cash your company spends each month, regardless of revenue. It equals your total monthly operating expenses. This is the number investors use to understand your maximum cash consumption in a zero-revenue scenario."
        }
      },
      {
        "@type": "Question",
        "name": "What is net burn rate?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Net burn rate is monthly expenses minus monthly revenue. If you spend $200k and earn $80k, your net burn is $120k/month. This is the actual rate at which you are consuming your cash reserves."
        }
      },
      {
        "@type": "Question",
        "name": "How is startup runway calculated?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Static runway = Cash on Hand ÷ Net Burn Rate. If you have $1.5M and burn $150k/month net, your runway is 10 months. Dynamic runway accounts for revenue growth: as revenue increases, net burn decreases and runway extends."
        }
      },
      {
        "@type": "Question",
        "name": "How much runway should a startup have before fundraising?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most investors recommend starting your fundraising process with at least 9–12 months of runway remaining. A typical raise takes 3–6 months to close. Starting with less than 6 months of runway significantly weakens your negotiating position."
        }
      },
      {
        "@type": "Question",
        "name": "What is ramen profitability?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ramen profitability means your startup generates just enough revenue to cover its expenses — net burn is zero or negative. The name comes from Paul Graham's concept that founders can survive on ramen noodles while their business becomes self-sustaining. It removes the immediate pressure to raise funding."
        }
      },
    ],
  },
];

const faqs = [
  {
    q: "What is gross burn rate?",
    a: "Gross burn rate is the total cash your company spends each month, regardless of revenue. It equals your total monthly operating expenses. This is the number investors use to understand your maximum cash consumption in a zero-revenue scenario.",
  },
  {
    q: "What is net burn rate?",
    a: "Net burn rate is monthly expenses minus monthly revenue. If you spend $200k and earn $80k, your net burn is $120k/month. This is the actual rate at which you are consuming your cash reserves.",
  },
  {
    q: "How is startup runway calculated?",
    a: "Static runway = Cash on Hand ÷ Net Burn Rate. If you have $1.5M and burn $150k/month net, your runway is 10 months. Dynamic runway accounts for revenue growth: as revenue increases, net burn decreases and runway extends.",
  },
  {
    q: "How much runway should a startup have before fundraising?",
    a: "Most investors recommend starting your fundraising process with at least 9–12 months of runway remaining. A typical raise takes 3–6 months to close. Starting with less than 6 months of runway significantly weakens your negotiating position.",
  },
  {
    q: "What is ramen profitability?",
    a: "Ramen profitability means your startup generates just enough revenue to cover its expenses — net burn is zero or negative. It removes the immediate pressure to raise funding.",
  },
];

export default function BurnRateSimulatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        {/* Header */}
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold uppercase tracking-widest">
            Startup Finance
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            Burn Rate & <span className="text-rose-600">Runway Simulator</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Model gross burn, net burn, and funding runway with dynamic monthly projections. Include planned funding rounds and revenue growth.
          </p>
        </div>

        {/* Quick Answer */}
        <div className="container mx-auto max-w-5xl px-4 pt-6 pb-2">
          <div className="bg-rose-50 border border-rose-100 rounded-2xl p-5">
            <p className="text-sm text-rose-800 leading-relaxed">
              <strong>Quick Formulas:</strong> Gross Burn = Total Monthly Expenses. Net Burn = Expenses − Revenue. Static Runway = Cash ÷ Net Burn. A 5% monthly revenue growth rate can extend a 10-month runway to 15+ months by reducing net burn over time.
            </p>
          </div>
        </div>

        {/* Tool */}
        <BurnRateClient />

        {/* Explanatory content */}
        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">

          {/* Formulas */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Key Formulas</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { title: "Gross Burn", formula: "Total Monthly Expenses", desc: "Total cash out the door each month, before subtracting revenue." },
                { title: "Net Burn", formula: "Expenses − Revenue", desc: "The actual rate your cash reserves shrink each month." },
                { title: "Runway (Static)", formula: "Cash ÷ Net Burn", desc: "How many months you can operate at the current burn rate with no growth." },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-slate-100 rounded-2xl p-6">
                  <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                  <code className="block text-rose-600 font-mono text-sm mb-3 bg-rose-50 px-3 py-1.5 rounded-lg">{item.formula}</code>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Use cases */}
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">When to Use This Calculator</h2>
            <div className="space-y-3">
              {[
                { scenario: "Pre-fundraise planning", detail: "Determine how much time you have before needing to raise and what trajectory gets you to the next milestone." },
                { scenario: "Board reporting", detail: "Show investors a clear monthly cash projection with assumptions documented and visible." },
                { scenario: "Headcount decisions", detail: "Model the impact of a new hire (added to expenses) against the expected revenue contribution." },
                { scenario: "Burn reduction scenarios", detail: "Simulate how cutting expenses by 20% extends runway and changes your fundraising timeline." },
              ].map((item) => (
                <div key={item.scenario} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-rose-400 self-stretch" />
                  <div>
                    <p className="font-bold text-slate-800 text-sm mb-1">{item.scenario}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.detail}</p>
                  </div>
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
              <Link href="/tools/ai-token-calculator" className="bg-white border border-slate-100 hover:border-indigo-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-indigo-600 text-sm mb-1">AI Token Calculator</p>
                <p className="text-slate-400 text-xs">Estimate AI API costs for your product</p>
              </Link>
              <Link href="/tools/context-window-estimator" className="bg-white border border-slate-100 hover:border-violet-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-violet-600 text-sm mb-1">Context Window Estimator</p>
                <p className="text-slate-400 text-xs">Measure prompt payload and model capacity</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
