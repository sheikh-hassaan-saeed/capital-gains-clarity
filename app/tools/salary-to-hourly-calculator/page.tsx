import Link from "next/link";
import { salaryToHourlyCalculator } from "@/lib/content/tools/salary-to-hourly-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import SalaryToHourlyClient from "./SalaryToHourlyClient";
import { hourlyToSalary, salaryToHourly } from "@/lib/calculators/salary";
import { usd } from "@/lib/calculators/money";

export const metadata = buildContentMetadata(salaryToHourlyCalculator);

const WAGES = [15, 20, 25, 30, 40, 50];
const standardWeek = salaryToHourly(60000, 40, 52).hourly;
const longWeek = salaryToHourly(60000, 45, 52).hourly;

export default function SalaryToHourlyCalculatorPage() {
  return (
    <ToolPageLayout
      tool={salaryToHourlyCalculator}
      extraContent={
        <>
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Hourly Wage to Annual Salary</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              The reverse conversion multiplies the hourly wage by hours per week and weeks per year. This table assumes 40 hours for 52 weeks.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">Hourly wage</th>
                    <th className="p-3">Weekly</th>
                    <th className="p-3">Monthly</th>
                    <th className="p-3">Annual salary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {WAGES.map((wage) => {
                    const annual = hourlyToSalary(wage, 40, 52);
                    return (
                      <tr key={wage}>
                        <td className="p-3 font-semibold text-slate-700">{usd(wage)}</td>
                        <td className="p-3 font-mono">{usd(annual / 52)}</td>
                        <td className="p-3 font-mono">{usd(annual / 12)}</td>
                        <td className="p-3 font-mono font-bold text-sky-600">{usd(annual, 0)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Why Hours Per Year Matters</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              The same salary gives a different hourly rate depending on the hours behind it. A $60,000 salary is about {usd(standardWeek)} an hour at 40 hours a week, but only about {usd(longWeek)} an hour if the job really takes 45 hours a week for 52 weeks. When comparing offers, divide by the hours you will actually work, then check overtime rules with the{" "}
              <Link href="/tools/overtime-calculator" className="text-sky-600 font-medium hover:underline">overtime calculator</Link> and your take-home pay with the{" "}
              <Link href="/tools/paycheck-calculator" className="text-sky-600 font-medium hover:underline">paycheck calculator</Link>.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Salary to Hourly With Overtime</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              If you are a non-exempt salaried employee, working overtime earns 1.5 times your regular rate. For example, a $50,000 a year salary at 40 hours a week is $24.04 an hour, and your overtime rate is $36.06 an hour. To calculate your weekly overtime pay and total gross pay, visit the{" "}
              <Link href="/tools/overtime-calculator" className="text-sky-600 font-medium hover:underline">overtime calculator</Link>.
            </p>
          </section>
        </>
      }
    >
      <SalaryToHourlyClient />
    </ToolPageLayout>
  );
}
