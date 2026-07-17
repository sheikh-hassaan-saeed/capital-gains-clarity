import { workHoursCalculator } from "@/lib/content/tools/work-hours-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import WorkHoursClient from "./WorkHoursClient";

export const metadata = buildContentMetadata(workHoursCalculator);

export default function WorkHoursCalculatorPage() {
  return (
    <ToolPageLayout
      tool={workHoursCalculator}
      extraContent={
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">How It Works</h2>
          <div className="bg-white border border-slate-100 rounded-2xl p-6">
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              The calculator finds the raw length of your shift, subtracts your lunch break, then converts the result into decimal hours.
            </p>
            <code className="block text-blue-600 font-mono text-sm mb-3 bg-blue-50 px-3 py-1.5 rounded-lg">
              Net Hours = (End Time − Start Time − Lunch Break) ÷ 60
            </code>
            <p className="text-slate-500 text-xs leading-relaxed">
              Example: a shift from 9:00 AM to 5:00 PM is 480 minutes. Subtracting a 30 minute lunch break leaves 450 minutes. Dividing by 60 gives 7.5 decimal hours. At 5 days per week, that projects to 37.5 hours weekly and about 162.4 hours monthly (37.5 × 4.33).
            </p>
          </div>
        </section>
      }
    >
      <WorkHoursClient />
    </ToolPageLayout>
  );
}
