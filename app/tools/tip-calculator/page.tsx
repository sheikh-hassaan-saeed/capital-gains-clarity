import { tipCalculator } from "@/lib/content/tools/tip-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import TipClient from "./TipClient";

export const metadata = buildContentMetadata(tipCalculator);

export default function TipCalculatorPage() {
  return (
    <ToolPageLayout tool={tipCalculator}>
      <TipClient />
    </ToolPageLayout>
  );
}
