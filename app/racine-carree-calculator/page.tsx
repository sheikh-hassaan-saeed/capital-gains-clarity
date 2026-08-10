import { racineCarreeCalculator } from "@/lib/content/tools/racine-carree-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import SquareRootClient from "./SquareRootClient";

export const metadata = buildContentMetadata(racineCarreeCalculator);

const COMMON_ROOTS = Array.from({ length: 20 }, (_, i) => i + 1).map((n) => ({ n: n * n, root: n }));

export default function RacineCarreeCalculatorPage() {
  return (
    <ToolPageLayout
      tool={racineCarreeCalculator}
      extraContent={
        <>
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">What Is a Square Root?</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              A square root is a number that, when multiplied by itself, produces the original number. If 12 × 12 = 144, then 12 is the square root of 144 — written √144 = 12. The operation reverses squaring: squaring takes a number and multiplies it by itself, while finding a square root asks which number produced that result in the first place.
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              It helps to keep three related terms distinct. A <strong>square</strong> is the result of multiplying a number by itself (12² = 144, so 144 is 12&apos;s square). A <strong>square root</strong> is the number that produces a given square when multiplied by itself. And the <strong>principal square root</strong> — the one the √ (radical) symbol always refers to — is specifically the non-negative one, even though the equation x² = 144 technically has two solutions, +12 and −12.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">How to Calculate a Square Root</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              For a perfect square, calculating a square root by hand just means recalling which whole number multiplies by itself to reach the target: 144 is 12 × 12, so √144 = 12.
            </p>
            <div className="bg-white border border-slate-100 rounded-2xl p-6 grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5">Perfect square</p>
                <code className="block text-fuchsia-600 font-mono text-sm bg-fuchsia-50 px-3 py-2 rounded-lg">√144 = 12</code>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5">Non-perfect square</p>
                <code className="block text-fuchsia-600 font-mono text-sm bg-fuchsia-50 px-3 py-2 rounded-lg">√50 ≈ 7.0711</code>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Most numbers aren&apos;t perfect squares, so their square roots are irrational — the digits after the decimal point continue forever without repeating, and can only ever be rounded to an approximation. That&apos;s exactly what the calculator above does automatically: it finds the precise value, then rounds it to whichever precision you choose.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Perfect Squares and Non-Perfect Squares</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              A <strong>perfect square</strong> is a number produced by multiplying an integer by itself — 1, 4, 9, 16, 25, and so on. Every perfect square has a whole-number square root, which is why 144, 225, and 400 all return clean integers above. A <strong>non-perfect square</strong>, like 2, 3, 5, 10, or 50, has no integer square root — its root is an irrational number that the calculator rounds for display (√2 ≈ 1.4142, √3 ≈ 1.7321, √5 ≈ 2.2361, √10 ≈ 3.1623).
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              The full list of two-digit and three-digit perfect squares, along with their roots, is in the reference table further down this page.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Square Roots of Decimals</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Decimal inputs work the same way as whole numbers. Some decimals happen to have an exact, finite square root — for example, √2.25 = 1.5 and √0.25 = 0.5, because 1.5 × 1.5 = 2.25 and 0.5 × 0.5 = 0.25. Others, just like most whole numbers, produce an irrational result that must be rounded, such as √0.3 ≈ 0.5477. The calculator supports decimal inputs of any size, including very small values like 0.0001 (√0.0001 = 0.01).
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Square Root of Zero</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              The square root of zero is zero, since 0 × 0 = 0. Zero is one of only two numbers — along with 1 — whose square root is equal to the number itself.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Square Root of a Negative Number</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              No real number, positive or negative, produces a negative result when multiplied by itself — a negative times a negative is always positive. That means negative numbers have no <em>real</em> square root, which is why entering one above returns an explanation rather than a real-number result.
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              That doesn&apos;t make the question unanswerable, though. Mathematics defines the imaginary unit <em>i</em> as the number for which i² = −1, which extends square roots into the complex number system. Under that system, √−25 = 5i, because (5i)² = 25i² = 25 × (−1) = −25. The calculator above shows this equivalent for any negative input.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Exact vs Approximate Square Roots</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              A square root is <strong>exact</strong>{" "}when it can be written as a finite decimal or whole number that, multiplied by itself, reproduces the original value precisely — like √144 = 12 or √2.25 = 1.5. A square root is <strong>approximate</strong>{" "}when the true value is irrational, meaning its decimal digits continue forever without repeating, so any displayed value is necessarily rounded — like √2 ≈ 1.4142. The calculator labels every result as either exact or approximate, so it&apos;s always clear which one you&apos;re looking at.
            </p>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Common Square Roots</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              A quick-reference table of perfect squares from 1 to 400 and their whole-number square roots.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">Number</th>
                    <th className="p-3">Square Root</th>
                    <th className="p-3">Number</th>
                    <th className="p-3">Square Root</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMMON_ROOTS.slice(0, 10).map((row, i) => {
                    const pair = COMMON_ROOTS[i + 10];
                    return (
                      <tr key={row.n}>
                        <td className="p-3 font-semibold text-slate-700">{row.n}</td>
                        <td className="p-3 font-mono">{row.root}</td>
                        <td className="p-3 font-semibold text-slate-700">{pair.n}</td>
                        <td className="p-3 font-mono">{pair.root}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Square Root Examples</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { n: 144, steps: "Find the number that multiplied by itself equals 144.", body: "12 × 12 = 144, therefore √144 = 12." },
                { n: 50, steps: "50 falls between the perfect squares 49 (7²) and 64 (8²), so its root is between 7 and 8.", body: "√50 ≈ 7.0711." },
                { n: 2.25, steps: "Find the decimal that multiplied by itself equals 2.25.", body: "1.5 × 1.5 = 2.25, therefore √2.25 = 1.5." },
                { n: 225, steps: "Find the number that multiplied by itself equals 225.", body: "15 × 15 = 225, therefore √225 = 15." },
              ].map((ex) => (
                <div key={ex.n} className="bg-white border border-slate-100 rounded-2xl p-6 space-y-2">
                  <p className="font-bold text-slate-800 text-sm">√{ex.n}</p>
                  <p className="text-slate-500 text-xs leading-relaxed">{ex.steps}</p>
                  <code className="block bg-fuchsia-50 text-fuchsia-600 px-3 py-2 rounded-lg text-xs font-mono">{ex.body}</code>
                </div>
              ))}
            </div>
          </section>
        </>
      }
    >
      <SquareRootClient />
    </ToolPageLayout>
  );
}
