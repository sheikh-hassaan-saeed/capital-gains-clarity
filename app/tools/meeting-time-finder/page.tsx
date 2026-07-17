import { meetingTimeFinder } from "@/lib/content/tools/meeting-time-finder";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import MeetingTimeFinderClient from "./MeetingTimeFinderClient";

export const metadata = buildContentMetadata(meetingTimeFinder);

export default function MeetingTimeFinderPage() {
  return (
    <ToolPageLayout tool={meetingTimeFinder}>
      <MeetingTimeFinderClient />
    </ToolPageLayout>
  );
}
