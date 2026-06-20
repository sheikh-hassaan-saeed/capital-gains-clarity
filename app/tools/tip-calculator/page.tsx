import type { Metadata } from "next";
import Link from "next/link";
import TipClient from "./TipClient";

export const metadata: Metadata = {
  title: "Tip Calculator – Free Online Bill Splitting Tool | Utilitymania",
  description: "Free tip calculator with split bill support. Enter the bill amount, pick a tip percentage, and split the total across any number of people instantly.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/tip-calculator",
  },
  openGraph: {
    title: "Tip Calculator With Split Bill | Utilitymania",
    description: "Calculate tip amount, total bill, and per-person cost with preset tip buttons and a tipping etiquette guide.",
    url: "https://www.utilitymania.com/tools/tip-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tip Calculator With Split Bill | Utilitymania",
    description: "Calculate tip amount, total bill, and per-person cost with preset tip buttons and a tipping etiquette guide.",
  },
};

const faqs = [
  {
    q: "How do I calculate a tip?",
    a: "Multiply the bill amount by the tip percentage as a decimal. For example, an $86.50 bill with an 18% tip is 86.50 × 0.18 = $15.57 in tip, for a total of $102.07.",
  },
  {
    q: "How does the split bill feature work?",
    a: "Enter the number of people sharing the bill, and the calculator divides the total (bill plus tip) evenly to show the amount each person owes, along with each person's share of the tip.",
  },
  {
    q: "What is a standard tip percentage?",
    a: "In the United States, 15% to 20% is standard for sit-down restaurant service, with 18% to 20% common for good service. The preset buttons cover 10%, 15%, 18%, 20%, and 25%.",
  },
  {
    q: "Should I tip on the pre-tax or post-tax bill amount?",
    a: "Tipping on the pre-tax amount is technically more precise, but many people tip on the total receipt for simplicity. Enter whichever amount you intend to base the tip on.",
  },
  {
    q: "Do delivery drivers and bartenders expect the same tip as restaurant servers?",
    a: "Not exactly. The tipping etiquette guide on this page breaks down typical tip ranges for restaurants, bars, delivery, salons, rideshare, and hotel housekeeping.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Tip Calculator",
    "description": "Calculate tip amount, total bill, and per-person cost with split bill support and preset tip percentages.",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/tip-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Tip Calculator", "item": "https://www.utilitymania.com/tools/tip-calculator" },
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

export default function TipCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-50 border border-lime-200 text-lime-700 text-xs font-bold uppercase tracking-widest">
            Dining & Service
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            Tip Calculator <span className="text-lime-700">With Split Bill</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Calculate the tip amount, total bill, and per-person cost with preset tip percentages and instant bill splitting.
          </p>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Splitting a restaurant check or figuring out the right tip can slow down the end of a meal, especially with a group. This tip calculator with split bill support takes your bill amount, a tip percentage, and the number of people at the table, then instantly shows the tip amount, the total bill, and exactly what each person owes. It is built for diners splitting a check, servers explaining a bill, and anyone who wants to avoid doing tip math in their head. Preset buttons for 10%, 15%, 18%, 20%, and 25% cover the most common tipping scenarios, and a custom field handles any other percentage. Below the calculator, a tipping etiquette guide explains typical tip ranges for restaurants, bars, delivery drivers, salons, rideshare, and hotel housekeeping, so you always know what is appropriate. It also removes the awkward moment of passing a calculator around the table, since one person can check the math and share the result instantly. Every result updates as you type, with no submit button needed.
          </p>
        </div>

        <TipClient />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Use This Calculator</h2>
            <div className="space-y-3">
              {[
                { step: "1. Enter the bill amount", detail: "Type the total from your receipt before or after tax, whichever you prefer to tip on." },
                { step: "2. Pick a tip percentage", detail: "Choose a preset button or enter a custom percentage." },
                { step: "3. Enter the number of people", detail: "The calculator splits the total and the tip evenly across everyone." },
                { step: "4. Copy the per-person amount", detail: "Use the copy button to share the final number with your group." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-lime-500 self-stretch" />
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
              <code className="block text-lime-700 font-mono text-sm mb-3 bg-lime-50 px-3 py-1.5 rounded-lg">
                Tip = Bill × (Tip % ÷ 100), Per Person = (Bill + Tip) ÷ Number of People
              </code>
              <p className="text-slate-500 text-xs leading-relaxed">
                Example: an $86.50 bill with an 18% tip produces a $15.57 tip and a $102.07 total. Split between 2 people, each person pays $51.04, including a $7.79 share of the tip.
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
              <Link href="/tools/percentage-increase-calculator" className="bg-white border border-slate-100 hover:border-fuchsia-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-fuchsia-600 text-sm mb-1">Percentage Increase</p>
                <p className="text-slate-400 text-xs">Calculate percentage change between two values</p>
              </Link>
              <Link href="/tools/work-hours-calculator" className="bg-white border border-slate-100 hover:border-blue-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-blue-600 text-sm mb-1">Work Hours Calculator</p>
                <p className="text-slate-400 text-xs">Calculate hours worked with lunch break deduction</p>
              </Link>
              <Link href="/tools/days-between-dates" className="bg-white border border-slate-100 hover:border-teal-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-teal-600 text-sm mb-1">Days Between Dates</p>
                <p className="text-slate-400 text-xs">Count total days and business days between two dates</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
