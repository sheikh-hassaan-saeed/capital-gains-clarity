"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import { AgeCalculator } from "@/components/age-calculator/AgeCalculator";

const ProgressBar = () => {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.pageYOffset / totalHeight) * 100;
      setScroll(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-transparent">
      <div
        className="h-full bg-primary transition-all duration-150 ease-out"
        style={{ width: `${scroll}%` }}
      />
    </div>
  );
};

const SimplifiedCalculator = () => (
  <div className="my-8 px-4 md:px-10 py-6 glass rounded-[2.5rem] border-primary/20 bg-primary/5 shadow-2xl animate-float w-full text-left">
    <div className="flex items-center gap-3 mb-8 text-left">
      <h3 className="text-xl md:text-2xl font-semibold text-foreground">Quick Assessment Tool</h3>
    </div>
    <div className="-mx-2 md:mx-0">
      <AgeCalculator />
    </div>
    <p className="mt-8 text-center text-[10px] md:text-xs text-muted-foreground italic leading-relaxed max-w-sm mx-auto">
      This professional tool provides the clinical precision required for standardized medical and educational reports.
    </p>
  </div>
);

const BlogPost_ManualCalculation = () => {
  const toolBase = "/tools/chronological-age-calculator";

  return (
    <main className="min-h-screen pb-20 text-left">
      <ProgressBar />

      {/* Article Header */}
      <div className="container max-w-4xl pt-16 md:pt-24 pb-12">
        <Link
          href={`${toolBase}/blog`}
          className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Blogs
        </Link>

        <h1 className="text-2xl md:text-4xl lg:text-5xl font-medium mb-8 text-foreground font-sans flex flex-col items-start gap-2">
          <span className="leading-tight text-primary">How to Calculate</span>
          <span className="leading-tight">Chronological Age for Standardized Testing</span>
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-muted-foreground mb-12">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" /> 6 min read
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Clinical Assessment
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Standardized Testing
          </div>
        </div>

        {/* Quick Summary Box */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {[
            { title: "Why Precision Matters", desc: "Even a 1-day error can shift a child into the wrong percentile." },
            { title: "The Borrowing Method", desc: "Professional 'Right-to-Left' subtraction for clinical accuracy." },
            { title: "Digital vs. Manual", desc: "Digital tools eliminate the 'human factor' errors in reports." },
          ].map((item, i) => (
            <div key={i} className="glass rounded-3xl p-6 border-border/40 hover:border-primary/30 transition-all">
              <CheckCircle2 className="h-5 w-5 text-primary mb-3" />
              <h4 className="font-bold text-sm mb-2 uppercase tracking-tight text-foreground">{item.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Article Content */}
        <div className="prose prose-slate max-w-none 
          prose-p:text-lg prose-p:leading-[1.6] prose-p:text-slate-600 prose-p:mb-8
          prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:font-medium prose-h2:mt-16 prose-h2:mb-6 prose-h2:text-slate-900
          prose-h3:text-xl prose-h3:font-medium prose-h3:mt-10 prose-h3:mb-4 prose-h3:text-slate-900
          prose-li:text-lg prose-li:text-slate-600 prose-li:mb-2
          prose-strong:text-slate-900 prose-strong:font-medium text-left">

          <p>
            In clinical and educational settings, precision isn't just a goal—it’s a requirement. Whether you are conducting an SLP assessment, a psychological evaluation, or a standardized test, the very first step is determining the exact chronological age.
          </p>
          <p>
            While it seems simple, manual errors in age calculation are the leading cause of incorrect scoring in standardized assessments. In this guide, we break down the chronological age formula, the professional "borrowing" method, and how to ensure your results are 100% accurate for clinical records.
          </p>

          <h2 className="text-xl md:text-2xl font-medium mt-16 mb-6 text-slate-900">What is Chronological Age in Clinical Testing?</h2>
          <p>
            Chronological age is the precise measurement of time elapsed from a person's birth to the date of testing. In fields like Speech-Language Pathology (SLP) and Occupational Therapy (OT), this age determines which "normative data" a child is compared against. Even a one-day error can shift a child into the wrong percentile, potentially affecting their access to services.
          </p>

          <SimplifiedCalculator />

          <h2 className="text-xl md:text-2xl font-medium mt-16 mb-6 text-slate-900">The Step-by-Step Chronological Age Formula (The Borrowing Method)</h2>
          <p>
            When calculating age manually for a <strong>test age calculator</strong> report, professionals use the "Right-to-Left" subtraction method.
          </p>
          <ul className="space-y-4 my-8">
            <li><strong>Write the Dates:</strong> Place the Test Date on top and the Birth Date below it.</li>
            <li><strong>Order:</strong> Format them as Year | Month | Day.</li>
            <li><strong>Subtract Days:</strong> If the Test Day is smaller than the Birth Day, borrow 30 days from the Month column.</li>
            <li><strong>Subtract Months:</strong> If the Test Month is smaller than the Birth Month, borrow 12 months from the Year column.</li>
            <li><strong>Subtract Years:</strong> Complete the final subtraction.</li>
          </ul>

          <h3 className="text-lg md:text-xl font-medium mt-10 mb-4 text-slate-900">The "Borrowing" Example</h3>
          <div className="bg-muted/40 border border-border/20 rounded-3xl p-8 my-8 space-y-4 font-mono text-sm overflow-x-auto text-left">
            <p className="text-primary font-bold mb-4">Case Study Breakdown:</p>
            <p className="text-foreground">Test Date: 2026-04-18</p>
            <p className="text-foreground">Birth Date: 2015-06-25</p>
            <div className="h-px bg-border/20 my-4" />
            <p><strong>Calculation:</strong> Since 18 is less than 25, we borrow 30 days from April. The day becomes 48 (48 - 25 = 23). The month of April becomes 3. </p>
            <p>Since 3 is less than 6, we borrow 12 months from the year. The month becomes 15 (15 - 6 = 9). The year 2026 becomes 2025 (2025 - 2015 = 10).</p>
            <p className="text-xl mt-6 font-bold text-foreground">Result: 10 Years, 9 Months, 23 Days.</p>
          </div>

          <h2 className="text-xl md:text-2xl font-medium mb-6 text-foreground">Using Gestational Age Correction for Premature Babies</h2>
          <p>
            For infants born before 37 weeks of gestation, a corrected chronological age must be used for developmental testing. This ensures that a child’s progress is measured against their expected due date rather than their early birth date.
          </p>
          <div className="my-12 p-12 rounded-[3.5rem] bg-gradient-to-br from-purple-600 to-indigo-700 text-white shadow-2xl shadow-purple-200/50 text-center relative overflow-hidden group border-4 border-white">
            <div className="relative z-10">
              <h3 className="text-white text-xl font-medium mb-4 uppercase tracking-widest">Age Equation</h3>
              <div className="text-2xl md:text-3xl font-medium mb-0 leading-tight italic">
                Corrected Age = <br className="md:hidden" /> Chronological Age - <br className="md:hidden" /> Weeks of Prematurity
              </div>
            </div>
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700" />
          </div>
          <p>
            Using a <strong>chronological age calculator for premature babies</strong> is the best way to avoid manual errors in this two-step subtraction process.
          </p>

          <h2 className="text-xl md:text-2xl font-medium mt-16 mb-8 text-foreground">Why Use an Online Chronological Age Calculator?</h2>
          <p>
            Manual math is prone to "human factor" errors, especially during a busy clinic day. A dedicated online age calculator like the one at Utilitymania offers several advantages:
          </p>
          <ul className="space-y-4 my-8">
            <li><strong>Leap Year Accuracy:</strong> Automatically accounts for February 29th variations.</li>
            <li><strong>Standardized Rounding:</strong> Follows the specific rounding rules used in standardized testing.</li>
            <li><strong>Speed:</strong> Reduces a 2-minute manual calculation to a 2-second digital one.</li>
            <li><strong>Total Breakdown:</strong> Provides age in total days and weeks, which is often required for specific research papers.</li>
          </ul>

          <h2 className="text-xl md:text-2xl font-medium text-foreground">Frequently Asked Questions (FAQ)</h2>
          <div className="space-y-6 my-12 text-left">
            {[
              { q: "How do you round months in an SLP age calculator?", a: "Most standardized tests (like the GFTA-3) require you to round up to the next month if the days are 15 or greater. Always check your specific test manual for rounding rules." },
              { q: "Is there a difference between age calculator by date and by year?", a: "Yes. An age calculator by year only gives a rough estimate. For clinical testing, you must use an age calculator by date to ensure the months and days are exact." },
              { q: "Can I use this for insurance and legal forms?", a: "Absolutely. This tool provides the chronological age required for HIPAA-compliant medical records and insurance eligibility." },
            ].map((item, i) => (
              <div key={i} className="glass rounded-[2rem] p-8">
                <h4 className="flex items-start gap-3 font-bold text-foreground mb-4">
                  <HelpIcon className="h-5 w-5 text-primary shrink-0 mt-0.5 hidden md:block" />
                  {item.q}
                </h4>
                <p className="md:pl-8 text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-24 pt-16 border-t border-border/20">
            <h3 className="text-lg md:text-xl font-medium mb-6 text-foreground">Continue Reading</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href={`${toolBase}/blog/corrected-age-for-premature-babies`} className="group glass p-8 rounded-3xl hover:border-primary/40 transition-all no-underline">
                <h4 className="font-bold text-slate-900 group-hover:text-primary transition-colors no-underline">Corrected Age for Premature Babies &rarr;</h4>
                <p className="text-sm text-slate-500 mt-2 no-underline">Learn how to calculate adjusted age for clinical assessments.</p>
              </Link>
              <Link href={`${toolBase}/blog/biological-vs-chronological-age`} className="group glass p-8 rounded-3xl hover:border-primary/40 transition-all no-underline">
                <h4 className="font-bold text-slate-900 group-hover:text-primary transition-colors no-underline">Biological vs Chronological Age &rarr;</h4>
                <p className="text-sm text-slate-500 mt-2 no-underline">Understanding the difference between time and health.</p>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
};

const HelpIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <circle cx="12" cy="12" r="10" strokeWidth="2" />
    <path strokeLinecap="round" strokeWidth="2" d="M12 16h.01M12 8c.5-1 2-1 2 1s-1.5 2-2 2" />
  </svg>
);

export default BlogPost_ManualCalculation;
