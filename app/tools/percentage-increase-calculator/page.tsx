import { percentageIncreaseCalculator } from "@/lib/content/tools/percentage-increase-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import PercentageIncreaseClient from "./PercentageIncreaseClient";

export const metadata = buildContentMetadata(percentageIncreaseCalculator);

export default function PercentageIncreaseCalculatorPage() {
  return (
    <ToolPageLayout tool={percentageIncreaseCalculator}>
      <PercentageIncreaseClient />
    </ToolPageLayout>
  );
}
