import type { Metadata } from "next";
import Link from "next/link";
import SCorpClient from "./SCorpClient";

export const metadata: Metadata = {
  title: "S Corp Tax Calculator – Compare Tax Savings & Salary (2026 Rules)",
  description: "Calculate tax savings from electing S Corporation status in 2026. Compare self-employment tax, W-2 reasonable salaries, QBI deductions, and state corp fees.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/s-corp-tax-calculator",
  },
  openGraph: {
    title: "S Corp Tax Calculator – Compare Tax Savings & Salary (2026 Rules)",
    description: "Compare Sole Proprietorship vs. S Corporation tax liabilities, FICA payroll taxes, state-specific franchise fees, and QBI deductions in 2026.",
    url: "https://www.utilitymania.com/tools/s-corp-tax-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "S Corp Tax Savings Calculator (2026 Rules)",
    description: "Real-time S Corp tax comparison tool with 2026 tax brackets, Social Security caps, and QBI phase-ins.",
  },
};

const faqs = [
  {
    q: "What is the difference between an LLC and an S Corp?",
    a: "An LLC (Limited Liability Company) is a legal business entity formed at the state level. An S Corp (S Corporation) is not a business entity type, but rather a tax status election that an LLC or a C Corporation can make with the IRS by filing Form 2553.",
  },
  {
    q: "What is a 'reasonable salary' for an S Corp owner?",
    a: "The IRS requires S Corp shareholder-employees to be paid a reasonable W-2 salary for the services they perform. A common guideline is the 60/40 rule (60% salary, 40% distribution), but it must also align with market rates for similar positions in your industry and geographic area.",
  },
  {
    q: "How does the QBI deduction differ between a Sole Proprietorship and an S Corp?",
    a: "For a Sole Proprietor, Qualified Business Income (QBI) is generally net profit minus the 50% self-employment tax deduction. For an S Corp, QBI is the pass-through K-1 profit, which excludes the owner's W-2 salary. However, for high earners, S Corp W-2 wages help unlock the QBI deduction because the deduction is limited to 50% of W-2 wages once taxable income exceeds the 2026 phase-in threshold ($201,750 for Single, $403,500 for Married).",
  },
  {
    q: "When does it make sense to elect S Corp status?",
    a: "Electing S Corp status typically becomes beneficial once net business income (before owner salary) reaches $70,000 to $80,000. Below this level, the administrative costs—such as running payroll software, paying additional CPA fees for corporate tax returns (Form 1120S), and state franchise fees—usually wipe out any self-employment tax savings.",
  },
  {
    q: "Does an S Corp pay federal income taxes directly?",
    a: "Generally, no. An S Corp is a pass-through entity. The corporation files an informational tax return (Form 1120S), but the net income or loss passes through to the owners on Schedule K-1. The owners then report this income on their personal tax returns and pay income taxes at their individual rates.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "S Corp Tax Calculator",
    "description": "Calculate tax savings, reasonable W-2 salary allocations, QBI deductions, and state-specific corporate taxes for S Corporation elections in 2026.",
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/s-corp-tax-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "S Corp Tax Calculator", "item": "https://www.utilitymania.com/tools/s-corp-tax-calculator" },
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

export default function SCorpTaxCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        {/* Hero Header */}
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-xs font-bold uppercase tracking-widest">
            SaaS & Business
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            S Corp Tax <span className="text-emerald-600">Savings Calculator</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Compare Sole Proprietorship vs. S Corporation tax liabilities, model reasonable salaries, QBI deductions, and state corp fees using the latest 2026 rules.
          </p>
        </div>

        {/* Short Introduction */}
        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Operating as a Sole Proprietor or a single-member LLC exposes your entire net business income to self-employment tax. For the 2026 tax year, this includes a 12.4% Social Security tax on earnings up to $184,500, a 2.9% Medicare tax on all earnings, and an additional 0.9% tax for high-income earners. By electing S Corporation status under IRS rules, you split your business profits into a W-2 salary and pass-through distributions. Self-employment tax (FICA) is only paid on the salary component, shielding the remaining profits. However, these savings must be balanced against S Corp administrative costs, state-level franchise taxes (like California's $800 minimum), and shifts in your Section 199A Qualified Business Income (QBI) deduction. Use this calculator to simulate your exact tax comparison and find your financial break-even point.
          </p>
        </div>

        {/* Interactive Calculator Client Component */}
        <SCorpClient />

        {/* Long Form Article Content */}
        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How This Calculator Compares Taxes</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              The calculator operates on two separate tracks to project your net liability under each business structure:
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-slate-800">Track 1: Sole Proprietorship / LLC</h3>
                <ul className="text-sm text-slate-500 space-y-2 list-disc pl-5">
                  <li><strong>Self-Employment Tax:</strong> Calculated on 92.35% of your total net business profit.</li>
                  <li><strong>SE Deduction:</strong> You receive an above-the-line deduction for 50% of your self-employment tax to determine AGI.</li>
                  <li><strong>QBI Deduction:</strong> Equal to 20% of your net income after subtracting the SE tax deduction, subject to phase-out limits.</li>
                  <li><strong>Income Tax:</strong> Personal progressive brackets (ranging from 10% to 37%) apply to taxable income after subtracting standard and QBI deductions.</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-slate-800">Track 2: S Corporation Election</h3>
                <ul className="text-sm text-slate-500 space-y-2 list-disc pl-5">
                  <li><strong>FICA Payroll Taxes:</strong> Paid on your W-2 salary only. The employer and employee portions are calculated at 7.65% each (15.3% total), up to the 2026 cap.</li>
                  <li><strong>Corporate Expenses:</strong> Business income is reduced by your salary, employer FICA, and state unemployment taxes.</li>
                  <li><strong>QBI Deduction:</strong> 20% of the remaining K-1 profit (excluding salary). Limited to 50% of W-2 wages if income exceeds 2026 phase-in caps.</li>
                  <li><strong>Income Tax:</strong> Personal brackets apply to both your W-2 wages and K-1 pass-through distributions.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">The 2026 Tax Formulas & Assumptions</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              To guarantee accuracy, this calculator relies on the official 2026 IRS schedules, Social Security wage limits, and standard deductions:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">Tax Component</th>
                    <th className="p-3">2026 Rate / Limit</th>
                    <th className="p-3">Application Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Social Security Tax Cap</td>
                    <td className="p-3">$184,500</td>
                    <td className="p-3">12.4% total rate ceases above this payroll or SE income amount.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Medicare Tax Rate</td>
                    <td className="p-3">2.9%</td>
                    <td className="p-3">No income limit; applies to all wage and self-employment income.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Additional Medicare Tax</td>
                    <td className="p-3">0.9%</td>
                    <td className="p-3">Applies on wages/SE earnings above $200,000 (Single) or $250,000 (Married).</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">QBI Phase-In Limit</td>
                    <td className="p-3">$201,750 (Single) / $403,500 (MFJ)</td>
                    <td className="p-3">Deduction limits (W-2 wage tests) begin to phase in above these thresholds.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Standard Deduction</td>
                    <td className="p-3">Single: $16,100 / Joint: $32,200 / HoH: $24,150</td>
                    <td className="p-3">Subtracted from Adjusted Gross Income to compute taxable income.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Understanding \"Reasonable Compensation\"</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Because S Corp distributions are exempt from FICA taxes, owners are incentivized to set their salary as low as possible. To prevent tax avoidance, the IRS mandates that shareholder-employees receive **\"reasonable compensation\"** for their labor.
            </p>
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 space-y-3">
              <h3 className="font-bold text-amber-900 text-[15px] flex items-center gap-2">
                ⚠️ IRS Reasonable Salary Benchmarks
              </h3>
              <p className="text-amber-800 text-sm leading-relaxed">
                If your W-2 salary is deemed unreasonably low (for instance, allocating a $10,000 salary against $150,000 in net business profit), the IRS has the authority to reclassify your K-1 distributions as wages. This triggers retroactively due payroll taxes, penalties, and interest. 
              </p>
              <p className="text-amber-800 text-sm leading-relaxed">
                To remain compliant:
              </p>
              <ul className="text-sm text-amber-800 space-y-1 list-disc pl-5">
                <li>Follow the <strong>60/40 rule of thumb</strong>: allocate 60% of your business net profits to salary and 40% to distributions.</li>
                <li>Compare your proposed wage to market rates: What would you have to pay a third party to perform your daily tasks?</li>
                <li>Keep written records (such as salary surveys or job descriptions) that justify your compensation rate.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">QBI Deduction Rules (Permanent in 2026)</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Section 199A allows eligible small business owners to deduct up to 20% of their Qualified Business Income from federal tax. While scheduled to sunset, the **One Big Beautiful Bill Act (OBBBA)** of 2025 made this deduction permanent.
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              However, electing S Corp status shifts this calculation. S Corp W-2 wages paid to yourself are deducted from business net income, which reduces the K-1 profit subject to the 20% QBI deduction. Conversely, for high earners, having W-2 wages is necessary. For incomes exceeding $276,750 (Single) or $553,500 (Married), the QBI deduction is capped at 50% of the W-2 wages paid by the business. A Sole Proprietorship with no employees gets zero QBI deduction at these high brackets, whereas an S Corp with a $100,000 salary can unlock up to a $50,000 QBI deduction.
            </p>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Who Should Use This Calculator?</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              You should evaluate an S Corp election if you fall into one of the following categories:
            </p>
            <div className="space-y-3">
              {[
                { type: "Single-Member LLC Owners", detail: "If you operate a legal LLC and are taxed as a sole proprietorship, you can keep your LLC structure but file Form 2553 to switch your tax treatment." },
                { type: "Independent Contractors & Freelancers", detail: "If your 1099 revenue exceeds $80,000, filing as an S Corp can protect thousands of dollars from self-employment taxes." },
                { type: "SaaS & Founder Structures", detail: "Manage early-stage salary drawdowns and distributions while laying the groundwork for tax-compliant founder equity vesting." },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-emerald-400 self-stretch" />
                  <div>
                    <p className="font-bold text-slate-800 text-sm mb-0.5">{item.type}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Common Mistakes to Avoid</h2>
            <ul className="space-y-4">
              <li className="bg-white border border-slate-100 rounded-2xl p-6">
                <p className="font-bold text-slate-800 text-sm mb-1">❌ Ignoring Administrative Costs</p>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Running an S Corp requires payroll software (like Gusto or Rippling) to pay your salary, a separate business tax return (Form 1120S), and corporate accounting records. These administrative costs typically average $1,500 to $2,500 annually. If your net savings are only $1,000, you will lose money on the election.
                </p>
              </li>
              <li className="bg-white border border-slate-100 rounded-2xl p-6">
                <p className="font-bold text-slate-800 text-sm mb-1">❌ Overlooking State-Level Taxes</p>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Several states levy specific taxes on S Corporations. California imposes a 1.5% franchise tax on S Corp net income, with an $800 minimum due even if you run a net loss. New York and Illinois also charge receipt-based or replacement taxes on pass-through profits.
                </p>
              </li>
              <li className="bg-white border border-slate-100 rounded-2xl p-6">
                <p className="font-bold text-slate-800 text-sm mb-1">❌ Missing Filing Deadlines</p>
                <p className="text-slate-500 text-sm leading-relaxed">
                  To elect S Corp status, you must file Form 2553 with the IRS within 75 days of the start of the tax year, or within 75 days of incorporating. Late filings require special relief requests and can be rejected.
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
              <Link href="/tools/saas-calculator" className="bg-white border border-slate-100 hover:border-emerald-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-emerald-600 text-sm mb-1">SaaS Unit Economics</p>
                <p className="text-slate-400 text-xs">Calculate LTV:CAC, payback periods, and churn impacts.</p>
              </Link>
              <Link href="/tools/burn-rate-simulator" className="bg-white border border-slate-100 hover:border-rose-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-rose-600 text-sm mb-1">Burn Rate & Runway</p>
                <p className="text-slate-400 text-xs">Simulate Gross & Net Burn and project funding runway.</p>
              </Link>
              <Link href="/tools/work-hours-calculator" className="bg-white border border-slate-100 hover:border-blue-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-blue-600 text-sm mb-1">Work Hours Calculator</p>
                <p className="text-slate-400 text-xs">Calculate hourly payroll, lunch breaks, and schedules.</p>
              </Link>
            </div>
          </section>

          {/* E-E-A-T References */}
          <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
            <p className="font-bold uppercase tracking-wider text-slate-500">Official References & Legal Guidance</p>
            <p>Calculations are based on 2026 federal schedules and IRS revenue guidelines. Consult a CPA or tax attorney before making election decisions.</p>
            <ul className="space-y-1 pl-4 list-disc">
              <li><a href="https://www.irs.gov/forms-pubs/about-form-2553" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">IRS Form 2553: Election by a Small Business Corporation</a></li>
              <li><a href="https://www.irs.gov/businesses/small-businesses-self-employed/s-corporations" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">IRS S Corporation Business Standards</a></li>
              <li><a href="https://www.irs.gov/newsroom/qualified-business-income-deduction" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">IRS Section 199A: Qualified Business Income Deduction (QBI) Guide</a></li>
              <li><a href="https://www.ssa.gov/news/press/factsheets/colafacts2026.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">Social Security Administration: 2026 Social Security Cost-of-Living & Wage Caps</a></li>
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
