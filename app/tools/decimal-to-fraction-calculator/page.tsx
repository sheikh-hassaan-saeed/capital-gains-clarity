import type { Metadata } from "next";
import Link from "next/link";
import DecimalFractionClient from "./DecimalFractionClient";

export const metadata: Metadata = {
  title: "Decimal to Fraction Calculator – Free Online Converter | Utilitymania",
  description: "Free decimal to fraction calculator with simplification steps shown. Convert decimals to simplified fractions, mixed numbers, or reverse fractions to decimals.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/decimal-to-fraction-calculator",
  },
  openGraph: {
    title: "Decimal to Fraction Calculator | Utilitymania",
    description: "Convert decimals to simplified fractions and mixed numbers, with step-by-step simplification and a reverse fraction-to-decimal mode.",
    url: "https://www.utilitymania.com/tools/decimal-to-fraction-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Decimal to Fraction Calculator | Utilitymania",
    description: "Convert decimals to simplified fractions and mixed numbers, with step-by-step simplification and a reverse fraction-to-decimal mode.",
  },
};

const faqs = [
  {
    q: "How do I convert a decimal to a fraction?",
    a: "Write the decimal as a fraction with a power of 10 as the denominator, matching the number of decimal places. Then divide the numerator and denominator by their greatest common divisor to simplify. For example, 0.625 becomes 625/1000, which simplifies to 5/8.",
  },
  {
    q: "What is the difference between a simplified and unsimplified fraction?",
    a: "An unsimplified fraction is the direct result of placing the decimal over a power of 10, such as 625/1000. A simplified fraction divides both numbers by their greatest common divisor to reach the smallest equivalent form, such as 5/8.",
  },
  {
    q: "What is a mixed number?",
    a: "A mixed number expresses a value greater than 1 as a whole number plus a fraction, such as 1 5/8 instead of 13/8. This calculator shows the mixed number whenever the decimal has a whole number part and a fractional remainder.",
  },
  {
    q: "How do I convert a fraction to a decimal?",
    a: "Divide the numerator by the denominator. Switch to Fraction to Decimal mode, enter your numerator and denominator, and the result appears instantly along with the simplified fraction.",
  },
  {
    q: "Can this calculator handle repeating decimals?",
    a: "It converts up to 12 decimal places entered directly. For known repeating fractions like 1/3, the reference table below shows the common decimal approximation.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Decimal to Fraction Calculator",
    "description": "Convert decimals to simplified fractions and mixed numbers with step-by-step simplification, plus reverse fraction-to-decimal conversion.",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/decimal-to-fraction-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Decimal to Fraction Calculator", "item": "https://www.utilitymania.com/tools/decimal-to-fraction-calculator" },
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

export default function DecimalToFractionCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-50 border border-yellow-200 text-yellow-700 text-xs font-bold uppercase tracking-widest">
            Math & Percentages
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            Decimal to Fraction <span className="text-yellow-700">Calculator</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Convert any decimal into a simplified fraction and mixed number, with the simplification steps shown.
          </p>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Converting a decimal measurement into a usable fraction comes up constantly in woodworking, cooking, sewing, and math homework, and doing it by hand means finding a common denominator and simplifying correctly. This decimal to fraction calculator takes any decimal number and instantly returns the simplified fraction, the unsimplified version before reducing, and a mixed number when the value is greater than one. It is built for students checking their work, carpenters converting tape measure readings, and anyone who needs an exact fraction rather than a rounded decimal. A step-by-step breakdown shows exactly how the fraction was simplified, including the greatest common divisor used to reduce it. A reverse mode flips the process, converting any fraction back into its decimal equivalent. It also helps translate measurements between trades, since a contractor's tape measure reading in decimal inches often needs to be expressed as a fraction for lumber or hardware specifications. A common fractions reference table at the bottom lists frequently used conversions like 1/3, 1/8, and 1/16 for quick lookup.
          </p>
        </div>

        <DecimalFractionClient />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Use This Calculator</h2>
            <div className="space-y-3">
              {[
                { step: "1. Choose a mode", detail: "Use Decimal to Fraction or switch to Fraction to Decimal." },
                { step: "2. Enter your number", detail: "Type a decimal value, or a numerator and denominator in reverse mode." },
                { step: "3. Read the simplified and unsimplified fractions", detail: "Both forms display along with a mixed number when applicable." },
                { step: "4. Review the simplification steps", detail: "See exactly how the greatest common divisor was used to reduce the fraction." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-yellow-400 self-stretch" />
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
              <code className="block text-yellow-700 font-mono text-sm mb-3 bg-yellow-50 px-3 py-1.5 rounded-lg">
                Fraction = Decimal × 10^(decimal places) ÷ 10^(decimal places), then divide by the GCD
              </code>
              <p className="text-slate-500 text-xs leading-relaxed">
                Example: 0.625 has 3 decimal places, so it becomes 625/1000. The greatest common divisor of 625 and 1000 is 125. Dividing both by 125 gives 5/8, the simplified fraction.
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
              <Link href="/tools/square-footage-calculator" className="bg-white border border-slate-100 hover:border-amber-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-amber-600 text-sm mb-1">Square Footage Calculator</p>
                <p className="text-slate-400 text-xs">Calculate area for any room shape</p>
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
