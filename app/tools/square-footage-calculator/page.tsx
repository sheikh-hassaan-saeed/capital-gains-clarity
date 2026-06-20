import type { Metadata } from "next";
import Link from "next/link";
import SquareFootageClient from "./SquareFootageClient";

export const metadata: Metadata = {
  title: "Square Footage Calculator – Free Online Area Calculator | Utilitymania",
  description: "Free square footage calculator for irregular rooms. Supports rectangles, triangles, circles, and L-shapes, with results in sq ft, sq meters, sq yards, and acres.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/square-footage-calculator",
  },
  openGraph: {
    title: "Square Footage Calculator for Irregular Rooms | Utilitymania",
    description: "Calculate square footage for rectangles, triangles, circles, and L-shaped rooms with instant unit conversions.",
    url: "https://www.utilitymania.com/tools/square-footage-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Square Footage Calculator for Irregular Rooms | Utilitymania",
    description: "Calculate square footage for rectangles, triangles, circles, and L-shaped rooms with instant unit conversions.",
  },
};

const faqs = [
  {
    q: "How do I calculate square footage for an irregular room?",
    a: "Break the room into smaller rectangles, calculate the area of each one, then add the areas together. The custom polygon mode in this calculator does this automatically when you enter each segment's length and width.",
  },
  {
    q: "How do I calculate square footage for an L-shaped room?",
    a: "Split the L-shape into two rectangles, the main section and the extension. Multiply length by width for each rectangle, then add the two results together. For example, a 12x10 main section and a 6x5 extension gives 120 + 30 = 150 square feet.",
  },
  {
    q: "How many square feet are in an acre?",
    a: "One acre equals 43,560 square feet. This calculator converts your entered area into acres automatically alongside square meters and square yards.",
  },
  {
    q: "How do I convert square feet to square meters?",
    a: "Multiply square feet by 0.092903 to get square meters. For example, 150 square feet equals approximately 13.94 square meters.",
  },
  {
    q: "What is the formula for a circular area in square feet?",
    a: "Area equals pi multiplied by the radius squared (π × r²). A circle with a 6 foot radius has an area of about 113.1 square feet.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Square Footage Calculator",
    "description": "Calculate square footage for rectangles, triangles, circles, L-shapes, and custom irregular rooms with unit conversions.",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/square-footage-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "Square Footage Calculator", "item": "https://www.utilitymania.com/tools/square-footage-calculator" },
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

export default function SquareFootageCalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-600 text-xs font-bold uppercase tracking-widest">
            Home & Construction
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            Square Footage Calculator <span className="text-amber-600">for Irregular Rooms</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Calculate area for rectangles, triangles, circles, and L-shaped rooms, with results in square feet, meters, yards, and acres.
          </p>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Measuring a room for flooring, paint, or real estate listings starts with knowing the exact area, but most rooms are not perfect rectangles. This square footage calculator handles rectangles, triangles, circles, and L-shaped rooms, then converts the result into square meters, square yards, and acres automatically. It is built for homeowners planning renovations, contractors estimating materials, real estate agents listing square footage, and students working through geometry problems. For irregular spaces like L-shaped living rooms or multi-room layouts, the custom polygon mode lets you break the area into rectangle segments and add them together, with a visual diagram showing how the shape is constructed. Getting this number right also matters when ordering flooring, paint, or carpet, since underestimating leads to mid-project shortages and overestimating wastes money on unused material. Every input updates the result instantly, so you can experiment with dimensions without resetting the form. Once you have a final number, copy it directly to your clipboard for quotes, listings, or purchase orders.
          </p>
        </div>

        <SquareFootageClient />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Use This Calculator</h2>
            <div className="space-y-3">
              {[
                { step: "1. Choose your room shape", detail: "Select Rectangle, Triangle, Circle, L-Shape, or Custom Polygon." },
                { step: "2. Enter the dimensions", detail: "Use feet for all measurements. L-shapes and custom rooms use multiple rectangle segments." },
                { step: "3. Review the diagram", detail: "L-shaped rooms show a visual diagram so you can confirm the layout matches your space." },
                { step: "4. Copy your result", detail: "Use the copy button to paste the square footage into a quote, listing, or order form." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-amber-400 self-stretch" />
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
              {[
                { title: "Rectangle", formula: "Length × Width", desc: "A 12 ft × 10 ft room equals 120 square feet." },
                { title: "Triangle", formula: "0.5 × Base × Height", desc: "A 12 ft base with 8 ft height equals 48 square feet." },
                { title: "Circle", formula: "π × Radius²", desc: "A 6 ft radius circle equals about 113.1 square feet." },
                { title: "L-Shape", formula: "(L1 × W1) + (L2 × W2)", desc: "A 12x10 section plus a 6x5 extension equals 150 square feet." },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-slate-100 rounded-2xl p-6">
                  <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                  <code className="block text-amber-600 font-mono text-sm mb-3 bg-amber-50 px-3 py-1.5 rounded-lg">{item.formula}</code>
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
              <Link href="/tools/decimal-to-fraction-calculator" className="bg-white border border-slate-100 hover:border-yellow-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-yellow-600 text-sm mb-1">Decimal to Fraction</p>
                <p className="text-slate-400 text-xs">Convert measurements between decimal and fraction form</p>
              </Link>
              <Link href="/tools/percentage-increase-calculator" className="bg-white border border-slate-100 hover:border-fuchsia-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-fuchsia-600 text-sm mb-1">Percentage Increase</p>
                <p className="text-slate-400 text-xs">Calculate percentage change between two values</p>
              </Link>
              <Link href="/tools/temperature-converter" className="bg-white border border-slate-100 hover:border-cyan-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-cyan-600 text-sm mb-1">Temperature Converter</p>
                <p className="text-slate-400 text-xs">Convert between Celsius, Fahrenheit, and Kelvin</p>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
