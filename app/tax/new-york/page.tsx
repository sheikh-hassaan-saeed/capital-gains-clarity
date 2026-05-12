import { constructMetadata } from "@/lib/seo";
import TaxCalculatorView from "@/views/TaxCalculatorView";
import ArticleSection from "@/components/ArticleSection";

export const metadata = constructMetadata({
  title: "New York Capital Gains Tax Calculator 2026 | NY Tax Rates",
  description: "Calculate your New York capital gains tax for 2026. NY taxes gains at progressive rates up to 10.9%. Compare NY vs NJ tax liabilities.",
  path: "/tax/new-york",
});

export default function NYTaxPage() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <div className="bg-white border-b border-slate-100">
        <div className="container mx-auto max-w-5xl px-4 py-12 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] md:text-xs uppercase tracking-widest font-bold mb-6 border border-blue-100">
            Empire State Tax Guide · 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            New York <span className="text-blue-600">Capital Gains</span> Tax Calculator
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
            New York taxes capital gains at progressive income tax rates, ranging from 4% to 10.9%. Residents of NYC and Yonkers may face additional local taxes.
          </p>
        </div>
      </div>
      <TaxCalculatorView defaultState="NY" />
      <ArticleSection />
    </main>
  );
}
