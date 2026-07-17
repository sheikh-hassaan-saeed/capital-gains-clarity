import { squareFootageCalculator } from "@/lib/content/tools/square-footage-calculator";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import SquareFootageClient from "./SquareFootageClient";

export const metadata = buildContentMetadata(squareFootageCalculator);

export default function SquareFootageCalculatorPage() {
  return (
    <ToolPageLayout
      tool={squareFootageCalculator}
      extraContent={
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">How It Works</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { title: "Rectangle", formula: "Length × Width", desc: "A 12 ft × 10 ft room equals 120 square feet." },
              { title: "Triangle", formula: "0.5 × Base × Height", desc: "A 12 ft base with 8 ft height equals 48 square feet." },
              { title: "Circle", formula: "π × Radius²", desc: "A 6 ft radius circle equals about 113.1 square feet." },
              { title: "L-Shape", formula: "(L1 × W1) + (L2 × W2)", desc: "A 12x10 section plus a 6x5 extension equals 150 square feet." },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-slate-100 rounded-2xl p-6">
                <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                <code className="block text-amber-600 font-mono text-sm mb-3 bg-amber-50 px-3 py-1.5 rounded-lg">{item.formula}</code>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      }
    >
      <SquareFootageClient />
    </ToolPageLayout>
  );
}
