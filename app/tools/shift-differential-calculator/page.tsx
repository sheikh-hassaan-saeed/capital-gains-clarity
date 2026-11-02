import Link from "next/link";
import { shiftDifferentialCalculator } from "@/lib/content/tools/shift-differential-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import ShiftDifferentialClient from "./ShiftDifferentialClient";

export const metadata = buildContentMetadata(shiftDifferentialCalculator);

export default function ShiftDifferentialCalculatorPage() {
  return (
    <ToolPageLayout
      tool={shiftDifferentialCalculator}
      extraContent={
        <>
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">What Shift Differentials Look Like</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Shift differentials are common wherever work runs around the clock: hospitals and care facilities, manufacturing plants, warehouses, hotels, and call centers. Employers commonly add roughly 5% to 15% to the base rate, or a flat amount of about $1 to $5 an hour, for evening, night, or weekend shifts, with larger premiums sometimes paid for holidays. The exact figure is whatever your offer letter, handbook, or union contract says, so enter your own numbers above.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Shift Differentials and Overtime</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Overtime is based on your regular rate, and under the Fair Labor Standards Act a shift differential is part of that regular rate. If you earn $20 an hour plus $2 on night hours and work more than 40 hours, your overtime premium is calculated on the blended rate for the week, not on $20 alone. The{" "}
              <Link href="/tools/weighted-overtime-calculator" className="text-violet-600 font-medium hover:underline">weighted overtime calculator</Link> does exactly that, and the{" "}
              <Link href="/tools/overtime-calculator" className="text-violet-600 font-medium hover:underline">overtime calculator</Link> covers the single-rate case.
            </p>
          </section>
        </>
      }
    >
      <ShiftDifferentialClient />
    </ToolPageLayout>
  );
}
