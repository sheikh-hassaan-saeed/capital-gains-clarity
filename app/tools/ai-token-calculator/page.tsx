import type { Metadata } from "next";
import AITokenCalculatorClient from "./AITokenCalculatorClient";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI Token & API Cost Calculator — GPT, Claude, Gemini, DeepSeek",
  description: "Calculate precise token usage and API costs for GPT-4o, Claude Opus, Gemini, and DeepSeek. Compare billing across models in real time with a live cost breakdown.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/ai-token-calculator",
  },
  openGraph: {
    title: "AI Token & API Cost Calculator | Utilitymania",
    description: "Estimate token usage and API billing for GPT, Claude, Gemini, and DeepSeek. Compare costs across models instantly.",
    url: "https://www.utilitymania.com/tools/ai-token-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Token & API Cost Calculator | Utilitymania",
    description: "Real-time token and API cost estimation for every major AI model.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "AI Token & API Cost Calculator",
    "description": "Calculate precise token usage and API billing for GPT-4o, Claude Opus, Gemini, and DeepSeek. Compare costs across models in real time.",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/ai-token-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "AI Token Calculator", "item": "https://www.utilitymania.com/tools/ai-token-calculator" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do you convert words to tokens?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The standard approximation for modern LLMs is 1 word ≈ 1.35 tokens. English text with common vocabulary is closer to 1.3 tokens/word; technical content with rare terms runs higher. For exact counts, use model-specific tokenizers: tiktoken for OpenAI models, the Anthropic tokenizer API for Claude."
        }
      },
      {
        "@type": "Question",
        "name": "Why are input and output tokens priced differently?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Output tokens require the model to generate each token sequentially through the full forward pass. Input tokens are processed in parallel via attention. Generation is computationally more expensive, so providers charge 3–10x more per output token than input token."
        }
      },
      {
        "@type": "Question",
        "name": "What is a context window?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The context window is the total number of tokens a model can process in a single request — both input and output combined. GPT-4o and Claude Sonnet support 128k–200k tokens. Exceeding this limit causes the API to return an error or silently truncate earlier content."
        }
      },
      {
        "@type": "Question",
        "name": "Which AI model is cheapest for API calls?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "DeepSeek V3 is currently the lowest-cost option among capable frontier models. For tasks that require strong reasoning without maximum capability, Claude Haiku and GPT-4o Mini offer the best cost-to-performance ratio. Use this calculator to compare exact costs for your specific prompt volume."
        }
      },
    ],
  },
];

const faqs = [
  {
    q: "How do you convert words to tokens?",
    a: "The standard approximation for modern LLMs is 1 word ≈ 1.35 tokens. English text with common vocabulary is closer to 1.3 tokens/word; technical content with rare terms runs higher. For exact counts, use model-specific tokenizers: tiktoken for OpenAI models, the Anthropic tokenizer API for Claude.",
  },
  {
    q: "Why are input and output tokens priced differently?",
    a: "Output tokens require the model to generate each token sequentially through the full forward pass. Input tokens are processed in parallel via attention. Generation is computationally more expensive, so providers charge 3–10x more per output token than input token.",
  },
  {
    q: "What is a context window?",
    a: "The context window is the total number of tokens a model can process in a single request — both input and output combined. GPT-4o and Claude Sonnet support 128k–200k tokens. Exceeding this limit causes the API to return an error or silently truncate earlier content.",
  },
  {
    q: "Which AI model is cheapest for API calls?",
    a: "DeepSeek V3 is currently the lowest-cost option among capable frontier models. For tasks that require strong reasoning without maximum capability, Claude Haiku and GPT-4o Mini offer the best cost-to-performance ratio. Use this calculator to compare exact costs for your specific prompt volume.",
  },
];

export default function AITokenCalculatorPage() {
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
        <div className="container mx-auto max-w-6xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest">
            AI API Pricing
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            AI Token & <span className="text-indigo-600">API Cost Calculator</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Estimate token usage and API billing for GPT-4o, Claude Opus, Gemini, and DeepSeek. Compare costs across models instantly.
          </p>
        </div>

        {/* Quick Answer */}
        <div className="container mx-auto max-w-6xl px-4 pt-6 pb-2">
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5">
            <p className="text-sm text-indigo-800 leading-relaxed">
              <strong>Quick Answer:</strong> 1,000 words ≈ 1,350 tokens. At GPT-4o Standard rates, 1M input tokens costs $2.50 and 1M output tokens costs $10. DeepSeek V3 is ~10x cheaper for equivalent throughput. Always account for output tokens — they cost 3–8x more than input.
            </p>
          </div>
        </div>

        {/* Tool */}
        <AITokenCalculatorClient />

        {/* Content below the tool */}
        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">

          {/* Pricing disclaimer */}
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 flex gap-3">
            <span className="text-amber-500 text-lg shrink-0">⚠</span>
            <p className="text-xs text-amber-800 leading-relaxed">
              <strong>Pricing Disclaimer:</strong> Rates shown are approximate public API pricing for developer access. Enterprise contracts, volume discounts, and promotional rates will differ. Always verify current pricing on the provider's official pricing page before production budgeting.
            </p>
          </div>

          {/* Formulas */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Token Calculation Logic</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { title: "Words → Tokens", formula: "words × 1.35", desc: "Standard approximation for modern LLMs. Technical or code-heavy content typically runs 1.4–1.6 tokens/word." },
                { title: "Input Cost", formula: "(input_tokens / 1M) × input_rate", desc: "Charged per million input tokens. Processed in parallel — lower cost than output." },
                { title: "Output Cost", formula: "(output_tokens / 1M) × output_rate", desc: "Generated sequentially. Always 3–10x more expensive per token than input." },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-slate-100 rounded-2xl p-6">
                  <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                  <code className="block text-indigo-600 font-mono text-sm mb-3 bg-indigo-50 px-3 py-1.5 rounded-lg">{item.formula}</code>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Use cases */}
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
              <Link href="/tools/context-window-estimator" className="bg-white border border-slate-100 hover:border-violet-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-violet-600 text-sm mb-1">Context Window Estimator</p>
                <p className="text-slate-400 text-xs">Detect overflow before your prompt hits the API</p>
              </Link>
              <Link href="/tools/saas-calculator" className="bg-white border border-slate-100 hover:border-emerald-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-emerald-600 text-sm mb-1">SaaS Unit Economics</p>
                <p className="text-slate-400 text-xs">Model LTV, CAC, and payback period</p>
              </Link>
              <Link href="/tools/burn-rate-simulator" className="bg-white border border-slate-100 hover:border-rose-200 rounded-2xl p-5 transition-colors group">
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
