import { constructMetadata } from "@/lib/seo";
import TaxCalculatorView from "@/views/TaxCalculatorView";
import ArticleSection from "@/components/ArticleSection";
import JsonLd, { constructSoftwareSchema } from "@/components/JsonLd";

export const metadata = constructMetadata({
  title: "NJ Capital Gains Tax Calculator 2026: Calculate NJ Rates Instantly",
  description: "Calculate your 2026 New Jersey capital gains tax. See NJ tax rates on home sales, crypto, and stocks. NJ taxes gains as ordinary income (1.4% - 10.75%).",
  path: "/tax/new-jersey",
});

export default function NJTaxPage() {
  const schema = constructSoftwareSchema(
    "NJ Capital Gains Tax Calculator",
    "Calculate 2026 NJ tax on home sales, stocks, and crypto.",
    "https://www.utilitymania.com/tax/new-jersey"
  );

  return (
    <main className="bg-slate-50 min-h-screen">
      <JsonLd data={schema} />
      {/* Server-Rendered SEO Header */}
      <div className="bg-white border-b border-slate-100">
        <div className="container mx-auto max-w-5xl px-4 py-12 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] md:text-xs uppercase tracking-widest font-bold mb-6 border border-indigo-100">
            Official NJ 2026 Data Active
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            New Jersey <span className="text-indigo-600">Capital Gains</span> Tax Calculator
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
            New Jersey is one of the few states that treats capital gains as <strong>ordinary income</strong>. Use our 2026 calculator to see your exact liability.
          </p>
        </div>
      </div>

      <TaxCalculatorView defaultState="NJ" />
      
      <div className="container mx-auto max-w-5xl px-4 py-16">
        <div className="space-y-12">
          {/* Quick Answers Section for Featured Snippets */}
          <section className="bg-indigo-900 text-white p-8 md:p-12 rounded-[2.5rem] shadow-xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">NJ Capital Gains: Quick Facts for 2026</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-indigo-500 flex items-center justify-center shrink-0 mt-1">✓</div>
                  <p><strong>Ordinary Income Treatment:</strong> NJ does not have a separate capital gains rate. All gains are taxed at your standard NJ income tax bracket (up to 10.75%).</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-indigo-500 flex items-center justify-center shrink-0 mt-1">✓</div>
                  <p><strong>Home Sale Exclusion:</strong> NJ follows the federal rule. Up to $250,000 ($500,000 for couples) of gain on a primary residence is exempt if you meet residency requirements.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-indigo-500 flex items-center justify-center shrink-0 mt-1">✓</div>
                  <p><strong>Crypto & NFTs:</strong> Profits from Bitcoin, Ethereum, and other digital assets are fully taxable in NJ as "Other Income."</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-indigo-500 flex items-center justify-center shrink-0 mt-1">✓</div>
                  <p><strong>Loss Offsetting:</strong> You can use capital losses to offset capital gains in NJ, but you cannot offset ordinary income (like wages) with capital losses.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="prose prose-slate max-w-none bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">NJ Capital Gains Tax on Home Sales (2026)</h2>
            <p>
              If you sold your home in New Jersey in 2026, you might be worried about the state's high tax rates. However, NJ law provides a significant "Section 121" exclusion. As long as you owned and lived in the home for at least two of the five years prior to the sale, your first $250,000 (single) or $500,000 (married) in profit is <strong>completely tax-free</strong> at both the state and federal levels.
            </p>
            <p>
              For gains above this threshold, the remaining amount is taxed at your top NJ marginal rate. Use the calculator above to see how your home sale profit impacts your total 2026 tax bill.
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">NJ vs. NY vs. PA: The Tri-State Tax Comparison</h2>
            <p>
              Residents of the Tri-State area often move between New Jersey, New York, and Pennsylvania. Understanding how these states differ in their treatment of capital gains is essential for tax planning.
            </p>
            <div className="overflow-x-auto my-8">
              <div className="inline-block min-w-full align-middle rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden">
                <table className="min-w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-4 font-bold text-slate-900">State</th>
                    <th className="p-4 font-bold text-slate-900">Max Cap Gain Rate</th>
                    <th className="p-4 font-bold text-slate-900">Tax Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-4 text-slate-700 font-bold">New Jersey (NJ)</td>
                    <td className="p-4 text-slate-700 font-medium">10.75%</td>
                    <td className="p-4 text-slate-500 italic">Ordinary Income</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-slate-700 font-bold">New York (NY)</td>
                    <td className="p-4 text-slate-700 font-medium">10.9%</td>
                    <td className="p-4 text-slate-500 italic">Progressive</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-slate-700 font-bold">Pennsylvania (PA)</td>
                    <td className="p-4 text-slate-700 font-medium">3.07%</td>
                    <td className="p-4 text-slate-500 italic">Flat Rate</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-500 italic">
              Note: Rates shown are for 2026 state-level income taxes. Federal taxes (up to 20% + 3.8% NIIT) apply in addition to these rates.
            </p>
          </div>

            <h2 className="text-3xl font-bold text-slate-900 mt-12 mb-6">New Jersey Income Tax Brackets for 2026</h2>
            <div className="grid md:grid-cols-2 gap-8 my-8">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-3">NJ Tax Brackets 2026</h3>
                <ul className="space-y-2 text-sm text-slate-600 list-none p-0">
                  <li className="flex justify-between border-b border-slate-200 pb-1"><span>$0 - $20,000</span> <span className="font-bold">1.4%</span></li>
                  <li className="flex justify-between border-b border-slate-200 pb-1"><span>$20k - $35k</span> <span className="font-bold">1.75%</span></li>
                  <li className="flex justify-between border-b border-slate-200 pb-1"><span>$35k - $40k</span> <span className="font-bold">3.5%</span></li>
                  <li className="flex justify-between border-b border-slate-200 pb-1"><span>$40k - $75k</span> <span className="font-bold">5.525%</span></li>
                  <li className="flex justify-between border-b border-slate-200 pb-1"><span>$75k - $500k</span> <span className="font-bold">6.37%</span></li>
                  <li className="flex justify-between border-b border-slate-200 pb-1"><span>$500k - $1M</span> <span className="font-bold">8.97%</span></li>
                  <li className="flex justify-between"><span>Over $1,000,000</span> <span className="font-bold">10.75%</span></li>
                </ul>
              </div>
              <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                <h3 className="text-lg font-bold text-indigo-900 mb-3">Why NJ is Unique</h3>
                <p className="text-sm text-indigo-800 leading-relaxed">
                  Most states (and the federal government) offer lower rates for "Long-Term" holdings (held over 1 year). New Jersey does not. Whether you held your stocks for 1 day or 10 years, the NJ tax rate remains the same.
                </p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Official NJ Tax Resources</h3>
            <p>
              For official guidance, refer to the <a href="https://www.nj.gov/treasury/taxation/njit.shtml" target="_blank" rel="nofollow" className="text-indigo-600 hover:underline font-bold">New Jersey Division of Taxation</a>. NJ residents must report capital gains on Form NJ-1040.
            </p>
          </section>

          {/* GSC Query Targeted FAQs */}
          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Frequently Asked Questions</h2>
            <div className="space-y-8">
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">Does New Jersey tax long-term capital gains as ordinary income in 2026?</h4>
                <p className="text-slate-600">Yes. New Jersey law does not recognize the difference between long-term and short-term capital gains for tax rate purposes. All capital gains are taxed at the standard NJ Gross Income Tax rates.</p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">How much is NJ capital gains tax on a home sale?</h4>
                <p className="text-slate-600">You pay $0 in NJ tax on the first $250k (single) or $500k (married) of profit if it was your primary residence. Any profit above that is taxed at your top NJ income tax bracket (up to 10.75%).</p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">Can capital losses be carried forward in NJ?</h4>
                <p className="text-slate-600">No. Unlike federal law, New Jersey does not allow you to carry forward capital losses to future years. You can only use losses to offset gains within the same tax year.</p>
              </div>
            </div>
          </section>
        </div>
      </div>


      <ArticleSection />
    </main>
  );
}
