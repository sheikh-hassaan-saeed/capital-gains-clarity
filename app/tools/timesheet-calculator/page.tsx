import { timesheetCalculator } from "@/lib/content/tools/timesheet-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import TimesheetCalculatorClient from "./TimesheetCalculatorClient";

export const metadata = buildContentMetadata(timesheetCalculator);

export default function TimesheetCalculatorPage() {
  return (
    <ToolPageLayout tool={timesheetCalculator}>
      <TimesheetCalculatorClient />
    </ToolPageLayout>
  );
}
