import type { Metadata } from "next";
import Link from "next/link";
import BonusTaxClient from "./BonusTaxClient";

export const metadata: Metadata = {
  title: "Bonus Tax Calculator – 2026 Net Take-Home Pay (Flat Tax)",
  description: "Calculate your net take-home bonus check using standard IRS supplemental wage rules for 2026. Compare flat 22% percentage and aggregate payroll methods.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/bonus-tax-calculator",
  },
  openGraph: {
    title: "Bonus Tax Calculator – 2026 Net Take-Home Pay (Flat Tax)",
    description: "Compare tourist VAT tax refund rates in France. Model standard credit card refunds, cash payouts, and digital VAT apps (ZappTax/SkipTax) with standard 20% VAT rates.",
    url: "https://www.utilitymania.com/tools/bonus-tax-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bonus Tax Calculator (2026 Rules)",
    description: "Calculate federal flat 22% supplemental withholding, FICA payroll taxes, state-specific rates, and pre-tax retirement deductions.",
  },
};

const faqs = [
  {
    q: "Why are bonuses taxed differently than regular pay?",
    a: "Under IRS rules, bonuses are classified as 'supplemental wages'. Because they are paid in addition to your regular salary, employers must withhold taxes using separate guidelines (typically a flat 22% rate) rather than standard paycheck progressive withholding. However, on your annual tax return, bonuses are taxed as ordinary income at your regular marginal rate.",
  },
  {
    q: "What is the flat tax rate for bonuses?",
    a: "For the 2026 tax year, the federal flat supplemental withholding rate is 22% on bonuses under $1 million. For the portion of supplemental wages that exceeds $1 million, the withholding rate is 37%.",
  },
  {
    q: "What is the difference between the Percentage and Aggregate methods?",
    a: "The Percentage Method applies a flat 22% federal tax withholding directly to the bonus. The Aggregate Method combines the bonus with your regular paycheck and calculates withholding based on your total earnings for that pay period. The aggregate method often results in higher withholding because it temporarily pushes you into a higher tax bracket for that check.",
  },
  {
    q: "Is FICA tax paid on bonuses?",
    a: "Yes. Standard FICA payroll taxes (6.2% Social Security and 1.45% Medicare) apply to bonuses. However, if your regular annual salary already exceeds the 2026 Social Security wage base limit of $184,500, no Social Security tax will be withheld from your bonus.",
  },
  {
    q: "Do pre-tax deductions like 401(k) reduce the tax on my bonus?",
    a: "If your employer allows it, contributing to a pre-tax traditional 401(k) or HSA from your bonus will reduce the amount of federal and state income tax withheld. However, pre-tax deductions do not reduce FICA (Social Security and Medicare) taxes.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Bonus Tax Calculator",
    "description": "Calculate net take-home pay on employee bonuses, taking into account IRS supplemental tax rates, FICA caps, and state withholding flat rates.",
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/bonus-tax-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Bonus Tax Calculator", "item": "https://www.utilitymania.com/tools/bonus-tax-calculator" },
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

export default function BonusTaxCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        {/* Hero Header */}
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-600 text-xs font-bold uppercase tracking-widest">
            Payroll & Personal Finance
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            Bonus Tax <span className="text-amber-600">Calculator</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Calculate your estimated net take-home bonus pay using 2026 IRS rules. Compare Percentage and Aggregate withholding methods, and estimate your tax return refund.
          </p>
        </div>

        {/* Short Introduction */}
        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Receiving a bonus is always exciting, but seeing the tax withholding on your check can be a surprise. The IRS classifies bonuses as **supplemental wages**, which are subject to different tax withholding rules than your standard paychecks. Most employers use the **Percentage Method**, applying a flat 22% federal tax withholding rate to your bonus. If your employer uses the **Aggregate Method** instead, the withholding can be even higher because it simulates a temporarily higher tax bracket. Furthermore, standard FICA payroll taxes apply, but they are limited by annual wage base caps (for 2026, Social Security taxes cease after $184,500 in total wages). Use this calculator to estimate your actual net take-home bonus, FICA tax allocations, state withholding rates, and discover if you will receive a tax refund at the end of the year.
          </p>
        </div>

        {/* Interactive Calculator Client Component */}
        <BonusTaxClient />

        {/* Long Form Article Content */}
        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How Supplemental Withholding Methods Differ</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Payroll departments calculate bonus withholding using one of two primary methods approved by the IRS:
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-slate-800">1. The Percentage Method (Flat Rate)</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  This is the most common method. If your bonus is paid separately from your regular paycheck (or identified separately on the same paystub), your employer will apply a flat **22%** federal withholding rate.
                </p>
                <p className="text-xs text-slate-400">
                  Example: On a $5,000 bonus, exactly $1,100 is withheld for federal income tax, regardless of your standard income tax bracket.
                </p>
              </div>
              <div className="bg-white border border-slate-150 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-slate-800">2. The Aggregate Method (Bracket Rate)</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  If your employer adds the bonus to your regular paycheck, they calculate withholding by treating the total sum as your regular wages for the period. Because the system assumes you make this higher amount on every paycheck, it pushes you into a temporarily higher tax bracket, resulting in higher withholding.
                </p>
                <p className="text-xs text-slate-400">
                  Example: Adding a $5,000 bonus to a bi-weekly paycheck might withhold federal taxes as if your annual salary is $150,000 higher, inflating the tax rate.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">2026 FICA Caps and Thresholds</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Just like standard wages, bonuses are subject to FICA (Federal Insurance Contributions Act) payroll taxes. However, the calculation changes if you are a high-income earner:
            </p>
            <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4">
              <ul className="text-sm text-slate-500 space-y-2 list-disc pl-5">
                <li><strong>Social Security Tax Cap ($184,500 in 2026):</strong> Social Security (6.2%) is only paid on the first $184,500 of combined wages in a calendar year. If your regular salary is $180,000 and you receive a $10,000 bonus, only the first $4,500 of the bonus is taxed for Social Security. If your salary is already $184,500 or higher, the bonus is completely exempt from Social Security tax.</li>
                <li><strong>Medicare Tax (1.45%):</strong> Standard Medicare tax has no wage cap and applies to all wages.</li>
                <li><strong>Additional Medicare Tax (0.9%):</strong> An additional 0.9% tax applies to cumulative wages exceeding $200,000 for single filers or $250,000 for married couples filing jointly. The calculator models this threshold interaction dynamically based on your filing status.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Withholding Tax vs. Actual Tax Liability</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              One of the most important concepts to understand is that **tax withholding is not the same as your actual tax liability**.
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              When your employer withholds 22% federal tax on your bonus, they are simply sending a deposit to the IRS. When you file your annual tax return, the IRS adds your regular salary and your bonus together, subtracts your deductions, and calculates your final tax based on your actual progressive brackets.
            </p>
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 space-y-3 text-amber-800 text-sm leading-relaxed">
              <p className="font-bold text-amber-900">💡 Tax Refund Opportunities & Deficits</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Refund Case:</strong> If your actual marginal tax rate is 12% (taxable income below $50,400 for single filers in 2026), but your employer withheld 22% from your bonus, you overpaid by 10%. You will get this 10% back as a tax refund when you file.</li>
                <li><strong>Balance Due Case:</strong> If your actual marginal tax rate is 24% or higher, the flat 22% withholding was not enough. You will owe the remaining difference when you file.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">State Supplemental Withholding Flat Rates</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              If you reside in a state with an income tax, your state also has specific withholding guidelines for supplemental wages:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">State</th>
                    <th className="p-3">Supplemental Withholding Rate</th>
                    <th className="p-3">Application Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">California</td>
                    <td className="p-3 font-bold text-rose-600">10.23%</td>
                    <td className="p-3">A flat rate applied to bonuses and stock options. (Other supplemental wages like overtime are 6.6%).</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">New York</td>
                    <td className="p-3 font-bold text-rose-600">11.70%</td>
                    <td className="p-3">Flat supplemental state rate. Additional local city taxes (NYC/Yonkers) may apply.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Illinois</td>
                    <td className="p-3 font-bold text-rose-600">4.95%</td>
                    <td className="p-3">Standard state flat income tax rate, also applied to supplemental wages.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Texas / Florida</td>
                    <td className="p-3">0%</td>
                    <td className="p-3">No state personal income tax.</td>
                  </tr>
                </tbody>
              </table>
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
              <Link href="/tools/work-hours-calculator" className="bg-white border border-slate-100 hover:border-blue-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-blue-600 text-sm mb-1">Work Hours Calculator</p>
                <p className="text-slate-400 text-xs">Calculate hourly payroll shifts and business breaks.</p>
              </Link>
              <Link href="/tools/s-corp-tax-calculator" className="bg-white border border-slate-100 hover:border-emerald-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-emerald-600 text-sm mb-1">S Corp Tax Savings</p>
                <p className="text-slate-400 text-xs">Calculate tax savings of W-2 salary vs. dividends.</p>
              </Link>
              <Link href="/tools/weighted-overtime-calculator" className="bg-white border border-slate-100 hover:border-indigo-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-indigo-600 text-sm mb-1">Weighted Overtime</p>
                <p className="text-slate-400 text-xs">Compute blended paychecks for multi-rate hourly employees.</p>
              </Link>
            </div>
          </section>

          {/* E-E-A-T References */}
          <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
            <p className="font-bold uppercase tracking-wider text-slate-500">Official IRS Publications & Payroll Standards</p>
            <p>Calculations are based on 2026 IRS tax tables, Social Security caps, and state withholding parameters. Consult a tax professional for detailed planning.</p>
            <ul className="space-y-1 pl-4 list-disc">
              <li><a href="https://www.irs.gov/publications/p15" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">IRS Publication 15 (Circular E): Employer's Tax Guide</a></li>
              <li><a href="https://www.ssa.gov/news/press/factsheets/colafacts2026.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">Social Security Administration: 2026 Social Security wage base and benefit announcements</a></li>
              <li><a href="https://edd.ca.gov/en/payroll_taxes/rates_and_values/" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">California EDD: State Supplemental Tax Withholding Schedules</a></li>
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
