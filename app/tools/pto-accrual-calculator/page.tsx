import { ptoAccrualCalculator } from "@/lib/content/tools/pto-accrual-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import PtoAccrualClient from "./PtoAccrualClient";

export const metadata = buildContentMetadata(ptoAccrualCalculator);

export default function PtoAccrualCalculatorPage() {
  return (
    <ToolPageLayout
      tool={ptoAccrualCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official References</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.dol.gov/general/topic/benefits-leave"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                U.S. Department of Labor (DOL): Benefits and Leave Guidance
              </a>
            </li>
            <li>
              <a
                href="https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=2402&ChapterID=68"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Illinois Wage Payment and Collection Act (820 ILCS 115/5 — Vacation Payout)
              </a>
            </li>
            <li>
              <a
                href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=227.3"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                California Labor Code Section 227.3 (Vested Vacation Wages)
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <PtoAccrualClient />
    </ToolPageLayout>
  );
}
