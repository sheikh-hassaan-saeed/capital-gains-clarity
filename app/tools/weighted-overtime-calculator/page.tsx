import Link from "next/link";
import { weightedOvertimeCalculator } from "@/lib/content/tools/weighted-overtime-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import WeightedOvertimeClient from "./WeightedOvertimeClient";

export const metadata = buildContentMetadata(weightedOvertimeCalculator);

export default function WeightedOvertimeCalculatorPage() {
  return (
    <ToolPageLayout
      tool={weightedOvertimeCalculator}
      extraContent={
        <>
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How Weighted Overtime Works</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              The core concept behind weighted overtime is that an employee's "regular rate" of pay for a given week changes depending on the mix of work they perform. The FLSA mandates that the overtime rate must reflect this actual average rate of compensation.
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Because the employee has already been compensated at their basic straight-time rate for all hours worked (including those over 40), the employer only needs to pay an additional **0.5 (half-time)** premium for the overtime hours to satisfy the 1.5x overtime requirement. This prevents double-paying the straight-time portion.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">The FLSA Weighted Overtime Formula</h2>
            <div className="bg-white border border-slate-100 rounded-3xl p-6 space-y-4">
              <p className="text-slate-600 leading-relaxed text-sm">
                The standard calculation process involves five logical steps:
              </p>
              <div className="space-y-3 font-mono text-xs">
                <div className="bg-blue-50/50 p-3 rounded-lg text-blue-700">
                  Step 1: Straight-Time Pay = (Hours Job A × Rate Job A) + (Hours Job B × Rate Job B) + ... + Non-discretionary Bonuses
                </div>
                <div className="bg-blue-50/50 p-3 rounded-lg text-blue-700">
                  Step 2: Blended Regular Rate = Straight-Time Pay ÷ Total Hours Worked
                </div>
                <div className="bg-blue-50/50 p-3 rounded-lg text-blue-700">
                  Step 3: Overtime Premium Rate = Blended Regular Rate × 0.5
                </div>
                <div className="bg-blue-50/50 p-3 rounded-lg text-blue-700">
                  Step 4: Overtime Premium Pay = Overtime Hours × Overtime Premium Rate
                </div>
                <div className="bg-blue-50/50 p-3 rounded-lg text-blue-700">
                  Step 5: Total Gross Pay = Straight-Time Pay + Overtime Premium Pay
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Weighted Overtime for Nurses and Shift Workers</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Shift workers, nurses, and restaurant staff often earn two rates in one week, for example $18 an hour on days and $24 an hour on nights. The blended rate is total straight-time pay divided by total hours, and the overtime premium is 0.5 times that blended rate for hours over 40. If you also earn a night differential, include it in straight-time pay first. See the <Link href="/tools/night-shift-differential-calculator-nurses" className="text-blue-600 font-medium hover:underline">night shift differential calculator for nurses</Link> and the <Link href="/tools/healthcare-8-and-80-overtime-calculator" className="text-blue-600 font-medium hover:underline">healthcare 8-and-80 overtime calculator</Link>.
            </p>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Step-by-Step Example Calculation</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Let's walk through a common scenario where an employee works two different shifts at a restaurant:
            </p>
            <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4">
              <p className="text-sm font-semibold text-slate-800">Assumptions:</p>
              <ul className="text-sm text-slate-500 space-y-1 list-disc pl-5">
                <li><strong>Line Cook shifts (Job 1):</strong> 32 hours at $16.00/hour</li>
                <li><strong>Dishwasher shifts (Job 2):</strong> 12 hours at $12.00/hour</li>
                <li><strong>Total Hours:</strong> 44 hours (4 overtime hours)</li>
              </ul>

              <p className="text-sm font-semibold text-slate-800">Calculations:</p>
              <div className="space-y-2 text-sm text-slate-500">
                <p><strong>1. Straight-Time Earnings:</strong></p>
                <code className="block bg-slate-50 p-2 rounded text-slate-700 text-xs">
                  (32 hours × $16.00) + (12 hours × $12.00) = $512.00 + $144.00 = $656.00
                </code>

                <p><strong>2. Blended Regular Rate of Pay:</strong></p>
                <code className="block bg-slate-50 p-2 rounded text-slate-700 text-xs">
                  $656.00 straight-time pay ÷ 44 total hours = $14.91 per hour
                </code>

                <p><strong>3. Overtime Premium:</strong></p>
                <code className="block bg-slate-50 p-2 rounded text-slate-700 text-xs">
                  $14.91 regular rate × 0.5 = $7.46 per hour
                </code>

                <p><strong>4. Overtime Premium Pay:</strong></p>
                <code className="block bg-slate-50 p-2 rounded text-slate-700 text-xs">
                  4 overtime hours × $7.46 overtime premium rate = $29.84
                </code>

                <p><strong>5. Total Gross Pay:</strong></p>
                <code className="block bg-slate-900 text-white p-2.5 rounded text-xs">
                  $656.00 straight-time + $29.84 overtime premium = $685.84
                </code>
              </div>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Non-Discretionary Bonuses & Commissions</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              A common mistake in payroll calculations is ignoring non-discretionary incentives. Non-discretionary bonuses (e.g., attendance rewards, production speed bonuses, sales commissions) are promised in advance and are tied to performance.
            </p>
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
              <h3 className="font-bold text-blue-900 text-[15px] mb-2">💡 Payroll Rule: Bonuses Shift the Blended Rate</h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                If an employee earns a $100 performance bonus during the week, that $100 must be added to the straight-time earnings in Step 1. This raises the blended regular rate of pay, which in turn increases the overtime premium rate for that week. Failure to recalculate the overtime premium on top of bonuses is a frequent source of wage-and-hour lawsuits.
              </p>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">California Weighted Overtime Nuances</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              While federal FLSA rules apply to most of the United States, California has strict wage laws that alter how weighted overtime functions:
            </p>
            <div className="space-y-3 text-slate-600 text-sm leading-relaxed">
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Daily Overtime:</strong> California requires overtime for hours worked over 8 in a single day, or double-time for hours worked over 12 in a day. The weighted rate must apply to these daily premium hours.</li>
                <li><strong>Flat-Sum Bonuses:</strong> Unlike commissions or production bonuses, California requires flat-sum bonuses to be divided by **straight-time hours only** (not total hours) when calculating the regular rate of pay, and the overtime multiplier for the bonus portion is 1.5, not 0.5.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Common Weighted Overtime Mistakes</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-2">
                <p className="font-bold text-slate-800 text-sm">❌ Using the Highest Rate</p>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Paying overtime based only on the job rate during which the overtime hours occurred is sometimes done, but it can either overpay the employee (wasting company money) or underpay them (violating the FLSA), depending on which rate was active.
                </p>
              </div>
              <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-2">
                <p className="font-bold text-slate-800 text-sm">❌ Ignoring Travel Time Pay</p>
                <p className="text-slate-500 text-xs leading-relaxed">
                  If an employee travels between job sites, that travel time must be paid. If paid at a separate "travel rate," those hours and earnings must be included in the week's blended rate calculations.
                </p>
              </div>
            </div>
          </section>
        </>
      }
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official References & Payroll Standards</p>
          <p>Calculations align with federal FLSA regulations. Consult with a labor attorney or payroll specialist for specific employment issues.</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li><a href="https://www.dol.gov/agencies/whd/fact-sheets/54-union-dues-deductions" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">US Department of Labor: Fact Sheet on regular rates of pay</a></li>
            <li><a href="https://www.ecfr.gov/current/title-29/subtitle-B/chapter-V/subchapter-A/part-778" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">Electronic Code of Federal Regulations (eCFR): Title 29 Part 778 - Overtime Compensation</a></li>
            <li><a href="https://www.dir.ca.gov/dlse/faq_overtime.htm" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">California Department of Industrial Relations (DIR): Overtime FAQ</a></li>
          </ul>
        </section>
      }
    >
      <WeightedOvertimeClient />
    </ToolPageLayout>
  );
}
