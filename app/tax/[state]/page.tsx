import { constructMetadata } from "@/lib/seo";
import TaxCalculatorView from "@/views/TaxCalculatorView";
import ArticleSection from "@/components/ArticleSection";
import JsonLd, { constructSoftwareSchema } from "@/components/JsonLd";
import QuickExpertAdvice from "@/components/QuickExpertAdvice";
import { STATES_DATA } from "@/lib/stateData";
import { notFound } from "next/navigation";

interface PageProps {
  params: {
    state: string;
  };
}

export async function generateStaticParams() {
  return Object.keys(STATES_DATA).map((slug) => ({
    state: slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const stateInfo = STATES_DATA[params.state];
  if (!stateInfo) return {};

  return constructMetadata({
    title: `${stateInfo.name} Capital Gains Tax Calculator 2026 | Rates & Brackets`,
    description: `Calculate your 2026 ${stateInfo.name} capital gains tax instantly. ${stateInfo.description} Accurate estimates for stocks, crypto, and real estate.`,
    path: `/tax/${stateInfo.slug}`,
  });
}

export default function StateTaxPage({ params }: PageProps) {
  const stateInfo = STATES_DATA[params.state];
  if (!stateInfo) notFound();

  const schema = constructSoftwareSchema(
    `${stateInfo.name} Capital Gains Tax Calculator`,
    `Calculate 2026 ${stateInfo.name} tax on home sales, stocks, and crypto.`,
    `https://www.utilitymania.com/tax/${stateInfo.slug}`
  );

  return (
    <main className="bg-slate-50 min-h-screen">
      <JsonLd data={schema} />
      
      <div className="bg-white border-b border-slate-100">
        <div className="container mx-auto max-w-5xl px-4 py-12 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 text-primary text-[10px] md:text-xs uppercase tracking-widest font-bold mb-6 border border-primary/10">
            {stateInfo.name} Tax Guide · 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            {stateInfo.name} <span className="text-primary">Capital Gains</span> Tax Calculator
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
            {stateInfo.description} Use our 2026 utility to see your exact liability after federal and state deductions.
          </p>
        </div>
      </div>

      <TaxCalculatorView defaultState={stateInfo.abbreviation} />

      <div className="container mx-auto max-w-5xl px-4 py-16">
        <QuickExpertAdvice 
          stateName={stateInfo.name} 
          maxRate={stateInfo.maxRate} 
          taxType={stateInfo.taxType} 
        />
        
        <section className="prose prose-slate max-w-none bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Understanding {stateInfo.name} Tax Law in 2026</h2>
          <p>
            When calculating capital gains in {stateInfo.name}, it is important to distinguish between federal and state treatment. 
            While federal rates are often 0%, 15%, or 20% for long-term gains, {stateInfo.name} typically uses a {stateInfo.taxType} system.
          </p>
          
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 my-8">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Key Highlights:</h3>
            <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
              <li><strong>Max Rate:</strong> {stateInfo.maxRate}</li>
              <li><strong>Tax System:</strong> {stateInfo.taxType.toUpperCase()}</li>
              <li><strong>Asset Coverage:</strong> Stocks, Crypto, Real Estate, and Business Assets.</li>
            </ul>
          </div>

          <p>
            Our calculator integrates the latest 2026 {stateInfo.name} Gross Income Tax brackets to ensure your projections are accurate for the upcoming tax year.
          </p>

          <div className="mt-12 pt-12 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Popular State Tax Guides</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.values(STATES_DATA).slice(0, 6).map((s) => (
                <a 
                  key={s.slug} 
                  href={`/tax/${s.slug}`}
                  className="px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm font-bold text-slate-700 text-center transition-colors border border-slate-100"
                >
                  {s.name} Tax Guide
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>


      <ArticleSection />
    </main>
  );
}
