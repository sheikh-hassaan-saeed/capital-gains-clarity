import { cubicYardCalculator } from "@/lib/content/tools/cubic-yard-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import CubicYardCalculatorClient from "./CubicYardCalculatorClient";

export const metadata = buildContentMetadata(cubicYardCalculator);

export default function CubicYardCalculatorPage() {
  return (
    <ToolPageLayout
      tool={cubicYardCalculator}
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">
            Authoritative Measurement Standards
          </p>
          <ul className="space-y-1 pl-4 list-disc">
            <li>
              <a
                href="https://www.nist.gov/pml/weights-and-measures"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-600"
              >
                NIST (National Institute of Standards and Technology): Handbook 44 — Specifications for Liquid & Volume Measurements
              </a>
            </li>
          </ul>
        </section>
      }
    >
      <CubicYardCalculatorClient />
    </ToolPageLayout>
  );
}
