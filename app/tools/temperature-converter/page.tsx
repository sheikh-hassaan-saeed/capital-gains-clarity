import type { Metadata } from "next";
import Link from "next/link";
import TemperatureClient from "./TemperatureClient";

export const metadata: Metadata = {
  title: "Temperature Converter – Free Celsius to Fahrenheit Tool | Utilitymania",
  description: "Free temperature converter for Celsius to Fahrenheit and Kelvin. Includes a body temperature fever chart and cooking temperature reference table.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/temperature-converter",
  },
  openGraph: {
    title: "Temperature Converter | Utilitymania",
    description: "Convert Celsius, Fahrenheit, and Kelvin instantly with body temperature and cooking reference charts.",
    url: "https://www.utilitymania.com/tools/temperature-converter",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Temperature Converter | Utilitymania",
    description: "Convert Celsius, Fahrenheit, and Kelvin instantly with body temperature and cooking reference charts.",
  },
};

const faqs = [
  {
    q: "How do I convert Celsius to Fahrenheit?",
    a: "Multiply the Celsius value by 9/5, then add 32. For example, 37°C × 9/5 = 66.6, plus 32 equals 98.6°F.",
  },
  {
    q: "How do I convert Fahrenheit to Celsius?",
    a: "Subtract 32 from the Fahrenheit value, then multiply by 5/9. For example, (98.6 − 32) × 5/9 = 37°C.",
  },
  {
    q: "What temperature is considered a fever?",
    a: "A temperature of 100.4°F (38°C) or higher is generally considered a fever. The body temperature reference chart on this page breaks down hypothermia, normal range, low-grade fever, fever, and danger zone thresholds.",
  },
  {
    q: "What is absolute zero in each scale?",
    a: "Absolute zero is 0 Kelvin, which equals -273.15°C and -459.67°F. This calculator shows an error if you enter a temperature below this threshold.",
  },
  {
    q: "What temperature should I bake at in Celsius?",
    a: "A standard 350°F oven setting equals approximately 177°C. See the cooking temperature reference table for more common conversions used in recipes.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Temperature Converter",
    "description": "Convert between Celsius, Fahrenheit, and Kelvin with body temperature and cooking reference charts.",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/temperature-converter",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Temperature Converter", "item": "https://www.utilitymania.com/tools/temperature-converter" },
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

export default function TemperatureConverterPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-600 text-xs font-bold uppercase tracking-widest">
            Unit Conversion
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            Temperature <span className="text-cyan-600">Converter</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Convert Celsius to Fahrenheit, Fahrenheit to Celsius, and Kelvin instantly, with body temperature and cooking reference charts.
          </p>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Switching between temperature scales comes up constantly, whether you are reading a weather report, checking a fever, or following a recipe from another country. This temperature converter takes any value in Celsius, Fahrenheit, or Kelvin and instantly shows the equivalent in all three scales at once. It is built for travelers, students learning the conversion formulas, parents checking a child's temperature, and home cooks working from international recipes. Below the converter, a body temperature reference chart shows where a reading falls between hypothermia, normal range, low-grade fever, fever, and the danger zone, and a cooking temperature chart lists common oven and food-safety temperatures in both Fahrenheit and Celsius. Because the three scales are used differently around the world, with Fahrenheit common in the United States and Celsius standard almost everywhere else, having an instant converter on hand avoids constant manual recalculation. There is no submit button required: change any input and every scale updates immediately, and you can copy the full conversion to your clipboard with one click.
          </p>
        </div>

        <TemperatureClient />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Use This Calculator</h2>
            <div className="space-y-3">
              {[
                { step: "1. Enter your temperature value", detail: "Type any number, including decimals and negative values." },
                { step: "2. Select the unit you are converting from", detail: "Choose Celsius, Fahrenheit, or Kelvin." },
                { step: "3. Read all three converted scales", detail: "Results for Celsius, Fahrenheit, and Kelvin appear at the same time." },
                { step: "4. Check the reference charts", detail: "Compare your result against body temperature or cooking temperature benchmarks." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-cyan-400 self-stretch" />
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
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { title: "Celsius to Fahrenheit", formula: "(C × 9/5) + 32", desc: "37°C × 9/5 + 32 = 98.6°F" },
                { title: "Fahrenheit to Celsius", formula: "(F − 32) × 5/9", desc: "(98.6°F − 32) × 5/9 = 37°C" },
                { title: "Celsius to Kelvin", formula: "C + 273.15", desc: "37°C + 273.15 = 310.15K" },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-slate-100 rounded-2xl p-6">
                  <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                  <code className="block text-cyan-600 font-mono text-sm mb-3 bg-cyan-50 px-3 py-1.5 rounded-lg">{item.formula}</code>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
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
              <Link href="/tools/bmi-calculator" className="bg-white border border-slate-100 hover:border-pink-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-pink-600 text-sm mb-1">BMI Calculator</p>
                <p className="text-slate-400 text-xs">Calculate body mass index and healthy weight range</p>
              </Link>
              <Link href="/tools/square-footage-calculator" className="bg-white border border-slate-100 hover:border-amber-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-amber-600 text-sm mb-1">Square Footage Calculator</p>
                <p className="text-slate-400 text-xs">Calculate area for any room shape</p>
              </Link>
              <Link href="/tools/decimal-to-fraction-calculator" className="bg-white border border-slate-100 hover:border-yellow-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-yellow-600 text-sm mb-1">Decimal to Fraction</p>
                <p className="text-slate-400 text-xs">Convert decimals to simplified fractions</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
