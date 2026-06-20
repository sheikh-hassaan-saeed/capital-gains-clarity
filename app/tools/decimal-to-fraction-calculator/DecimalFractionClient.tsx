"use client";

import { useMemo, useState } from "react";
import { Divide, AlertTriangle } from "lucide-react";
import Link from "next/link";
import CopyButton from "@/components/tools/CopyButton";

type Mode = "toFraction" | "toDecimal";

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

const COMMON_FRACTIONS = [
  { fraction: "1/2", decimal: "0.5" },
  { fraction: "1/3", decimal: "0.333..." },
  { fraction: "2/3", decimal: "0.667..." },
  { fraction: "1/4", decimal: "0.25" },
  { fraction: "3/4", decimal: "0.75" },
  { fraction: "1/5", decimal: "0.2" },
  { fraction: "1/8", decimal: "0.125" },
  { fraction: "3/8", decimal: "0.375" },
  { fraction: "1/16", decimal: "0.0625" },
];

export default function DecimalFractionClient() {
  const [mode, setMode] = useState<Mode>("toFraction");
  const [decimalInput, setDecimalInput] = useState("0.625");
  const [numerator, setNumerator] = useState(3);
  const [denominator, setDenominator] = useState(8);

  const toFractionResult = useMemo(() => {
    const trimmed = decimalInput.trim();
    if (!/^-?\d*\.?\d*$/.test(trimmed) || trimmed === "" || trimmed === "-" || trimmed === ".") {
      return { error: "Enter a valid decimal number, such as 0.625." };
    }

    const isNegative = trimmed.startsWith("-");
    const unsigned = isNegative ? trimmed.slice(1) : trimmed;
    const [intPartRaw, decPartRaw = ""] = unsigned.split(".");
    const intPart = intPartRaw === "" ? "0" : intPartRaw;
    const decPart = decPartRaw.slice(0, 12);

    if (decPart === "") {
      const value = Number(intPart) * (isNegative ? -1 : 1);
      return { error: null, unsimplified: `${value}/1`, simplified: `${value}/1`, mixed: null, decimalPlaces: 0 };
    }

    const denominatorVal = Math.pow(10, decPart.length);
    const numeratorFull = Number(intPart + decPart) * (isNegative ? -1 : 1);

    const divisor = gcd(numeratorFull, denominatorVal);
    const simplifiedNum = numeratorFull / divisor;
    const simplifiedDen = denominatorVal / divisor;

    const wholePart = Math.trunc(numeratorFull / denominatorVal);
    const remainderNum = Math.abs(numeratorFull % denominatorVal);
    const remainderDivisor = gcd(remainderNum, denominatorVal);
    const mixedNum = remainderNum / remainderDivisor;
    const mixedDen = denominatorVal / remainderDivisor;

    return {
      error: null,
      unsimplified: `${numeratorFull}/${denominatorVal}`,
      simplified: `${simplifiedNum}/${simplifiedDen}`,
      mixed: wholePart !== 0 && remainderNum !== 0 ? `${wholePart} ${mixedNum}/${mixedDen}` : null,
      decimalPlaces: decPart.length,
      intPart,
      decPart,
      denominatorVal,
      numeratorFull,
      divisor,
    };
  }, [decimalInput]);

  const toDecimalResult = useMemo(() => {
    if (denominator === 0) return { error: "Denominator cannot be zero." };
    const value = numerator / denominator;
    const divisor = gcd(numerator, denominator);
    const simplifiedNum = numerator / divisor;
    const simplifiedDen = denominator / divisor;
    return { error: null, value, simplifiedNum, simplifiedDen };
  }, [numerator, denominator]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="flex justify-center gap-2">
        <button type="button" onClick={() => setMode("toFraction")} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${mode === "toFraction" ? "bg-yellow-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}>
          Decimal to Fraction
        </button>
        <button type="button" onClick={() => setMode("toDecimal")} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${mode === "toDecimal" ? "bg-yellow-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}>
          Fraction to Decimal
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          {mode === "toFraction" ? (
            <>
              <h2 className="text-base font-bold text-slate-800">Decimal Number</h2>
              <input
                type="text"
                value={decimalInput}
                onChange={(e) => setDecimalInput(e.target.value)}
                placeholder="0.625"
                className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-yellow-500 transition-colors"
              />
            </>
          ) : (
            <>
              <h2 className="text-base font-bold text-slate-800">Fraction</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-2">Numerator</label>
                  <input type="number" value={numerator} onChange={(e) => setNumerator(Number(e.target.value))} placeholder="3" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-yellow-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-2">Denominator</label>
                  <input type="number" value={denominator} onChange={(e) => setDenominator(Number(e.target.value))} placeholder="8" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-yellow-500 transition-colors" />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Results */}
        <div className="space-y-5">
          {mode === "toFraction" ? (
            toFractionResult.error ? (
              <div className="border-2 border-red-200 bg-red-50 rounded-3xl p-8 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm font-semibold text-red-700">{toFractionResult.error}</p>
              </div>
            ) : (
              <>
                <div className="border-2 border-yellow-300 bg-yellow-50 rounded-3xl p-8">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <Divide className="w-5 h-5 text-yellow-700" />
                      <span className="text-sm font-bold text-yellow-700">Simplified Fraction</span>
                    </div>
                    <CopyButton value={toFractionResult.simplified!} />
                  </div>
                  <p className="text-4xl font-bold text-slate-900">{toFractionResult.simplified}</p>
                  {toFractionResult.mixed && <p className="text-sm text-slate-500 mt-1">Mixed number: {toFractionResult.mixed}</p>}
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Unsimplified Fraction</p>
                  <p className="text-2xl font-bold text-slate-800">{toFractionResult.unsimplified}</p>
                </div>

                {toFractionResult.decimalPlaces! > 0 && (
                  <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
                    <h3 className="text-sm font-bold text-slate-700 mb-4">Simplification Steps</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between border-b border-slate-50 pb-2">
                        <span className="text-slate-500">1. Write as a fraction over a power of 10</span>
                        <span className="font-mono font-semibold text-slate-700">{toFractionResult.unsimplified}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-50 pb-2">
                        <span className="text-slate-500">2. Find the greatest common divisor</span>
                        <span className="font-mono font-semibold text-slate-700">GCD = {toFractionResult.divisor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">3. Divide numerator and denominator by the GCD</span>
                        <span className="font-mono font-semibold text-yellow-700">{toFractionResult.simplified}</span>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )
          ) : toDecimalResult.error ? (
            <div className="border-2 border-red-200 bg-red-50 rounded-3xl p-8 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-red-700">{toDecimalResult.error}</p>
            </div>
          ) : (
            <>
              <div className="border-2 border-yellow-300 bg-yellow-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <Divide className="w-5 h-5 text-yellow-700" />
                    <span className="text-sm font-bold text-yellow-700">Decimal Value</span>
                  </div>
                  <CopyButton value={toDecimalResult.value!.toString()} />
                </div>
                <p className="text-4xl font-bold text-slate-900">{toDecimalResult.value}</p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Simplified Fraction</p>
                <p className="text-2xl font-bold text-slate-800">{toDecimalResult.simplifiedNum}/{toDecimalResult.simplifiedDen}</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Common fractions reference */}
      <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-700">Common Fractions Reference</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {["Fraction", "Decimal"].map((h) => (
                  <th key={h} className="text-left px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {COMMON_FRACTIONS.map((row) => (
                <tr key={row.fraction} className="hover:bg-slate-50/50">
                  <td className="px-6 py-3 font-semibold text-slate-600">{row.fraction}</td>
                  <td className="px-6 py-3 font-mono text-yellow-700">{row.decimal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/percentage-increase-calculator" className="text-sm font-semibold text-fuchsia-600 hover:text-fuchsia-800 bg-fuchsia-50 hover:bg-fuchsia-100 px-4 py-2 rounded-xl transition-colors">
            Percentage Increase Calculator →
          </Link>
          <Link href="/tools/square-footage-calculator" className="text-sm font-semibold text-amber-600 hover:text-amber-800 bg-amber-50 hover:bg-amber-100 px-4 py-2 rounded-xl transition-colors">
            Square Footage Calculator →
          </Link>
          <Link href="/tools/gpa-calculator" className="text-sm font-semibold text-orange-600 hover:text-orange-800 bg-orange-50 hover:bg-orange-100 px-4 py-2 rounded-xl transition-colors">
            GPA Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
