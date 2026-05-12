import { constructMetadata } from "@/lib/seo";
import TaxCalculatorView from "@/views/TaxCalculatorView";
import ArticleSection from "@/components/ArticleSection";

export const metadata = constructMetadata({
  title: "Pennsylvania Capital Gains Tax Calculator 2026 | PA Tax Rates",
  description: "Calculate your Pennsylvania capital gains tax for 2026. PA has a flat 3.07% income tax rate on all capital gains.",
  path: "/tax/pennsylvania",
});

export default function PATaxPage() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <div className="bg-white border-b border-slate-100">
        <div className="container mx-auto max-w-5xl px-4 py-12 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-[10px] md:text-xs uppercase tracking-widest font-bold mb-6 border border-orange-100">
            Keystone State Tax Guide · 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Pennsylvania <span className="text-orange-600">Capital Gains</span> Tax Calculator
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
            Pennsylvania is known for its flat tax system. All capital gains are taxed at a consistent rate of <strong>3.07%</strong>, regardless of your total income.
          </p>
        </div>
      </div>
      <TaxCalculatorView defaultState="PA" />
      <ArticleSection />
    </main>
  );
}
