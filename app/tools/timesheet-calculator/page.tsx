import Link from "next/link";
import { timesheetCalculator } from "@/lib/content/tools/timesheet-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import TimesheetCalculatorClient from "./TimesheetCalculatorClient";

export const metadata = buildContentMetadata(timesheetCalculator);

export default function TimesheetCalculatorPage() {
  return (
    <ToolPageLayout
      tool={timesheetCalculator}
      extraContent={
        <section className="space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">
            If your weekly total is over 40 hours, run it through the{" "}
            <Link href="/tools/overtime-calculator" className="text-blue-600 font-medium hover:underline">
              overtime calculator
            </Link>{" "}
            and{" "}
            <Link href="/tools/weighted-overtime-calculator" className="text-blue-600 font-medium hover:underline">
              weighted overtime calculator
            </Link>.
          </p>
        </section>
      }
    >
      <TimesheetCalculatorClient />
    </ToolPageLayout>
  );
}
