import Link from "next/link";
import { timeAndAHalfCalculator } from "@/lib/content/tools/time-and-a-half-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import TimeAndAHalfClient from "./TimeAndAHalfClient";

export const metadata = buildContentMetadata(timeAndAHalfCalculator);

export default function TimeAndAHalfCalculatorPage() {
  return (
    <ToolPageLayout
      tool={timeAndAHalfCalculator}
      extraContent={
        <>
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Time and a Half vs Double Time</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Time and a half pays 1.5 times your regular rate and is the standard overtime premium under the Fair Labor Standards Act. Double time pays 2 times your rate. Federal law never requires double time, but employers and some states use it for very long days, the seventh consecutive day of work, or certain holidays. At $20 an hour, time and a half is $30 and double time is $40.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Beyond a Single Hourly Rate</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              This calculator assumes one hourly rate all week. For a full overtime picture, use the{" "}
              <Link href="/tools/overtime-calculator" className="text-indigo-600 font-medium hover:underline">overtime calculator</Link> to split a week into regular and overtime hours. If you were paid different rates for different jobs or shifts, the{" "}
              <Link href="/tools/weighted-overtime-calculator" className="text-indigo-600 font-medium hover:underline">weighted overtime calculator</Link> works out the blended regular rate the law requires. California workers can use the{" "}
              <Link href="/tools/california-overtime-calculator" className="text-indigo-600 font-medium hover:underline">California overtime calculator</Link> for daily overtime and double time.
            </p>
          </section>
        </>
      }
    >
      <TimeAndAHalfClient />
    </ToolPageLayout>
  );
}
