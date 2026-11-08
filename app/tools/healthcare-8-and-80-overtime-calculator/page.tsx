import { healthcare8And80OvertimeCalculator } from "@/lib/content/tools/healthcare-8-and-80-overtime-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import Healthcare8And80Client from "./Healthcare8And80Client";

export const metadata = buildContentMetadata(healthcare8And80OvertimeCalculator);

export default function Healthcare8And80OvertimeCalculatorPage() {
  return (
    <ToolPageLayout
      tool={healthcare8And80OvertimeCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official References</p>
          <ul className="space-y-1 pl-4 list-disc">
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
                href="https://www.ecfr.gov/current/title-29/subtitle-B/chapter-V/subchapter-A/part-778/subpart-F/section-778.601"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Electronic Code of Federal Regulations: 29 CFR 778.601 — Special overtime provisions for hospital employees
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <Healthcare8And80Client />
    </ToolPageLayout>
  );
}
