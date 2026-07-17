import { ageCalculator } from "@/lib/content/tools/age-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import AgeClient from "./AgeClient";

export const metadata = buildContentMetadata(ageCalculator);

export default function AgeCalculatorPage() {
  return (
    <ToolPageLayout tool={ageCalculator}>
      <AgeClient />
    </ToolPageLayout>
  );
}
