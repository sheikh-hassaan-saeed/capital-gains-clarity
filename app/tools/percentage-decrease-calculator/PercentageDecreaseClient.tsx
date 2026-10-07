"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TrendingDown, AlertTriangle } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";

type Mode = "find" | "apply" | "original";

const MODES: { id: Mode; label: string }[] = [
  { id: "find", label: "Find % Decrease" },
  { id: "apply", label: "Price After Decrease" },
  { id: "original", label: "Original Before Decrease" },
];

const fmt = (n: number, decimals = 2) => Number(n.toFixed(decimals)).toLocaleString("en-US", { maximumFractionDigits: decimals });

/** null = empty, NaN = not a number. */
function parse(raw: string): number | null {
  if (raw.trim() === "") return null;
  const n = Number(raw.replace(/,/g, ""));
  return Number.isFinite(n) ? n : NaN;
}

type Outcome =
  | { kind: "empty" }
  | { kind: "error"; message: string }
  | { kind: "increase"; percent: number; from: number; to: number }
  | { kind: "ok"; label: string; value: string; copy: string; detailLabel: string; detail: string; formula: string };

const inputClass = "w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold text-lg focus:outline-none focus:border-fuchsia-400 transition-colors";

export default function PercentageDecreaseClient() {
  const [mode, setMode] = useState<Mode>("find");
  const [original, setOriginal] = useState("80");
  const [newValue, setNewValue] = useState("60");
  const [base, setBase] = useState("80");
  const [percentOff, setPercentOff] = useState("25");
  const [finalPrice, setFinalPrice] = useState("60");
  const [percentOff2, setPercentOff2] = useState("25");

  const outcome = useMemo<Outcome>(() => {
    if (mode === "find") {
      const o = parse(original);
      const n = parse(newValue);
      if (o === null || n === null) return { kind: "empty" };
      if (Number.isNaN(o) || Number.isNaN(n)) return { kind: "error", message: "Enter valid numbers in both boxes." };
      if (o <= 0) return { kind: "error", message: "The original value must be greater than zero, since the decrease is measured against it." };
      if (n < 0) return { kind: "error", message: "The new value can't be negative for a percentage decrease." };
      const percent = ((o - n) / o) * 100;
      if (percent < 0) return { kind: "increase", percent: -percent, from: o, to: n };
      return {
        kind: "ok",
        label: "Percentage Decrease",
        value: `${fmt(percent)}%`,
        copy: `${fmt(percent)}%`,
        detailLabel: "Amount decreased",
        detail: fmt(o - n, 4),
        formula: `(${fmt(o, 4)} − ${fmt(n, 4)}) ÷ ${fmt(o, 4)} × 100 = ${fmt(percent)}%`,
      };
    }

    if (mode === "apply") {
      const b = parse(base);
      const p = parse(percentOff);
      if (b === null || p === null) return { kind: "empty" };
      if (Number.isNaN(b) || Number.isNaN(p)) return { kind: "error", message: "Enter valid numbers in both boxes." };
      if (p < 0) return { kind: "error", message: "A negative percentage would be an increase. Use the percentage increase calculator for that." };
      if (p > 100) return { kind: "error", message: "A decrease can't be more than 100%, because that would take the value below zero." };
      const result = b * (1 - p / 100);
      return {
        kind: "ok",
        label: "New Value",
        value: fmt(result),
        copy: fmt(result),
        detailLabel: "Amount saved",
        detail: fmt(b - result, 4),
        formula: `${fmt(b, 4)} × (1 − ${fmt(p, 4)} ÷ 100) = ${fmt(result)}`,
      };
    }

    const f = parse(finalPrice);
    const p = parse(percentOff2);
    if (f === null || p === null) return { kind: "empty" };
    if (Number.isNaN(f) || Number.isNaN(p)) return { kind: "error", message: "Enter valid numbers in both boxes." };
    if (p < 0) return { kind: "error", message: "A negative percentage would be an increase. Use the percentage increase calculator for that." };
    if (p >= 100) return { kind: "error", message: "The percentage must be below 100%, since a 100% decrease leaves nothing to work back from." };
    const result = f / (1 - p / 100);
    return {
      kind: "ok",
      label: "Original Value",
      value: fmt(result),
      copy: fmt(result),
      detailLabel: "Amount removed",
      detail: fmt(result - f, 4),
      formula: `${fmt(f, 4)} ÷ (1 − ${fmt(p, 4)} ÷ 100) = ${fmt(result)}`,
    };
  }, [mode, original, newValue, base, percentOff, finalPrice, percentOff2]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10 space-y-8">
      <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Calculation mode">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            onClick={() => setMode(m.id)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${mode === m.id ? "bg-fuchsia-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          {mode === "find" && (
            <>
              <div>
                <label htmlFor="pdec-original" className="block text-xs font-semibold text-slate-500 mb-2">Original value</label>
                <input id="pdec-original" type="text" inputMode="decimal" value={original} onChange={(e) => setOriginal(e.target.value)} placeholder="80" className={inputClass} />
              </div>
              <div>
                <label htmlFor="pdec-new" className="block text-xs font-semibold text-slate-500 mb-2">New value</label>
                <input id="pdec-new" type="text" inputMode="decimal" value={newValue} onChange={(e) => setNewValue(e.target.value)} placeholder="60" className={inputClass} />
              </div>
            </>
          )}
          {mode === "apply" && (
            <>
              <div>
                <label htmlFor="pdec-base" className="block text-xs font-semibold text-slate-500 mb-2">Original value</label>
                <input id="pdec-base" type="text" inputMode="decimal" value={base} onChange={(e) => setBase(e.target.value)} placeholder="80" className={inputClass} />
              </div>
              <div>
                <label htmlFor="pdec-off" className="block text-xs font-semibold text-slate-500 mb-2">Percentage off (%)</label>
                <input id="pdec-off" type="text" inputMode="decimal" value={percentOff} onChange={(e) => setPercentOff(e.target.value)} placeholder="25" className={inputClass} />
              </div>
            </>
          )}
          {mode === "original" && (
            <>
              <div>
                <label htmlFor="pdec-final" className="block text-xs font-semibold text-slate-500 mb-2">Value after the decrease</label>
                <input id="pdec-final" type="text" inputMode="decimal" value={finalPrice} onChange={(e) => setFinalPrice(e.target.value)} placeholder="60" className={inputClass} />
              </div>
              <div>
                <label htmlFor="pdec-off2" className="block text-xs font-semibold text-slate-500 mb-2">Percentage taken off (%)</label>
                <input id="pdec-off2" type="text" inputMode="decimal" value={percentOff2} onChange={(e) => setPercentOff2(e.target.value)} placeholder="25" className={inputClass} />
              </div>
            </>
          )}
        </div>

        {/* Results */}
        <div className="space-y-5">
          {outcome.kind === "empty" && (
            <div className="border-2 border-slate-100 bg-slate-50 rounded-3xl p-8 flex items-start gap-3">
              <TrendingDown className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-slate-500">Enter both values to see the result.</p>
            </div>
          )}
          {outcome.kind === "error" && (
            <div className="border-2 border-red-200 bg-red-50 rounded-3xl p-8 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-red-700">{outcome.message}</p>
            </div>
          )}
          {outcome.kind === "increase" && (
            <div className="border-2 border-amber-200 bg-amber-50 rounded-3xl p-8 space-y-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-bold text-amber-700">That&apos;s an increase, not a decrease</span>
              </div>
              <p className="text-sm text-amber-800 leading-relaxed">
                {fmt(outcome.to, 4)} is higher than {fmt(outcome.from, 4)}, so the value went up by {fmt(outcome.percent)}%. Use the{" "}
                <Link href="/tools/percentage-increase-calculator" className="font-bold underline">percentage increase calculator</Link> for this comparison.
              </p>
            </div>
          )}
          {outcome.kind === "ok" && (
            <>
              <div className="border-2 border-fuchsia-200 bg-fuchsia-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <TrendingDown className="w-5 h-5 text-fuchsia-600" />
                    <span className="text-sm font-bold text-fuchsia-600">{outcome.label}</span>
                  </div>
                  <CopyButton value={outcome.copy} />
                </div>
                <p className="text-4xl font-bold text-slate-900 font-mono">{outcome.value}</p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{outcome.detailLabel}</p>
                <p className="text-2xl font-bold text-slate-800">{outcome.detail}</p>
              </div>
              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
                <h3 className="text-sm font-bold text-slate-700 mb-4">Formula With Your Numbers</h3>
                <code className="block text-fuchsia-600 font-mono text-sm bg-fuchsia-50 px-3 py-2.5 rounded-lg overflow-x-auto">{outcome.formula}</code>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
