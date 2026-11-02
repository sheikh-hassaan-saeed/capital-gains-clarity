import Link from "next/link";
import { paycheckCalculator } from "@/lib/content/tools/paycheck-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import PaycheckClient from "./PaycheckClient";
import { FEDERAL_BRACKETS, FILING_LABELS, FilingStatus, STANDARD_DEDUCTION } from "@/lib/calculators/payroll";
import { NICHE_TOOLS } from "@/lib/content/niche";
import { usd } from "@/lib/calculators/money";

export const metadata = buildContentMetadata(paycheckCalculator);

const STATUSES: FilingStatus[] = ["single", "married", "head"];

/** "$12,400" style bracket ranges built from the same table the calculator uses. */
function bracketRange(status: FilingStatus, i: number): string {
  const b = FEDERAL_BRACKETS[status];
  const from = b[i][0];
  const to = i + 1 < b.length ? b[i + 1][0] : null;
  return to === null ? `Over ${usd(from, 0)}` : i === 0 ? `Up to ${usd(to, 0)}` : `${usd(from, 0)} – ${usd(to, 0)}`;
}

export default function PaycheckCalculatorPage() {
  return (
    <ToolPageLayout
      tool={paycheckCalculator}
      extraContent={
        <>
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How Federal Income Tax Withholding Works</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Federal income tax is progressive. Your wages, minus the standard deduction, are split into slices, and each slice is taxed at its own rate from 10% up to 37%. Only the income inside a bracket is taxed at that bracket&apos;s rate, so earning more never reduces your take-home pay on the dollars you already earned. These are the 2026 brackets this calculator uses, from IRS Revenue Procedure 2025-32.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">Rate</th>
                    {STATUSES.map((s) => (
                      <th key={s} className="p-3">{FILING_LABELS[s]}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {FEDERAL_BRACKETS.single.map(([, rate], i) => (
                    <tr key={rate}>
                      <td className="p-3 font-semibold text-slate-700">{Math.round(rate * 100)}%</td>
                      {STATUSES.map((s) => (
                        <td key={s} className="p-3 font-mono whitespace-nowrap">{bracketRange(s, i)}</td>
                      ))}
                    </tr>
                  ))}
                  <tr className="bg-slate-50">
                    <td className="p-3 font-semibold text-slate-700">Standard deduction</td>
                    {STATUSES.map((s) => (
                      <td key={s} className="p-3 font-mono">{usd(STANDARD_DEDUCTION[s], 0)}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Social Security, Medicare, and FICA</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              FICA is the payroll tax that funds Social Security and Medicare, and it is withheld from every paycheck from the first dollar. In 2026 you pay 6.2% for Social Security on wages up to $184,500, which tops out at $11,439 a year, and 1.45% for Medicare on all wages with no cap. Employers also withhold an additional 0.9% Medicare tax on wages above $200,000. Your employer pays a matching share of Social Security and Medicare on top of your wages, which does not appear on your pay stub.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">401(k) and HSA Contributions</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Pre-tax deductions come out before income tax is calculated, which is why they reduce your tax bill. A traditional 401(k) lowers federal and most state income tax wages but not Social Security and Medicare wages. An HSA contributed through payroll lowers income tax wages and FICA wages. California and New Jersey still tax HSA contributions at the state level, and this calculator accounts for that. For 2026 the 401(k) employee limit is $24,500 and the family HSA limit is $8,750.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">What This Estimate Includes and Leaves Out</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 rounded-2xl p-5">
                <p className="font-bold text-slate-800 text-sm mb-2">Included</p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-500">
                  <li>2026 federal brackets and standard deduction</li>
                  <li>Social Security, Medicare, and additional Medicare tax</li>
                  <li>State income tax from 2026 state brackets</li>
                  <li>401(k), HSA, and after-tax deductions</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-100 rounded-2xl p-5">
                <p className="font-bold text-slate-800 text-sm mb-2">Not included</p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-500">
                  <li>City and county income taxes</li>
                  <li>State disability and paid family leave taxes</li>
                  <li>Health, dental, and vision premiums</li>
                  <li>Dependents, credits, and extra W-4 withholding</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">All Paycheck and Work-Time Calculators</h2>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              {NICHE_TOOLS.filter((t) => t.slug !== paycheckCalculator.slug).map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} className="text-sm text-emerald-600 font-medium hover:underline">{t.label}</Link>
                  <span className="text-sm text-slate-500"> · {t.benefit}</span>
                </li>
              ))}
            </ul>
          </section>
        </>
      }
    >
      <PaycheckClient />
    </ToolPageLayout>
  );
}
