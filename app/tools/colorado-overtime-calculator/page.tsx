import { coloradoOvertimeCalculator } from "@/lib/content/tools/colorado-overtime-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import ColoradoOvertimeClient from "./ColoradoOvertimeClient";

export const metadata = buildContentMetadata(coloradoOvertimeCalculator);

export default function ColoradoOvertimeCalculatorPage() {
  return (
    <ToolPageLayout
      tool={coloradoOvertimeCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official References</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://cdle.colorado.gov/wage-and-hour-laws/comps-order"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                Colorado Department of Labor and Employment: COMPS Order #40 (7 CCR 1103-1)
              </a>
            </li>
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
      <ColoradoOvertimeClient />
    </ToolPageLayout>
  );
}
