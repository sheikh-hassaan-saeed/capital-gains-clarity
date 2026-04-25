import LegalLayout from "../../LegalLayout";
import Link from "next/link";
import { DollarSign, Zap, TrendingDown, Target, ArrowRight, ShieldCheck, Calculator } from "lucide-react";

import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "AI API Pricing Guide 2026: GPT-5 & Claude",
  description: "Compare api cost per million tokens and learn how to use Caching and Batching to save 90%.",
  path: "/tools/ai-token-calculator/guides/ai-api-pricing-2026",
});

export default function ApiPricingGuide() {
  return (
    <LegalLayout title="Calculating Your AI API Budget in 2026">
      <p className="lead text-xl text-slate-600 font-normal leading-relaxed mb-12">
        In 2026, the cost of intelligence is falling, but the complexity of billing is rising. With different prices for "Reasoning," "Batching," and "Caching," a single mistake in your code can lead to a massive bill. To scale your automation agency or SaaS, you need to master <strong>ai token pricing</strong> across the big four: OpenAI, Anthropic, Google, and DeepSeek.
      </p>

      <div className="space-y-16">
        <section className="space-y-6">
          <div className="flex items-center gap-4 text-indigo-600 mb-2">
            <DollarSign className="w-8 h-8" />
            <h2 className="text-3xl font-bold text-slate-900 m-0 tracking-tight">The 2026 Price Benchmark</h2>
          </div>
          <p className="text-slate-600 leading-relaxed text-lg">
            As of April 2026, the market has split into "Flagship" models for logic and "Mini" models for volume. Here is the ultimate guide to <strong>api cost per million tokens</strong>.
          </p>

          <div className="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-xl overflow-hidden mt-8">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b-2 border-slate-100">
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Model</th>
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Input (1M)</th>
                    <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Output (1M)</th>
                    <th className="px-8 py-6 text-xs font-bold text-indigo-600 uppercase tracking-widest">Best For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-sm">
                  <tr>
                    <td className="px-8 py-6">
                      <span className="font-bold text-slate-700 block text-base">GPT-5</span>
                      <span className="text-[10px] text-slate-400 font-bold">OpenAI</span>
                    </td>
                    <td className="px-8 py-6 font-mono text-slate-600">$1.25</td>
                    <td className="px-8 py-6 font-mono text-slate-600">$10.00</td>
                    <td className="px-8 py-6 font-medium text-slate-600">All-purpose quality</td>
                  </tr>
                  <tr>
                    <td className="px-8 py-6">
                      <span className="font-bold text-slate-700 block text-base">Claude 4.6 Sonnet</span>
                      <span className="text-[10px] text-slate-400 font-bold">Anthropic</span>
                    </td>
                    <td className="px-8 py-6 font-mono text-slate-600">$3.00</td>
                    <td className="px-8 py-6 font-mono text-slate-600">$15.00</td>
                    <td className="px-8 py-6 font-medium text-slate-600">Coding & Research</td>
                  </tr>
                  <tr>
                    <td className="px-8 py-6">
                      <span className="font-bold text-slate-700 block text-base">Gemini 2.5 Pro</span>
                      <span className="text-[10px] text-slate-400 font-bold">Google</span>
                    </td>
                    <td className="px-8 py-6 font-mono text-slate-600">$1.25</td>
                    <td className="px-8 py-6 font-mono text-slate-600">$10.00</td>
                    <td className="px-8 py-6 font-medium text-slate-600">Massive Context (2M)</td>
                  </tr>
                  <tr>
                    <td className="px-8 py-6">
                      <span className="font-bold text-indigo-600 block text-base underline decoration-indigo-200">DeepSeek V3.2</span>
                      <span className="text-[10px] text-indigo-400 font-bold">DeepSeek</span>
                    </td>
                    <td className="px-8 py-6 font-mono text-indigo-600 font-bold">$0.14</td>
                    <td className="px-8 py-6 font-mono text-indigo-600 font-bold">$0.28</td>
                    <td className="px-8 py-6 font-medium text-indigo-600 font-bold">High-Volume Scaling</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-indigo-50 border-2 border-indigo-100 flex gap-6 items-center mt-8">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm">
              <ShieldCheck className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h4 className="font-bold text-indigo-900 mb-1">The DeepSeek Factor</h4>
              <p className="text-indigo-800/80 leading-relaxed text-sm font-medium">
                If you are looking for the <strong>cheapest ai api 2026</strong>, DeepSeek V3.2 is nearly 10x cheaper than GPT-5. Many developers use GPT-5 for development but switch to DeepSeek for production to save thousands.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex items-center gap-4 text-indigo-600 mb-2">
            <Zap className="w-8 h-8" />
            <h2 className="text-3xl font-bold text-slate-900 m-0 tracking-tight">Hidden Discounts: Caching & Batching</h2>
          </div>
          <p className="text-slate-600 leading-relaxed text-lg">
            To hit your profit goals, you must use these two 2026 billing features:
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-10 rounded-[2.5rem] bg-slate-900 text-white space-y-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full -mr-16 -mt-16 blur-3xl opacity-20 transition-opacity group-hover:opacity-40" />
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold !text-white">Prompt Caching</h3>
              <p className="text-indigo-100 leading-relaxed font-medium">
                If you use the same 10,000-word instruction manual for every prompt, you only pay about <strong className="!text-white font-bold">$0.01 to $0.03 per million</strong> tokens to read it again.
                <span className="block mt-4 text-indigo-300 font-bold uppercase tracking-widest text-[10px]">Save up to 90%</span>
              </p>
            </div>
            <div className="p-10 rounded-[2.5rem] bg-indigo-600 text-white space-y-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -mr-16 -mt-16 blur-3xl opacity-20 transition-opacity group-hover:opacity-40" />
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold !text-white">Batch Processing</h3>
              <p className="text-indigo-100 leading-relaxed font-medium">
                If your task doesn't need to be instant (like translating a book), use the Batch API for a <strong>50% discount</strong> if you allow up to 24 hours.
                <span className="block mt-4 text-white font-bold uppercase tracking-widest text-[10px]">Half Price Volume</span>
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-4 text-indigo-600 mb-2">
            <Calculator className="w-8 h-8" />
            <h2 className="text-3xl font-bold text-slate-900 m-0 tracking-tight">Estimating Your Monthly Bill</h2>
          </div>
          <p className="text-slate-600 leading-relaxed text-lg">
            For a standard automation bot processing 5 million input tokens and 1 million output tokens per month on <strong>gpt 5 api cost</strong> rates:
          </p>
          <div className="bg-slate-50 border-2 border-slate-100 rounded-[2rem] p-8 md:p-12 space-y-6">
            <div className="grid grid-cols-2 gap-8 border-b border-slate-200 pb-8">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Input Calculation</p>
                <p className="text-2xl font-bold text-slate-900">5M × $1.25 = <span className="text-indigo-600">$6.25</span></p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Output Calculation</p>
                <p className="text-2xl font-bold text-slate-900">1M × $10.00 = <span className="text-indigo-600">$10.00</span></p>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-slate-900">Total Monthly spend:</span>
              <span className="text-4xl font-black text-indigo-600">$16.25</span>
            </div>
          </div>
          <p className="text-slate-500 font-medium italic text-center mt-6">
            *Warning: Switching to Claude 4.6 Opus for the same task would increase the bill to over $50.00.
          </p>
        </section>

        <section className="pt-12 border-t border-slate-100">
          <div className="p-10 rounded-[3rem] bg-indigo-600 text-white text-center space-y-8 shadow-2xl">
            <h2 className="text-3xl font-bold !text-white">Ready to do the math?</h2>
            <p className="text-indigo-100 text-lg font-medium max-w-2xl mx-auto">
              Use our 2026 API Cost Estimator to get a custom quote for your project and see the exact price of your prompt.
            </p>
            <Link
              href="/tools/ai-token-calculator"
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-indigo-600 font-bold rounded-2xl hover:bg-indigo-50 transition-all shadow-xl"
            >
              Master Your Budget
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </div>
    </LegalLayout>
  );
}
