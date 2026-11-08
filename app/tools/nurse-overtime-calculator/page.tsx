import { nurseOvertimeCalculator } from "@/lib/content/tools/nurse-overtime-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import NurseOvertimeClient from "./NurseOvertimeClient";

export const metadata = buildContentMetadata(nurseOvertimeCalculator);

export default function NurseOvertimeCalculatorPage() {
  return (
    <ToolPageLayout
      tool={nurseOvertimeCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official References</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.dol.gov/agencies/whd/fact-sheets/17n-nurses"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                U.S. Department of Labor: Fact Sheet #17N — Nurses and the Part 541 Exemptions Under the FLSA
              </a>
            </li>
            <li>
              <a
                href="https://www.dol.gov/agencies/whd/fact-sheets/54-healthcare-overtime"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                U.S. Department of Labor: Fact Sheet #54 — Health Care Industry and Calculating Overtime Pay
              </a>
            </li>
            <li>
              <a
                href="https://www.law.cornell.edu/uscode/text/29/207"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                29 U.S.C. 207 — Maximum Hours and Overtime Compensation
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <NurseOvertimeClient />
    </ToolPageLayout>
  );
}
