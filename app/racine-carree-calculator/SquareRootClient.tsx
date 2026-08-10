"use client";

import { useMemo, useState, KeyboardEvent } from "react";
import { Sigma, AlertTriangle, History, X } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";

const PRECISION_OPTIONS = [2, 4, 6, 8, 10] as const;
const EXAMPLE_INPUTS = [4, 9, 16, 25, 50, 100, 144, 225];
const MAX_HISTORY = 8;

interface HistoryEntry {
  id: number;
  input: number;
  display: string;
}

function isPerfectSquare(n: number): boolean {
  if (!Number.isInteger(n) || n < 0) return false;
  const root = Math.round(Math.sqrt(n));
  return root * root === n;
}

function trimTrailingZeros(fixed: string): string {
  if (!fixed.includes(".")) return fixed;
  return fixed.replace(/0+$/, "").replace(/\.$/, "");
}

/** Builds an exact decimal string from an integer root and a decimal-shift k, e.g. (15, 1) -> "1.5". No float division involved, so it can't reintroduce the noise this exists to avoid. */
function shiftDecimal(root: number, k: number): string {
  if (k === 0) return String(root);
  let digits = String(root);
  while (digits.length <= k) digits = "0" + digits;
  return `${digits.slice(0, digits.length - k)}.${digits.slice(digits.length - k)}`;
}

/**
 * A square root is only "exact" (displayable as a finite decimal, not a
 * rounded approximation) when n scaled by some power of 100 is itself a
 * perfect square integer. Checking that structurally — rather than trusting
 * Math.sqrt's floating-point output — is what stops large non-perfect
 * squares (e.g. 123456789) from being misreported as exact: naively
 * rounding sqrt() to kill binary-float noise also discards genuine
 * irrational digits once the integer part is large, producing false
 * positives.
 */
function findExactRoot(n: number, maxDecimals: number): string | null {
  for (let k = 0; k <= maxDecimals; k++) {
    const scaled = n * 10 ** (2 * k);
    if (scaled > Number.MAX_SAFE_INTEGER) break;
    const rounded = Math.round(scaled);
    if (Math.abs(scaled - rounded) > 1e-6) continue;
    const root = Math.round(Math.sqrt(rounded));
    if (root * root === rounded) return shiftDecimal(root, k);
  }
  return null;
}

interface FormattedRoot {
  display: string;
  /** True when the value shown is the real, exact square root — not a rounded approximation. */
  exact: boolean;
}

function formatRoot(n: number, precision: number): FormattedRoot {
  const exactValue = findExactRoot(n, precision);
  if (exactValue !== null) return { display: trimTrailingZeros(exactValue), exact: true };
  // Math.sqrt on a double can leave noise like 7.071067811865476 past the
  // digits that are actually meaningful — toPrecision(15) keeps that noise
  // out of the rounded display without discarding real precision.
  const approx = Number(Math.sqrt(n).toPrecision(15));
  return { display: approx.toFixed(precision), exact: false };
}

export default function SquareRootClient() {
  const [rawInput, setRawInput] = useState("144");
  const [precision, setPrecision] = useState<number>(4);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const parsed = rawInput.trim() === "" ? null : Number(rawInput);
  const isEmpty = rawInput.trim() === "";
  const isInvalid = !isEmpty && (Number.isNaN(parsed) || !Number.isFinite(parsed as number));
  const n = !isEmpty && !isInvalid ? (parsed as number) : null;

  const result = useMemo(() => {
    if (n === null || n < 0) return null;
    const root = formatRoot(n, precision);
    return { ...root, perfectSquare: isPerfectSquare(n) };
  }, [n, precision]);

  function handleCalculate() {
    if (n === null || n < 0 || !result) return;
    setHistory((prev) => [{ id: Date.now(), input: n, display: result.display }, ...prev].slice(0, MAX_HISTORY));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handleCalculate();
  }

  function handleExample(value: number) {
    setRawInput(String(value));
    const root = formatRoot(value, precision);
    setHistory((prev) => [{ id: Date.now(), input: value, display: root.display }, ...prev].slice(0, MAX_HISTORY));
  }

  function handleClear() {
    setRawInput("");
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10 space-y-8">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Input */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          <div>
            <label htmlFor="sqrt-input" className="block text-xs font-semibold text-slate-500 mb-2">
              Enter a number
            </label>
            <div className="flex gap-2">
              <input
                id="sqrt-input"
                type="text"
                inputMode="decimal"
                value={rawInput}
                onChange={(e) => setRawInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="144"
                aria-invalid={isInvalid}
                className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold text-lg focus:outline-none focus:border-fuchsia-400 transition-colors"
              />
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear input"
                className="shrink-0 w-12 flex items-center justify-center rounded-xl border-2 border-slate-100 text-slate-400 hover:text-slate-600 hover:border-slate-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Decimal precision</label>
            <div className="flex flex-wrap gap-2">
              {PRECISION_OPTIONS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPrecision(p)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    precision === p ? "bg-fuchsia-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {p} decimals
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCalculate}
            disabled={n === null || n < 0}
            className="w-full py-3.5 rounded-xl bg-fuchsia-500 text-white font-bold hover:bg-fuchsia-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Calculate Square Root
          </button>

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Example inputs</p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_INPUTS.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => handleExample(ex)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-50 text-slate-600 hover:bg-fuchsia-50 hover:text-fuchsia-600 transition-colors"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="space-y-5">
          {isInvalid && (
            <div className="border-2 border-red-200 bg-red-50 rounded-3xl p-8 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-red-700">Enter a valid number to calculate its square root.</p>
            </div>
          )}

          {isEmpty && (
            <div className="border-2 border-slate-100 bg-slate-50 rounded-3xl p-8 flex items-start gap-3">
              <Sigma className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-slate-500">Enter a number above to see its square root instantly.</p>
            </div>
          )}

          {n !== null && n < 0 && (
            <div className="border-2 border-amber-200 bg-amber-50 rounded-3xl p-8 space-y-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-bold text-amber-700">No real square root</span>
              </div>
              <p className="text-sm text-amber-800 leading-relaxed">
                √{n} is not a real number — no real number multiplied by itself produces a negative result. In the complex number system, negative numbers do have a square root, expressed using the imaginary unit <em>i</em> (where i² = −1):
              </p>
              <code className="block text-amber-800 font-mono text-sm bg-white/70 px-3 py-2.5 rounded-lg">
                √{n} = {formatRoot(Math.abs(n), precision).display}i, since ({formatRoot(Math.abs(n), precision).display}i)² = {n}
              </code>
            </div>
          )}

          {n !== null && n >= 0 && result && (
            <>
              <div className="border-2 border-fuchsia-200 bg-fuchsia-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <Sigma className="w-5 h-5 text-fuchsia-600" />
                    <span className="text-sm font-bold text-fuchsia-600">
                      {result.perfectSquare ? "Perfect Square" : result.exact ? "Exact Result" : "Approximate Result"}
                    </span>
                  </div>
                  <CopyButton value={result.display} />
                </div>
                <p className="text-4xl font-bold text-slate-900 font-mono">
                  √{n} {result.exact ? "=" : "≈"} {result.display}
                </p>
              </div>

              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-2">
                <h3 className="text-sm font-bold text-slate-700 mb-1">Calculation</h3>
                <code className="block text-fuchsia-600 font-mono text-sm bg-fuchsia-50 px-3 py-2.5 rounded-lg">
                  {result.display} × {result.display} {result.exact ? "=" : "≈"} {n}
                </code>
                <p className="text-slate-500 text-xs leading-relaxed pt-1">
                  {result.exact
                    ? `${result.display} is the square root of ${n} because ${result.display} × ${result.display} = ${n}.`
                    : `√${n} is irrational and cannot be written as an exact finite decimal. ${result.display} is ${n}'s square root rounded to ${precision} decimal places — pick a higher precision above for a closer approximation.`}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {history.length > 0 && (
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <History className="w-3.5 h-3.5" /> Calculation History
            </p>
            <button type="button" onClick={() => setHistory([])} className="text-xs font-semibold text-slate-400 hover:text-slate-600">
              Clear
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {history.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => setRawInput(String(entry.input))}
                className="text-xs font-mono font-semibold text-slate-600 bg-white border border-slate-200 hover:border-fuchsia-300 hover:text-fuchsia-600 px-3 py-1.5 rounded-lg transition-colors"
              >
                √{entry.input} = {entry.display}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
