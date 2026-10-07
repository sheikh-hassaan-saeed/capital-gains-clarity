import Link from "next/link";
import { percentageDecreaseCalculator } from "@/lib/content/tools/percentage-decrease-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import PercentageDecreaseClient from "./PercentageDecreaseClient";

export const metadata = buildContentMetadata(percentageDecreaseCalculator);

// Every figure below is computed, not typed, so the examples can't drift out of sync with the formula.
const fmt = (n: number, decimals = 2) => Number(n.toFixed(decimals)).toLocaleString("en-US", { maximumFractionDigits: decimals });
const pctDecrease = (from: number, to: number, decimals = 2) => fmt(((from - to) / from) * 100, decimals);

const BETWEEN_VALUES: [number, number][] = [[100, 80], [250, 200], [60, 45], [1200, 900], [80, 68], [500, 425], [180, 162]];

const DISCOUNT_BASE = 80;
const DISCOUNT_STEPS = [10, 15, 20, 25, 30, 40, 50];

const WORD_PROBLEMS: { problem: string; from: number; to: number; decimals: number }[] = [
  { problem: "A jacket is marked down from $80 to $60. What is the percent decrease?", from: 80, to: 60, decimals: 0 },
  { problem: "A town's population falls from 12,000 to 10,800. What is the percent decrease?", from: 12000, to: 10800, decimals: 0 },
  { problem: "A person's weight goes from 200 lb to 185 lb. What is the percent decrease?", from: 200, to: 185, decimals: 1 },
];

export default function PercentageDecreaseCalculatorPage() {
  return (
    <ToolPageLayout
      tool={percentageDecreaseCalculator}
      extraContent={
        <>
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Percentage Decrease Examples</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Each row uses the same formula: subtract the new value from the original, divide by the original, then multiply by 100.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">From</th>
                    <th className="p-3">To</th>
                    <th className="p-3">Change</th>
                    <th className="p-3">Percent decrease</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {BETWEEN_VALUES.map(([from, to]) => (
                    <tr key={`${from}-${to}`}>
                      <td className="p-3 font-semibold text-slate-700">{fmt(from)}</td>
                      <td className="p-3 font-semibold text-slate-700">{fmt(to)}</td>
                      <td className="p-3 font-mono">−{fmt(from - to)}</td>
                      <td className="p-3 font-mono font-bold text-fuchsia-600">{pctDecrease(from, to)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Percent Off: Price After a Discount</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              The sale price is the original multiplied by (1 − percent off ÷ 100). Here is a ${DISCOUNT_BASE} item at common discount levels.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">Percent off</th>
                    <th className="p-3">You save</th>
                    <th className="p-3">Sale price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {DISCOUNT_STEPS.map((p) => (
                    <tr key={p}>
                      <td className="p-3 font-semibold text-slate-700">{p}%</td>
                      <td className="p-3 font-mono">${fmt(DISCOUNT_BASE * (p / 100))}</td>
                      <td className="p-3 font-mono font-bold text-fuchsia-600">${fmt(DISCOUNT_BASE * (1 - p / 100))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Percent Decrease Word Problems</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {WORD_PROBLEMS.map((w) => (
                <div key={w.problem} className="bg-white border border-slate-100 rounded-2xl p-5 space-y-2">
                  <p className="text-sm text-slate-700 leading-relaxed">{w.problem}</p>
                  <p className="text-sm font-bold text-fuchsia-600">Answer: {pctDecrease(w.from, w.to, w.decimals)}%</p>
                  <code className="block bg-fuchsia-50 text-fuchsia-600 px-3 py-2 rounded-lg text-xs font-mono">
                    (({fmt(w.from)} − {fmt(w.to)}) ÷ {fmt(w.from)}) × 100
                  </code>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Why Decreases and Increases Don&apos;t Cancel Out</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              A 50% decrease followed by a 50% increase does not bring you back to the start. From 100, a 50% decrease gives {fmt(100 * 0.5)}, and a 50% increase on {fmt(100 * 0.5)} gives {fmt(100 * 0.5 * 1.5)}. The increase is applied to a smaller number, so it adds back less than the decrease took away. To recover from a 50% decrease you need a 100% increase.
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              The same logic applies to stacked discounts. 20% off followed by another 10% off is not 30% off: 100 becomes {fmt(100 * 0.8)}, then {fmt(100 * 0.8 * 0.9)}, a total decrease of {fmt(100 - 100 * 0.8 * 0.9)}%. For the opposite direction, try the{" "}
              <Link href="/tools/percentage-increase-calculator" className="text-fuchsia-600 font-medium hover:underline">percentage increase calculator</Link>, or compare two values with no clear starting point using the{" "}
              <Link href="/tools/percentage-difference-calculator" className="text-fuchsia-600 font-medium hover:underline">percentage difference calculator</Link>.
            </p>
          </section>
        </>
      }
    >
      <PercentageDecreaseClient />
    </ToolPageLayout>
  );
}
