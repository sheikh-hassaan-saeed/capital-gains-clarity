import { embeddingCostCalculator } from "@/lib/content/tools/embedding-cost-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import EmbeddingCostCalculatorClient from "./EmbeddingCostCalculatorClient";

export const metadata = buildContentMetadata(embeddingCostCalculator);

export default function EmbeddingCostCalculatorPage() {
  return (
    <ToolPageLayout tool={embeddingCostCalculator}>
      <EmbeddingCostCalculatorClient />
    </ToolPageLayout>
  );
}
