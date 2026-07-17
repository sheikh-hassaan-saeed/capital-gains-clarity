"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import CopyButton from "@/components/tools/CopyButton";

/**
 * Modeled 2026 fine-tuning training rates, extending the same provider
 * lineup as AITokenCalculatorClient.tsx with the smaller model tiers
 * providers typically open to fine-tuning (Nano/Haiku/Flash rather than
 * their flagship Pro/Opus models) — training is billed per token processed
 * per epoch, at a rate higher than base inference. Not a live-sourced feed;
 * update alongside the token calculator's MODELS array if that convention
 * changes.
 */
const FINE_TUNING_MODELS = [
  { id: "gpt-5-2-nano", name: "GPT-5.2 Nano", provider: "OpenAI", trainingCostPerMillion: 8.0 },
  { id: "claude-4-6-haiku", name: "Claude 4.6 Haiku", provider: "Anthropic", trainingCostPerMillion: 10.0 },
  { id: "gemini-3-1-flash", name: "Gemini 3.1 Flash", provider: "Google", trainingCostPerMillion: 4.0 },
  { id: "deepseek-v3-2", name: "DeepSeek V3.2", provider: "DeepSeek", trainingCostPerMillion: 1.5 },
];

export default function FineTuningCostCalculatorClient() {
  const [exampleCount, setExampleCount] = useState(1000);
  const [avgTokensPerExample, setAvgTokensPerExample] = useState(300);
  const [epochs, setEpochs] = useState(3);
  const [modelId, setModelId] = useState(FINE_TUNING_MODELS[0].id);

  const stats = useMemo(() => {
    const trainingTokens = exampleCount * avgTokensPerExample * epochs;
    const model = FINE_TUNING_MODELS.find((m) => m.id === modelId) ?? FINE_TUNING_MODELS[0];
    const totalCost = (trainingTokens / 1_000_000) * model.trainingCostPerMillion;

    const comparisons = [...FINE_TUNING_MODELS]
      .map((m) => ({ ...m, totalCost: (trainingTokens / 1_000_000) * m.trainingCostPerMillion }))
      .sort((a, b) => a.totalCost - b.totalCost);

    return { trainingTokens, totalCost, comparisons };
  }, [exampleCount, avgTokensPerExample, epochs, modelId]);

  const formatCost = (n: number) => (n < 0.01 && n > 0 ? `$${n.toFixed(6)}` : `$${n.toFixed(2)}`);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 bg-white border border-slate-100 rounded-3xl p-8">
        <div className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="example-count">Training Examples</Label>
            <Input id="example-count" type="number" min={0} value={exampleCount} onChange={(e) => setExampleCount(Math.max(0, Number(e.target.value)))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="avg-tokens">Average Tokens per Example</Label>
            <Input id="avg-tokens" type="number" min={0} value={avgTokensPerExample} onChange={(e) => setAvgTokensPerExample(Math.max(0, Number(e.target.value)))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="epochs">Training Epochs</Label>
            <Input id="epochs" type="number" min={1} value={epochs} onChange={(e) => setEpochs(Math.max(1, Number(e.target.value)))} />
            <p className="text-xs text-slate-400">Each epoch processes your full dataset once. 3–4 epochs is a common default.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="model">Model</Label>
            <Select value={modelId} onValueChange={setModelId}>
              <SelectTrigger id="model"><SelectValue /></SelectTrigger>
              <SelectContent>
                {FINE_TUNING_MODELS.map((m) => (
                  <SelectItem key={m.id} value={m.id}>{m.name} ({m.provider})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="bg-indigo-50 rounded-2xl p-6 flex flex-col justify-center space-y-4">
          <div>
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-1">Training Cost</p>
            <div className="flex items-center gap-2">
              <p className="text-4xl font-bold text-slate-900">{formatCost(stats.totalCost)}</p>
              <CopyButton value={stats.totalCost.toFixed(6)} />
            </div>
          </div>
          <div className="pt-2 border-t border-indigo-100">
            <p className="text-[11px] text-slate-500 uppercase tracking-widest">Total Training Tokens</p>
            <p className="font-bold text-slate-800">{stats.trainingTokens.toLocaleString()}</p>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            One-time training cost. Inference on the resulting fine-tuned model is billed separately, usually at a surcharge over the base model&apos;s standard rate.
          </p>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Model</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Provider</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Training Rate (1M tokens)</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Total Training Cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {stats.comparisons.map((m) => (
              <tr key={m.id} className={m.id === modelId ? "bg-indigo-50/50" : "hover:bg-slate-50/50"}>
                <td className="px-6 py-4 font-medium text-slate-700">{m.name}</td>
                <td className="px-6 py-4 text-slate-500">{m.provider}</td>
                <td className="px-6 py-4 font-mono text-slate-500 text-xs">${m.trainingCostPerMillion.toFixed(2)}</td>
                <td className="px-6 py-4 font-bold text-slate-800">{formatCost(m.totalCost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
