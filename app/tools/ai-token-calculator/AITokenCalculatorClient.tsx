"use client";

import { useState, useMemo } from "react";
import { 
  Calculator, 
  Cpu, 
  Zap, 
  BarChart3, 
  Info, 
  ArrowRight,
  TrendingDown,
  TrendingUp,
  ShieldCheck,
  MessageSquare,
  ChevronRight,
  DollarSign,
  Layers,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// 2026 Price Repository
const MODELS = [
  { id: 'gpt-5-2-standard', name: 'GPT-5.2 Standard', inputCost: 1.75, outputCost: 14.00, provider: 'OpenAI' },
  { id: 'gpt-5-2-pro', name: 'GPT-5.2 Pro', inputCost: 21.00, outputCost: 168.00, provider: 'OpenAI' },
  { id: 'claude-4-6-opus', name: 'Claude 4.6 Opus', inputCost: 15.00, outputCost: 75.00, provider: 'Anthropic' },
  { id: 'claude-4-6-sonnet', name: 'Claude 4.6 Sonnet', inputCost: 3.00, outputCost: 15.00, provider: 'Anthropic' },
  { id: 'gemini-3-1-pro', name: 'Gemini 3.1 Pro', inputCost: 2.00, outputCost: 12.00, provider: 'Google' },
  { id: 'deepseek-v3-2', name: 'DeepSeek V3.2', inputCost: 0.28, outputCost: 0.42, provider: 'DeepSeek' },
];

const TOKEN_RATIO = 1.35;
const CONTEXT_WINDOW_LIMIT = 1100000; // 1.1M tokens

export default function AITokenCalculatorClient() {
  const [inputText, setInputText] = useState("");
  const [outputWords, setOutputWords] = useState([500]);
  const [selectedModelId, setSelectedModelId] = useState(MODELS[0].id);

  const stats = useMemo(() => {
    const words = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
    const inputTokens = Math.ceil(words * TOKEN_RATIO);
    const outputTokens = Math.ceil(outputWords[0] * TOKEN_RATIO);
    const totalTokens = inputTokens + outputTokens;
    
    const selectedModel = MODELS.find(m => m.id === selectedModelId) || MODELS[0];
    const inputCost = (inputTokens / 1000000) * selectedModel.inputCost;
    const outputCost = (outputTokens / 1000000) * selectedModel.outputCost;
    const totalCost = inputCost + outputCost;

    const contextUsage = (totalTokens / CONTEXT_WINDOW_LIMIT) * 100;

    const comparisons = MODELS.map(model => {
      const iCost = (inputTokens / 1000000) * model.inputCost;
      const oCost = (outputTokens / 1000000) * model.outputCost;
      return {
        ...model,
        totalCost: iCost + oCost
      };
    }).sort((a, b) => a.totalCost - b.totalCost);

    return {
      words,
      inputTokens,
      outputTokens,
      totalTokens,
      totalCost,
      contextUsage,
      comparisons
    };
  }, [inputText, outputWords, selectedModelId]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <main className="container mx-auto max-w-6xl px-4 py-12 md:py-20">
        
        {/* Hero Section */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold uppercase tracking-wider animate-fade-in">
            <Sparkles className="w-4 h-4" />
            2026 AI Price Repository Active
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            AI Token & <span className="text-indigo-600">API Cost Estimator</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-medium">
            Calculate precise token usage and API billing for GPT-5.2, Claude 4.6, and Gemini 3.1 based on April 2026 rates.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Input Card */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
              <div className="p-8 md:p-10 space-y-8">
                
                {/* Model Selection */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Select AI Model</label>
                  <Select value={selectedModelId} onValueChange={setSelectedModelId}>
                    <SelectTrigger className="w-full h-14 rounded-2xl border-2 border-slate-100 bg-slate-50/50 text-lg font-medium focus:ring-4 focus:ring-indigo-500/10 transition-all">
                      <SelectValue placeholder="Select a model" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-2 border-slate-100 shadow-2xl">
                      {MODELS.map((model) => (
                        <SelectItem key={model.id} value={model.id} className="py-3 focus:bg-indigo-50 rounded-xl">
                          <div className="flex items-center justify-between w-full gap-4">
                            <span className="font-semibold text-slate-700">{model.name}</span>
                            <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md uppercase font-bold tracking-tighter">
                              {model.provider}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Prompt Text */}
                <div className="space-y-3">
                  <div className="flex justify-between items-end ml-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Prompt Text</label>
                    <div className="flex gap-4">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{stats.words} Words</span>
                      <span className="text-[10px] font-bold text-indigo-500 uppercase">{stats.inputTokens} Tokens</span>
                    </div>
                  </div>
                  <textarea 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Paste your prompt or document content here..."
                    className="w-full min-h-[220px] bg-slate-50/50 border-2 border-slate-100 rounded-[2rem] p-6 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all resize-none text-lg font-medium"
                  />
                </div>

                {/* Output Length Slider */}
                <div className="space-y-6 pt-4">
                  <div className="flex justify-between items-center ml-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Expected Output Length</label>
                    <span className="text-xl font-bold text-indigo-600">{outputWords[0]} <span className="text-xs text-slate-400 uppercase tracking-tighter ml-1">Words</span></span>
                  </div>
                  <Slider
                    value={outputWords}
                    onValueChange={setOutputWords}
                    max={10000}
                    step={100}
                    className="py-4"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter px-1">
                    <span>100 Words</span>
                    <span>5,000 Words</span>
                    <span>10,000 Words</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Result Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-10 text-white shadow-2xl shadow-indigo-200/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full -mr-32 -mt-32 blur-[100px] opacity-20 transition-opacity group-hover:opacity-30"></div>
              
              <div className="relative space-y-8">
                <div className="space-y-2">
                  <h3 className="text-indigo-400 text-[10px] font-bold uppercase tracking-[0.3em]">Total Estimated Cost</h3>
                  <div className="text-6xl font-bold tracking-tighter">
                    <span className="text-indigo-400 text-3xl mr-1 font-medium">$</span>
                    {stats.totalCost === 0 ? "0.00" : stats.totalCost < 0.01 ? stats.totalCost.toFixed(6) : stats.totalCost.toFixed(4)}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 py-8 border-y border-white/10">
                   <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Input Cost</p>
                      <p className="text-xl font-semibold">${(stats.inputTokens / 1000000 * (MODELS.find(m => m.id === selectedModelId)?.inputCost || 0)).toFixed(4)}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Output Cost</p>
                      <p className="text-xl font-semibold">${(stats.outputTokens / 1000000 * (MODELS.find(m => m.id === selectedModelId)?.outputCost || 0)).toFixed(4)}</p>
                   </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Context Window Usage</span>
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">{stats.totalTokens.toLocaleString()} / 1.1M Tokens</span>
                  </div>
                  <Progress value={Math.min(stats.contextUsage, 100)} className="h-3 bg-white/5 rounded-full" indicatorClassName="bg-indigo-500 transition-all duration-500" />
                  <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                    {stats.totalTokens > CONTEXT_WINDOW_LIMIT ? 
                      "⚠️ Warning: Exceeds 1.1M context limit." : 
                      `Remaining: ${(CONTEXT_WINDOW_LIMIT - stats.totalTokens).toLocaleString()} tokens.`}
                  </p>
                </div>

                <Button className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm uppercase tracking-[0.2em] shadow-xl shadow-indigo-600/20 active:scale-[0.98] transition-all">
                  Copy Cost Breakdown
                </Button>
              </div>
            </div>

            {/* Micro-info card */}
            <div className="bg-white rounded-[2rem] border-2 border-slate-100 p-6 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
                <Info className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Token Conversion</p>
                <p className="text-xs font-medium text-slate-600 leading-relaxed">
                  Calculated at 1 word = 1.35 tokens (Industry standard for multi-modal GPT-5 and Claude 4 models).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Cost Comparison Table */}
        <section className="mt-32 space-y-10">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Cost Comparison across 2026 Models</h2>
            <p className="text-slate-500 font-medium max-w-xl mx-auto">
              See how much this same request would cost on other top-tier AI models.
            </p>
          </div>

          <div className="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b-2 border-slate-100">
                    <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Model Name</th>
                    <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Provider</th>
                    <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Input Rate (1M)</th>
                    <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Output Rate (1M)</th>
                    <th className="px-8 py-6 text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Total Estimated Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {stats.comparisons.map((model) => (
                    <tr key={model.id} className={`group hover:bg-slate-50/50 transition-colors ${model.id === selectedModelId ? 'bg-indigo-50/30' : ''}`}>
                      <td className="px-8 py-6">
                        <span className="font-bold text-slate-700 block">{model.name}</span>
                        {model.id === selectedModelId && <span className="text-[9px] text-indigo-500 font-bold uppercase tracking-tighter">Current Selection</span>}
                      </td>
                      <td className="px-8 py-6">
                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-tight">
                          {model.provider}
                        </span>
                      </td>
                      <td className="px-8 py-6 font-mono text-slate-600 font-medium">${model.inputCost.toFixed(2)}</td>
                      <td className="px-8 py-6 font-mono text-slate-600 font-medium">${model.outputCost.toFixed(2)}</td>
                      <td className="px-8 py-6">
                        <span className={`font-mono font-bold text-lg ${model.id === 'deepseek-v3-2' ? 'text-emerald-600' : 'text-slate-900'}`}>
                          ${model.totalCost === 0 ? "0.00" : model.totalCost < 0.01 ? model.totalCost.toFixed(6) : model.totalCost.toFixed(4)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SEO Content Section */}
        <div className="mt-48 space-y-24">
          <section className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-slate-900 leading-tight">Master Your 2026 AI API Budget</h2>
              <p className="text-slate-600 text-xl leading-relaxed font-medium">
                Our <strong>AI token to words calculator</strong> is designed for the 2026 landscape where GPT-5.2 and Claude 4.6 dominate. Stop guessing your billing and start planning with precision. We use the updated <strong>1.35 token-to-word ratio</strong> to ensure you never go over budget or hit context limits unexpectedly.
              </p>
              <div className="flex flex-wrap gap-4">
                {["Real-time NLP", "April 2026 Rates", "1.1M Context Tracking"].map((feat) => (
                  <div key={feat} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border-2 border-slate-100 shadow-sm">
                    <ShieldCheck className="w-5 h-5 text-indigo-500" />
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-indigo-500/5 rounded-[3rem] blur-2xl group-hover:bg-indigo-500/10 transition-all"></div>
              <div className="relative bg-white border-2 border-slate-100 rounded-[2.5rem] p-12 shadow-inner overflow-hidden">
                <TrendingUp className="absolute top-10 right-10 w-20 h-20 text-indigo-500/10" />
                <div className="space-y-6">
                  <div className="h-4 w-1/3 bg-slate-100 rounded-full" />
                  <div className="h-12 w-full bg-indigo-50 rounded-2xl flex items-center px-6">
                    <div className="h-2 w-2/3 bg-indigo-200 rounded-full" />
                  </div>
                  <div className="h-4 w-1/2 bg-slate-100 rounded-full" />
                  <div className="h-32 w-full border-2 border-dashed border-slate-100 rounded-[2rem] flex items-center justify-center text-slate-300 font-bold uppercase tracking-widest text-xs">
                    Precise Cost Projection
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="text-center max-w-4xl mx-auto space-y-12">
             <h2 className="text-4xl font-bold text-slate-900">Why Use an AI Token Estimator?</h2>
             <p className="text-slate-600 text-xl leading-relaxed font-medium">
               Whether you are building with <strong>OpenAI GPT-5.2 Nano</strong> or <strong>Claude 4.6 Opus</strong>, understanding the math behind tokens is critical. A single 1,000-word prompt doesn't just cost 1,000 tokens; it's the hidden overhead, the system messages, and the output multipliers that break the bank.
             </p>
             
             <Accordion type="single" collapsible className="w-full text-left space-y-4">
                <AccordionItem value="item-1" className="border-2 border-slate-100 rounded-[2rem] px-8 bg-white shadow-sm overflow-hidden">
                  <AccordionTrigger className="text-slate-900 font-bold text-lg hover:no-underline py-6">How do you calculate tokens from words?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 text-base leading-relaxed pb-8 font-medium">
                    For the 2026 models, we use a weighted ratio of 1.35 tokens per word. This accounts for the increased complexity of the latest tokenizers which handle multi-modal inputs and expanded vocabulary sets more efficiently than older GPT-3 models.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-2 border-slate-100 rounded-[2rem] px-8 bg-white shadow-sm overflow-hidden">
                  <AccordionTrigger className="text-slate-900 font-bold text-lg hover:no-underline py-6">What is the context limit of GPT-5.2?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 text-base leading-relaxed pb-8 font-medium">
                    The standard GPT-5.2 context window is 1.1 million tokens. Our calculator includes a live progress bar to ensure your combined input and expected output don't exceed this limit, preventing "out of memory" or "context exceeded" errors in your application.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-2 border-slate-100 rounded-[2rem] px-8 bg-white shadow-sm overflow-hidden">
                  <AccordionTrigger className="text-slate-900 font-bold text-lg hover:no-underline py-6">Are these prices official OpenAI rates?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 text-base leading-relaxed pb-8 font-medium">
                    These rates reflect the April 2026 API pricing for professional developers. While individual enterprise contracts may vary, these are the standard public rates used for the majority of API-integrated applications.
                  </AccordionContent>
                </AccordionItem>
             </Accordion>
          </section>
        </div>

      </main>
    </div>
  );
}
