import { gravelDrivewayCalculator } from "@/lib/content/tools/gravel-driveway-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import GravelDrivewayCalculatorClient from "./GravelDrivewayCalculatorClient";

export const metadata = buildContentMetadata(gravelDrivewayCalculator);

export default function GravelDrivewayCalculatorPage() {
  return (
    <ToolPageLayout
      tool={gravelDrivewayCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Civil Engineering & Pavement References
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.fhwa.dot.gov/pavement/materials/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                U.S. Federal Highway Administration: Granular Base Design & Compaction Manual
              </a>
            </li>
            <li>
              <a
                href="https://extension.psu.edu/gravel-road-maintenance-and-construction"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Penn State Center for Dirt and Gravel Road Studies: Aggregate Specification Guidelines
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <GravelDrivewayCalculatorClient />
    </ToolPageLayout>
  );
}
