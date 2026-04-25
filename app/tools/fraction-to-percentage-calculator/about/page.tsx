import { constructMetadata } from "@/lib/seo";
import { ArrowLeft, Calculator, GraduationCap, ShieldCheck } from "lucide-react";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "About Our Fraction to Percentage Tool",
  description: "Learn about the mission and accuracy standards of our high-precision math conversion utilities.",
  path: "/tools/fraction-to-percentage-calculator/about",
});

export default function About() {
  const toolBase = "/tools/fraction-to-percentage-calculator";

  return (
    <main className="min-h-screen pb-20 pt-16 md:pt-24 text-left font-sans">
      <div className="container max-w-4xl px-4">
        <Link 
          href={toolBase} 
          className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Calculator
        </Link>
        
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 mb-12 leading-[1.1]">
          Precision in Every <span className="text-emerald-600 italic">Decimal.</span>
        </h1>

        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed font-medium space-y-12">
          <section className="space-y-6">
            <p className="text-xl text-slate-900 font-semibold leading-relaxed">
              UtilityMania’s Fraction to Percentage Calculator was designed to bridge the gap between complex fractional math and instant, usable data for students and professionals.
            </p>
            <p>
              Mathematical accuracy is often taken for granted in the digital age, yet many generic calculators fail to account for repeating decimals or proper rounding conventions. Our tool was built with a "Zero-Error" philosophy, ensuring that whether you are working on a 5th-grade homework assignment or a professional architectural blueprint, the results you see are mathematically irrefutable.
            </p>
          </section>

          <div className="grid md:grid-cols-3 gap-8 my-16">
            <div className="p-8 rounded-[2.5rem] bg-emerald-50 border-2 border-emerald-100">
              <Calculator className="w-8 h-8 text-emerald-600 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">High Precision</h3>
              <p className="text-sm">Calculations up to 10 decimal places for professional scientific use.</p>
            </div>
            <div className="p-8 rounded-[2.5rem] bg-slate-50 border-2 border-slate-100">
              <GraduationCap className="w-8 h-8 text-slate-600 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Education First</h3>
              <p className="text-sm">We don't just give answers; we show the logic and steps behind the math.</p>
            </div>
            <div className="p-8 rounded-[2.5rem] bg-emerald-50 border-2 border-emerald-100">
              <ShieldCheck className="w-8 h-8 text-emerald-600 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Independent Lab</h3>
              <p className="text-sm">100% free, private, and independent from major textbook publishers.</p>
            </div>
          </div>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Our Mathematical Standards</h2>
            <p>
              To ensure the highest level of trust, our conversion engine utilizes the following standards:
            </p>
            <ul className="space-y-4">
              <li><strong>Recurring Decimal Identification:</strong> Our logic automatically detects and formats repeating decimals, providing a clear visual representation of infinite sequences.</li>
              <li><strong>Step-by-Step Transparency:</strong> We break down the "Divide and Multiply by 100" methodology, helping students understand the core concept of percentages as "parts per hundred."</li>
              <li><strong>Edge Case Handling:</strong> From improper fractions to complex denominators, our tool manages mathematical edge cases that often break simpler calculators.</li>
            </ul>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Radical Math Independence</h2>
            <p>
              In an era of subscription-gated educational tools, UtilityMania stands for the democratization of precision math. We are an independent laboratory dedicated to providing high-quality digital utilities without the need for logins, data tracking, or hidden fees. We believe that the tools of education should be as free as the knowledge they help build.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
