import { bmiCalculator } from "@/lib/content/tools/bmi-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import BMIClient from "./BMIClient";

export const metadata = buildContentMetadata(bmiCalculator);

export default function BMICalculatorPage() {
  return (
    <ToolPageLayout tool={bmiCalculator}>
      <BMIClient />
    </ToolPageLayout>
  );
}
