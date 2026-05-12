import { constructMetadata } from "@/lib/seo";
import TaxCalculatorView from "@/views/TaxCalculatorView";
import ArticleSection from "@/components/ArticleSection";

export const metadata = constructMetadata({
  title: "Virginia Capital Gains Tax Calculator 2026 | VA Tax Rates",
  description: "Calculate your Virginia capital gains tax for 2026. Includes VA specific brackets (2% to 5.75%) and federal tax estimations.",
  path: "/tax/virginia",
});

export default function VATaxPage() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <div className="bg-white border-b border-slate-100">
        <div className="container mx-auto max-w-5xl px-4 py-12 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] md:text-xs uppercase tracking-widest font-bold mb-6 border border-blue-100">
            Virginia Tax Guide · 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Virginia <span className="text-blue-600">Capital Gains</span> Tax Calculator
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
            Virginia taxes capital gains at the same rates as other income. Calculate your liability using 2026 VA brackets.
          </p>
        </div>
      </div>
      <TaxCalculatorView defaultState="VA" />
      <ArticleSection />
    </main>
  );
}
