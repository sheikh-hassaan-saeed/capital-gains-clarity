import React from 'react';
import Link from 'next/link';
import { Cpu, Calculator, Zap, BarChart3, ArrowRight } from 'lucide-react';

const AIToolsHub = () => {
  const tools = [
    {
      title: "AI Token to Word Converter",
      description: "The most accurate 2026 tool for converting GPT-5 tokens and Claude 4.6 tokens into readable word counts.",
      link: "/tools/ai-token-calculator",
      icon: <Calculator className="w-6 h-6 text-indigo-600" />
    },
    {
      title: "Claude 3.5 Sonnet Token Limit Checker",
      description: "Check if your long documents fit into the 200k or 1.1M context windows before you hit \"Send.\"",
      link: "/tools/ai-token-calculator",
      icon: <Zap className="w-6 h-6 text-amber-500" />
    },
    {
      title: "Open AI Token to Words",
      description: "A dedicated estimator for the full OpenAI 2026 suite, including Nano, Mini, and Pro models.",
      link: "/tools/ai-token-calculator",
      icon: <Cpu className="w-6 h-6 text-sky-500" />
    },
    {
      title: "AI Token vs Word Analysis",
      description: "Learn the math behind why 1,000 words does not equal 1,000 tokens and how to optimize your prompts for maximum savings.",
      link: "/tools/ai-token-calculator",
      icon: <BarChart3 className="w-6 h-6 text-emerald-500" />
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight">AI Token & API Cost Utilities</h2>
          <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto">
            Stop guessing your AI bills. Use our AI token to words calculator to master your 2026 API budget.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {tools.map((tool, index) => (
            <Link 
              key={index} 
              href={tool.link}
              className="group p-8 bg-white rounded-3xl border-2 border-slate-100 hover:border-indigo-500 transition-all shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 flex items-start gap-6"
            >
              <div className="p-4 rounded-2xl bg-slate-50 group-hover:bg-indigo-50 transition-colors">
                {tool.icon}
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors flex items-center gap-2">
                  {tool.title}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </h3>
                <p className="text-slate-500 font-medium leading-relaxed">
                  {tool.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIToolsHub;
