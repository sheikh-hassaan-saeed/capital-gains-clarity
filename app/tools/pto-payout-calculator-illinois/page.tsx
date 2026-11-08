import { ptoPayoutCalculatorIllinois } from "@/lib/content/tools/pto-payout-calculator-illinois";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import IllinoisPtoPayoutClient from "./IllinoisPtoPayoutClient";

export const metadata = buildContentMetadata(ptoPayoutCalculatorIllinois);

export default function IllinoisPtoPayoutCalculatorPage() {
  return (
    <ToolPageLayout
      tool={ptoPayoutCalculatorIllinois}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official References</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=2402&ChapterID=68"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Illinois Wage Payment and Collection Act (820 ILCS 115/5 — Final Compensation and Vacation Payout)
              </a>
            </li>
            <li>
              <a
                href="https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=4340&ChapterID=68"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Illinois Paid Leave for All Workers Act (820 ILCS 192 — PLAWA Provisions)
              </a>
            </li>
            <li>
              <a
                href="https://labor.illinois.gov/faqs/vacation-faq.html"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Illinois Department of Labor (IDOL): Vacation Payout Frequently Asked Questions
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <IllinoisPtoPayoutClient />
    </ToolPageLayout>
  );
}
