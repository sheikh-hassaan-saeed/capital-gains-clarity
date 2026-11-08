import { newYorkOvertimeCalculator } from "@/lib/content/tools/new-york-overtime-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import NewYorkOvertimeClient from "./NewYorkOvertimeClient";

export const metadata = buildContentMetadata(newYorkOvertimeCalculator);

export default function NewYorkOvertimeCalculatorPage() {
  return (
    <ToolPageLayout
      tool={newYorkOvertimeCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official References</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://dol.ny.gov/minimum-wage-0"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                New York State Department of Labor: Minimum Wage &amp; Overtime Information
              </a>
            </li>
            <li>
              <a
                href="https://ag.ny.gov/resources/individuals/workers-rights/wages-and-pay"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                New York State Attorney General: Wages, Hours, and Pay
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <NewYorkOvertimeClient />
    </ToolPageLayout>
  );
}
