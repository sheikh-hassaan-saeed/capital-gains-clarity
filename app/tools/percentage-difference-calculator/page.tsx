import Link from "next/link";
import { percentageDifferenceCalculator } from "@/lib/content/tools/percentage-difference-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import PercentageDifferenceClient from "./PercentageDifferenceClient";

export const metadata = buildContentMetadata(percentageDifferenceCalculator);

// Every figure below is computed, not typed, so the examples can't drift out of sync with the formula.
const fmt = (n: number, decimals = 2) => Number(n.toFixed(decimals)).toLocaleString("en-US", { maximumFractionDigits: decimals });
const percentDifference = (a: number, b: number) => (Math.abs(a - b) / ((a + b) / 2)) * 100;
const percentChange = (from: number, to: number) => ((to - from) / from) * 100;
const signed = (n: number) => `${n >= 0 ? "+" : "−"}${fmt(Math.abs(n))}%`;

const EXAMPLES: [number, number][] = [[50, 80], [100, 120], [20, 30], [8, 12], [1000, 1500], [45, 55]];
const COMPARISON: [number, number][] = [[50, 80], [100, 120], [20, 30], [40, 60]];

const STEP_A = 50;
const STEP_B = 80;
const stepDifference = Math.abs(STEP_A - STEP_B);
const stepAverage = (STEP_A + STEP_B) / 2;

export default function PercentageDifferenceCalculatorPage() {
  return (
    <ToolPageLayout
      tool={percentageDifferenceCalculator}
      extraContent={
        <>
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Calculate Percentage Difference Between Two Numbers</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Take two numbers, {STEP_A} and {STEP_B}. Here is the full calculation, one step at a time.
            </p>
            <ol className="space-y-3">
              {[
                { step: "Find the absolute difference", math: `|${STEP_A} − ${STEP_B}| = ${fmt(stepDifference)}`, note: "Subtract the smaller number from the larger one so the result is positive." },
                { step: "Find the average of the two numbers", math: `(${STEP_A} + ${STEP_B}) ÷ 2 = ${fmt(stepAverage)}`, note: "Add them and divide by 2. This is the reference the gap is measured against." },
                { step: "Divide the difference by the average", math: `${fmt(stepDifference)} ÷ ${fmt(stepAverage)} = ${fmt(stepDifference / stepAverage, 4)}`, note: "This gives the difference as a decimal fraction of the average." },
                { step: "Multiply by 100", math: `${fmt(stepDifference / stepAverage, 4)} × 100 = ${fmt(percentDifference(STEP_A, STEP_B))}%`, note: "That's the percentage difference." },
              ].map((s, i) => (
                <li key={s.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-7 h-7 rounded-full bg-fuchsia-50 text-fuchsia-600 text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</div>
                  <div className="space-y-1.5 min-w-0">
                    <p className="font-bold text-slate-800 text-sm">{s.step}</p>
                    <code className="block bg-fuchsia-50 text-fuchsia-600 px-3 py-1.5 rounded-lg text-xs font-mono overflow-x-auto">{s.math}</code>
                    <p className="text-slate-500 text-xs leading-relaxed">{s.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Percentage Difference Examples</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">A</th>
                    <th className="p-3">B</th>
                    <th className="p-3">Difference</th>
                    <th className="p-3">Average</th>
                    <th className="p-3">Percentage difference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {EXAMPLES.map(([a, b]) => (
                    <tr key={`${a}-${b}`}>
                      <td className="p-3 font-semibold text-slate-700">{fmt(a)}</td>
                      <td className="p-3 font-semibold text-slate-700">{fmt(b)}</td>
                      <td className="p-3 font-mono">{fmt(Math.abs(a - b))}</td>
                      <td className="p-3 font-mono">{fmt((a + b) / 2)}</td>
                      <td className="p-3 font-mono font-bold text-fuchsia-600">{fmt(percentDifference(a, b))}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Percentage Difference vs Percentage Change</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              The two measures answer different questions. Percentage change asks how much a value moved from a starting point, so the answer depends on direction. Percentage difference asks how far apart two values are, with no starting point, so the answer is the same in both directions.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">A</th>
                    <th className="p-3">B</th>
                    <th className="p-3">Change A to B</th>
                    <th className="p-3">Change B to A</th>
                    <th className="p-3">Percentage difference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMPARISON.map(([a, b]) => (
                    <tr key={`${a}-${b}`}>
                      <td className="p-3 font-semibold text-slate-700">{fmt(a)}</td>
                      <td className="p-3 font-semibold text-slate-700">{fmt(b)}</td>
                      <td className="p-3 font-mono">{signed(percentChange(a, b))}</td>
                      <td className="p-3 font-mono">{signed(percentChange(b, a))}</td>
                      <td className="p-3 font-mono font-bold text-fuchsia-600">{fmt(percentDifference(a, b))}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              If one value is clearly the original, such as last year&apos;s sales compared with this year&apos;s, use the <Link href="/tools/percentage-increase-calculator" className="text-fuchsia-600 font-medium hover:underline">percentage increase calculator</Link> or the <Link href="/tools/percentage-decrease-calculator" className="text-fuchsia-600 font-medium hover:underline">percentage decrease calculator</Link> instead.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Percentage Difference in Excel and Google Sheets</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Put your two numbers in cells A1 and B1, then enter this formula in a third cell and format it as a percentage:
            </p>
            <code className="block bg-white border border-slate-100 text-fuchsia-600 px-4 py-3 rounded-2xl text-sm font-mono">=ABS(A1-B1)/AVERAGE(A1,B1)</code>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              ABS removes the sign so the order of the numbers doesn&apos;t matter, and AVERAGE supplies the reference value. With 50 and 80 it returns {fmt(percentDifference(STEP_A, STEP_B))}%, matching the calculator above.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">When to Use Percentage Difference</h2>
            <ul className="space-y-3">
              {[
                "Comparing the price of the same item at two different stores.",
                "Comparing two measurements of the same quantity, such as results from two lab runs or two instruments.",
                "Comparing two groups of similar standing, like the populations of two towns or the scores of two classes.",
                "Any comparison where it would be arbitrary to call one number the starting point.",
              ].map((t) => (
                <li key={t} className="bg-white border border-slate-100 rounded-2xl p-4 text-sm text-slate-600 leading-relaxed">{t}</li>
              ))}
            </ul>
          </section>
        </>
      }
    >
      <PercentageDifferenceClient />
    </ToolPageLayout>
  );
}
