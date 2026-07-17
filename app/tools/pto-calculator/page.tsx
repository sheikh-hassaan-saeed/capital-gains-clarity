import { ptoCalculator } from "@/lib/content/tools/pto-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import PTOCalculatorClient from "./PTOCalculatorClient";

export const metadata = buildContentMetadata(ptoCalculator);

export default function PTOCalculatorPage() {
  return (
    <ToolPageLayout tool={ptoCalculator}>
      <PTOCalculatorClient />
    </ToolPageLayout>
  );
}
