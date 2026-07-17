"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import CopyButton from "@/components/tools/CopyButton";

/**
 * Modeled 2026 vector database rates, same convention as
 * EmbeddingCostCalculatorClient.tsx and AITokenCalculatorClient.tsx —
 * storage cost scales with vector count and dimensionality (more
 * dimensions means a larger raw vector, which is what actually drives
 * storage size in every real vector database), plus a separate per-query
 * rate. Not a live-sourced feed; update alongside the other 2026 pricing
 * tables if that convention changes.
 */
const VECTOR_DB_PROVIDERS = [
  { id: "pinecone", name: "Pinecone Serverless", storagePerMillionAt768Dim: 8.0, queryCostPerMillion: 0.4 },
  { id: "weaviate", name: "Weaviate Cloud", storagePerMillionAt768Dim: 6.5, queryCostPerMillion: 0.35 },
  { id: "qdrant", name: "Qdrant Cloud", storagePerMillionAt768Dim: 5.0, queryCostPerMillion: 0.3 },
];

const BASE_DIMENSION = 768;

export default function VectorDatabaseCostCalculatorClient() {
  const [vectorCount, setVectorCount] = useState(1_000_000);
  const [dimensions, setDimensions] = useState(768);
  const [monthlyQueries, setMonthlyQueries] = useState(100_000);

  const stats = useMemo(() => {
    const dimensionMultiplier = dimensions / BASE_DIMENSION;
    const millionVectors = vectorCount / 1_000_000;
    const millionQueries = monthlyQueries / 1_000_000;

    const results = VECTOR_DB_PROVIDERS.map((p) => {
      const storageCost = millionVectors * p.storagePerMillionAt768Dim * dimensionMultiplier;
      const queryCost = millionQueries * p.queryCostPerMillion;
      return { ...p, storageCost, queryCost, totalCost: storageCost + queryCost };
    }).sort((a, b) => a.totalCost - b.totalCost);

    return { results, cheapest: results[0] };
  }, [vectorCount, dimensions, monthlyQueries]);

  const formatCost = (n: number) => `$${n.toFixed(2)}`;

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 bg-white border border-slate-100 rounded-3xl p-8">
        <div className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="vector-count">Number of Vectors</Label>
            <Input id="vector-count" type="number" min={0} value={vectorCount} onChange={(e) => setVectorCount(Math.max(0, Number(e.target.value)))} />
            <p className="text-xs text-slate-400">One vector per embedded document or chunk.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="dimensions">Dimensions per Vector</Label>
            <Input id="dimensions" type="number" min={1} value={dimensions} onChange={(e) => setDimensions(Math.max(1, Number(e.target.value)))} />
            <p className="text-xs text-slate-400">Set by your embedding model — commonly 384, 768, or 1536.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="queries">Monthly Queries</Label>
            <Input id="queries" type="number" min={0} value={monthlyQueries} onChange={(e) => setMonthlyQueries(Math.max(0, Number(e.target.value)))} />
          </div>
        </div>

        <div className="bg-indigo-50 rounded-2xl p-6 flex flex-col justify-center space-y-4">
          <div>
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-1">Cheapest Option</p>
            <p className="text-lg font-bold text-slate-800">{stats.cheapest.name}</p>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-4xl font-bold text-slate-900">{formatCost(stats.cheapest.totalCost)}</p>
              <CopyButton value={stats.cheapest.totalCost.toFixed(2)} />
            </div>
            <p className="text-xs text-slate-500">per month</p>
          </div>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Provider</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Storage Cost</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Query Cost</th>
              <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Total / Month</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {stats.results.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-medium text-slate-700">{p.name}</td>
                <td className="px-6 py-4 text-slate-500">{formatCost(p.storageCost)}</td>
                <td className="px-6 py-4 text-slate-500">{formatCost(p.queryCost)}</td>
                <td className="px-6 py-4 font-bold text-slate-800">{formatCost(p.totalCost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-slate-400 mt-3">
          Self-hosting with pgvector or a similar open-source option has no per-vector or per-query fee, but shifts the cost to your own database infrastructure — not modeled here since it depends entirely on your existing hosting setup.
        </p>
      </div>
    </div>
  );
}
