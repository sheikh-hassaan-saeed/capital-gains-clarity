import type { Metadata } from "next";
import Link from "next/link";
import FranceVATClient from "./FranceVATClient";

export const metadata: Metadata = {
  title: "France VAT Refund Calculator – Tourist Tax Refund (Détaxe)",
  description: "Calculate your French VAT tax refund (détaxe) on luxury goods, clothing, and electronics. Compare credit card, cash, and digital app refund rates.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/france-vat-refund-calculator",
  },
  openGraph: {
    title: "France VAT Refund Calculator – Tourist Tax Refund (Détaxe)",
    description: "Compare tourist VAT tax refund rates in France. Model standard credit card refunds, cash payouts, and digital VAT apps (ZappTax/SkipTax) with standard 20% VAT rates.",
    url: "https://www.utilitymania.com/tools/france-vat-refund-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "France VAT Refund Calculator (Détaxe)",
    description: "Instant tax refund calculations for tourists visiting France. Check eligibility, VAT amounts, and operator fees.",
  },
};

const faqs = [
  {
    q: "Who qualifies for a VAT refund in France?",
    a: "You qualify if you are a resident of a non-EU country (such as the US, UK, Canada, or Australia), are 16 years of age or older, and are visiting France or the EU for less than six months.",
  },
  {
    q: "What is the minimum spend for a tax refund in France?",
    a: "The minimum spend is €100.01 per transaction, made at the same store on the same day. Some digital tax-free apps allow combining invoices across different stores/days, but standard in-store forms require a single shop invoice to exceed €100.01.",
  },
  {
    q: "Why don't I get the full 20% VAT back?",
    a: "While the standard French VAT rate is 20%, which represents 16.67% of the gross purchase price, refund agencies (like Global Blue or Planet) charge processing fees. Standard credit card payouts yield about 12% back, cash payouts yield about 10.8% back, and digital tax apps yield up to 14.5% back.",
  },
  {
    q: "What is the PABLO kiosk validation process?",
    a: "Before departing the EU, you must scan the barcode on your tax-free form at an electronic PABLO kiosk (located at airports like CDG, train stations, or border points) or present it to a customs officer. This must be done before checking in your luggage and before leaving the EU.",
  },
  {
    q: "Are UK residents eligible for tax refunds in France?",
    a: "Yes. Following Brexit, residents of Great Britain (England, Scotland, and Wales) are non-EU residents and are fully eligible to claim VAT refunds on purchases made in France.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "France VAT Refund Calculator",
    "description": "Calculate tourist VAT refunds (détaxe) on purchases made in France, including standard and reduced VAT rates and processing methods.",
    "applicationCategory": "TravelApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/france-vat-refund-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "France VAT Refund Calculator", "item": "https://www.utilitymania.com/tools/france-vat-refund-calculator" },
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

export default function FranceVATRefundCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        {/* Hero Header */}
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold uppercase tracking-widest">
            Travel & Finance
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            France VAT Refund <span className="text-rose-600">Calculator</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Calculate your estimated tax refund (détaxe) for retail shopping in France. Compare standard credit card, cash, and digital app refund rates.
          </p>
        </div>

        {/* Short Introduction */}
        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Shopping in France, especially for luxury goods, fashion, and electronics, can be made significantly cheaper by claiming a refund on the Value Added Tax (VAT), locally known as **TVA**. As a non-EU resident, you are eligible to recover a large portion of this tax on retail purchases that you take home in your luggage. To qualify, you must spend over **€100.01** in a single store in a single day. While the standard French VAT rate is 20% (which represents 16.67% of the total purchase price), you will never get 100% of this back because of handling fees charged by intermediary refund agencies. Use this calculator to estimate your actual refund depending on your payout method and check your eligibility.
          </p>
        </div>

        {/* Interactive Calculator Client Component */}
        <FranceVATClient />

        {/* Long Form Article Content */}
        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How the France VAT Refund System Works</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              The tourist tax refund system (often called **détaxe**) operates as a partnership between merchants, private refund operators (like Global Blue or Planet), and French Customs. Here is the lifecycle of a tax-free purchase:
            </p>
            <div className="space-y-4">
              {[
                { step: "1. Request the Form In-Store", detail: "When paying, tell the sales associate you want a VAT refund. You must present your physical passport (or a high-quality copy/photo depending on the store). The cashier will print a tax-free form with a PABLO barcode." },
                { step: "2. Keep Your Receipts & Items", detail: "Keep the items unused, in their original packaging, and keep the printed form and receipts together. You must carry these in your hand luggage when departing." },
                { step: "3. Scan at a PABLO Kiosk", detail: "Before checking in your bags at the airport (CDG, Orly, Nice, etc.) or leaving the EU by train/car, locate a neon-green PABLO kiosk. Scan the barcode on your form. A green screen indicates approval. If it shows red, you must visit a customs officer nearby." },
                { step: "4. Receive Your Refund", detail: "Once validated, your refund will be processed. If you chose credit card or digital app, it will deposit in 1 to 4 weeks. If you chose cash, you must present the validated form at a cash-out desk in the airport terminal (usually subject to additional flat handling fees)." },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-rose-400 self-stretch" />
                  <div>
                    <p className="font-bold text-slate-800 text-sm mb-1">{item.step}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">VAT Rates in France (2026 Rules)</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Not all goods are taxed at the standard 20% rate. Depending on what you purchase, French tax regulations apply different VAT rates, which will affect your potential refund:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">VAT Rate</th>
                    <th className="p-3">% of Gross Price</th>
                    <th className="p-3">Typical Eligible Goods</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">20% (Standard)</td>
                    <td className="p-3">16.67%</td>
                    <td className="p-3">Clothing, cosmetics, jewelry, leather goods, watches, wine, and standard retail items.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">10% (Reduced)</td>
                    <td className="p-3">9.09%</td>
                    <td className="p-3">Certain prepared foods, books/exhibition guides, passenger transportation, and agricultural products.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">5.5% (Reduced)</td>
                    <td className="p-3">5.21%</td>
                    <td className="p-3">Standard grocery foodstuffs, books, non-alcoholic beverages, and specific medical equipment.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">2.1% (Special)</td>
                    <td className="p-3">2.06%</td>
                    <td className="p-3">Press publications, newspapers, and certain medical drugs. (Very rarely eligible for tourist détaxe).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Understanding Processing Fees and Operators</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              When you ask for a tax-free form, the store works with an agent to handle the transaction. Standard operators like Global Blue or Planet charge high administrative fees, which is why your refund is lower than the actual VAT paid.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-4">
              <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-2">
                <h3 className="text-base font-bold text-slate-800">Credit Card Refund</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  The standard method. You receive approximately **12%** of the gross purchase price back (about **72%** of the total VAT paid). Payouts usually settle within 2 to 4 weeks. No extra transaction fees.
                </p>
              </div>
              <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-2">
                <h3 className="text-base font-bold text-slate-800">Cash Payout</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Receive cash immediately at airport exchange desks. Payout is lower—about **10.8%** of the gross price—and operators deduct a flat handling fee of **€3.00 to €5.00** per invoice page.
                </p>
              </div>
              <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-2">
                <h3 className="text-base font-bold text-slate-800">Digital Tax Apps</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Digital apps (like ZappTax or SkipTax) allow you to load invoices into your phone. They offer higher payouts—up to **14.5%** of the gross price (about **87%** of VAT)—and let you aggregate small purchases from multiple shops.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Eligibility Criteria Checklist</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Customs authorities strictly enforce the following rules. If you do not meet all criteria, your forms will be rejected at the kiosk:
            </p>
            <div className="bg-rose-50 border border-rose-100 rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-rose-900 text-[15px] flex items-center gap-2">
                📌 Legal Eligibility Checklist
              </h3>
              <ul className="text-sm text-rose-800 space-y-2 list-disc pl-5">
                <li><strong>Non-EU Residency:</strong> You must live outside the EU. Citizens of non-EU nations (and UK residents) qualify. EU citizens residing permanently in non-EU nations are also eligible, but must prove residency.</li>
                <li><strong>Age 16+:</strong> You must be at least 16 years old at the time of purchase.</li>
                <li><strong>Short-Stay Tourism:</strong> You must reside in France or the EU for less than 6 months (e.g. standard tourist visas). Student or long-stay visa holders are generally not eligible.</li>
                <li><strong>Export within 3 Months:</strong> You must physically exit the EU with the items by the end of the 3rd month following the purchase month. For example, a purchase made on June 15 must be validated and exported by September 30.</li>
              </ul>
            </div>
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
              <Link href="/tools/tip-calculator" className="bg-white border border-slate-100 hover:border-rose-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-rose-600 text-sm mb-1">Tip Calculator</p>
                <p className="text-slate-400 text-xs">Compute tips and split dining bills in France.</p>
              </Link>
              <Link href="/tools/temperature-converter" className="bg-white border border-slate-100 hover:border-cyan-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-cyan-600 text-sm mb-1">Temperature Converter</p>
                <p className="text-slate-400 text-xs">Convert Celsius weather and oven charts to Fahrenheit.</p>
              </Link>
              <Link href="/tools/work-hours-calculator" className="bg-white border border-slate-100 hover:border-blue-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-blue-600 text-sm mb-1">Work Hours Calculator</p>
                <p className="text-slate-400 text-xs">Calculate shift lengths and payroll timings.</p>
              </Link>
            </div>
          </section>

          {/* E-E-A-T References */}
          <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
            <p className="font-bold uppercase tracking-wider text-slate-500">Official Customs References</p>
            <p>Calculations and eligibility criteria are based on the latest guidelines issued by the French Government and EU Customs.</p>
            <ul className="space-y-1 pl-4 list-disc">
              <li><a href="https://www.douane.gouv.fr/fiche/tax-free-shopping-france-vat-refund-procedures-information-tourists" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">French Customs (Douanes): VAT Refund Procedures for Tourists</a></li>
              <li><a href="https://www.service-public.fr/particuliers/vosdroits/F20554?lang=en" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">French Administration Portal (Service-Public): Tax-free purchases in France</a></li>
              <li><a href="https://taxation-customs.ec.europa.eu/guide-vat-refund-visitors-eu_en" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">European Commission: VAT refund guide for visitors to the EU</a></li>
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
