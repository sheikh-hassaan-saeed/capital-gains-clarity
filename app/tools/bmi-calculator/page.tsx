import type { Metadata } from "next";
import Link from "next/link";
import BMIClient from "./BMIClient";

export const metadata: Metadata = {
  title: "BMI Calculator – Free Online Body Mass Index Tool | Utilitymania",
  description: "Free BMI calculator for women and men with metric and imperial units. Get your BMI, category, and healthy weight range with a visual gauge.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/bmi-calculator",
  },
  openGraph: {
    title: "BMI Calculator for Women and Men | Utilitymania",
    description: "Calculate your body mass index, category, and healthy weight range with a visual BMI gauge.",
    url: "https://www.utilitymania.com/tools/bmi-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BMI Calculator for Women and Men | Utilitymania",
    description: "Calculate your body mass index, category, and healthy weight range with a visual BMI gauge.",
  },
};

const faqs = [
  {
    q: "How is BMI calculated?",
    a: "In imperial units, BMI equals 703 times weight in pounds, divided by height in inches squared. In metric units, BMI equals weight in kilograms divided by height in meters squared.",
  },
  {
    q: "What are the BMI categories?",
    a: "A BMI below 18.5 is Underweight, 18.5 to 24.9 is Normal, 25 to 29.9 is Overweight, and 30 or above is Obese. The visual gauge on this page shows where your result falls.",
  },
  {
    q: "Is BMI different for men and women?",
    a: "The BMI formula itself is the same for everyone. This calculator collects sex and age for context, but standard BMI categories do not adjust the calculation based on either.",
  },
  {
    q: "How is the healthy weight range calculated?",
    a: "The calculator finds the weight that would produce a BMI of 18.5 at the low end and 24.9 at the high end, using your entered height, to show the full healthy weight range for your height.",
  },
  {
    q: "Is BMI a perfect measure of health?",
    a: "No. BMI does not account for muscle mass, bone density, or body composition, so athletes and very muscular individuals may show a higher BMI without excess body fat. It is best used as a general screening tool, not a diagnosis.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "BMI Calculator",
    "description": "Calculate body mass index, category, and healthy weight range with metric and imperial unit support.",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/bmi-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "BMI Calculator", "item": "https://www.utilitymania.com/tools/bmi-calculator" },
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

export default function BMICalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 border border-pink-100 text-pink-600 text-xs font-bold uppercase tracking-widest">
            Health & Fitness
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            BMI Calculator <span className="text-pink-600">for Women and Men</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Calculate your body mass index, category, and healthy weight range with metric and imperial units.
          </p>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Body mass index is one of the most common screening numbers used by doctors, trainers, and insurers to get a quick sense of whether a person's weight falls in a typical range for their height. This BMI calculator for women and men takes your height and weight in either imperial or metric units and instantly returns your BMI, your category, and a visual gauge showing exactly where you land between underweight and obese. It is built for anyone checking their own numbers before a doctor's visit, fitness coaches working with new clients, and people simply curious about the metric behind the term. Beyond the single BMI number, the calculator works backward to show your healthy weight range, the span of weights that would put you in the normal BMI category at your current height. Switch between metric and imperial at any time, and every result updates instantly with no page reload.
          </p>
        </div>

        <BMIClient />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Use This Calculator</h2>
            <div className="space-y-3">
              {[
                { step: "1. Choose imperial or metric units", detail: "Imperial uses feet, inches, and pounds. Metric uses centimeters and kilograms." },
                { step: "2. Enter your height and weight", detail: "Fill in both fields to calculate your BMI." },
                { step: "3. Enter your age and sex (optional context)", detail: "These are recorded for reference but do not change the BMI formula." },
                { step: "4. Read your BMI, category, and healthy weight range", detail: "The gauge shows visually where your BMI falls." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-pink-400 self-stretch" />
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
            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-white border border-slate-100 rounded-2xl p-6">
                <h3 className="font-bold text-slate-800 mb-1">Imperial Formula</h3>
                <code className="block text-pink-600 font-mono text-sm mb-3 bg-pink-50 px-3 py-1.5 rounded-lg">703 × lbs ÷ inches²</code>
                <p className="text-slate-500 text-xs leading-relaxed">A 5'7" (67 in), 150 lb person: 703 × 150 ÷ 67² = 23.5, in the Normal category.</p>
              </div>
              <div className="bg-white border border-slate-100 rounded-2xl p-6">
                <h3 className="font-bold text-slate-800 mb-1">Metric Formula</h3>
                <code className="block text-pink-600 font-mono text-sm mb-3 bg-pink-50 px-3 py-1.5 rounded-lg">kg ÷ meters²</code>
                <p className="text-slate-500 text-xs leading-relaxed">A 170 cm (1.7 m), 68 kg person: 68 ÷ 1.7² = 23.5, also Normal.</p>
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

          <section className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Related Tools</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <Link href="/tools/temperature-converter" className="bg-white border border-slate-100 hover:border-cyan-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-cyan-600 text-sm mb-1">Temperature Converter</p>
                <p className="text-slate-400 text-xs">Convert between Celsius, Fahrenheit, and Kelvin</p>
              </Link>
              <Link href="/tools/age-calculator" className="bg-white border border-slate-100 hover:border-purple-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-purple-600 text-sm mb-1">Age Calculator</p>
                <p className="text-slate-400 text-xs">Calculate exact age in years, months, and days</p>
              </Link>
              <Link href="/tools/percentage-increase-calculator" className="bg-white border border-slate-100 hover:border-fuchsia-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-fuchsia-600 text-sm mb-1">Percentage Increase</p>
                <p className="text-slate-400 text-xs">Calculate percentage change between two values</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
