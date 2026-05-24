import type { Metadata } from "next";
import ContextWindowClient from "./ContextWindowClient";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Context Window Estimator — Prompt Payload & Capacity Calculator",
  description: "Estimate your prompt payload size by segment — system prompt, chat history, RAG chunks, and output reservation. Detect context overflow before it hits production.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/context-window-estimator",
  },
  openGraph: {
    title: "Context Window Estimator | Utilitymania",
    description: "Break down prompt payload usage and remaining context capacity for GPT, Claude, Gemini, and more.",
    url: "https://www.utilitymania.com/tools/context-window-estimator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Context Window Estimator | Utilitymania",
    description: "Estimate prompt payload usage and catch context overflow before it breaks your app.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Context Window Estimator",
    "description": "Estimate prompt payload usage by segment and detect context window overflow for GPT-4o, Claude, Gemini, and DeepSeek models.",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/context-window-estimator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Context Window Estimator", "item": "https://www.utilitymania.com/tools/context-window-estimator" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is a context window in AI models?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A context window is the maximum number of tokens an AI model can process in a single request. It includes everything: system prompts, conversation history, retrieved documents, the current user message, and the model's output. Exceeding this limit causes the model to truncate or reject the request."
        }
      },
      {
        "@type": "Question",
        "name": "How do I calculate how many tokens my prompt uses?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A reliable approximation is 1 word ≈ 1.35 tokens and 1 character ≈ 0.25 tokens. This estimator uses the word-based ratio. For production precision, use the tokenizer library specific to your model (tiktoken for OpenAI, the Anthropic tokenizer for Claude)."
        }
      },
      {
        "@type": "Question",
        "name": "What happens when a prompt exceeds the context window?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The API returns a context length exceeded error and the request fails. In chat applications, the oldest messages are often silently truncated, causing the model to lose earlier conversation context and produce incoherent or incorrect responses."
        }
      },
      {
        "@type": "Question",
        "name": "How much context should I reserve for output?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A common rule is to reserve at least 10–20% of the context window for output. For a 128k token model, that's 12,800–25,600 tokens. If your task requires long structured outputs (reports, code files), reserve more aggressively — 30–40%."
        }
      },
    ],
  },
];

const faqs = [
  {
    q: "What is a context window in AI models?",
    a: "A context window is the maximum number of tokens an AI model can process in a single request. It includes everything: system prompts, conversation history, retrieved documents, the current user message, and the model's output. Exceeding this limit causes the model to truncate or reject the request.",
  },
  {
    q: "How do I calculate how many tokens my prompt uses?",
    a: "A reliable approximation is 1 word ≈ 1.35 tokens and 1 character ≈ 0.25 tokens. This estimator uses the word-based ratio. For production precision, use the tokenizer library specific to your model (tiktoken for OpenAI, the Anthropic tokenizer for Claude).",
  },
  {
    q: "What happens when a prompt exceeds the context window?",
    a: "The API returns a context length exceeded error and the request fails. In chat applications, the oldest messages are often silently truncated, causing the model to lose earlier conversation context and produce incoherent or incorrect responses.",
  },
  {
    q: "How much context should I reserve for output?",
    a: "A common rule is to reserve at least 10–20% of the context window for output. For a 128k token model, that's 12,800–25,600 tokens. If your task requires long structured outputs (reports, code files), reserve more aggressively — 30–40%.",
  },
];

export default function ContextWindowEstimatorPage() {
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 border border-violet-100 text-violet-600 text-xs font-bold uppercase tracking-widest">
            Context Management
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            Context Window <span className="text-violet-600">Estimator</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Break down your prompt payload by segment and detect context overflow before it reaches production.
          </p>
        </div>

        {/* Quick Answer */}
        <div className="container mx-auto max-w-5xl px-4 pt-6 pb-2">
          <div className="bg-violet-50 border border-violet-100 rounded-2xl p-5">
            <p className="text-sm text-violet-800 leading-relaxed">
              <strong>Quick Answer:</strong> A 128k token model (e.g. GPT-4o) can fit roughly 95,000 words of input with a 4,000-token output reserve. A 200k token model (Claude) handles ~148,000 words. RAG applications typically consume 30–50% of available context just on retrieved chunks.
            </p>
          </div>
        </div>

        {/* Interactive Tool */}
        <ContextWindowClient />

        {/* Explanatory content */}
        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">

          {/* How context works */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">How Context Windows Work</h2>
            <p className="text-slate-600 leading-relaxed">
              Every request to an LLM API consumes tokens from a fixed budget — the context window. Unlike RAM, this budget resets with each API call. The window holds the entire conversation state: instructions, history, retrieved data, and room for the response.
            </p>
            <div className="grid md:grid-cols-2 gap-5">
              {[
                { title: "System Prompt", desc: "Persistent instructions that define model behavior. Typically 100–1,000 tokens. Counts against the limit on every call." },
                { title: "Chat History", desc: "All prior turns in the conversation. In long sessions this becomes the largest single consumer of context." },
                { title: "RAG / Retrieved Chunks", desc: "Documents injected at retrieval time. Each chunk is typically 200–500 tokens; 10 chunks can consume 5,000+ tokens." },
                { title: "Output Reservation", desc: "Space reserved for the model's response. If the input leaves too little room, the model truncates its output mid-sentence." },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-slate-100 rounded-2xl p-6">
                  <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Real-world use cases */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Real-World Use Cases</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Use Case</th>
                    <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Typical Input</th>
                    <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Recommended Model</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {[
                    { use: "Customer support chatbot", input: "System (500) + 20 turns (3k) + current msg (200)", model: "GPT-4o (128k)" },
                    { use: "RAG over documentation", input: "System (300) + 15 chunks (7.5k) + query (100)", model: "GPT-4o or Claude Sonnet" },
                    { use: "Long document summarizer", input: "100-page PDF ≈ 50k–80k tokens", model: "Claude Opus (200k)" },
                    { use: "Codebase analysis", input: "Multiple files, 50k–200k tokens", model: "Gemini 1.5 Pro (1M)" },
                    { use: "Short chat assistant", input: "System (200) + 5 turns (750) + msg (100)", model: "Any 8k+ model" },
                  ].map((row) => (
                    <tr key={row.use} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-medium text-slate-700">{row.use}</td>
                      <td className="px-6 py-4 font-mono text-slate-500 text-xs">{row.input}</td>
                      <td className="px-6 py-4 text-slate-600">{row.model}</td>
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
              <Link href="/tools/ai-token-calculator" className="bg-white border border-slate-100 hover:border-indigo-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-indigo-600 text-sm mb-1">AI Token & Cost Calculator</p>
                <p className="text-slate-400 text-xs">Estimate billing for GPT, Claude, and Gemini calls</p>
              </Link>
              <Link href="/tools/saas-calculator" className="bg-white border border-slate-100 hover:border-emerald-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-emerald-600 text-sm mb-1">SaaS Unit Economics</p>
                <p className="text-slate-400 text-xs">LTV, CAC, and payback period calculator</p>
              </Link>
              <Link href="/tools/burn-rate-simulator" className="bg-white border border-slate-100 hover:border-rose-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-rose-600 text-sm mb-1">Burn Rate & Runway</p>
                <p className="text-slate-400 text-xs">Model cash burn and funding exhaustion date</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
