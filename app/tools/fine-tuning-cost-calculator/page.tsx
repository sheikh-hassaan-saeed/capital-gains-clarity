import { fineTuningCostCalculator } from "@/lib/content/tools/fine-tuning-cost-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import FineTuningCostCalculatorClient from "./FineTuningCostCalculatorClient";

export const metadata = buildContentMetadata(fineTuningCostCalculator);

export default function FineTuningCostCalculatorPage() {
  return (
    <ToolPageLayout tool={fineTuningCostCalculator}>
      <FineTuningCostCalculatorClient />
    </ToolPageLayout>
  );
}
