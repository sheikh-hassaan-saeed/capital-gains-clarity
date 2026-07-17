"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import CopyButton from "@/components/tools/CopyButton";

/**
 * Modeled 2026 embedding rates, consistent in scale and provider lineup
 * with the generation-model rates in AITokenCalculatorClient.tsx (same
 * OpenAI/Anthropic-adjacent/Google/DeepSeek providers) — embeddings are
 * priced per token with no separate input/output split, and typically run
 * one to two orders of magnitude cheaper than generation, which these
 * figures reflect. Not a live-sourced feed; update alongside the token
 * calculator's MODELS array if that convention changes.
 */
const EMBEDDING_MODELS = [
  { id: "openai-embed-v4-small", name: "OpenAI Embedding v4 Small", provider: "OpenAI", costPerMillion: 0.02 },
  { id: "openai-embed-v4-large", name: "OpenAI Embedding v4 Large", provider: "OpenAI", costPerMillion: 0.13 },
  { id: "gemini-embed", name: "Gemini Embedding", provider: "Google", costPerMillion: 0.15 },
  { id: "cohere-embed-v4", name: "Cohere Embed v4", provider: "Cohere", costPerMillion: 0.1 },
  { id: "deepseek-embed", name: "DeepSeek Embed", provider: "DeepSeek", costPerMillion: 0.01 },
];

export default function EmbeddingCostCalculatorClient() {
  const [documentCount, setDocumentCount] = useState(10000);
  const [avgTokensPerDoc, setAvgTokensPerDoc] = useState(500);
  const [modelId, setModelId] = useState(EMBEDDING_MODELS[0].id);

  const stats = useMemo(() => {
    const totalTokens = documentCount * avgTokensPerDoc;
    const model = EMBEDDING_MODELS.find((m) => m.id === modelId) ?? EMBEDDING_MODELS[0];
    const totalCost = (totalTokens / 1_000_000) * model.costPerMillion;
    const costPer1000Docs = documentCount > 0 ? (totalCost / documentCount) * 1000 : 0;

    const comparisons = [...EMBEDDING_MODELS]
      .map((m) => ({ ...m, totalCost: (totalTokens / 1_000_000) * m.costPerMillion }))
      .sort((a, b) => a.totalCost - b.totalCost);

    return { totalTokens, totalCost, costPer1000Docs, comparisons };
  }, [documentCount, avgTokensPerDoc, modelId]);

  const formatCost = (n: number) => (n < 0.01 && n > 0 ? `$${n.toFixed(6)}` : `$${n.toFixed(4)}`);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 bg-white border border-slate-100 rounded-3xl p-8">
        <div className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="doc-count">Number of Documents</Label>
            <Input id="doc-count" type="number" min={0} value={documentCount} onChange={(e) => setDocumentCount(Math.max(0, Number(e.target.value)))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="avg-tokens">Average Tokens per Document</Label>
            <Input id="avg-tokens" type="number" min={0} value={avgTokensPerDoc} onChange={(e) => setAvgTokensPerDoc(Math.max(0, Number(e.target.value)))} />
            <p className="text-xs text-slate-400">A typical paragraph runs roughly 100–150 tokens; a full page is often 500–800.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="model">Embedding Model</Label>
            <Select value={modelId} onValueChange={setModelId}>
              <SelectTrigger id="model"><SelectValue /></SelectTrigger>
              <SelectContent>
                {EMBEDDING_MODELS.map((m) => (
                  <SelectItem key={m.id} value={m.id}>{m.name} ({m.provider})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="bg-indigo-50 rounded-2xl p-6 flex flex-col justify-center space-y-4">
          <div>
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-1">Total Cost</p>
            <div className="flex items-center gap-2">
              <p className="text-4xl font-bold text-slate-900">{formatCost(stats.totalCost)}</p>
              <CopyButton value={stats.totalCost.toFixed(6)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-indigo-100">
            <div>
              <p className="text-[11px] text-slate-500 uppercase tracking-widest">Total Tokens</p>
              <p className="font-bold text-slate-800">{stats.totalTokens.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500 uppercase tracking-widest">Cost / 1,000 Docs</p>
              <p className="font-bold text-slate-800">{formatCost(stats.costPer1000Docs)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Model</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Provider</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Rate (1M tokens)</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Total Cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {stats.comparisons.map((m) => (
              <tr key={m.id} className={m.id === modelId ? "bg-indigo-50/50" : "hover:bg-slate-50/50"}>
                <td className="px-6 py-4 font-medium text-slate-700">{m.name}</td>
                <td className="px-6 py-4 text-slate-500">{m.provider}</td>
                <td className="px-6 py-4 font-mono text-slate-500 text-xs">${m.costPerMillion.toFixed(2)}</td>
                <td className="px-6 py-4 font-bold text-slate-800">{formatCost(m.totalCost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
