"use client";

import { useState, useMemo } from "react";
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from "lucide-react";
import Link from "next/link";

function fmt(n: number) {
  if (Math.abs(n) >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (Math.abs(n) >= 1_000) return `$${(n / 1_000).toFixed(1)}k`;
  return `$${n.toFixed(0)}`;
}

function fmtPct(n: number) {
  return `${n >= 0 ? "+" : ""}${n.toFixed(1)}%`;
}

export default function MRRCalculatorClient() {
  const [startingMrr, setStartingMrr] = useState(50000);
  const [newMrr, setNewMrr] = useState(8000);
  const [expansionMrr, setExpansionMrr] = useState(3000);
  const [contractionMrr, setContractionMrr] = useState(1500);
  const [churnedMrr, setChurnedMrr] = useState(2500);
  const [projectionMonths, setProjectionMonths] = useState(12);
  const [growthMode, setGrowthMode] = useState<"flat" | "compound">("compound");
  const [compoundRate, setCompoundRate] = useState(5); // % monthly growth on new MRR

  const metrics = useMemo(() => {
    const netNewMrr = newMrr + expansionMrr - contractionMrr - churnedMrr;
    const endMrr = startingMrr + netNewMrr;
    const arr = endMrr * 12;
    const momGrowth = startingMrr > 0 ? (netNewMrr / startingMrr) * 100 : 0;
    const churnRate = startingMrr > 0 ? (churnedMrr / startingMrr) * 100 : 0;
    const expansionRate = startingMrr > 0 ? (expansionMrr / startingMrr) * 100 : 0;
    const nrr = startingMrr > 0 ? ((startingMrr + expansionMrr - contractionMrr - churnedMrr) / startingMrr) * 100 : 100;

    // Monthly projection table
    const projection: { month: number; mrr: number; arr: number; netNew: number }[] = [];
    let mrr = startingMrr;
    let currentNew = newMrr;

    for (let m = 1; m <= projectionMonths; m++) {
      if (growthMode === "compound" && m > 1) {
        currentNew = currentNew * (1 + compoundRate / 100);
      }
      const nn = currentNew + expansionMrr - contractionMrr - churnedMrr;
      mrr = mrr + nn;
      projection.push({ month: m, mrr, arr: mrr * 12, netNew: nn });
    }

    const finalMrr = projection[projection.length - 1]?.mrr ?? endMrr;
    const totalGrowthPct = startingMrr > 0 ? ((finalMrr - startingMrr) / startingMrr) * 100 : 0;

    return {
      netNewMrr,
      endMrr,
      arr,
      momGrowth,
      churnRate,
      expansionRate,
      nrr,
      projection,
      finalMrr,
      totalGrowthPct,
    };
  }, [startingMrr, newMrr, expansionMrr, contractionMrr, churnedMrr, projectionMonths, growthMode, compoundRate]);

  const mrrComponents = [
    { label: "New MRR", value: newMrr, color: "bg-emerald-500", textColor: "text-emerald-600", sign: "+" },
    { label: "Expansion MRR", value: expansionMrr, color: "bg-sky-500", textColor: "text-sky-600", sign: "+" },
    { label: "Contraction MRR", value: contractionMrr, color: "bg-amber-400", textColor: "text-amber-600", sign: "−" },
    { label: "Churned MRR", value: churnedMrr, color: "bg-red-500", textColor: "text-red-600", sign: "−" },
  ];

  const maxMrr = Math.max(...metrics.projection.map((p) => p.mrr));

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-800">Monthly Revenue Inputs</h2>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Starting MRR</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">$</span>
              <input type="number" value={startingMrr} onChange={(e) => setStartingMrr(Number(e.target.value))} min={0} step={1000}
                className="w-full border-2 border-slate-100 rounded-xl py-3 pl-8 pr-4 text-slate-800 font-semibold focus:outline-none focus:border-emerald-400 transition-colors" />
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">MRR Movement Components</p>
            {[
              { label: "New MRR (new customers)", value: newMrr, set: setNewMrr, color: "focus:border-emerald-400" },
              { label: "Expansion MRR (upsells/upgrades)", value: expansionMrr, set: setExpansionMrr, color: "focus:border-sky-400" },
              { label: "Contraction MRR (downgrades)", value: contractionMrr, set: setContractionMrr, color: "focus:border-amber-400" },
              { label: "Churned MRR (cancellations)", value: churnedMrr, set: setChurnedMrr, color: "focus:border-red-400" },
            ].map((field) => (
              <div key={field.label} className="flex items-center gap-3">
                <label className="text-xs font-medium text-slate-500 w-48 shrink-0">{field.label}</label>
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                  <input type="number" value={field.value} onChange={(e) => field.set(Number(e.target.value))} min={0} step={500}
                    className={`w-full border-2 border-slate-100 rounded-xl py-2.5 pl-7 pr-3 text-slate-800 font-semibold focus:outline-none ${field.color} transition-colors text-sm`} />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Projection Settings</p>
            <div className="flex gap-2">
              <button onClick={() => setGrowthMode("flat")} className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${growthMode === "flat" ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>Flat (No Growth)</button>
              <button onClick={() => setGrowthMode("compound")} className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${growthMode === "compound" ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>Compound Growth</button>
            </div>
            {growthMode === "compound" && (
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-500">Monthly growth on New MRR</label>
                  <span className="text-xs font-bold text-emerald-600">{compoundRate}%/mo</span>
                </div>
                <input type="range" min={0} max={30} step={0.5} value={compoundRate} onChange={(e) => setCompoundRate(Number(e.target.value))} className="w-full accent-emerald-500" />
              </div>
            )}
            <div className="flex items-center gap-3">
              <label className="text-xs font-semibold text-slate-500 w-36 shrink-0">Projection Months</label>
              <input type="number" min={1} max={36} value={projectionMonths} onChange={(e) => setProjectionMonths(Number(e.target.value))}
                className="w-24 border-2 border-slate-100 rounded-xl py-2 px-3 text-slate-800 font-semibold focus:outline-none focus:border-emerald-400 text-sm" />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-5">
          {/* MRR movement card */}
          <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5">This Month's MRR Movement</h3>
            <div className="space-y-3 mb-6">
              {mrrComponents.map((comp) => {
                const total = newMrr + expansionMrr + contractionMrr + churnedMrr || 1;
                const pct = (comp.value / total) * 100;
                return (
                  <div key={comp.label}>
                    <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                      <span>{comp.sign} {comp.label}</span>
                      <span className={comp.textColor}>{fmt(comp.value)}</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${comp.color} rounded-full transition-all duration-300`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className={`border-t-2 pt-5 flex justify-between items-center ${metrics.netNewMrr >= 0 ? "border-emerald-100" : "border-red-100"}`}>
              <span className="text-sm font-bold text-slate-700">Net New MRR</span>
              <span className={`text-2xl font-bold ${metrics.netNewMrr >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                {metrics.netNewMrr >= 0 ? "+" : ""}{fmt(metrics.netNewMrr)}
              </span>
            </div>
          </div>

          {/* Key metrics */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "End-of-Month MRR", value: fmt(metrics.endMrr), sub: "After this month's movement", color: "text-slate-800" },
              { label: "ARR (Annualized)", value: fmt(metrics.arr), sub: "MRR × 12", color: "text-slate-800" },
              { label: "MoM Growth", value: fmtPct(metrics.momGrowth), sub: "Net new / starting MRR", color: metrics.momGrowth >= 0 ? "text-emerald-600" : "text-red-600" },
              { label: "Net Revenue Retention", value: `${metrics.nrr.toFixed(1)}%`, sub: "> 100% = expansion", color: metrics.nrr >= 100 ? "text-emerald-600" : "text-amber-600" },
              { label: "MRR Churn Rate", value: `${metrics.churnRate.toFixed(1)}%`, sub: "Churned / starting MRR", color: metrics.churnRate < 2 ? "text-emerald-600" : metrics.churnRate < 5 ? "text-amber-600" : "text-red-600" },
              { label: "Expansion Rate", value: `${metrics.expansionRate.toFixed(1)}%`, sub: "Expansion / starting MRR", color: "text-sky-600" },
            ].map((m) => (
              <div key={m.label} className="bg-white border-2 border-slate-100 rounded-2xl p-5">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{m.label}</p>
                <p className={`text-xl font-bold ${m.color}`}>{m.value}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{m.sub}</p>
              </div>
            ))}
          </div>

          {/* Projection end state */}
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">
              {projectionMonths}-Month Projection
            </p>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-2xl font-bold text-slate-800">{fmt(metrics.finalMrr)} MRR</p>
                <p className="text-xs text-slate-500">{fmt(metrics.finalMrr * 12)} ARR</p>
              </div>
              <div className={`flex items-center gap-1 text-lg font-bold ${metrics.totalGrowthPct >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                {metrics.totalGrowthPct >= 0 ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                {fmtPct(metrics.totalGrowthPct)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projection table */}
      <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden shadow-sm">
        <div className="px-8 py-5 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-sm font-bold text-slate-700">Monthly MRR Projection</h3>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{growthMode === "compound" ? `${compoundRate}%/mo compound growth` : "Flat inputs"}</span>
        </div>

        {/* Inline bar chart */}
        <div className="px-8 py-4 border-b border-slate-50">
          <div className="flex items-end gap-1 h-16">
            {metrics.projection.map((p) => (
              <div
                key={p.month}
                className="flex-1 bg-emerald-100 rounded-t hover:bg-emerald-200 transition-colors"
                style={{ height: `${maxMrr > 0 ? (p.mrr / maxMrr) * 100 : 0}%` }}
                title={`Month ${p.month}: ${fmt(p.mrr)}`}
              />
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>Month 1</span>
            <span>Month {projectionMonths}</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {["Month", "MRR", "ARR", "Net New MRR", "MoM Δ"].map((h) => (
                  <th key={h} className="text-left px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {metrics.projection.map((p, idx) => {
                const prevMrr = idx === 0 ? startingMrr : metrics.projection[idx - 1].mrr;
                const delta = prevMrr > 0 ? ((p.mrr - prevMrr) / prevMrr) * 100 : 0;
                return (
                  <tr key={p.month} className="hover:bg-slate-50/50">
                    <td className="px-6 py-3 font-semibold text-slate-600">Month {p.month}</td>
                    <td className="px-6 py-3 font-mono font-bold text-slate-800">{fmt(p.mrr)}</td>
                    <td className="px-6 py-3 font-mono text-slate-500">{fmt(p.arr)}</td>
                    <td className={`px-6 py-3 font-mono font-semibold ${p.netNew >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                      {p.netNew >= 0 ? "+" : ""}{fmt(p.netNew)}
                    </td>
                    <td className={`px-6 py-3 font-mono text-xs ${delta >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                      {fmtPct(delta)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Related tools */}
      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/saas-calculator" className="text-sm font-semibold text-emerald-600 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-xl transition-colors">SaaS Unit Economics (LTV & CAC) →</Link>
          <Link href="/tools/burn-rate-simulator" className="text-sm font-semibold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-4 py-2 rounded-xl transition-colors">Burn Rate & Runway Simulator →</Link>
          <Link href="/tools/ai-token-calculator" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-colors">AI Token Cost Calculator →</Link>
        </div>
      </div>
    </div>
  );
}
