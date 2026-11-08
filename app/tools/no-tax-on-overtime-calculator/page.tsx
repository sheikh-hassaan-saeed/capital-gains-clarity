import { noTaxOnOvertimeCalculator } from "@/lib/content/tools/no-tax-on-overtime-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import NoTaxOnOvertimeClient from "./NoTaxOnOvertimeClient";

export const metadata = buildContentMetadata(noTaxOnOvertimeCalculator);

export default function NoTaxOnOvertimeCalculatorPage() {
  return (
    <ToolPageLayout
      tool={noTaxOnOvertimeCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official References</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.irs.gov/newsroom/one-big-beautiful-bill-act-provisions"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Internal Revenue Service (IRS): One Big Beautiful Bill Act — Tax Provisions for Working Americans
              </a>
            </li>
            <li>
              <a
                href="https://www.irs.gov/newsroom/fact-sheet-fs-2026-13"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                IRS Fact Sheet FS-2026-13: Qualified Overtime Compensation Deduction Guidance
              </a>
            </li>
            <li>
              <a
                href="https://www.law.cornell.edu/uscode/text/26/225"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                26 U.S.C. § 225: Deduction for Qualified Overtime Compensation
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <NoTaxOnOvertimeClient />
    </ToolPageLayout>
  );
}
