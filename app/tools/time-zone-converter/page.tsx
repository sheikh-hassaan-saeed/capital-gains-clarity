import { timeZoneConverter } from "@/lib/content/tools/time-zone-converter";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import TimeZoneConverterClient from "./TimeZoneConverterClient";

export const metadata = buildContentMetadata(timeZoneConverter);

export default function TimeZoneConverterPage() {
  return (
    <ToolPageLayout tool={timeZoneConverter}>
      <TimeZoneConverterClient />
    </ToolPageLayout>
  );
}
