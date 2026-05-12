import { constructMetadata } from "@/lib/seo";
import TaxCalculatorView from "@/views/TaxCalculatorView";
import ArticleSection from "@/components/ArticleSection";

export const metadata = constructMetadata({
  title: "Minnesota Capital Gains Tax Calculator 2026 | MN Tax Rates",
  description: "Calculate your Minnesota capital gains tax for 2026. Includes MN specific brackets (5.35% to 9.85%) and the new 1% net investment income tax.",
  path: "/tax/minnesota",
});

export default function MNTaxPage() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <div className="bg-white border-b border-slate-100">
        <div className="container mx-auto max-w-5xl px-4 py-12 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] md:text-xs uppercase tracking-widest font-bold mb-6 border border-emerald-100">
            Minnesota Tax Guide · 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Minnesota <span className="text-emerald-600">Capital Gains</span> Tax Calculator
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
            Minnesota's tax system includes progressive brackets and a specific 1% surcharge on net investment income over certain thresholds.
          </p>
        </div>
      </div>
      <TaxCalculatorView defaultState="MN" />
      <ArticleSection />
    </main>
  );
}
