import { polymericSandCalculator } from "@/lib/content/tools/polymeric-sand-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import PolymericSandCalculatorClient from "./PolymericSandCalculatorClient";

export const metadata = buildContentMetadata(polymericSandCalculator);

export default function PolymericSandCalculatorPage() {
  return (
    <ToolPageLayout
      tool={polymericSandCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Authoritative References
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.icpi.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                ICPI Tech Spec 9 — Guide Specification for Interlocking Concrete Pavement
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <PolymericSandCalculatorClient />
    </ToolPageLayout>
  );
}
