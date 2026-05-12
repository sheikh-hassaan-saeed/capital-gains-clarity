import { constructMetadata } from "@/lib/seo";
import TaxCalculatorView from "@/views/TaxCalculatorView";
import ArticleSection from "@/components/ArticleSection";

export const metadata = constructMetadata({
  title: "Texas Capital Gains Tax Calculator 2026 | TX Tax Rates",
  description: "Calculate your Texas capital gains tax for 2026. Texas has no state income tax, meaning you only pay federal capital gains tax.",
  path: "/tax/texas",
});

export default function TXTaxPage() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <div className="bg-white border-b border-slate-100">
        <div className="container mx-auto max-w-5xl px-4 py-12 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 text-[10px] md:text-xs uppercase tracking-widest font-bold mb-6 border border-red-100">
            Texas Tax Guide · 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Texas <span className="text-red-600">Capital Gains</span> Tax Calculator
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
            Texas does not have a state income tax. You only need to calculate your Federal Capital Gains tax and NIIT.
          </p>
        </div>
      </div>
      <TaxCalculatorView defaultState="TX" />
      <ArticleSection />
    </main>
  );
}
