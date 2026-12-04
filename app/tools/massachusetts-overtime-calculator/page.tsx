import { massachusettsOvertimeCalculator } from "@/lib/content/tools/massachusetts-overtime-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import MassachusettsOvertimeClient from "./MassachusettsOvertimeClient";

export const metadata = buildContentMetadata(massachusettsOvertimeCalculator);

export default function MassachusettsOvertimeCalculatorPage() {
  return (
    <ToolPageLayout
      tool={massachusettsOvertimeCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official References</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                U.S. Department of Labor: Fact Sheet #23 — Overtime Pay Requirements of the FLSA
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <MassachusettsOvertimeClient />
    </ToolPageLayout>
  );
}
