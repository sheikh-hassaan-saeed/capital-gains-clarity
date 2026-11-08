import Link from "next/link";
import { ptoPayoutCalculator } from "@/lib/content/tools/pto-payout-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import PtoPayoutClient from "./PtoPayoutClient";

export const metadata = buildContentMetadata(ptoPayoutCalculator);

export default function PtoPayoutCalculatorPage() {
  return (
    <ToolPageLayout
      tool={ptoPayoutCalculator}
      extraContent={
        <>
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Which States Require PTO Payout?</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              There is no federal rule. Payout of unused vacation is decided state by state, and the answer also depends on how your employer&apos;s policy is written.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">State</th>
                    <th className="p-3">Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr><td className="p-3 font-semibold text-slate-700">California</td><td className="p-3">Vested vacation is wages and must be paid at separation. Use-it-or-lose-it policies are not allowed for vested time.</td></tr>
                  <tr><td className="p-3 font-semibold text-slate-700">Colorado</td><td className="p-3">Earned vacation must be paid out at separation, and forfeiture of earned time is not allowed.</td></tr>
                  <tr><td className="p-3 font-semibold text-slate-700">Illinois</td><td className="p-3">Earned, unused vacation must be paid at separation under the Wage Payment and Collection Act.</td></tr>
                  <tr><td className="p-3 font-semibold text-slate-700">Montana</td><td className="p-3">Earned vacation pay is owed at termination.</td></tr>
                  <tr><td className="p-3 font-semibold text-slate-700">Most other states</td><td className="p-3">Payout follows the employer&apos;s written policy or contract. A few states add conditions, so check your state labor department.</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">California PTO Payout</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              California treats accrued, unused vacation as earned wages. Under Labor Code Section 227.3, all vested vacation must be paid at separation at the employee&apos;s final rate of pay, whether they quit or are fired. Use-it-or-lose-it policies are illegal for vested vacation in California. That is different from most other states, where payout follows the employer&apos;s written policy. See the <Link href="/tools/california-final-paycheck-calculator" className="text-emerald-600 font-medium hover:underline">California final paycheck calculator</Link> for details and waiting time penalties.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">How PTO Payouts Are Taxed</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              A PTO payout is taxable wages. When it is paid separately from your regular wages, employers can withhold federal income tax on it at a flat 22%, and Social Security and Medicare apply as they do on any pay. If it is added to your final regular paycheck, it is taxed like ordinary wages. Either way, withholding is not your final tax: the difference is settled when you file your return. To see how a full year of pay is taxed, use the{" "}
              <Link href="/tools/paycheck-calculator" className="text-emerald-600 font-medium hover:underline">paycheck calculator</Link>, or the{" "}
              <Link href="/tools/bonus-tax-calculator" className="text-emerald-600 font-medium hover:underline">bonus tax calculator</Link> for other one-time payments. To track what you have left before you leave, try the{" "}
              <Link href="/tools/pto-calculator" className="text-emerald-600 font-medium hover:underline">PTO calculator</Link>.
            </p>
          </section>
        </>
      }
    >
      <PtoPayoutClient />
    </ToolPageLayout>
  );
}
