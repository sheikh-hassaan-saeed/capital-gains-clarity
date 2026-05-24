import type { Metadata } from "next";
import ReviewIntelligenceClient from "./CheckerClient";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Product Review Intelligence Analyzer — Detect Review Manipulation",
  description: "Analyze review text for incentivized phrasing, detect rating distribution anomalies, and identify velocity spikes. A platform-agnostic review quality tool for e-commerce operators.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/amazon-review-checker",
  },
  openGraph: {
    title: "Product Review Intelligence Analyzer | Utilitymania",
    description: "Detect fake review signals through language analysis, rating distribution patterns, and velocity anomalies.",
    url: "https://www.utilitymania.com/tools/amazon-review-checker",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Product Review Intelligence Analyzer | Utilitymania",
    description: "Analyze review authenticity through text signals, distribution patterns, and velocity data.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Product Review Intelligence Analyzer",
    "description": "Analyze e-commerce review quality through three lenses: text authenticity scoring, rating distribution anomaly detection, and review velocity pattern analysis.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/amazon-review-checker",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Review Intelligence Analyzer", "item": "https://www.utilitymania.com/tools/amazon-review-checker" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is review velocity and why does it matter?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Review velocity measures how many reviews are posted per time period. Organic products accumulate reviews gradually. A spike of 50+ reviews on a single day for an obscure product is a statistical anomaly that strongly correlates with coordinated review campaigns. A spike ratio above 3× the daily average is considered a risk signal."
        }
      },
      {
        "@type": "Question",
        "name": "What is a normal rating distribution for a real product?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Real products almost always follow a J-shaped or bimodal distribution — high 5★, a meaningful cluster of 1★ (unhappy customers), and relatively fewer 2★–4★. A distribution where 90%+ of reviews are 5★ with near-zero 1★ reviews is statistically improbable for any product with more than 50 reviews."
        }
      },
      {
        "@type": "Question",
        "name": "What language signals indicate an incentivized review?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Key signals include: explicit disclosure phrases ('received for free', 'at a discounted price'), forced neutrality language ('honest opinion', 'unbiased review'), generic template phrasing ('highly recommend', 'best product ever'), and high exclamation density relative to word count. These patterns appear frequently in coordinated review networks."
        }
      },
      {
        "@type": "Question",
        "name": "Does this tool scrape any e-commerce platform?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. This tool is entirely input-driven. You provide the review text and/or numerical data (star counts, daily review volumes). All analysis runs locally in your browser with no external API calls to any e-commerce platform."
        }
      },
    ],
  },
];

const faqs = [
  {
    q: "What is review velocity and why does it matter?",
    a: "Review velocity measures how many reviews are posted per time period. Organic products accumulate reviews gradually. A spike of 50+ reviews on a single day for an obscure product is a statistical anomaly that strongly correlates with coordinated review campaigns. A spike ratio above 3× the daily average is considered a risk signal.",
  },
  {
    q: "What is a normal rating distribution for a real product?",
    a: "Real products almost always follow a J-shaped or bimodal distribution — high 5★, a meaningful cluster of 1★ (unhappy customers), and relatively fewer 2★–4★. A distribution where 90%+ of reviews are 5★ with near-zero 1★ reviews is statistically improbable for any product with more than 50 reviews.",
  },
  {
    q: "What language signals indicate an incentivized review?",
    a: "Key signals include: explicit disclosure phrases ('received for free', 'at a discounted price'), forced neutrality language ('honest opinion', 'unbiased review'), generic template phrasing ('highly recommend', 'best product ever'), and high exclamation density relative to word count.",
  },
  {
    q: "Does this tool scrape any e-commerce platform?",
    a: "No. This tool is entirely input-driven. You provide the review text and/or numerical data. All analysis runs in-browser with no external API calls.",
  },
];

export default function ReviewIntelligencePage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-slate-50 min-h-screen">
        {/* Header */}
        <div className="container mx-auto max-w-4xl px-4 pt-12 pb-4 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-100 text-sky-600 text-xs font-bold uppercase tracking-widest">
            E-commerce Intelligence
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            Product Review <span className="text-sky-600">Intelligence Analyzer</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Detect review manipulation through three analytical lenses: language authenticity, rating distribution patterns, and velocity anomalies.
          </p>
        </div>

        {/* Quick answer */}
        <div className="container mx-auto max-w-4xl px-4 pt-4 pb-6">
          <div className="bg-sky-50 border border-sky-100 rounded-2xl p-5">
            <p className="text-sm text-sky-800 leading-relaxed">
              <strong>How it works:</strong> Use the three-tab analyzer — paste review text for language scoring, enter star counts for distribution analysis, or input daily review volumes to detect velocity spikes. No platform connection required; all inputs are manual.
            </p>
          </div>
        </div>

        {/* Tool */}
        <ReviewIntelligenceClient />

        {/* Content */}
        <div className="container mx-auto max-w-4xl px-4 py-20 space-y-16">

          {/* Three analysis methods */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Three Analysis Methods</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { title: "Language Analysis", desc: "Scans review text for incentivized phrasing, forced sincerity language, and high-excitement signals that statistically correlate with paid or coordinated reviews." },
                { title: "Distribution Patterns", desc: "Evaluates the 1★–5★ breakdown. Real products show a J-shaped or bimodal curve. A 90%+ top-heavy distribution with near-zero 1★ is a statistical anomaly signal." },
                { title: "Velocity Detection", desc: "Maps review count over time. Organic review streams are gradual. A spike ratio above 3× average daily volume indicates a potential coordinated campaign." },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-slate-100 rounded-2xl p-6">
                  <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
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
          <section className="bg-white border border-slate-100 rounded-3xl p-8">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Related Tools</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <Link href="/tools/saas-calculator" className="bg-slate-50 border border-slate-100 hover:border-emerald-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-emerald-600 text-sm mb-1">SaaS Unit Economics</p>
                <p className="text-slate-400 text-xs">LTV, CAC, and payback period</p>
              </Link>
              <Link href="/tools/mrr-arr-calculator" className="bg-slate-50 border border-slate-100 hover:border-sky-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-sky-600 text-sm mb-1">MRR / ARR Calculator</p>
                <p className="text-slate-400 text-xs">Model revenue growth and net new MRR</p>
              </Link>
              <Link href="/tools/burn-rate-simulator" className="bg-slate-50 border border-slate-100 hover:border-rose-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-rose-600 text-sm mb-1">Burn Rate & Runway</p>
                <p className="text-slate-400 text-xs">Project cash burn and funding exhaustion</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
