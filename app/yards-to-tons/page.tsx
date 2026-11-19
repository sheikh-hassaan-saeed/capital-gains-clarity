import { yardsToTonsConverter } from "@/lib/content/tools/yards-to-tons";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import YardsToTonsClient from "./YardsToTonsClient";

export const metadata = buildContentMetadata(yardsToTonsConverter);

export default function YardsToTonsPage() {
  return (
    <ToolPageLayout
      tool={yardsToTonsConverter}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Authoritative Density & Aggregate Standards
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.nssga.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                National Stone, Sand & Gravel Association (NSSGA): Mineral Bulk Densities & Sizing Tables
              </a>
            </li>
            <li>
              <a
                href="https://www.nrcs.usda.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                USDA Natural Resources Conservation Service (NRCS): Soil Physical Properties and Weights
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <YardsToTonsClient />
    </ToolPageLayout>
  );
}
