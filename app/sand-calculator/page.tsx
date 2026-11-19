import { sandCalculator } from "@/lib/content/tools/sand-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import SandCalculatorClient from "./SandCalculatorClient";

export const metadata = buildContentMetadata(sandCalculator);

export default function SandCalculatorPage() {
  return (
    <ToolPageLayout
      tool={sandCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Authoritative ASTM & Sand Specifications
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.astm.org/c0033_c0033m-18.html"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                ASTM C33 / C33M: Standard Specification for Concrete Aggregates & Fine Sand
              </a>
            </li>
            <li>
              <a
                href="https://www.icpi.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Interlocking Concrete Pavement Institute (ICPI): Bedding Sand Gradation Guidelines
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <SandCalculatorClient />
    </ToolPageLayout>
  );
}
