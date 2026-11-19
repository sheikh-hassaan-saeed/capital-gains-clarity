import { retainingWallCalculator } from "@/lib/content/tools/retaining-wall-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import RetainingWallCalculatorClient from "./RetainingWallCalculatorClient";

export const metadata = buildContentMetadata(retainingWallCalculator);

export default function RetainingWallCalculatorPage() {
  return (
    <ToolPageLayout
      tool={retainingWallCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Authoritative Retaining Wall Engineering References
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://ncma.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                National Concrete Masonry Association (NCMA): Design Manual for Segmental Retaining Walls
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <RetainingWallCalculatorClient />
    </ToolPageLayout>
  );
}
