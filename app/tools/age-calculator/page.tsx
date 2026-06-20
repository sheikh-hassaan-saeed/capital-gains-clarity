import type { Metadata } from "next";
import Link from "next/link";
import AgeClient from "./AgeClient";

export const metadata: Metadata = {
  title: "Age Calculator – Free Online Age From Date of Birth | Utilitymania",
  description: "Free age calculator from date of birth. Get exact age in years, months, and days, a next birthday countdown, and fun facts like your generation.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/age-calculator",
  },
  openGraph: {
    title: "Age Calculator From Date of Birth | Utilitymania",
    description: "Calculate exact age in years, months, days, hours, and minutes, with a next birthday countdown and fun facts.",
    url: "https://www.utilitymania.com/tools/age-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Age Calculator From Date of Birth | Utilitymania",
    description: "Calculate exact age in years, months, days, hours, and minutes, with a next birthday countdown and fun facts.",
  },
};

const faqs = [
  {
    q: "How do I calculate my exact age from my date of birth?",
    a: "Enter your date of birth and the target date you want to calculate against (defaults to today). The calculator subtracts the dates and adjusts for varying month lengths to give an exact years, months, and days breakdown.",
  },
  {
    q: "How is the next birthday countdown calculated?",
    a: "The calculator finds your birthday in the current year. If that date has already passed relative to the target date, it counts down to your birthday next year instead.",
  },
  {
    q: "What does the generation label mean?",
    a: "The generation label is based on common generational birth year ranges, such as Millennial (1981 to 1996), Generation Z (1997 to 2012), and Generation Alpha (2013 onward).",
  },
  {
    q: "Can I calculate age as of a date other than today?",
    a: "Yes. Change the 'Calculate Age As Of' field to any date to see what your age was or will be on that specific date.",
  },
  {
    q: "Why does the calculator show an error for some dates?",
    a: "If the date of birth is set after the target date, the age cannot be calculated and the calculator shows an error so you can correct the input.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Age Calculator",
    "description": "Calculate exact age in years, months, and days from a date of birth, with next birthday countdown and generational fun facts.",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/age-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Age Calculator", "item": "https://www.utilitymania.com/tools/age-calculator" },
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

export default function AgeCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-purple-600 text-xs font-bold uppercase tracking-widest">
            Dates & Time
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            Age Calculator <span className="text-purple-600">From Date of Birth</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Calculate your exact age in years, months, and days, plus a next birthday countdown and fun facts.
          </p>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Figuring out an exact age down to the day is harder than it sounds once you account for leap years and varying month lengths. This age calculator from date of birth takes your birth date and a target date, then instantly returns your exact age in years, months, and days, along with totals in days, hours, and minutes. It is built for parents tracking a child's age, anyone filling out a form that requires a precise age, and people who are simply curious how old they really are down to the minute. Beyond the basic breakdown, the calculator includes a countdown to your next birthday and a set of fun facts: the day of the week you were born, roughly how many weekend days you have lived through, and which generation you belong to. It also works well for estimating age-related eligibility, such as minimum age requirements for school enrollment, employment, or retirement benefits. Change either date and every result updates immediately, with no page reload required.
          </p>
        </div>

        <AgeClient />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Use This Calculator</h2>
            <div className="space-y-3">
              {[
                { step: "1. Enter your date of birth", detail: "Use the date picker to select the exact day you were born." },
                { step: "2. Confirm the target date", detail: "This defaults to today, but you can change it to calculate age on any other date." },
                { step: "3. Review your exact age", detail: "See your age broken into years, months, and days, plus total days, hours, and minutes." },
                { step: "4. Check the fun facts", detail: "View your birth weekday, weekends lived, and generational label." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-purple-400 self-stretch" />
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
              <code className="block text-purple-600 font-mono text-sm mb-3 bg-purple-50 px-3 py-1.5 rounded-lg">
                Age = Target Date − Date of Birth, adjusted for month length
              </code>
              <p className="text-slate-500 text-xs leading-relaxed">
                Example: someone born on June 15, 1995, calculated as of June 20, 2026, is 31 years, 0 months, and 5 days old. Total elapsed time is over 11,300 days, more than 271,000 hours, and the calculator estimates they have lived through roughly 3,230 weekend days.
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
              <Link href="/tools/work-hours-calculator" className="bg-white border border-slate-100 hover:border-blue-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-blue-600 text-sm mb-1">Work Hours Calculator</p>
                <p className="text-slate-400 text-xs">Calculate hours worked with lunch break deduction</p>
              </Link>
              <Link href="/tools/bmi-calculator" className="bg-white border border-slate-100 hover:border-pink-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-pink-600 text-sm mb-1">BMI Calculator</p>
                <p className="text-slate-400 text-xs">Calculate body mass index and healthy weight range</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
