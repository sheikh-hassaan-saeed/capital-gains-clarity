"use client";

import { useMemo, useState } from "react";
import { Scale, AlertTriangle } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";

const EXAMPLES: [number, number][] = [[50, 80], [100, 120], [20, 30], [8, 12]];

const fmt = (n: number, decimals = 2) => Number(n.toFixed(decimals)).toLocaleString("en-US", { maximumFractionDigits: decimals });
const signed = (n: number) => `${n >= 0 ? "+" : "−"}${fmt(Math.abs(n))}%`;

/** null = empty, NaN = not a number. */
function parse(raw: string): number | null {
  if (raw.trim() === "") return null;
  const n = Number(raw.replace(/,/g, ""));
  return Number.isFinite(n) ? n : NaN;
}

type Result =
  | { kind: "empty" }
  | { kind: "invalid" }
  | { kind: "negative" }
  | { kind: "ok"; a: number; b: number; average: number; difference: number; percent: number; changeAB: number | null; changeBA: number | null };

export default function PercentageDifferenceClient() {
  const [aRaw, setARaw] = useState("50");
  const [bRaw, setBRaw] = useState("80");

  const result = useMemo<Result>(() => {
    const a = parse(aRaw);
    const b = parse(bRaw);
    if (a === null || b === null) return { kind: "empty" };
    if (Number.isNaN(a) || Number.isNaN(b)) return { kind: "invalid" };
    if (a < 0 || b < 0) return { kind: "negative" };
    const average = (a + b) / 2;
    const difference = Math.abs(a - b);
    const percent = average === 0 ? 0 : (difference / average) * 100;
    return {
      kind: "ok",
      a,
      b,
      average,
      difference,
      percent,
      changeAB: a > 0 ? ((b - a) / a) * 100 : null,
      changeBA: b > 0 ? ((a - b) / b) * 100 : null,
    };
  }, [aRaw, bRaw]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          <div>
            <label htmlFor="pd-a" className="block text-xs font-semibold text-slate-500 mb-2">First number (A)</label>
            <input
              id="pd-a"
              type="text"
              inputMode="decimal"
              value={aRaw}
              onChange={(e) => setARaw(e.target.value)}
              placeholder="50"
              className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold text-lg focus:outline-none focus:border-fuchsia-400 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="pd-b" className="block text-xs font-semibold text-slate-500 mb-2">Second number (B)</label>
            <input
              id="pd-b"
              type="text"
              inputMode="decimal"
              value={bRaw}
              onChange={(e) => setBRaw(e.target.value)}
              placeholder="80"
              className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold text-lg focus:outline-none focus:border-fuchsia-400 transition-colors"
            />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Examples</p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLES.map(([a, b]) => (
                <button
                  key={`${a}-${b}`}
                  type="button"
                  onClick={() => { setARaw(String(a)); setBRaw(String(b)); }}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-50 text-slate-600 hover:bg-fuchsia-50 hover:text-fuchsia-600 transition-colors"
                >
                  {a} and {b}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-5">
          {result.kind === "empty" && (
            <div className="border-2 border-slate-100 bg-slate-50 rounded-3xl p-8 flex items-start gap-3">
              <Scale className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-slate-500">Enter two numbers to see the percentage difference.</p>
            </div>
          )}
          {result.kind === "invalid" && (
            <div className="border-2 border-red-200 bg-red-50 rounded-3xl p-8 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-red-700">Enter valid numbers in both boxes.</p>
            </div>
          )}
          {result.kind === "negative" && (
            <div className="border-2 border-amber-200 bg-amber-50 rounded-3xl p-8 space-y-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-bold text-amber-700">Use non-negative numbers</span>
              </div>
              <p className="text-sm text-amber-800 leading-relaxed">
                Percentage difference is defined for quantities like prices, measurements, and counts. With a negative number the average can land near zero, which would make the percentage meaningless.
              </p>
            </div>
          )}
          {result.kind === "ok" && (
            <>
              <div className="border-2 border-fuchsia-200 bg-fuchsia-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <Scale className="w-5 h-5 text-fuchsia-600" />
                    <span className="text-sm font-bold text-fuchsia-600">Percentage Difference</span>
                  </div>
                  <CopyButton value={`${fmt(result.percent)}%`} />
                </div>
                <p className="text-4xl font-bold text-slate-900 font-mono">{fmt(result.percent)}%</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-2xl p-5 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Absolute difference</p>
                  <p className="text-2xl font-bold text-slate-800">{fmt(result.difference, 4)}</p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Average (reference)</p>
                  <p className="text-2xl font-bold text-slate-800">{fmt(result.average, 4)}</p>
                </div>
              </div>

              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-700 mb-3">Formula With Your Numbers</h3>
                  <code className="block text-fuchsia-600 font-mono text-sm bg-fuchsia-50 px-3 py-2.5 rounded-lg">
                    |{fmt(result.a, 4)} − {fmt(result.b, 4)}| ÷ (({fmt(result.a, 4)} + {fmt(result.b, 4)}) ÷ 2) × 100 = {fmt(result.percent)}%
                  </code>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-700 mb-2">Compared With Percentage Change</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {result.changeAB !== null && <>From A to B: <strong className="text-slate-700">{signed(result.changeAB)}</strong>. </>}
                    {result.changeBA !== null && <>From B to A: <strong className="text-slate-700">{signed(result.changeBA)}</strong>. </>}
                    Percentage change depends on which number you start from. Percentage difference treats both equally, so it is {fmt(result.percent)}% either way.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
