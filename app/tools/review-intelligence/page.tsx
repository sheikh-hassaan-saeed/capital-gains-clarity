import { reviewIntelligence } from "@/lib/content/tools/review-intelligence";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import ReviewIntelligenceClient from "./CheckerClient";

export const metadata = buildContentMetadata(reviewIntelligence);

export default function ReviewIntelligencePage() {
  return (
    <ToolPageLayout tool={reviewIntelligence}>
      <div className="container mx-auto max-w-4xl px-4 pt-4 pb-6">
        <div className="bg-sky-50 border border-sky-100 rounded-2xl p-5">
          <p className="text-sm text-sky-800 leading-relaxed">
            <strong>How it works:</strong> Use the three-tab analyzer — paste review text for language scoring, enter star counts for distribution analysis, or input daily review volumes to detect velocity spikes. No platform connection required; all inputs are manual.
          </p>
        </div>
      </div>

      <ReviewIntelligenceClient />
    </ToolPageLayout>
  );
}
