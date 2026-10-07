import Link from "next/link";
import { percentageIncreaseCalculator } from "@/lib/content/tools/percentage-increase-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import PercentageIncreaseClient from "./PercentageIncreaseClient";

export const metadata = buildContentMetadata(percentageIncreaseCalculator);

// Every figure below is computed, not typed, so the examples can't drift out of sync with the formula.
const fmt = (n: number, decimals = 2) => Number(n.toFixed(decimals)).toLocaleString("en-US", { maximumFractionDigits: decimals });
const pctIncrease = (from: number, to: number, decimals = 2) => fmt(((to - from) / from) * 100, decimals);

const BETWEEN_VALUES: [number, number][] = [
  [120, 150], [150, 180], [80, 120], [150, 250], [250, 300], [5, 8],
  [440, 600], [187, 272], [500_000, 700_000], [800_000, 1_000_000], [500_000, 900_000],
];

const BY_PERCENT: [number, number][] = [
  [120, 25], [540, 12.5], [52, 25], [30, 10], [3250, 16.5], [31, 108], [300, 1], [100, 1500],
];

const WORD_PROBLEMS: { problem: string; from: number; to: number; decimals: number; note?: string }[] = [
  { problem: "A clothing store buys a hat for $40 and sells it to customers for $52. What is the percent increase from the store's cost to the customer's price?", from: 40, to: 52, decimals: 0 },
  { problem: "Last year a popular brand of running shoes cost $75.99 a pair. The new model costs $95.99. What is the percent increase in price, to the nearest tenth?", from: 75.99, to: 95.99, decimals: 1 },
  { problem: "The price of an airline ticket was $320 and is now $400. What is the percent increase?", from: 320, to: 400, decimals: 0 },
  { problem: "A music video receives 5,000 comments on release day, then 1,500 more the next day. What is the percent increase in comments?", from: 5000, to: 6500, decimals: 0, note: "The new total is 5,000 + 1,500 = 6,500." },
  { problem: "A board is 25 feet long and is extended by 5 feet. What is the percent increase in length?", from: 25, to: 30, decimals: 0, note: "The new length is 25 + 5 = 30 feet." },
];

export default function PercentageIncreaseCalculatorPage() {
  return (
    <ToolPageLayout
      tool={percentageIncreaseCalculator}
      extraContent={
        <>
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Percentage Increase Examples</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              These are worked answers for common percent increase questions. Each one uses the same formula: subtract the original value from the new value, divide by the original value, then multiply by 100.
            </p>

            <h3 className="text-lg font-bold text-slate-800 pt-2">Percent increase between two values</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">From</th>
                    <th className="p-3">To</th>
                    <th className="p-3">Change</th>
                    <th className="p-3">Percent increase</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {BETWEEN_VALUES.map(([from, to]) => (
                    <tr key={`${from}-${to}`}>
                      <td className="p-3 font-semibold text-slate-700">{fmt(from)}</td>
                      <td className="p-3 font-semibold text-slate-700">{fmt(to)}</td>
                      <td className="p-3 font-mono">+{fmt(to - from)}</td>
                      <td className="p-3 font-mono font-bold text-fuchsia-600">{pctIncrease(from, to)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-slate-800 pt-4">Increase a number by a percentage</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">Starting number</th>
                    <th className="p-3">Increase by</th>
                    <th className="p-3">Amount added</th>
                    <th className="p-3">New value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {BY_PERCENT.map(([base, pct]) => (
                    <tr key={`${base}-${pct}`}>
                      <td className="p-3 font-semibold text-slate-700">{fmt(base)}</td>
                      <td className="p-3 font-mono">{fmt(pct)}%</td>
                      <td className="p-3 font-mono">+{fmt(base * (pct / 100))}</td>
                      <td className="p-3 font-mono font-bold text-fuchsia-600">{fmt(base * (1 + pct / 100))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Percent Increase Word Problems</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {WORD_PROBLEMS.map((w) => (
                <div key={w.problem} className="bg-white border border-slate-100 rounded-2xl p-5 space-y-2">
                  <p className="text-sm text-slate-700 leading-relaxed">{w.problem}</p>
                  <p className="text-sm font-bold text-fuchsia-600">Answer: {pctIncrease(w.from, w.to, w.decimals)}%</p>
                  <code className="block bg-fuchsia-50 text-fuchsia-600 px-3 py-2 rounded-lg text-xs font-mono">
                    (({fmt(w.to)} − {fmt(w.from)}) ÷ {fmt(w.from)}) × 100 = {pctIncrease(w.from, w.to, w.decimals)}%
                  </code>
                  {w.note && <p className="text-xs text-slate-500">{w.note}</p>}
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Percentage Growth, Gain, and Improvement</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Percentage growth, percentage gain, uplift, and percentage improvement are all the same calculation as percentage increase. Growth is the usual word for revenue, users, or populations, gain for investments, and improvement for test scores or performance. The label changes; the formula and the result do not.
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Be careful with percentages of percentages. If a rate rises from 10% to 15%, that is a 5 percentage-point increase, but a 50% increase relative to the original rate. Use percentage points when you want the raw gap between two percentages, and percentage increase when you want the change relative to the starting point.
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              If the value went down, use the <Link href="/tools/percentage-decrease-calculator" className="text-fuchsia-600 font-medium hover:underline">percentage decrease calculator</Link>. If you are comparing two values and neither is the original, the <Link href="/tools/percentage-difference-calculator" className="text-fuchsia-600 font-medium hover:underline">percentage difference calculator</Link> is the fairer measure.
            </p>
          </section>
        </>
      }
    >
      <PercentageIncreaseClient />
    </ToolPageLayout>
  );
}
