import { gravelCalculator } from "@/lib/content/tools/gravel-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import GravelCalculatorClient from "./GravelCalculatorClient";

export const metadata = buildContentMetadata(gravelCalculator);

export default function GravelCalculatorPage() {
  return (
    <ToolPageLayout
      tool={gravelCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Authoritative Aggregate Industry References
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.nssga.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                National Stone, Sand & Gravel Association (NSSGA): Mineral Aggregate Densities & Sizing Charts
              </a>
            </li>
            <li>
              <a
                href="https://www.fhwa.dot.gov/pavement/materials/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Federal Highway Administration (FHWA): Aggregate Base Compaction & Drainage Specifications
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <GravelCalculatorClient />
    </ToolPageLayout>
  );
}
