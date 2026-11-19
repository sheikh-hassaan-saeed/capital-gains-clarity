import { topsoilCalculator } from "@/lib/content/tools/topsoil-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import TopsoilCalculatorClient from "./TopsoilCalculatorClient";

export const metadata = buildContentMetadata(topsoilCalculator);

export default function TopsoilCalculatorPage() {
  return (
    <ToolPageLayout
      tool={topsoilCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Authoritative Soil & Agronomy References
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.nrcs.usda.gov/wps/portal/wrcs/main/soils/survey/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                USDA Natural Resources Conservation Service: National Soil Survey & Bulk Densities
              </a>
            </li>
            <li>
              <a
                href="https://extension.oregonstate.edu/gardening/soil-compost/improving-garden-soil"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Oregon State University Extension: Improving Garden Soil with Organic Loam Amendments
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <TopsoilCalculatorClient />
    </ToolPageLayout>
  );
}
