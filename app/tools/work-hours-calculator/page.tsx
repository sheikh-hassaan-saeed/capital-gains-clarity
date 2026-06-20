import type { Metadata } from "next";
import Link from "next/link";
import WorkHoursClient from "./WorkHoursClient";

export const metadata: Metadata = {
  title: "Work Hours Calculator – Free Online Time Calculator | Utilitymania",
  description: "Free work hours calculator with lunch break deduction. Enter start and end time to get decimal hours, total minutes, and weekly or monthly totals instantly.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/work-hours-calculator",
  },
  openGraph: {
    title: "Work Hours Calculator With Lunch Break | Utilitymania",
    description: "Calculate exact hours worked from start time, end time, and lunch break length, with weekly and monthly projections.",
    url: "https://www.utilitymania.com/tools/work-hours-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Work Hours Calculator With Lunch Break | Utilitymania",
    description: "Calculate exact hours worked from start time, end time, and lunch break length, with weekly and monthly projections.",
  },
};

const faqs = [
  {
    q: "How do I calculate work hours with a lunch break?",
    a: "Subtract your start time from your end time to get the raw shift length, then subtract your unpaid lunch break in minutes. For example, a 9:00 AM to 5:00 PM shift is 8 hours, or 480 minutes. Subtracting a 30 minute lunch break leaves 450 minutes, which equals 7.5 decimal hours.",
  },
  {
    q: "What is the difference between total hours and decimal hours?",
    a: "Total hours displays as hours and minutes, such as 7h 30m. Decimal hours convert that same duration into a single number, such as 7.5, which is the format most payroll and invoicing software expects.",
  },
  {
    q: "Does this calculator handle overnight shifts?",
    a: "Yes. If your end time is earlier than your start time, the calculator assumes the shift crosses midnight and adds 24 hours automatically before subtracting the lunch break.",
  },
  {
    q: "How is the weekly and monthly projection calculated?",
    a: "The weekly projection multiplies your daily decimal hours by the number of days you enter. The monthly projection multiplies the weekly total by 4.33, the average number of weeks in a month.",
  },
  {
    q: "Can I use this for unpaid breaks other than lunch?",
    a: "Yes. The lunch break field accepts any unpaid break duration in minutes, including multiple breaks combined into a single total.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Work Hours Calculator",
    "description": "Calculate work hours with lunch break deduction, including decimal hours, total minutes, and weekly or monthly projections.",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/work-hours-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Work Hours Calculator", "item": "https://www.utilitymania.com/tools/work-hours-calculator" },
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

export default function WorkHoursCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-widest">
            Time & Payroll
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            Work Hours Calculator <span className="text-blue-600">With Lunch Break</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Enter your start time, end time, and lunch break to get exact decimal hours, total minutes, and weekly or monthly projections.
          </p>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Tracking exact work hours by hand is tedious and easy to get wrong, especially once you start subtracting unpaid breaks from a shift. This free work hours calculator with lunch break support converts your start time, end time, and break length into precise decimal hours, then projects your weekly and monthly totals automatically. It is built for hourly employees, freelancers invoicing by the hour, payroll administrators, and managers who need to verify timesheets quickly. Instead of guessing at minutes or reaching for a separate break deduction calculator, you get the full breakdown in one place: total hours worked, total minutes, decimal hours for payroll software, and a step-by-step formula showing exactly how the lunch break was subtracted. Enter your shift once and adjust the inputs as needed. Results update instantly with no submit button and no page reload, and you can copy the final hours figure directly to your clipboard for timesheets or invoices.
          </p>
        </div>

        <WorkHoursClient />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Use This Calculator</h2>
            <div className="space-y-3">
              {[
                { step: "1. Enter your start time", detail: "Use the time picker to set when your shift began." },
                { step: "2. Enter your end time", detail: "If your shift crosses midnight, the calculator automatically adds 24 hours." },
                { step: "3. Enter your lunch break in minutes", detail: "This unpaid time is subtracted from your raw shift length." },
                { step: "4. Enter the number of days you work per week", detail: "Used to calculate your weekly and monthly hour projections." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-blue-400 self-stretch" />
                  <div>
                    <p className="font-bold text-slate-800 text-sm mb-1">{item.step}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">How It Works</h2>
            <div className="bg-white border border-slate-100 rounded-2xl p-6">
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                The calculator finds the raw length of your shift, subtracts your lunch break, then converts the result into decimal hours.
              </p>
              <code className="block text-blue-600 font-mono text-sm mb-3 bg-blue-50 px-3 py-1.5 rounded-lg">
                Net Hours = (End Time − Start Time − Lunch Break) ÷ 60
              </code>
              <p className="text-slate-500 text-xs leading-relaxed">
                Example: a shift from 9:00 AM to 5:00 PM is 480 minutes. Subtracting a 30 minute lunch break leaves 450 minutes. Dividing by 60 gives 7.5 decimal hours. At 5 days per week, that projects to 37.5 hours weekly and about 162.4 hours monthly (37.5 × 4.33).
              </p>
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

          <section className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Related Tools</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <Link href="/tools/days-between-dates" className="bg-white border border-slate-100 hover:border-teal-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-teal-600 text-sm mb-1">Days Between Dates</p>
                <p className="text-slate-400 text-xs">Count total days and business days between two dates</p>
              </Link>
              <Link href="/tools/tip-calculator" className="bg-white border border-slate-100 hover:border-lime-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-lime-600 text-sm mb-1">Tip Calculator</p>
                <p className="text-slate-400 text-xs">Split a bill and calculate tip per person</p>
              </Link>
              <Link href="/tools/age-calculator" className="bg-white border border-slate-100 hover:border-purple-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-purple-600 text-sm mb-1">Age Calculator</p>
                <p className="text-slate-400 text-xs">Calculate exact age in years, months, and days</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
