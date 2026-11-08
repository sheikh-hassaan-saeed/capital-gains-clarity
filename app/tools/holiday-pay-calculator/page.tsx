import Link from "next/link";
import { holidayPayCalculator } from "@/lib/content/tools/holiday-pay-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import HolidayPayClient from "./HolidayPayClient";

export const metadata = buildContentMetadata(holidayPayCalculator);

export default function HolidayPayCalculatorPage() {
  return (
    <ToolPageLayout
      tool={holidayPayCalculator}
      extraContent={
        <>
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Is Holiday Pay Required by Law?</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Generally, no. Federal law does not require holiday premium pay — it is determined by employer policy, a union contract, or state law. The Fair Labor Standards Act does not require employers to pay extra for working on a holiday, and it does not require paying employees for holidays they don&apos;t work. Federal holidays are not days off that employers must observe. If your holiday shifts push your workweek past 40 hours, see the <Link href="/tools/overtime-calculator" className="text-amber-600 font-medium hover:underline">overtime calculator</Link> for required overtime compensation.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Holiday Premium Pay and Overtime</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Holiday hours still count as hours worked, so they add to the 40-hour weekly overtime threshold. When the premium is at least time and a half, the extra amount is generally excluded from the regular rate used to calculate overtime and can be credited toward it. If your week with holiday shifts goes past 40 hours, run it through the{" "}
              <Link href="/tools/overtime-calculator" className="text-amber-600 font-medium hover:underline">overtime calculator</Link>, or use the{" "}
              <Link href="/tools/time-and-a-half-calculator" className="text-amber-600 font-medium hover:underline">time and a half calculator</Link> for a quick rate.
            </p>
          </section>
        </>
      }
    >
      <HolidayPayClient />
    </ToolPageLayout>
  );
}
