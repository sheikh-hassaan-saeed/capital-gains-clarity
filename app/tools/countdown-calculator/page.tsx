import { countdownCalculator } from "@/lib/content/tools/countdown-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import CountdownCalculatorClient from "./CountdownCalculatorClient";

export const metadata = buildContentMetadata(countdownCalculator);

export default function CountdownCalculatorPage() {
  return (
    <ToolPageLayout tool={countdownCalculator}>
      <CountdownCalculatorClient />
    </ToolPageLayout>
  );
}
