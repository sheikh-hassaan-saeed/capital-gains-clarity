import { timeDurationCalculator } from "@/lib/content/tools/time-duration-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import TimeDurationCalculatorClient from "./TimeDurationCalculatorClient";

export const metadata = buildContentMetadata(timeDurationCalculator);

export default function TimeDurationCalculatorPage() {
  return (
    <ToolPageLayout tool={timeDurationCalculator}>
      <TimeDurationCalculatorClient />
    </ToolPageLayout>
  );
}
