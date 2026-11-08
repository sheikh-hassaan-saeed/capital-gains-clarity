import Link from "next/link";
import { bonusTaxCalculator } from "@/lib/content/tools/bonus-tax-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import BonusTaxClient from "./BonusTaxClient";

export const metadata = buildContentMetadata(bonusTaxCalculator);

export default function BonusTaxCalculatorPage() {
  return (
    <ToolPageLayout
      tool={bonusTaxCalculator}
      extraContent={
        <>
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How Supplemental Withholding Methods Differ</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Payroll departments calculate bonus withholding using one of two primary methods approved by the IRS:
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-slate-800">1. The Percentage Method (Flat Rate)</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  This is the most common method. If your bonus is paid separately from your regular paycheck (or identified separately on the same paystub), your employer will apply a flat **22%** federal withholding rate.
                </p>
                <p className="text-xs text-slate-400">
                  Example: On a $5,000 bonus, exactly $1,100 is withheld for federal income tax, regardless of your standard income tax bracket.
                </p>
              </div>
              <div className="bg-white border border-slate-150 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-slate-800">2. The Aggregate Method (Bracket Rate)</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  If your employer adds the bonus to your regular paycheck, they calculate withholding by treating the total sum as your regular wages for the period. Because the system assumes you make this higher amount on every paycheck, it pushes you into a temporarily higher tax bracket, resulting in higher withholding.
                </p>
                <p className="text-xs text-slate-400">
                  Example: Adding a $5,000 bonus to a bi-weekly paycheck might withhold federal taxes as if your annual salary is $150,000 higher, inflating the tax rate.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">2026 FICA Caps and Thresholds</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Just like standard wages, bonuses are subject to FICA (Federal Insurance Contributions Act) payroll taxes. However, the calculation changes if you are a high-income earner:
            </p>
            <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4">
              <ul className="text-sm text-slate-500 space-y-2 list-disc pl-5">
                <li><strong>Social Security Tax Cap ($184,500 in 2026):</strong> Social Security (6.2%) is only paid on the first $184,500 of combined wages in a calendar year. If your regular salary is $180,000 and you receive a $10,000 bonus, only the first $4,500 of the bonus is taxed for Social Security. If your salary is already $184,500 or higher, the bonus is completely exempt from Social Security tax.</li>
                <li><strong>Medicare Tax (1.45%):</strong> Standard Medicare tax has no wage cap and applies to all wages.</li>
                <li><strong>Additional Medicare Tax (0.9%):</strong> An additional 0.9% tax applies to cumulative wages exceeding $200,000 for single filers or $250,000 for married couples filing jointly. The calculator models this threshold interaction dynamically based on your filing status.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Withholding Tax vs. Actual Tax Liability</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              One of the most important concepts to understand is that **tax withholding is not the same as your actual tax liability**.
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              When your employer withholds 22% federal tax on your bonus, they are simply sending a deposit to the IRS. When you file your annual tax return, the IRS adds your regular salary and your bonus together, subtracts your deductions, and calculates your final tax based on your actual progressive brackets.
            </p>
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 space-y-3 text-amber-800 text-sm leading-relaxed">
              <p className="font-bold text-amber-900">💡 Tax Refund Opportunities & Deficits</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Refund Case:</strong> If your actual marginal tax rate is 12% (taxable income below $50,400 for single filers in 2026), but your employer withheld 22% from your bonus, you overpaid by 10%. You will get this 10% back as a tax refund when you file.</li>
                <li><strong>Balance Due Case:</strong> If your actual marginal tax rate is 24% or higher, the flat 22% withholding was not enough. You will owe the remaining difference when you file.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">State Supplemental Withholding Flat Rates</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              If you reside in a state with an income tax, your state also has specific withholding guidelines for supplemental wages:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">State</th>
                    <th className="p-3">Supplemental Withholding Rate</th>
                    <th className="p-3">Application Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">California</td>
                    <td className="p-3 font-bold text-rose-600">10.23%</td>
                    <td className="p-3">A flat rate applied to bonuses and stock options. (Other supplemental wages like overtime are 6.6%).</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">New York</td>
                    <td className="p-3 font-bold text-rose-600">11.70%</td>
                    <td className="p-3">Flat supplemental state rate. Additional local city taxes (NYC/Yonkers) may apply.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Illinois</td>
                    <td className="p-3 font-bold text-rose-600">4.95%</td>
                    <td className="p-3">Standard state flat income tax rate, also applied to supplemental wages.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Texas / Florida</td>
                    <td className="p-3">0%</td>
                    <td className="p-3">No state personal income tax.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Bonus Tax at a Glance — 2026</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">Bonus</th>
                    <th className="p-3">Federal 22%</th>
                    <th className="p-3">Social Security 6.2%</th>
                    <th className="p-3">Medicare 1.45%</th>
                    <th className="p-3">Net before state tax</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">$1,000</td>
                    <td className="p-3 font-mono">$220.00</td>
                    <td className="p-3 font-mono">$62.00</td>
                    <td className="p-3 font-mono">$14.50</td>
                    <td className="p-3 font-mono font-bold text-slate-800">$703.50</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">$5,000</td>
                    <td className="p-3 font-mono">$1,100.00</td>
                    <td className="p-3 font-mono">$310.00</td>
                    <td className="p-3 font-mono">$72.50</td>
                    <td className="p-3 font-mono font-bold text-slate-800">$3,517.50</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">$10,000</td>
                    <td className="p-3 font-mono">$2,200.00</td>
                    <td className="p-3 font-mono">$620.00</td>
                    <td className="p-3 font-mono">$145.00</td>
                    <td className="p-3 font-mono font-bold text-slate-800">$7,035.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Overtime is taxed differently from a bonus — see the{" "}
              <Link href="/tools/no-tax-on-overtime-calculator" className="text-emerald-600 font-medium hover:underline">
                no-tax-on-overtime calculator
              </Link>{" "}
              for the 2025-2028 deduction.
            </p>
          </section>
        </>
      }
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official IRS Publications & Payroll Standards</p>
          <p>Calculations are based on 2026 IRS tax tables, Social Security caps, and state withholding parameters. Consult a tax professional for detailed planning.</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li><a href="https://www.irs.gov/publications/p15" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">IRS Publication 15 (Circular E): Employer's Tax Guide</a></li>
            <li><a href="https://www.ssa.gov/news/press/factsheets/colafacts2026.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">Social Security Administration: 2026 Social Security wage base and benefit announcements</a></li>
            <li><a href="https://edd.ca.gov/en/payroll_taxes/rates_and_values/" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">California EDD: State Supplemental Tax Withholding Schedules</a></li>
          </ul>
        </section>
      }
    >
      <BonusTaxClient />
    </ToolPageLayout>
  );
}
