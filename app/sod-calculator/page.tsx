import { sodCalculator } from "@/lib/content/tools/sod-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import SodCalculatorClient from "./SodCalculatorClient";

export const metadata = buildContentMetadata(sodCalculator);

export default function SodCalculatorPage() {
  return (
    <ToolPageLayout
      tool={sodCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Authoritative Turfgrass References
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.turfgrasssod.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Turfgrass Producers International (TPI): Sod Installation & Pallet Specifications
              </a>
            </li>
            <li>
              <a
                href="https://extension.uga.edu/publications/detail.html?number=B1191"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                University of Georgia Extension: Establishing a New Lawn from Sod & Seed
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <SodCalculatorClient />
    </ToolPageLayout>
  );
}
