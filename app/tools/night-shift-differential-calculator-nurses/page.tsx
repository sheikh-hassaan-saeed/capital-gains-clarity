import { nightShiftDifferentialCalculatorNurses } from "@/lib/content/tools/night-shift-differential-calculator-nurses";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import NightShiftDifferentialClient from "./NightShiftDifferentialClient";

export const metadata = buildContentMetadata(nightShiftDifferentialCalculatorNurses);

export default function NightShiftDifferentialCalculatorPage() {
  return (
    <ToolPageLayout
      tool={nightShiftDifferentialCalculatorNurses}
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
          </ul>
        </section>
      }
    >
      <NightShiftDifferentialClient />
    </ToolPageLayout>
  );
}
