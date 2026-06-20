import type { Metadata } from "next";
import Link from "next/link";
import PercentageIncreaseClient from "./PercentageIncreaseClient";

export const metadata: Metadata = {
  title: "Percentage Increase Calculator – Free Online Percent Tool | Utilitymania",
  description: "Free percentage increase calculator and percentage change calculator. Enter two values to get percent change, absolute change, and direction instantly.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/percentage-increase-calculator",
  },
  openGraph: {
    title: "Percentage Increase Calculator | Utilitymania",
    description: "Calculate percentage increase, decrease, and absolute change between two values with the formula shown step by step.",
    url: "https://www.utilitymania.com/tools/percentage-increase-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Percentage Increase Calculator | Utilitymania",
    description: "Calculate percentage increase, decrease, and absolute change between two values with the formula shown step by step.",
  },
};

const faqs = [
  {
    q: "How do you calculate percentage increase?",
    a: "Subtract the original value from the new value, divide by the original value, then multiply by 100. For example, going from 120 to 150 is ((150 − 120) ÷ 120) × 100 = 25% increase.",
  },
  {
    q: "What is the difference between percentage increase and percentage change?",
    a: "Percentage change is the general term covering both increases and decreases. Percentage increase specifically describes a positive change, while percentage decrease describes a negative one. This calculator reports the direction automatically.",
  },
  {
    q: "How do I find the new value after a percentage increase?",
    a: "Multiply the original value by the percentage as a decimal, then add that to the original value. For example, a 25% increase on 120 is 120 + (120 × 0.25) = 150.",
  },
  {
    q: "Can this calculator handle a percentage decrease?",
    a: "Yes. Enter a negative percentage in the Find New Value mode, or enter a new value smaller than the original in the Find % Change mode, and the calculator labels the result as a decrease.",
  },
  {
    q: "Why can't the original value be zero?",
    a: "Percentage change is calculated by dividing by the original value. Dividing by zero is mathematically undefined, so the calculator shows an error if the original value is zero.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Percentage Increase Calculator",
    "description": "Calculate percentage increase, percentage decrease, and absolute change between two values, with reverse calculation from percentage to new value.",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/percentage-increase-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Percentage Increase Calculator", "item": "https://www.utilitymania.com/tools/percentage-increase-calculator" },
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

export default function PercentageIncreaseCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-50 border border-fuchsia-100 text-fuchsia-600 text-xs font-bold uppercase tracking-widest">
            Math & Percentages
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            Percentage Increase <span className="text-fuchsia-600">Calculator</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Calculate percentage increase, decrease, and absolute change between two values, or find a new value from a percentage.
          </p>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Comparing two numbers to see how much something grew or shrank is one of the most common calculations in business, school, and everyday budgeting. This percentage increase calculator takes an original value and a new value and instantly returns the percent change, the absolute change, and whether it is an increase or a decrease. It is built for students checking homework, analysts comparing sales figures, shoppers comparing prices, and anyone who needs a quick, accurate answer without doing the math by hand. A second mode flips the calculation around: enter an original value and a percentage, and the tool tells you the resulting new value, useful for applying a raise, a discount, or a markup. This kind of comparison also comes up frequently in finance, retail pricing, and performance reviews, wherever two numbers need to be compared over time. Every result shows the formula with your actual numbers substituted in, so you can see exactly how the answer was reached, and you can copy the final figure with one click.
          </p>
        </div>

        <PercentageIncreaseClient />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Use This Calculator</h2>
            <div className="space-y-3">
              {[
                { step: "1. Choose a calculation mode", detail: "Use Find % Change to compare two known values, or Find New Value to apply a percentage to a starting value." },
                { step: "2. Enter your values", detail: "Type the original value and either the new value or the percentage change." },
                { step: "3. Read the result", detail: "The calculator shows the percentage, the absolute change, and the direction (increase or decrease)." },
                { step: "4. Copy the formula or result", detail: "Use the copy button to grab the final number for a report, spreadsheet, or assignment." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-fuchsia-400 self-stretch" />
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
              <code className="block text-fuchsia-600 font-mono text-sm mb-3 bg-fuchsia-50 px-3 py-1.5 rounded-lg">
                Percentage Change = ((New Value − Original Value) ÷ Original Value) × 100
              </code>
              <p className="text-slate-500 text-xs leading-relaxed">
                Example: if a product price moves from $120 to $150, the change is ((150 − 120) ÷ 120) × 100 = 25%. Since the result is positive, this is a 25% increase, with an absolute change of $30.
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
              <Link href="/tools/decimal-to-fraction-calculator" className="bg-white border border-slate-100 hover:border-yellow-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-yellow-600 text-sm mb-1">Decimal to Fraction</p>
                <p className="text-slate-400 text-xs">Convert decimals to simplified fractions</p>
              </Link>
              <Link href="/tools/gpa-calculator" className="bg-white border border-slate-100 hover:border-orange-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-orange-600 text-sm mb-1">GPA Calculator</p>
                <p className="text-slate-400 text-xs">Calculate your GPA from grades and credit hours</p>
              </Link>
              <Link href="/tools/tip-calculator" className="bg-white border border-slate-100 hover:border-lime-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-lime-600 text-sm mb-1">Tip Calculator</p>
                <p className="text-slate-400 text-xs">Split a bill and calculate tip per person</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
