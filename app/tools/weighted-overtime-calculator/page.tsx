import type { Metadata } from "next";
import Link from "next/link";
import WeightedOvertimeClient from "./WeightedOvertimeClient";

export const metadata: Metadata = {
  title: "Weighted Overtime Calculator – FLSA Blended Pay Rate",
  description: "Calculate weighted overtime (blended rate) under FLSA rules for employees working multiple jobs at different pay rates. Free payroll calculator.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/weighted-overtime-calculator",
  },
  openGraph: {
    title: "Weighted Overtime Calculator – FLSA Blended Pay Rate",
    description: "FLSA-compliant weighted average overtime calculator. Compute blended regular rate of pay, straight-time pay, and overtime premiums for multiple pay rates.",
    url: "https://www.utilitymania.com/tools/weighted-overtime-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FLSA Weighted Overtime Calculator",
    description: "Compute blended overtime premiums and regular rate of pay for multi-rate employees in seconds.",
  },
};

const faqs = [
  {
    q: "What is weighted overtime?",
    a: "Weighted overtime (also known as blended overtime) is a method of calculating overtime pay for employees who work at two or more different job rates during a single workweek. Under the Fair Labor Standards Act (FLSA), you must determine the employee's regular rate as a weighted average of all rates paid before calculating the overtime premium.",
  },
  {
    q: "How is the regular rate of pay calculated for multiple rates?",
    a: "To calculate the regular rate of pay, add the straight-time earnings from all jobs worked during the week plus any non-discretionary bonuses. Then, divide this total straight-time earnings by the total number of hours worked across all jobs.",
  },
  {
    q: "Do you pay overtime based on the job worked during the overtime hours?",
    a: "Under the standard FLSA rules, overtime is based on the blended regular rate of pay for the week. However, FLSA Section 207(g)(2) allows an alternative method where overtime is paid based on the rate in effect during the overtime hours, provided there is an advance agreement with the employee and it meets specific conditions.",
  },
  {
    q: "Must bonuses and commissions be included in the weighted overtime calculation?",
    a: "Yes. Under the FLSA, all non-discretionary bonuses, commissions, and performance incentives must be included in the straight-time earnings when calculating the regular rate of pay. Discretionary bonuses (e.g., spontaneous holiday gifts) are excluded.",
  },
  {
    q: "How does California calculate weighted overtime differently?",
    a: "For multiple hourly rates, California generally aligns with the federal weighted average method. However, for flat-sum bonuses, California requires the bonus to be divided by straight-time hours only (not total hours) and multiplies the overtime rate by 1.5 instead of 0.5. California also mandates daily overtime (over 8 hours in a day) and double-time premiums.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Weighted Overtime Calculator",
    "description": "Calculate FLSA-compliant weighted overtime (blended pay rates) for employees working multiple hourly rates in a single workweek.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/weighted-overtime-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Weighted Overtime Calculator", "item": "https://www.utilitymania.com/tools/weighted-overtime-calculator" },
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

export default function WeightedOvertimeCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        {/* Hero Header */}
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-widest">
            Payroll & Operations
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            Weighted Overtime <span className="text-blue-600">Calculator</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Calculate FLSA-compliant blended regular rates, straight-time earnings, and overtime premiums for employees working multiple job rates.
          </p>
        </div>

        {/* Short Introduction */}
        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            When an employee works multiple roles at different hourly rates within the same workweek, calculating overtime pay isn't as simple as multiplying the overtime hours by 1.5 times their current rate. Under Fair Labor Standards Act (FLSA) regulations, employers must use the <strong>weighted average method</strong> (often called the blended rate method) to determine the employee's "regular rate of pay". This regular rate is computed by dividing the total straight-time earnings across all jobs (plus bonuses) by the total hours worked. Overtime hours are then compensated with an additional half-time (0.5) premium based on this blended rate. Failing to calculate overtime this way is one of the most common payroll compliance errors and can lead to costly Department of Labor audits and back-pay penalties. Use this calculator to generate instant, audit-ready weighted overtime breakdowns.
          </p>
        </div>

        {/* Interactive Calculator Client Component */}
        <WeightedOvertimeClient />

        {/* Long Form Article Content */}
        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How Weighted Overtime Works</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              The core concept behind weighted overtime is that an employee's "regular rate" of pay for a given week changes depending on the mix of work they perform. The FLSA mandates that the overtime rate must reflect this actual average rate of compensation. 
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Because the employee has already been compensated at their basic straight-time rate for all hours worked (including those over 40), the employer only needs to pay an additional **0.5 (half-time)** premium for the overtime hours to satisfy the 1.5x overtime requirement. This prevents double-paying the straight-time portion.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">The FLSA Weighted Overtime Formula</h2>
            <div className="bg-white border border-slate-100 rounded-3xl p-6 space-y-4">
              <p className="text-slate-600 leading-relaxed text-sm">
                The standard calculation process involves five logical steps:
              </p>
              <div className="space-y-3 font-mono text-xs">
                <div className="bg-blue-50/50 p-3 rounded-lg text-blue-700">
                  Step 1: Straight-Time Pay = (Hours Job A × Rate Job A) + (Hours Job B × Rate Job B) + ... + Non-discretionary Bonuses
                </div>
                <div className="bg-blue-50/50 p-3 rounded-lg text-blue-700">
                  Step 2: Blended Regular Rate = Straight-Time Pay ÷ Total Hours Worked
                </div>
                <div className="bg-blue-50/50 p-3 rounded-lg text-blue-700">
                  Step 3: Overtime Premium Rate = Blended Regular Rate × 0.5
                </div>
                <div className="bg-blue-50/50 p-3 rounded-lg text-blue-700">
                  Step 4: Overtime Premium Pay = Overtime Hours × Overtime Premium Rate
                </div>
                <div className="bg-blue-50/50 p-3 rounded-lg text-blue-700">
                  Step 5: Total Gross Pay = Straight-Time Pay + Overtime Premium Pay
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Step-by-Step Example Calculation</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Let's walk through a common scenario where an employee works two different shifts at a restaurant:
            </p>
            <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4">
              <p className="text-sm font-semibold text-slate-800">Assumptions:</p>
              <ul className="text-sm text-slate-500 space-y-1 list-disc pl-5">
                <li><strong>Line Cook shifts (Job 1):</strong> 32 hours at $16.00/hour</li>
                <li><strong>Dishwasher shifts (Job 2):</strong> 12 hours at $12.00/hour</li>
                <li><strong>Total Hours:</strong> 44 hours (4 overtime hours)</li>
              </ul>
              
              <p className="text-sm font-semibold text-slate-800">Calculations:</p>
              <div className="space-y-2 text-sm text-slate-500">
                <p><strong>1. Straight-Time Earnings:</strong></p>
                <code className="block bg-slate-50 p-2 rounded text-slate-700 text-xs">
                  (32 hours × $16.00) + (12 hours × $12.00) = $512.00 + $144.00 = $656.00
                </code>
                
                <p><strong>2. Blended Regular Rate of Pay:</strong></p>
                <code className="block bg-slate-50 p-2 rounded text-slate-700 text-xs">
                  $656.00 straight-time pay ÷ 44 total hours = $14.91 per hour
                </code>
                
                <p><strong>3. Overtime Premium:</strong></p>
                <code className="block bg-slate-50 p-2 rounded text-slate-700 text-xs">
                  $14.91 regular rate × 0.5 = $7.46 per hour
                </code>
                
                <p><strong>4. Overtime Premium Pay:</strong></p>
                <code className="block bg-slate-50 p-2 rounded text-slate-700 text-xs">
                  4 overtime hours × $7.46 overtime premium rate = $29.84
                </code>
                
                <p><strong>5. Total Gross Pay:</strong></p>
                <code className="block bg-slate-900 text-white p-2.5 rounded text-xs">
                  $656.00 straight-time + $29.84 overtime premium = $685.84
                </code>
              </div>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Non-Discretionary Bonuses & Commissions</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              A common mistake in payroll calculations is ignoring non-discretionary incentives. Non-discretionary bonuses (e.g., attendance rewards, production speed bonuses, sales commissions) are promised in advance and are tied to performance.
            </p>
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
              <h3 className="font-bold text-blue-900 text-[15px] mb-2">💡 Payroll Rule: Bonuses Shift the Blended Rate</h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                If an employee earns a $100 performance bonus during the week, that $100 must be added to the straight-time earnings in Step 1. This raises the blended regular rate of pay, which in turn increases the overtime premium rate for that week. Failure to recalculate the overtime premium on top of bonuses is a frequent source of wage-and-hour lawsuits.
              </p>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">California Weighted Overtime Nuances</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              While federal FLSA rules apply to most of the United States, California has strict wage laws that alter how weighted overtime functions:
            </p>
            <div className="space-y-3 text-slate-600 text-sm leading-relaxed">
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Daily Overtime:</strong> California requires overtime for hours worked over 8 in a single day, or double-time for hours worked over 12 in a day. The weighted rate must apply to these daily premium hours.</li>
                <li><strong>Flat-Sum Bonuses:</strong> Unlike commissions or production bonuses, California requires flat-sum bonuses to be divided by **straight-time hours only** (not total hours) when calculating the regular rate of pay, and the overtime multiplier for the bonus portion is 1.5, not 0.5.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Common Weighted Overtime Mistakes</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-2">
                <p className="font-bold text-slate-800 text-sm">❌ Using the Highest Rate</p>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Paying overtime based only on the job rate during which the overtime hours occurred is sometimes done, but it can either overpay the employee (wasting company money) or underpay them (violating the FLSA), depending on which rate was active.
                </p>
              </div>
              <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-2">
                <p className="font-bold text-slate-800 text-sm">❌ Ignoring Travel Time Pay</p>
                <p className="text-slate-500 text-xs leading-relaxed">
                  If an employee travels between job sites, that travel time must be paid. If paid at a separate "travel rate," those hours and earnings must be included in the week's blended rate calculations.
                </p>
              </div>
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
                <p className="text-slate-400 text-xs">Calculate daily shift hours and lunch break deductions.</p>
              </Link>
              <Link href="/tools/s-corp-tax-calculator" className="bg-white border border-slate-100 hover:border-emerald-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-emerald-600 text-sm mb-1">S Corp Tax Savings</p>
                <p className="text-slate-400 text-xs">Model W-2 salary drawdowns and distribution tax breaks.</p>
              </Link>
              <Link href="/tools/tip-calculator" className="bg-white border border-slate-100 hover:border-lime-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-lime-600 text-sm mb-1">Tip Calculator</p>
                <p className="text-slate-400 text-xs">Split bills and compute tips for restaurant shifts.</p>
              </Link>
            </div>
          </section>

          {/* E-E-A-T References */}
          <section className="text-xs text-slate-400 space-y-2 border-t border-slate-200 pt-8">
            <p className="font-bold uppercase tracking-wider text-slate-500">Official References & Payroll Standards</p>
            <p>Calculations align with federal FLSA regulations. Consult with a labor attorney or payroll specialist for specific employment issues.</p>
            <ul className="space-y-1 pl-4 list-disc">
              <li><a href="https://www.dol.gov/agencies/whd/fact-sheets/54-union-dues-deductions" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">US Department of Labor: Fact Sheet on regular rates of pay</a></li>
              <li><a href="https://www.ecfr.gov/current/title-29/subtitle-B/chapter-V/subchapter-A/part-778" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">Electronic Code of Federal Regulations (eCFR): Title 29 Part 778 - Overtime Compensation</a></li>
              <li><a href="https://www.dir.ca.gov/dlse/faq_overtime.htm" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">California Department of Industrial Relations (DIR): Overtime FAQ</a></li>
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
