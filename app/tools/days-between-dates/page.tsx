import { daysBetweenDates } from "@/lib/content/tools/days-between-dates";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import DaysBetweenClient from "./DaysBetweenClient";

export const metadata = buildContentMetadata(daysBetweenDates);

export default function DaysBetweenDatesPage() {
  return (
    <ToolPageLayout tool={daysBetweenDates}>
      <DaysBetweenClient />
    </ToolPageLayout>
  );
}
