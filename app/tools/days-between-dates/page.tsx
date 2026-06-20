import type { Metadata } from "next";
import Link from "next/link";
import DaysBetweenClient from "./DaysBetweenClient";

export const metadata: Metadata = {
  title: "Days Between Dates Calculator – Free Date Difference Tool | Utilitymania",
  description: "Free days between dates calculator with business day count. Get total days, weeks and days, months and days, and a month-by-month breakdown instantly.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/days-between-dates",
  },
  openGraph: {
    title: "Days Between Dates Calculator | Utilitymania",
    description: "Calculate total days, business days, weeks, and months between two dates with a month-by-month breakdown.",
    url: "https://www.utilitymania.com/tools/days-between-dates",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Days Between Dates Calculator | Utilitymania",
    description: "Calculate total days, business days, weeks, and months between two dates with a month-by-month breakdown.",
  },
};

const faqs = [
  {
    q: "How do I calculate the number of days between two dates?",
    a: "Subtract the start date from the end date. This calculator does that automatically and also breaks the total down into weeks and days, and months and days.",
  },
  {
    q: "What counts as a business day?",
    a: "A business day is any weekday, Monday through Friday. This calculator excludes Saturdays and Sundays when calculating the business days count, but does not account for public holidays.",
  },
  {
    q: "Why does the month-by-month breakdown matter?",
    a: "It shows exactly how many days from your date range fall into each calendar month, which is useful for prorating rent, billing, or payroll across partial months.",
  },
  {
    q: "Does this calculator include both the start and end date?",
    a: "The total days figure represents the full span between the two dates. The month-by-month breakdown includes both the start date and end date in their respective months.",
  },
  {
    q: "Can I use this for project deadlines or contract terms?",
    a: "Yes. Many people use a days between dates calculator to count down to deadlines, calculate notice periods, or verify the length of a lease or contract term.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Days Between Dates Calculator",
    "description": "Calculate total days, business days, weeks and days, and months and days between two dates with a month-by-month breakdown.",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/days-between-dates",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Days Between Dates Calculator", "item": "https://www.utilitymania.com/tools/days-between-dates" },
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

export default function DaysBetweenDatesPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-600 text-xs font-bold uppercase tracking-widest">
            Dates & Time
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            Days Between Dates <span className="text-teal-600">Calculator</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Calculate total days, business days, weeks and days, and months and days between any two dates.
          </p>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Counting the exact number of days between two dates by hand is easy to get wrong, especially across months with different lengths or when weekends need to be excluded. This days between dates calculator takes a start date and an end date and instantly returns the total days, the business days only count with weekends excluded, and the same span expressed as weeks and days or months and days. It is built for project managers tracking deadlines, HR teams calculating notice periods, landlords prorating rent, and anyone planning around a specific date range. A month-by-month breakdown table shows exactly how many days from the range fall into each calendar month, which is useful for billing or payroll that splits across partial months. It also helps when comparing two scheduling options side by side, since you can adjust either date and immediately see how the total and business day counts change. Change either date and every number updates immediately, with the final total ready to copy to your clipboard.
          </p>
        </div>

        <DaysBetweenClient />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Use This Calculator</h2>
            <div className="space-y-3">
              {[
                { step: "1. Enter the start date", detail: "Select the first date in your range." },
                { step: "2. Enter the end date", detail: "Select the last date in your range. It must be on or after the start date." },
                { step: "3. Review the totals", detail: "See total days, business days, weeks and days, and months and days." },
                { step: "4. Check the month-by-month breakdown", detail: "See exactly how many days fall into each calendar month." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-teal-400 self-stretch" />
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
              <code className="block text-teal-600 font-mono text-sm mb-3 bg-teal-50 px-3 py-1.5 rounded-lg">
                Total Days = End Date − Start Date
              </code>
              <p className="text-slate-500 text-xs leading-relaxed">
                Example: from January 15 to March 10 is 54 total days. Excluding Saturdays and Sundays, that range contains 39 business days, or roughly 7 weeks and 5 days.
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
              <Link href="/tools/age-calculator" className="bg-white border border-slate-100 hover:border-purple-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-purple-600 text-sm mb-1">Age Calculator</p>
                <p className="text-slate-400 text-xs">Calculate exact age in years, months, and days</p>
              </Link>
              <Link href="/tools/work-hours-calculator" className="bg-white border border-slate-100 hover:border-blue-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-blue-600 text-sm mb-1">Work Hours Calculator</p>
                <p className="text-slate-400 text-xs">Calculate hours worked with lunch break deduction</p>
              </Link>
              <Link href="/tools/gpa-calculator" className="bg-white border border-slate-100 hover:border-orange-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-orange-600 text-sm mb-1">GPA Calculator</p>
                <p className="text-slate-400 text-xs">Calculate your GPA from grades and credit hours</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
