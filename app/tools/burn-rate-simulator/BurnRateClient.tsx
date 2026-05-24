"use client";

import { useState, useMemo } from "react";
import { TrendingDown, AlertTriangle, CheckCircle, Info } from "lucide-react";
import Link from "next/link";

function fmt(n: number, decimals = 0) {
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function fmtUSD(n: number) {
  if (Math.abs(n) >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (Math.abs(n) >= 1_000) return `$${(n / 1_000).toFixed(1)}k`;
  return `$${n.toFixed(0)}`;
}

export default function BurnRateClient() {
  const [cashOnHand, setCashOnHand] = useState(1500000);
  const [monthlyRevenue, setMonthlyRevenue] = useState(80000);
  const [monthlyExpenses, setMonthlyExpenses] = useState(200000);
  const [revenueGrowth, setRevenueGrowth] = useState(5); // % per month
  const [plannedFunding, setPlannedFunding] = useState(0);
  const [fundingMonth, setFundingMonth] = useState(6);

  const results = useMemo(() => {
    const grossBurn = monthlyExpenses;
    const netBurn = Math.max(0, monthlyExpenses - monthlyRevenue);
    const netBurnRaw = monthlyExpenses - monthlyRevenue;

    // Static runway (no growth assumed)
    const staticRunway = netBurnRaw > 0 ? cashOnHand / netBurnRaw : Infinity;

    // Monthly projections (up to 36 months)
    const months: {
      month: number;
      revenue: number;
      expenses: number;
      netBurn: number;
      cashBalance: number;
      label: string;
    }[] = [];

    let balance = cashOnHand;
    let rev = monthlyRevenue;
    let exhaustionMonth: number | null = null;

    for (let m = 1; m <= 36; m++) {
      rev = rev * (1 + revenueGrowth / 100);
      const nb = monthlyExpenses - rev;
      if (m === fundingMonth && plannedFunding > 0) {
        balance += plannedFunding;
      }
      balance -= nb;

      const label = `Mo ${m}`;
      months.push({ month: m, revenue: rev, expenses: monthlyExpenses, netBurn: nb, cashBalance: balance, label });

      if (balance <= 0 && exhaustionMonth === null) {
        exhaustionMonth = m;
      }
    }

    const dynamicRunway = exhaustionMonth ?? (balance > 0 ? 36 : null);
    const isRamenProfitable = netBurnRaw <= 0;

    return {
      grossBurn,
      netBurn,
      netBurnRaw,
      staticRunway,
      dynamicRunway,
      months,
      exhaustionMonth,
      isRamenProfitable,
      finalBalance: months[months.length - 1]?.cashBalance ?? 0,
    };
  }, [cashOnHand, monthlyRevenue, monthlyExpenses, revenueGrowth, plannedFunding, fundingMonth]);

  const runwayStatus =
    results.staticRunway === Infinity || results.isRamenProfitable
      ? "profitable"
      : results.staticRunway < 3
      ? "critical"
      : results.staticRunway < 9
      ? "warning"
      : "healthy";

  const statusConfig = {
    profitable: { label: "Ramen Profitable", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", bar: "bg-emerald-500", Icon: CheckCircle },
    critical: { label: "Critical — < 3 Months", color: "text-red-600", bg: "bg-red-50", border: "border-red-200", bar: "bg-red-500", Icon: AlertTriangle },
    warning: { label: "Warning — < 9 Months", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", bar: "bg-amber-400", Icon: AlertTriangle },
    healthy: { label: "Healthy Runway", color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-200", bar: "bg-indigo-500", Icon: CheckCircle },
  }[runwayStatus];

  const chartMonths = results.months.slice(0, 24);
  const maxBalance = Math.max(...chartMonths.map((m) => m.cashBalance), cashOnHand);
  const minBalance = Math.min(...chartMonths.map((m) => m.cashBalance), 0);
  const range = maxBalance - minBalance || 1;

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-800">Financial Inputs</h2>

          {[
            { label: "Cash on Hand ($)", value: cashOnHand, set: setCashOnHand, min: 0, max: 50_000_000, step: 50_000, prefix: "$" },
            { label: "Monthly Revenue ($)", value: monthlyRevenue, set: setMonthlyRevenue, min: 0, max: 5_000_000, step: 5_000, prefix: "$" },
            { label: "Monthly Expenses ($)", value: monthlyExpenses, set: setMonthlyExpenses, min: 0, max: 5_000_000, step: 5_000, prefix: "$" },
          ].map((field) => (
            <div key={field.label}>
              <label className="block text-xs font-semibold text-slate-500 mb-2">{field.label}</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">{field.prefix}</span>
                <input
                  type="number"
                  value={field.value}
                  onChange={(e) => field.set(Number(e.target.value))}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  className="w-full border-2 border-slate-100 rounded-xl py-3 pl-8 pr-4 text-slate-800 font-semibold focus:outline-none focus:border-rose-400 transition-colors"
                />
              </div>
            </div>
          ))}

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-xs font-semibold text-slate-500">Monthly Revenue Growth (%)</label>
              <span className="text-xs font-bold text-rose-600">{revenueGrowth}% / mo</span>
            </div>
            <input
              type="range"
              min={-10}
              max={30}
              step={0.5}
              value={revenueGrowth}
              onChange={(e) => setRevenueGrowth(Number(e.target.value))}
              className="w-full accent-rose-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>-10% (shrink)</span>
              <span>0%</span>
              <span>+30% (hypergrowth)</span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Planned Funding Round (optional)</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Amount ($)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                  <input
                    type="number"
                    value={plannedFunding}
                    onChange={(e) => setPlannedFunding(Number(e.target.value))}
                    min={0}
                    step={100_000}
                    className="w-full border-2 border-slate-100 rounded-xl py-3 pl-7 pr-3 text-slate-800 font-semibold focus:outline-none focus:border-rose-400 transition-colors text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Closing Month</label>
                <input
                  type="number"
                  value={fundingMonth}
                  onChange={(e) => setFundingMonth(Number(e.target.value))}
                  min={1}
                  max={36}
                  className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-rose-400 transition-colors text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-5">
          {/* Status */}
          <div className={`border-2 ${statusConfig.border} ${statusConfig.bg} rounded-3xl p-8`}>
            <div className="flex items-center gap-2 mb-5">
              <statusConfig.Icon className={`w-5 h-5 ${statusConfig.color}`} />
              <span className={`text-sm font-bold ${statusConfig.color}`}>{statusConfig.label}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Gross Burn</p>
                <p className="text-2xl font-bold text-slate-800">{fmtUSD(results.grossBurn)}<span className="text-sm font-medium text-slate-400">/mo</span></p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Net Burn</p>
                <p className={`text-2xl font-bold ${results.netBurnRaw <= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                  {results.netBurnRaw <= 0 ? `+${fmtUSD(Math.abs(results.netBurnRaw))}` : fmtUSD(results.netBurn)}
                  <span className="text-sm font-medium text-slate-400">/mo</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Static Runway</p>
                <p className="text-2xl font-bold text-slate-800">
                  {results.staticRunway === Infinity ? "∞" : `${results.staticRunway.toFixed(1)}`}
                  <span className="text-sm font-medium text-slate-400"> mo</span>
                </p>
                <p className="text-[10px] text-slate-400 mt-1">No growth assumed</p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Dynamic Runway</p>
                <p className="text-2xl font-bold text-slate-800">
                  {results.dynamicRunway === 36 ? "36+" : results.dynamicRunway === null ? "—" : `${results.dynamicRunway}`}
                  <span className="text-sm font-medium text-slate-400"> mo</span>
                </p>
                <p className="text-[10px] text-slate-400 mt-1">With {revenueGrowth}%/mo growth</p>
              </div>
            </div>
          </div>

          {/* Cash balance chart */}
          <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
            <h3 className="text-sm font-bold text-slate-700 mb-6">Cash Balance Projection (24 Months)</h3>
            <div className="relative h-40">
              <svg viewBox={`0 0 ${chartMonths.length * 10} 100`} className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="burnGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={runwayStatus === "profitable" || runwayStatus === "healthy" ? "#f43f5e" : "#f43f5e"} stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                {/* Zero line */}
                <line
                  x1="0"
                  y1={((maxBalance - 0) / range) * 100}
                  x2={chartMonths.length * 10}
                  y2={((maxBalance - 0) / range) * 100}
                  stroke="#e2e8f0"
                  strokeWidth="0.5"
                  strokeDasharray="2 2"
                />
                {/* Area */}
                <polyline
                  fill="url(#burnGrad)"
                  stroke="none"
                  points={[
                    `0,${100}`,
                    ...chartMonths.map((m, i) => `${i * 10 + 10},${Math.max(0, Math.min(100, ((maxBalance - m.cashBalance) / range) * 100))}`),
                    `${chartMonths.length * 10},100`,
                  ].join(" ")}
                />
                {/* Line */}
                <polyline
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  points={chartMonths
                    .map((m, i) => `${i * 10 + 10},${Math.max(0, Math.min(100, ((maxBalance - m.cashBalance) / range) * 100))}`)
                    .join(" ")}
                />
              </svg>
              <div className="absolute top-0 left-0 text-[10px] text-slate-400">{fmtUSD(maxBalance)}</div>
              <div className="absolute bottom-0 left-0 text-[10px] text-slate-400">{fmtUSD(Math.min(minBalance, 0))}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly table */}
      <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-700">Monthly Runway Projection</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {["Month", "Revenue", "Expenses", "Net Burn", "Cash Balance"].map((h) => (
                  <th key={h} className="text-left px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {results.months.slice(0, 18).map((m) => (
                <tr
                  key={m.month}
                  className={`hover:bg-slate-50/50 ${m.cashBalance <= 0 ? "bg-red-50/50" : m.month === fundingMonth && plannedFunding > 0 ? "bg-emerald-50/30" : ""}`}
                >
                  <td className="px-6 py-3 font-semibold text-slate-600">Month {m.month}</td>
                  <td className="px-6 py-3 font-mono text-emerald-600">{fmtUSD(m.revenue)}</td>
                  <td className="px-6 py-3 font-mono text-slate-500">{fmtUSD(m.expenses)}</td>
                  <td className={`px-6 py-3 font-mono font-semibold ${m.netBurn <= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                    {m.netBurn <= 0 ? `+${fmtUSD(Math.abs(m.netBurn))}` : `-${fmtUSD(m.netBurn)}`}
                  </td>
                  <td className={`px-6 py-3 font-mono font-bold ${m.cashBalance <= 0 ? "text-red-600" : "text-slate-800"}`}>
                    {fmtUSD(m.cashBalance)}
                    {m.month === fundingMonth && plannedFunding > 0 && (
                      <span className="ml-2 text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-bold">+funding</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Related tools */}
      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/saas-calculator" className="text-sm font-semibold text-emerald-600 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-xl transition-colors">
            SaaS Unit Economics (LTV & CAC) →
          </Link>
          <Link href="/tools/ai-token-calculator" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-colors">
            AI Token Cost Calculator →
          </Link>
          <Link href="/tools/context-window-estimator" className="text-sm font-semibold text-violet-600 hover:text-violet-800 bg-violet-50 hover:bg-violet-100 px-4 py-2 rounded-xl transition-colors">
            Context Window Estimator →
          </Link>
        </div>
      </div>
    </div>
  );
}
