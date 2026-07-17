import { decimalToFractionCalculator } from "@/lib/content/tools/decimal-to-fraction-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import DecimalFractionClient from "./DecimalFractionClient";

export const metadata = buildContentMetadata(decimalToFractionCalculator);

export default function DecimalToFractionCalculatorPage() {
  return (
    <ToolPageLayout tool={decimalToFractionCalculator}>
      <DecimalFractionClient />
    </ToolPageLayout>
  );
}
