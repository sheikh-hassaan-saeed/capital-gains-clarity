import { mulchCalculator } from "@/lib/content/tools/mulch-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import MulchCalculatorClient from "./MulchCalculatorClient";

export const metadata = buildContentMetadata(mulchCalculator);

export default function MulchCalculatorPage() {
  return (
    <ToolPageLayout
      tool={mulchCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Authoritative References & Agricultural Extensions
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://hgic.clemson.edu/factsheet/mulching/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Clemson University Cooperative Extension: Mulching Landscape Beds (Factsheet HGIC 1604)
              </a>
            </li>
            <li>
              <a
                href="https://extension.psu.edu/mulch-benefits-and-application-guide"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Penn State Extension: Proper Mulching Techniques & Depth Guidelines
              </a>
            </li>
            <li>
              <a
                href="https://www.nrcs.usda.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                USDA Natural Resources Conservation Service (NRCS): Organic Mulch Bulk Density Benchmarks
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <MulchCalculatorClient />
    </ToolPageLayout>
  );
}
