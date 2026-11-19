import { peaGravelCalculator } from "@/lib/content/tools/pea-gravel-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import PeaGravelCalculatorClient from "./PeaGravelCalculatorClient";

export const metadata = buildContentMetadata(peaGravelCalculator);

export default function PeaGravelCalculatorPage() {
  return (
    <ToolPageLayout
      tool={peaGravelCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Authoritative References
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.nssga.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                National Stone, Sand & Gravel Association: Sizing & Gradation of 3/8&quot; Gravel
              </a>
            </li>
            <li>
              <a
                href="https://extension.umn.edu/yard-and-garden"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                University of Minnesota Extension: Installing Permeable Gravel Walkways
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <PeaGravelCalculatorClient />
    </ToolPageLayout>
  );
}
