import { vatCalculatorIreland } from "@/lib/content/tools/vat-calculator-ireland";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import IrelandVATClient from "./IrelandVATClient";

export const metadata = buildContentMetadata(vatCalculatorIreland);

export default function IrelandVATCalculatorPage() {
  return (
    <ToolPageLayout
      tool={vatCalculatorIreland}
      extraContent={
        <>
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Active Irish VAT Rates (2026 Guide)</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Ireland divides goods and services into specific tax bands. Below is the breakdown of the five rates currently active under Revenue schedules:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">VAT Rate</th>
                    <th className="p-3">Category Name</th>
                    <th className="p-3">Goods and Services Covered</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">23%</td>
                    <td className="p-3">Standard Rate</td>
                    <td className="p-3">Applies to the majority of goods and services: electronics, furniture, motor vehicles, clothing (for adults), alcohol, fuel, and professional services (legal, consulting).</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">13.5%</td>
                    <td className="p-3">Reduced Rate</td>
                    <td className="p-3">Applies to building services, construction, short-term hotel/guest house accommodation, landscaping, waste disposal, and car rentals.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">9%</td>
                    <td className="p-3">Second Reduced</td>
                    <td className="p-3">Applies to gas and electricity bills, sporting facilities, newspapers/e-books, and (effective July 1, 2026) restaurant dining, catering services, hot takeaways, and hairdressing.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">4.8%</td>
                    <td className="p-3">Special Rate</td>
                    <td className="p-3">Applies to livestock and certain agricultural supplies.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">0%</td>
                    <td className="p-3">Zero Rate</td>
                    <td className="p-3">Applies to essential grocery foods, oral medicines, books (printed), children's clothing/footwear, and solar panel installations for domestic dwellings.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Calculate Irish VAT</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              VAT calculations depend on whether you are start with the VAT-exclusive price (net) or the VAT-inclusive price (gross):
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-slate-800">Adding VAT (Net to Gross)</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Used by businesses quoting net prices who need to find the final price for consumers.
                </p>
                <div className="bg-slate-50 p-3 rounded-lg font-mono text-xs text-slate-700">
                  Formula:<br />
                  VAT Amount = Net Price × (Rate ÷ 100)<br />
                  Gross Price = Net Price + VAT Amount
                </div>
                <p className="text-xs text-slate-400">
                  Example: A laptop costing €500 net with 23% VAT: €500 × 0.23 = €115 VAT. Total gross price is €615.
                </p>
              </div>
              <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-slate-800">Removing VAT (Gross to Net)</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Also called reverse VAT or tax extraction. Used to find the net price when the receipt shows a gross total.
                </p>
                <div className="bg-slate-50 p-3 rounded-lg font-mono text-xs text-slate-700">
                  Formula:<br />
                  Net Price = Gross Price ÷ (1 + Rate ÷ 100)<br />
                  VAT Amount = Gross Price − Net Price
                </div>
                <p className="text-xs text-slate-400">
                  Example: A restaurant bill costing €109 gross with 9% VAT: €109 ÷ 1.09 = €100 net price. The VAT is €9.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">VAT Registration Thresholds for Businesses</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              If you operate a business in Ireland, you are not legally required to register for VAT (or charge VAT to customers) until your annual turnover exceeds the following statutory thresholds:
            </p>
            <ul className="space-y-3">
              <li className="bg-white border border-slate-100 rounded-2xl p-5 flex gap-4 items-center">
                <div className="h-10 w-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center font-bold shrink-0">€85k</div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">Goods Threshold</p>
                  <p className="text-slate-500 text-xs leading-relaxed">Required if your gross turnover from selling physical products exceeds €85,000 in any continuous 12-month period.</p>
                </div>
              </li>
              <li className="bg-white border border-slate-100 rounded-2xl p-5 flex gap-4 items-center">
                <div className="h-10 w-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center font-bold shrink-0">€42.5k</div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">Services Threshold</p>
                  <p className="text-slate-500 text-xs leading-relaxed">Required if your gross turnover from providing services (consulting, hairdressing, coding) exceeds €42,500 in any continuous 12-month period.</p>
                </div>
              </li>
            </ul>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Common VAT Mistakes to Avoid</h2>
            <ul className="space-y-4">
              <li className="bg-white border border-slate-100 rounded-2xl p-6">
                <p className="font-bold text-slate-800 text-sm mb-1">❌ Dividing by the VAT Rate directly</p>
                <p className="text-slate-500 text-sm leading-relaxed">
                  To find the VAT portion of a gross price, do not simply multiply the gross price by the VAT rate (e.g. €123 × 23% = €28.29). This is incorrect because the VAT was calculated on the smaller net base. You must divide by 1.23 first to find the net price, then subtract.
                </p>
              </li>
              <li className="bg-white border border-slate-100 rounded-2xl p-6">
                <p className="font-bold text-slate-800 text-sm mb-1">❌ Mixing up Alcohol and Non-Alcoholic drinks</p>
                <p className="text-slate-500 text-sm leading-relaxed">
                  While a restaurant meal is subject to the 9% reduced VAT rate (as of July 1, 2026), any alcoholic beverages, bottled water, or soft drinks ordered during the same meal are subject to the standard 23% VAT rate. Restaurants must split these on the receipt.
                </p>
              </li>
            </ul>
          </section>
        </>
      }
      footerContent={
        <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
          <p className="font-bold uppercase tracking-wider text-slate-500">Official Revenue References</p>
          <p>Calculations and VAT classifications align with official Irish tax codes published by Revenue.</p>
          <ul className="space-y-1 pl-4 list-disc">
            <li><a href="https://www.revenue.ie/en/vat/vat-rates/index.aspx" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">Irish Revenue Commissioners: VAT Rates Search Database</a></li>
            <li><a href="https://www.revenue.ie/en/vat/vat-registration/index.aspx" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">Irish Revenue: VAT Registration Requirements & Thresholds</a></li>
            <li><a href="https://www.irishstatutebook.ie/eli/2010/act/31/enacted/en/html" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">Irish Statute Book: Value-Added Tax Consolidation Act 2010</a></li>
          </ul>
        </section>
      }
    >
      <IrelandVATClient />
    </ToolPageLayout>
  );
}
