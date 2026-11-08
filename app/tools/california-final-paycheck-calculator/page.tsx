import { californiaFinalPaycheckCalculator } from "@/lib/content/tools/california-final-paycheck-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import CaliforniaFinalPaycheckClient from "./CaliforniaFinalPaycheckClient";

export const metadata = buildContentMetadata(californiaFinalPaycheckCalculator);

export default function CaliforniaFinalPaycheckCalculatorPage() {
  return (
    <ToolPageLayout
      tool={californiaFinalPaycheckCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official References</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=201"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                California Labor Code Section 201 (Immediate payment on discharge)
              </a>
            </li>
            <li>
              <a
                href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=202"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                California Labor Code Section 202 (Payment upon quitting)
              </a>
            </li>
            <li>
              <a
                href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=203"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                California Labor Code Section 203 (Waiting time penalties)
              </a>
            </li>
            <li>
              <a
                href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=227.3"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                California Labor Code Section 227.3 (Vested vacation payout)
              </a>
            </li>
            <li>
              <a
                href="https://www.dir.ca.gov/dlse/faq_paydays.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                California Division of Labor Standards Enforcement (DLSE): Paydays &amp; Final Wages FAQ
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <CaliforniaFinalPaycheckClient />
    </ToolPageLayout>
  );
}
