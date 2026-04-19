"use client";

import { useMemo, useState } from "react";
import { Calculator, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const QUICK_REFERENCE = [
  { f: "1/2", p: "50%" },
  { f: "1/3", p: "33.33%" },
  { f: "2/3", p: "66.67%" },
  { f: "1/4", p: "25%" },
  { f: "3/4", p: "75%" },
  { f: "1/5", p: "20%" },
  { f: "2/5", p: "40%" },
  { f: "3/5", p: "60%" },
  { f: "1/8", p: "12.50%" },
  { f: "5/8", p: "62.50%" },
  { f: "1/10", p: "10%" },
  { f: "7/10", p: "70%" },
];

export default function FractionToPercentTool() {
  const [numerator, setNumerator] = useState("3");
  const [denominator, setDenominator] = useState("4");

  const { decimal, percent, isValid, errorMsg } = useMemo(() => {
    const n = parseFloat(numerator);
    const d = parseFloat(denominator);
    if (numerator === "" || denominator === "")
      return { decimal: null, percent: null, isValid: false, errorMsg: "" };
    if (Number.isNaN(n) || Number.isNaN(d))
      return { decimal: null, percent: null, isValid: false, errorMsg: "Please enter valid numbers." };
    if (d === 0)
      return { decimal: null, percent: null, isValid: false, errorMsg: "Denominator cannot be zero." };
    const dec = n / d;
    return { decimal: dec, percent: dec * 100, isValid: true, errorMsg: "" };
  }, [numerator, denominator]);

  const fmt = (v: number, p = 4) => {
    if (!Number.isFinite(v)) return "—";
    return Number(v.toFixed(p)).toString();
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0b0e1a] py-16 text-center text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_70%_60%_at_20%_50%,#6c63ff_0%,transparent_65%),radial-gradient(ellipse_50%_70%_at_80%_30%,#38b6ff_0%,transparent_60%)]" />
        <div className="relative z-10 container mx-auto px-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(108,99,255,0.35)] bg-[rgba(108,99,255,0.15)] px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-[#a89fff]">
            <Sparkles size={12} />
            Updated for 2026
          </div>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl text-white">
            Fraction to <span className="bg-gradient-to-r from-[#6c63ff] to-[#38b6ff] bg-clip-text text-transparent">Percentage</span><br />Calculator 2026
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/60 leading-relaxed">
            Convert any fraction to a percentage instantly. This tool provides decimal equivalents
            and step-by-step math for students, teachers, and professionals.
          </p>
        </div>
      </section>

      <div className="container mx-auto max-w-3xl px-4 pb-20 space-y-8">
        {/* Calculator Card */}
        <section className="rounded-3xl bg-white p-8 shadow-elegant border border-slate-100">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1a1a2e] mb-6 text-left">
            <Calculator size={16} className="text-[#6c63ff]" />
            Enter your fraction
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr,40px,1fr] gap-4 items-end">
            <div className="space-y-2 text-left">
              <Label htmlFor="num" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Numerator</Label>
              <Input
                id="num"
                type="number"
                value={numerator}
                onChange={(e) => setNumerator(e.target.value)}
                className="h-14 text-center text-2xl font-bold bg-[#fafbff] border-2 focus:border-[#6c63ff] focus:ring-[#6c63ff]/10"
              />
            </div>
            <div className="hidden sm:flex h-14 items-center justify-center text-3xl text-muted-foreground font-light mb-1">÷</div>
            <div className="space-y-2 text-left">
              <Label htmlFor="den" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Denominator</Label>
              <Input
                id="den"
                type="number"
                value={denominator}
                onChange={(e) => setDenominator(e.target.value)}
                className="h-14 text-center text-2xl font-bold bg-[#fafbff] border-2 focus:border-[#6c63ff] focus:ring-[#6c63ff]/10"
              />
            </div>
          </div>

          {/* Result Area */}
          <div className="mt-8 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b0e1a] to-[#1a1a3e] p-8 text-center text-white">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_30%_50%,#6c63ff,transparent_70%),radial-gradient(ellipse_at_70%_50%,#38b6ff,transparent_70%)]" />
            <div className="relative z-10">
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-1">Result</div>
              {isValid && percent !== null ? (
                <div className="text-5xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-[#a89fff] to-[#38b6ff] bg-clip-text text-transparent">
                  {percent.toFixed(2)}%
                </div>
              ) : (
                <div className="text-lg font-semibold text-red-400">
                  {errorMsg || "Enter values to calculate"}
                </div>
              )}
            </div>
          </div>

          {/* Steps */}
          {isValid && decimal !== null && percent !== null && (
            <div className="mt-8 rounded-xl border border-[#eef0f8] bg-[#f7f8fc] p-6 text-left">
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4">Step-by-step</div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#6c63ff] to-[#38b6ff] text-[10px] font-bold text-white">1</div>
                  <span><code className="rounded-md border border-[#e8eaf2] bg-white px-2 py-0.5 font-bold text-[#6c63ff]">{numerator} ÷ {denominator} = {fmt(decimal)}</code></span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#6c63ff] to-[#38b6ff] text-[10px] font-bold text-white">2</div>
                  <span><code className="rounded-md border border-[#e8eaf2] bg-white px-2 py-0.5 font-bold text-[#6c63ff]">{fmt(decimal)} × 100 = {percent.toFixed(2)}%</code></span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Quick Reference */}
        <section className="rounded-3xl bg-white p-8 shadow-soft border border-slate-100 text-left">
          <div className="h-1 w-10 rounded-full bg-gradient-to-r from-[#6c63ff] to-[#38b6ff] mb-4" />
          <h2 className="text-2xl font-extrabold text-[#1a1a2e]">Quick Reference: Common Conversions</h2>
          <p className="mt-1 text-sm text-muted-foreground mb-6">The fractions you'll convert most often — click any to load it.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {QUICK_REFERENCE.map((item) => (
              <button
                key={item.f}
                onClick={() => {
                  const [n, d] = item.f.split("/");
                  setNumerator(n);
                  setDenominator(d);
                }}
                className="group relative flex flex-col items-start rounded-xl border border-[#eef0f8] bg-[#f7f8fc] p-3 text-left transition-all hover:-translate-y-1 hover:border-[#6c63ff] hover:shadow-lg"
              >
                <div className="font-bold text-[#1a1a2e] group-hover:text-[#6c63ff]">{item.f}</div>
                <div className="text-[10px] font-medium text-muted-foreground">{item.p}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Content Sections */}
        <div className="space-y-12 text-left">
          <section className="rounded-3xl bg-white p-8 shadow-soft border border-slate-100">
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-[#6c63ff] to-[#38b6ff] mb-4" />
            <h2 className="text-3xl font-extrabold text-[#1a1a2e] mb-4">How to Convert a Fraction to a Percent: A Step-by-Step Guide</h2>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-600 leading-relaxed mb-6">
                To convert a fraction to a percent, you essentially need to determine what part of 100 the fraction represents. The most direct fraction to percent formula involves a simple two-step mathematical process:
              </p>
              <ul className="space-y-4 text-slate-600 list-none p-0">
                <li className="flex gap-3">
                  <span className="font-bold text-[#1a1a2e] shrink-0">1.</span> 
                  <span><strong className="text-[#1a1a2e]">Divide the numerator by the denominator:</strong> This gives you the decimal equivalent of the fraction. For example, if you want to find the percent from a fraction like 3/4, you divide 3 by 4 to get 0.75.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#1a1a2e] shrink-0">2.</span> 
                  <span><strong className="text-[#1a1a2e]">Multiply by 100:</strong> Take your decimal result and multiply it by 100 (or simply move the decimal point two places to the right) to get the final percentage. In our example, 0.75 × 100 = 75%.</span>
                </li>
              </ul>
              <p className="mt-6 text-slate-600 italic">
                This method works for every type of calculation, whether you are trying to change a fraction to a percent for a school grade or a professional financial report.
              </p>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-soft border border-slate-100">
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-[#6c63ff] to-[#38b6ff] mb-4" />
            <h2 className="text-3xl font-extrabold text-[#1a1a2e] mb-4">How to Turn a Fraction into a Percent Without a Calculator</h2>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-600 leading-relaxed mb-6">
                While using a fraction into percent calculator is the fastest way to get an answer, understanding the manual conversion is vital for math literacy. If your denominator is a factor of 100 (like 2, 4, 5, 10, 20, 25, or 50), you can use the equivalent fraction method:
              </p>
              <ol className="space-y-4 text-slate-600 list-decimal list-inside">
                <li>Find a number you can multiply the denominator by to make it 100.</li>
                <li>Multiply both the top and bottom of the fraction by that same number.</li>
                <li>The new numerator is your percentage.</li>
              </ol>
              <p className="mt-6 text-slate-600">
                For instance, to write the fraction 2/5 as a percent, multiply both 2 and 5 by 20. This gives you 40/100, which is exactly 40%. This fraction to decimal to percent conversion is a fundamental skill that helps you visualize proportions in daily life.
              </p>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-soft border border-slate-100">
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-[#6c63ff] to-[#38b6ff] mb-4" />
            <h2 className="text-3xl font-extrabold text-[#1a1a2e] mb-4">Mastering the Fraction to Percent Formula</h2>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-600 leading-relaxed">
                Understanding the fraction to percent formula is essential for students and professionals alike. To convert a fraction to a percent, you are essentially performing a ratio conversion to a base of 100. By dividing the numerator by the denominator to find the decimal equivalent and then multiplying by 100, you can accurately change any fraction to a percent. This process is the gold standard for fraction decimal percent conversion, ensuring precision in everything from academic grading to financial interest calculations.
              </p>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-soft border border-slate-100">
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-[#6c63ff] to-[#38b6ff] mb-4" />
            <h2 className="text-3xl font-extrabold text-[#1a1a2e] mb-4">Why Use a Fraction to Percentage Converter?</h2>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-600 leading-relaxed">
                A dedicated fraction to percentage converter handles complex repeating decimals and improper fractions that are difficult to calculate mentally. Whether you need to turn a fraction into a percent for a statistical report or you are looking for a fraction decimal percent calculator for a chemistry lab, accuracy is key. Our tool provides the exact percentage of a fraction up to multiple decimal places, making it the most reliable resource for anyone needing to convert fraction to percentage quickly and efficiently.
              </p>
            </div>
          </section>

          {/* FAQs */}
          <section className="rounded-3xl bg-white p-8 shadow-soft border border-slate-100">
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-[#6c63ff] to-[#38b6ff] mb-4" />
            <h2 id="faqs" className="text-3xl font-extrabold text-[#1a1a2e] mb-6">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="q1" className="border-b-[#eef0f8]">
                <AccordionTrigger className="text-left font-bold text-[#1a1a2e] hover:text-[#6c63ff] py-4">How do I turn a fraction into a percent?</AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed pb-4">
                  Divide the top number (numerator) by the bottom number (denominator) and multiply the result by 100.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q2" className="border-b-[#eef0f8]">
                <AccordionTrigger className="text-left font-bold text-[#1a1a2e] hover:text-[#6c63ff] py-4">What is 1/3 as a percent?</AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed pb-4">
                  When you divide 1 by 3, you get a repeating decimal (0.333...). Multiplying by 100 gives you 33.33%.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q3" className="border-b-[#eef0f8]">
                <AccordionTrigger className="text-left font-bold text-[#1a1a2e] hover:text-[#6c63ff] py-4">How do you write a fraction as a percent if the denominator is larger than 100?</AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed pb-4">
                  The formula remains the same. Divide the numerator by the denominator; you will simply end up with a percentage smaller than 1% (e.g., 1/200 = 0.5%).
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q4" className="border-b-[#eef0f8]">
                <AccordionTrigger className="text-left font-bold text-[#1a1a2e] hover:text-[#6c63ff] py-4">Is there a difference between a fraction to percentage calculator and a converter?</AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed pb-4">
                  No, both tools perform the same mathematical function of translating a part-to-whole ratio into a hundred-base percentage.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q5" className="border-none">
                <AccordionTrigger className="text-left font-bold text-[#1a1a2e] hover:text-[#6c63ff] py-4">How do I convert a mixed fraction to a percent?</AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed pb-4">
                  First, convert the mixed number into an improper fraction (e.g., 1 1/2 becomes 3/2), then follow the standard division and multiplication steps to find the percentage (150%).
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>
        </div>
      </div>
    </div>
  );
}
