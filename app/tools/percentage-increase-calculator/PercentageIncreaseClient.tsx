"use client";

import { useMemo, useState } from "react";
import { TrendingUp, TrendingDown, Minus, AlertTriangle } from "lucide-react";
import Link from "next/link";
import CopyButton from "@/components/tools/CopyButton";

type Mode = "change" | "newvalue";

export default function PercentageIncreaseClient() {
  const [mode, setMode] = useState<Mode>("change");

  const [original, setOriginal] = useState(120);
  const [newValue, setNewValue] = useState(150);

  const [baseValue, setBaseValue] = useState(120);
  const [percentChange, setPercentChange] = useState(25);

  const changeResult = useMemo(() => {
    if (original === 0) return { error: "Original value cannot be zero, since percentage change is undefined." };
    const absoluteChange = newValue - original;
    const percent = (absoluteChange / Math.abs(original)) * 100;
    const direction = percent > 0 ? "increase" : percent < 0 ? "decrease" : "no change";
    return { error: null, absoluteChange, percent, direction };
  }, [original, newValue]);

  const newValueResult = useMemo(() => {
    const absoluteChange = baseValue * (percentChange / 100);
    const result = baseValue + absoluteChange;
    const direction = percentChange > 0 ? "increase" : percentChange < 0 ? "decrease" : "no change";
    return { error: null, absoluteChange, result, direction };
  }, [baseValue, percentChange]);

  const DirectionIcon = mode === "change"
    ? (changeResult.direction === "increase" ? TrendingUp : changeResult.direction === "decrease" ? TrendingDown : Minus)
    : (newValueResult.direction === "increase" ? TrendingUp : newValueResult.direction === "decrease" ? TrendingDown : Minus);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="flex justify-center gap-2">
        <button
          type="button"
          onClick={() => setMode("change")}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${mode === "change" ? "bg-fuchsia-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}
        >
          Find % Change
        </button>
        <button
          type="button"
          onClick={() => setMode("newvalue")}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${mode === "newvalue" ? "bg-fuchsia-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}
        >
          Find New Value
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          {mode === "change" ? (
            <>
              <h2 className="text-base font-bold text-slate-800">Original and New Value</h2>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Original Value</label>
                <input type="number" value={original} onChange={(e) => setOriginal(Number(e.target.value))} placeholder="120" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-fuchsia-400 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">New Value</label>
                <input type="number" value={newValue} onChange={(e) => setNewValue(Number(e.target.value))} placeholder="150" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-fuchsia-400 transition-colors" />
              </div>
            </>
          ) : (
            <>
              <h2 className="text-base font-bold text-slate-800">Original Value and Percentage</h2>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Original Value</label>
                <input type="number" value={baseValue} onChange={(e) => setBaseValue(Number(e.target.value))} placeholder="120" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-fuchsia-400 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Percentage Change (%)</label>
                <input type="number" value={percentChange} onChange={(e) => setPercentChange(Number(e.target.value))} placeholder="25 (use negative for decrease)" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-fuchsia-400 transition-colors" />
                <p className="text-[11px] text-slate-400 mt-1.5">Enter a negative number for a percentage decrease.</p>
              </div>
            </>
          )}
        </div>

        {/* Results */}
        <div className="space-y-5">
          {mode === "change" && changeResult.error ? (
            <div className="border-2 border-red-200 bg-red-50 rounded-3xl p-8 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-red-700">{changeResult.error}</p>
            </div>
          ) : mode === "change" ? (
            <>
              <div className="border-2 border-fuchsia-200 bg-fuchsia-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <DirectionIcon className="w-5 h-5 text-fuchsia-600" />
                    <span className="text-sm font-bold text-fuchsia-600 capitalize">Percentage {changeResult.direction}</span>
                  </div>
                  <CopyButton value={`${changeResult.percent!.toFixed(2)}%`} />
                </div>
                <p className="text-4xl font-bold text-slate-900">{changeResult.percent! >= 0 ? "+" : ""}{changeResult.percent!.toFixed(2)}%</p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Absolute Change</p>
                <p className="text-2xl font-bold text-slate-800">{changeResult.absoluteChange! >= 0 ? "+" : ""}{changeResult.absoluteChange!.toLocaleString("en-US", { maximumFractionDigits: 4 })}</p>
              </div>
              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
                <h3 className="text-sm font-bold text-slate-700 mb-4">Formula With Your Numbers</h3>
                <code className="block text-fuchsia-600 font-mono text-sm bg-fuchsia-50 px-3 py-2.5 rounded-lg">
                  (({newValue} − {original}) ÷ {original}) × 100 = {changeResult.percent!.toFixed(2)}%
                </code>
              </div>
            </>
          ) : (
            <>
              <div className="border-2 border-fuchsia-200 bg-fuchsia-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <DirectionIcon className="w-5 h-5 text-fuchsia-600" />
                    <span className="text-sm font-bold text-fuchsia-600">New Value</span>
                  </div>
                  <CopyButton value={newValueResult.result.toLocaleString("en-US", { maximumFractionDigits: 4 })} />
                </div>
                <p className="text-4xl font-bold text-slate-900">{newValueResult.result.toLocaleString("en-US", { maximumFractionDigits: 4 })}</p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Absolute Change</p>
                <p className="text-2xl font-bold text-slate-800">{newValueResult.absoluteChange >= 0 ? "+" : ""}{newValueResult.absoluteChange.toLocaleString("en-US", { maximumFractionDigits: 4 })}</p>
              </div>
              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
                <h3 className="text-sm font-bold text-slate-700 mb-4">Formula With Your Numbers</h3>
                <code className="block text-fuchsia-600 font-mono text-sm bg-fuchsia-50 px-3 py-2.5 rounded-lg">
                  {baseValue} + ({baseValue} × {percentChange}%) = {newValueResult.result.toLocaleString("en-US", { maximumFractionDigits: 4 })}
                </code>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/decimal-to-fraction-calculator" className="text-sm font-semibold text-yellow-600 hover:text-yellow-800 bg-yellow-50 hover:bg-yellow-100 px-4 py-2 rounded-xl transition-colors">
            Decimal to Fraction Calculator →
          </Link>
          <Link href="/tools/gpa-calculator" className="text-sm font-semibold text-orange-600 hover:text-orange-800 bg-orange-50 hover:bg-orange-100 px-4 py-2 rounded-xl transition-colors">
            GPA Calculator →
          </Link>
          <Link href="/tools/tip-calculator" className="text-sm font-semibold text-lime-600 hover:text-lime-800 bg-lime-50 hover:bg-lime-100 px-4 py-2 rounded-xl transition-colors">
            Tip Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
