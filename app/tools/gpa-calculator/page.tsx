import type { Metadata } from "next";
import Link from "next/link";
import GPAClient from "./GPAClient";

export const metadata: Metadata = {
  title: "GPA Calculator – Free Online Grade Point Average Tool | Utilitymania",
  description: "Free GPA calculator with credit hours. Add courses with letter or percentage grades to get your 4.0 scale GPA and academic standing instantly.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/gpa-calculator",
  },
  openGraph: {
    title: "GPA Calculator With Credit Hours | Utilitymania",
    description: "Calculate your GPA on a 4.0 scale from letter or percentage grades, with academic standing and a GPA scale reference table.",
    url: "https://www.utilitymania.com/tools/gpa-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GPA Calculator With Credit Hours | Utilitymania",
    description: "Calculate your GPA on a 4.0 scale from letter or percentage grades, with academic standing and a GPA scale reference table.",
  },
};

const faqs = [
  {
    q: "How do I calculate my GPA?",
    a: "Multiply each course's grade point value by its credit hours, add those totals together, then divide by the total number of credit hours. This calculator does it automatically as you add courses.",
  },
  {
    q: "What is the difference between letter grades and percentage grades here?",
    a: "Letter grades map directly to standard GPA point values, such as A equals 4.0. Percentage grades are converted to the nearest equivalent letter grade band before being scored, using a common 90/80/70/60 grading scale.",
  },
  {
    q: "What does academic standing mean?",
    a: "Academic standing is a general label based on your overall GPA, ranging from Dean's List for a GPA of 3.5 or higher down to Academic Probation for a GPA below 1.0. Standards vary by school, so check with your institution for exact thresholds.",
  },
  {
    q: "Can I add or remove courses?",
    a: "Yes. Use the Add Course button to add a new row, and the trash icon next to any course to remove it. Your GPA recalculates instantly.",
  },
  {
    q: "Does this calculator use weighted or unweighted GPA?",
    a: "This calculator computes a standard unweighted GPA based on credit hours. It does not add extra points for honors or AP courses.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "GPA Calculator",
    "description": "Calculate GPA on a 4.0 scale from letter or percentage grades and credit hours, with academic standing.",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "url": "https://www.utilitymania.com/tools/gpa-calculator",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.utilitymania.com" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://www.utilitymania.com/tools" },
      { "@type": "ListItem", "position": 3, "name": "GPA Calculator", "item": "https://www.utilitymania.com/tools/gpa-calculator" },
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

export default function GPACalculatorPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-xs font-bold uppercase tracking-widest">
            Education
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
            GPA Calculator <span className="text-orange-600">With Credit Hours</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Add your courses, grades, and credit hours to get your GPA on a 4.0 scale along with your academic standing.
          </p>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">
            Calculating a semester or cumulative GPA by hand means weighting every grade by its credit hours and dividing carefully, which gets tedious with more than a few classes. This GPA calculator lets you add each course by name, enter a letter grade or percentage score, and set the credit hours, then instantly returns your GPA on a standard 4.0 scale. It is built for high school and college students checking their standing before finals, transfer students converting between grading systems, and parents helping track report cards. Courses can be added or removed at any time, and you can switch between letter grades and percentage grades depending on how your school reports scores. Alongside the GPA itself, the calculator shows a letter grade equivalent, an academic standing label such as Dean's List or Academic Warning, and a full GPA scale reference table for context. It also makes it easy to test hypothetical scenarios, such as seeing how a single low grade or an extra elective course would shift your overall average.
          </p>
        </div>

        <GPAClient />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">How to Use This Calculator</h2>
            <div className="space-y-3">
              {[
                { step: "1. Choose letter grades or percentages", detail: "Pick whichever format matches how your school reports grades." },
                { step: "2. Add each course", detail: "Enter the course name, grade, and credit hours for every class." },
                { step: "3. Add or remove rows as needed", detail: "Use Add Course for more classes, or the trash icon to remove one." },
                { step: "4. Read your GPA and standing", detail: "Your GPA, letter equivalent, and academic standing update instantly." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="w-1.5 shrink-0 rounded-full bg-orange-400 self-stretch" />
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
              <code className="block text-orange-600 font-mono text-sm mb-3 bg-orange-50 px-3 py-1.5 rounded-lg">
                GPA = Σ(Grade Points × Credit Hours) ÷ Σ(Credit Hours)
              </code>
              <p className="text-slate-500 text-xs leading-relaxed">
                Example: an A (4.0) in a 3-credit course, a B+ (3.3) in a 4-credit course, and an A- (3.7) in a 3-credit course gives (4.0×3 + 3.3×4 + 3.7×3) ÷ 10 = 36.3 ÷ 10 = 3.63 GPA.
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
              <Link href="/tools/days-between-dates" className="bg-white border border-slate-100 hover:border-teal-200 rounded-2xl p-5 transition-colors group">
                <p className="font-semibold text-slate-800 group-hover:text-teal-600 text-sm mb-1">Days Between Dates</p>
                <p className="text-slate-400 text-xs">Count total days and business days between two dates</p>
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
