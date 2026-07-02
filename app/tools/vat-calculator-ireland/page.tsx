import type { Metadata } from "next";
import Link from "next/link";
import IrelandVATClient from "./IrelandVATClient";

export const metadata: Metadata = {
  title: "VAT Calculator Ireland – 2026 Irish Tax Rate (Détaxe)",
  description: "Calculate Irish VAT (Value Added Tax) using standard and reduced rates. Add or remove VAT instantly. Updated with the July 1, 2026 hospitality rate reduction.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/vat-calculator-ireland",
  },
  openGraph: {
    title: "VAT Calculator Ireland – 2026 Irish Tax Rate (Détaxe)",
    description: "Instant Irish VAT calculator. Compute standard 23% VAT, reduced 13.5% and 9% rates. Updated for the July 1, 2026 restaurant/catering VAT change.",
    url: "https://www.utilitymania.com/tools/vat-calculator-ireland",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ireland VAT Calculator (2026 Updates)",
    description: "Add or remove Irish VAT with ease. Supports 23%, 13.5%, 9%, 4.8%, and 0% rates.",
  },
};

const faqs = [
  {
    q: "What is the standard VAT rate in Ireland?",
    a: "The standard VAT rate in Ireland is 23%. It applies to most retail goods, electronics, motor vehicles, alcohol, petrol, and professional services.",
  },
  {
    q: "How do I add VAT to a price?",
    a: "To add VAT, multiply the net price (exclusive of VAT) by the VAT rate, then add that amount to the net price. For example, to add 23% VAT to €100: €100 × 0.23 = €23 VAT, leading to a gross price of €123.",
  },
  {
    q: "How do I remove VAT from a price (Reverse VAT)?",
    a: "To remove VAT from a gross price (inclusive of VAT), divide the gross price by 1 plus the VAT rate (expressed as a decimal). For example, to remove 23% VAT from €123: €123 ÷ 1.23 = €100 net price. The VAT amount is €23.",
  },
  {
    q: "What was the July 1, 2026 hospitality VAT rate change?",
    a: "Effective July 1, 2026, the Irish Government reduced the VAT rate for restaurant and catering services (excluding alcohol and soft drinks) and hairdressing services from 13.5% to 9%. Short-term hotel accommodation remains at the 13.5% rate.",
  },
  {
    q: "What are the VAT registration thresholds in Ireland?",
    a: "Irish businesses must register for VAT if their annual turnover exceeds €85,000 for the supply of goods, or €42,500 for the supply of services.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Ireland VAT Calculator",
    "description": "Calculate Irish Value-Added Tax (VAT) for goods and services. Add or remove VAT across all active Revenue brackets, including standard and reduced rates.",
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/vat-calculator-ireland",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "VAT Calculator Ireland", "item": "https://www.utilitymania.com/tools/vat-calculator-ireland" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  },
];

export default function IrelandVATCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        {/* Hero Header */}
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-600 text-xs font-bold uppercase tracking-widest">
            Finance & Taxation
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            VAT Calculator <span className="text-teal-600">Ireland</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Compute Irish Value-Added Tax (VAT) instantly. Add or remove VAT across all active tax brackets, including the standard 23% and reduced rates.
          </p>
        </div>

        {/* Short Introduction */}
        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Value-Added Tax (VAT) in Ireland is a consumption tax charged on the sale of goods and services. Managed by the Irish Revenue Commissioners, the VAT system features five distinct tax rates (23%, 13.5%, 9%, 4.8%, and 0%) depending on the item category. Understanding these rates is essential for businesses issuing invoices and consumers calculating the net cost of their purchases. Most recently, effective July 1, 2026, the VAT rate on restaurant meals and hairdressing services has been reduced to 9%, providing relief for hospitality operators. Use this calculator to add VAT to net prices, extract VAT from gross prices, and compare costs across all Irish tax brackets.
          </p>
        </div>

        {/* Interactive Calculator Client Component */}
        <IrelandVATClient />

        {/* Long Form Article Content */}
        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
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

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-white border border-slate-100 rounded-2xl p-6">
                  <h3 className="font-bold text-slate-800 mb-2">{faq.q}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Tools */}
          <section className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Related Calculators</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <Link href="/tools/france-vat-refund-calculator" className="bg-white border border-slate-100 hover:border-rose-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-rose-600 text-sm mb-1">France VAT Refund</p>
                <p className="text-slate-400 text-xs">Estimate tourist tax-free shopping returns in France.</p>
              </Link>
              <Link href="/tools/percentage-increase-calculator" className="bg-white border border-slate-100 hover:border-fuchsia-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-fuchsia-600 text-sm mb-1">Percentage Calculator</p>
                <p className="text-slate-400 text-xs">Calculate absolute changes, hikes, and cuts.</p>
              </Link>
              <Link href="/tools/tip-calculator" className="bg-white border border-slate-100 hover:border-lime-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-lime-600 text-sm mb-1">Tip Calculator</p>
                <p className="text-slate-400 text-xs">Split dining checks and tip restaurant servers.</p>
              </Link>
            </div>
          </section>

          {/* E-E-A-T References */}
          <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
            <p className="font-bold uppercase tracking-wider text-slate-500">Official Revenue References</p>
            <p>Calculations and VAT classifications align with official Irish tax codes published by Revenue.</p>
            <ul className="space-y-1 pl-4 list-disc">
              <li><a href="https://www.revenue.ie/en/vat/vat-rates/index.aspx" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">Irish Revenue Commissioners: VAT Rates Search Database</a></li>
              <li><a href="https://www.revenue.ie/en/vat/vat-registration/index.aspx" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">Irish Revenue: VAT Registration Requirements & Thresholds</a></li>
              <li><a href="https://www.irishstatutebook.ie/eli/2010/act/31/enacted/en/html" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">Irish Statute Book: Value-Added Tax Consolidation Act 2010</a></li>
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
