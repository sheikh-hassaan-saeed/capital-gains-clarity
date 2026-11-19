import { paverCalculator } from "@/lib/content/tools/paver-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import PaverCalculatorClient from "./PaverCalculatorClient";

export const metadata = buildContentMetadata(paverCalculator);

export default function PaverCalculatorPage() {
  return (
    <ToolPageLayout
      tool={paverCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Authoritative Hardscape Standards
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.icpi.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                ICPI (Interlocking Concrete Pavement Institute): Structural Design for Flexible Pavements
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <PaverCalculatorClient />
    </ToolPageLayout>
  );
}
