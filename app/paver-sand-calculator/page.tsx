import { paverSandCalculator } from "@/lib/content/tools/paver-sand-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import PaverSandCalculatorClient from "./PaverSandCalculatorClient";

export const metadata = buildContentMetadata(paverSandCalculator);

export default function PaverSandCalculatorPage() {
  return (
    <ToolPageLayout
      tool={paverSandCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Authoritative Paver Standards
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.icpi.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Interlocking Concrete Pavement Institute (ICPI): Tech Spec 2 — Construction of Interlocking Concrete Pavements
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <PaverSandCalculatorClient />
    </ToolPageLayout>
  );
}
