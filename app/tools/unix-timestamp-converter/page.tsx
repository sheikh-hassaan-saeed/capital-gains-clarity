import { unixTimestampConverter } from "@/lib/content/tools/unix-timestamp-converter";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import UnixTimestampConverterClient from "./UnixTimestampConverterClient";

export const metadata = buildContentMetadata(unixTimestampConverter);

export default function UnixTimestampConverterPage() {
  return (
    <ToolPageLayout tool={unixTimestampConverter}>
      <UnixTimestampConverterClient />
    </ToolPageLayout>
  );
}
