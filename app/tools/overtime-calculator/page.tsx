import { overtimeCalculator } from "@/lib/content/tools/overtime-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import OvertimeCalculatorClient from "./OvertimeCalculatorClient";

export const metadata = buildContentMetadata(overtimeCalculator);

export default function OvertimeCalculatorPage() {
  return (
    <ToolPageLayout tool={overtimeCalculator}>
      <OvertimeCalculatorClient />
    </ToolPageLayout>
  );
}
