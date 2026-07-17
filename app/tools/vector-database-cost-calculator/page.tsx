import { vectorDatabaseCostCalculator } from "@/lib/content/tools/vector-database-cost-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import VectorDatabaseCostCalculatorClient from "./VectorDatabaseCostCalculatorClient";

export const metadata = buildContentMetadata(vectorDatabaseCostCalculator);

export default function VectorDatabaseCostCalculatorPage() {
  return (
    <ToolPageLayout tool={vectorDatabaseCostCalculator}>
      <VectorDatabaseCostCalculatorClient />
    </ToolPageLayout>
  );
}
