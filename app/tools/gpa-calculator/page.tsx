import { gpaCalculator } from "@/lib/content/tools/gpa-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import GPAClient from "./GPAClient";

export const metadata = buildContentMetadata(gpaCalculator);

export default function GPACalculatorPage() {
  return (
    <ToolPageLayout tool={gpaCalculator}>
      <GPAClient />
    </ToolPageLayout>
  );
}
