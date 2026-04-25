import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Calculator, Cpu, Zap, TrendingUp, BarChart3, Layers } from "lucide-react";

import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "AI Token & Pricing Technical Guides",
  description: "Master the economics of Generative AI. Context windows, and cost optimization for GPT-5 and Claude 4.6.",
  path: "/tools/ai-token-calculator/guides",
});

const guides = [
  {
    title: "2026 AI API Pricing Guide",
    description: "Compare api cost per million tokens across GPT-5, Claude 4.6, and DeepSeek V3.2.",
    slug: "ai-api-pricing-2026",
    icon: <TrendingUp className="w-6 h-6" />,
    tag: "Pricing"
  },
  {
    title: "Context Windows: Claude vs GPT",
    description: "Learn the limits of short-term memory in modern 2026 models and how to manage large prompts.",
    slug: "ai-context-windows-limits",
    icon: <Layers className="w-6 h-6" />,
    tag: "Technical"
  },
  {
    title: "Which AI Model is More Efficient?",
    description: "Benchmark testing showing which models give you more words for your dollar.",
    slug: "ai-model-token-efficiency",
    icon: <Cpu className="w-6 h-6" />,
    tag: "Efficiency"
  },
  {
    title: "AI Token to Word Guide",
    description: "The foundational math for converting token counts into readable word counts in 2026.",
    slug: "how-to-convert-ai-tokens-to-word-counts",
    icon: <Calculator className="w-6 h-6" />,
    tag: "Foundations"
  }
];

export default function AIGuidesHub() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] theme-indigo">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/50 to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto relative text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-widest mb-6">
            <BookOpen className="w-3 h-3" />
            Pricing Intelligence Hub
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            AI Token Calculator: <span className="text-indigo-600">Technical Guides</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-12">
            In 2026, tokens are the new currency of digital intelligence. Use our technical guides to optimize your API spend and understand the math behind modern LLM scaling.
          </p>

          <div className="grid md:grid-cols-3 gap-8 text-left max-w-4xl mx-auto mt-16 p-10 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm">
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-600" /> Tokenization 101
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Learn why different models (Claude 3.7 vs GPT-5) see the same sentence as a different number of tokens.
              </p>
            </div>
            <div className="space-y-3 border-l-2 border-slate-50 pl-8">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-indigo-600" /> Cost Scaling
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Discover how small efficiencies in prompt engineering can lead to thousands in savings at scale.
              </p>
            </div>
            <div className="space-y-3 border-l-2 border-slate-50 pl-8">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-600" /> Inference Tax
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Understanding the hidden compute costs associated with massive context windows in 2026 models.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="pb-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {guides.map((guide) => (
              <Link 
                key={guide.slug}
                href={`/tools/ai-token-calculator/guides/${guide.slug}`}
                className="group p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 hover:border-indigo-200 transition-all shadow-sm hover:shadow-xl hover:-translate-y-1 relative flex flex-col"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-inner">
                    {guide.icon}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                    {guide.tag}
                  </span>
                </div>
                
                <h2 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">
                  {guide.title}
                </h2>
                <p className="text-slate-500 leading-relaxed mb-8 flex-grow">
                  {guide.description}
                </p>
                
                <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
                  Read Technical Analysis
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
          
          {/* Back to Tool CTA */}
          <div className="mt-20 p-12 rounded-[3.5rem] bg-slate-900 text-white text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full -mr-32 -mt-32 blur-[100px] opacity-20" />
            <h2 className="text-3xl font-bold mb-6 relative">Ready to calculate your real-time costs?</h2>
            <Link 
              href="/tools/ai-token-calculator"
              className="inline-flex items-center gap-3 px-10 py-5 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 relative"
            >
              Open Live Calculator
              <Zap className="w-5 h-5 fill-current" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
