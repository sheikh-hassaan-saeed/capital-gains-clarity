import Link from "next/link";
import { californiaOvertimeCalculator } from "@/lib/content/tools/california-overtime-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import CaliforniaOvertimeClient from "./CaliforniaOvertimeClient";

export const metadata = buildContentMetadata(californiaOvertimeCalculator);

export default function CaliforniaOvertimeCalculatorPage() {
  return (
    <ToolPageLayout
      tool={californiaOvertimeCalculator}
      extraContent={
        <>
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">California Overtime Rules at a Glance</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              California Labor Code section 510 sets three tiers for non-exempt employees on a standard schedule. Federal law, by contrast, only requires overtime after 40 hours in a week, so California workers with long days can be owed overtime that the federal rules would not require.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-100 rounded-2xl p-5">
                <p className="font-bold text-slate-800 text-sm mb-1">Daily overtime</p>
                <p className="text-rose-600 font-mono text-sm mb-2">1.5× your rate</p>
                <p className="text-slate-500 text-xs leading-relaxed">All hours over 8 in a workday, up to 12 hours.</p>
              </div>
              <div className="bg-white border border-slate-100 rounded-2xl p-5">
                <p className="font-bold text-slate-800 text-sm mb-1">Double time</p>
                <p className="text-rose-600 font-mono text-sm mb-2">2× your rate</p>
                <p className="text-slate-500 text-xs leading-relaxed">All hours over 12 in a workday, and over 8 on the seventh consecutive day.</p>
              </div>
              <div className="bg-white border border-slate-100 rounded-2xl p-5">
                <p className="font-bold text-slate-800 text-sm mb-1">Weekly overtime</p>
                <p className="text-rose-600 font-mono text-sm mb-2">1.5× your rate</p>
                <p className="text-slate-500 text-xs leading-relaxed">Regular hours over 40 in a workweek, without counting daily overtime hours again.</p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">The Seventh Consecutive Day Rule</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              If you work all seven days of one workweek, the seventh day is premium time from the first hour: the first 8 hours are paid at 1.5 times your rate and anything beyond 8 hours at double. The rule has an exception for light weeks. It does not apply when you work 30 hours or fewer in the week and no more than 6 hours on any day. The calculator checks both conditions and tells you which applied.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">California Seventh-Day Overtime</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              If you work all seven days of one workweek, the seventh day is premium time from the first hour: the first 8 hours are paid at 1.5 times your rate and anything beyond 8 hours at double time. The rule does not apply when the week totals 30 hours or fewer and no day exceeds 6 hours.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">What This Calculator Doesn&apos;t Cover</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>Alternative workweek schedules adopted by a valid employee vote, such as four 10-hour days.</li>
              <li>Exempt employees and workers covered by certain union or industry-specific wage orders.</li>
              <li>Meal and rest break premiums, which are paid separately from overtime.</li>
              <li>Bonuses and other pay that change the regular rate. See the <Link href="/tools/weighted-overtime-calculator" className="text-rose-600 font-medium hover:underline">weighted overtime calculator</Link> for blended-rate cases.</li>
            </ul>
          </section>
        </>
      }
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official References</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li><a href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=510" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">California Labor Code section 510 (overtime and double time)</a></li>
            <li><a href="https://www.dir.ca.gov/dlse/faq_overtime.htm" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">California Department of Industrial Relations: Overtime FAQ</a></li>
          </ul>
        </section>
      }
    >
      <CaliforniaOvertimeClient />
    </ToolPageLayout>
  );
}
