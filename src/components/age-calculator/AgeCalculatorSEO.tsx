"use client";

import Link from "next/link";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Calculator, BookOpen, HelpCircle, Heart } from "lucide-react";

export const AgeCalculatorSEO = () => {
  const blogBase = "/tools/chronological-age-calculator/blog";

  return (
    <section className="mt-20 space-y-24 max-w-4xl mx-auto pb-20 text-left">
      {/* SECTION 1: THE CORE GUIDE */}
      <div className="glass rounded-[2.5rem] p-8 md:p-12">
        <div className="flex items-center gap-3 text-primary mb-6">
          <BookOpen className="h-6 w-6" />
          <h2 className="text-2xl md:text-3xl font-medium tracking-normal text-foreground">Understanding Your Exact Chronological Age</h2>
        </div>
        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
          <p>
            While many think of age simply in years, your <strong className="text-slate-900">chronological age</strong> is a precise measurement of time from birth to the present. On this page, we use high-precision Gregorian calendar algorithms to ensure your results are 100% accurate for legal and administrative use.
          </p>
          <p>
            Many users ask about <Link href={`${blogBase}/biological-vs-chronological-age`} className="text-primary hover:underline font-medium">chronological age vs biological age</Link>. While your chronological age is a fixed count of time, your biological age refers to how your body is aging internally. Our tool focuses on the former, providing the gold standard for records.
          </p>
        </div>
      </div>

      {/* SECTION 2: STEP-BY-STEP HOW-TO */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-xl md:text-2xl font-medium mb-4 text-foreground">How to Calculate Chronological Age Manually</h2>
          <p className="text-muted-foreground">Follow these steps to find your age using the traditional borrowing method.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { step: "01", title: "Note Dates", desc: "Note the Date of Birth (DOB) and the Target Date (usually today)." },
            { step: "02", title: "Subtract Days", desc: "Subtract the birth day from the target day." },
            { step: "03", title: "Subtract Months", desc: "Subtract the birth month from the target month." },
            { step: "04", title: "Subtract Years", desc: "Subtract the birth year from the target year." },
          ].map((item) => (
            <div key={item.step} className="glass rounded-3xl p-6 hover:border-primary/30 transition-all group">
              <div className="text-4xl font-medium text-primary/20 group-hover:text-primary/40 transition-colors mb-4">{item.step}</div>
              <h3 className="font-medium mb-2 text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="bg-primary/5 border border-primary/20 rounded-3xl p-6 text-center">
          <p className="text-sm text-neutral-600 leading-relaxed font-medium">
            <span className="font-medium text-primary uppercase tracking-[0.1em] text-xs mr-2">Pro Tip:</span> 
            If the target day is less than the birth day, you must 'borrow' days from the previous month. Read our full guide on <Link href={`${blogBase}/how-to-calculate-chronological-age-for-testing`} className="text-primary font-medium hover:underline italic">how to calculate your age manually</Link> for step-by-step examples!
          </p>
        </div>
      </div>

      {/* SECTION 3: PROFESSIONAL USE CASES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] uppercase tracking-widest font-medium mb-6">
            Clinical Precision
          </div>
          <h2 className="text-xl md:text-2xl font-medium mb-6 text-foreground">Why Accuracy Matters: From SLP to Pediatrics</h2>
        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
          <p>
            For professionals in fields like <strong className="text-slate-900">Speech-Language Pathology (SLP)</strong> or <strong className="text-slate-900">Pediatrics</strong>, precision is non-negotiable. Calculating the chronological age for premature babies requires a gestational age correction.
          </p>
          <div className="bg-slate-100 border border-slate-200 rounded-2xl p-6 my-8 font-mono text-sm text-slate-700 text-center font-medium shadow-inner">
            Corrected Age = Chronological Age - Weeks of Prematurity
          </div>
          <p>
            Our tool includes a built-in toggle for this, making it a reliable <strong className="text-slate-900">chronological age calculator for SLP</strong> and clinical assessments. Learn more about <Link href={`${blogBase}/corrected-age-for-premature-babies`} className="text-primary hover:underline font-medium">calculating corrected age for premature babies</Link>.
          </p>
        </div>
        </div>
        <div className="order-1 lg:order-2 glass rounded-[2.5rem] p-10 flex flex-col items-center justify-center aspect-square text-center">
          <Calculator className="h-16 w-16 text-primary mb-6 animate-float" />
          <div className="text-4xl font-medium mb-2 text-foreground">99.9%</div>
          <p className="text-[10px] uppercase tracking-[0.1em] font-medium text-primary/60">Algorithmic Confidence</p>
        </div>
      </div>

      {/* SECTION 4: FREQUENTLY ASKED QUESTIONS */}
      <div className="space-y-8">
        <div className="flex items-center gap-3 text-primary justify-center mb-8">
          <HelpCircle className="h-6 w-6" />
          <h2 className="text-xl md:text-2xl font-medium text-foreground">Frequently Asked Questions</h2>
        </div>
        
        <Accordion type="single" collapsible className="space-y-4">
          {[
            { 
              q: "How do you calculate chronological age?", 
              a: "It is calculated by subtracting your birth date from the current date (Year, Month, Day). Our tool automates this and includes a seconds lived tracker for real-time accuracy." 
            },
            { 
              q: "What is the difference between chronological and gestational age?", 
              a: "Chronological age is time since birth. Gestational age starts from the first day of the mother’s last period. If a baby is born early, doctors use corrected chronological age to track developmental milestones." 
            },
            { 
              q: "Can I calculate age between two specific dates in the past?", 
              a: "Yes! Simply change the 'Age at the Date of' field to any historical date to find out how old someone was at a specific moment in history." 
            },
            { 
              q: "Is this age calculator accurate for leap years?", 
              a: "Absolutely. Our algorithm accounts for leap years and varying month lengths (28, 30, and 31 days) to give you an exact result." 
            },
          ].map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="glass rounded-3xl border-none px-6">
              <AccordionTrigger className="text-left font-medium py-6 hover:no-underline hover:text-primary transition-colors text-foreground">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6 text-left">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* SECTION 5: FUN STATS FOOTER */}
      <div className="glass rounded-[2.5rem] p-8 md:p-12 overflow-hidden relative">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="bg-primary/10 p-4 rounded-3xl">
            <Heart className="h-10 w-10 text-primary animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2 text-foreground">Did you know?</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              By the time you reach 80 years of chronological age, your heart will have beaten over <strong>3 billion times</strong>. Use our <Link href={`${blogBase}/age-in-days-weeks-seconds`} className="text-primary hover:underline font-medium">total days and weeks breakdown</Link> to see your life journey in a whole new perspective.
            </p>
          </div>
        </div>
        {/* Background Decorative Blur */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 blur-[80px] rounded-full" />
      </div>

      {/* SECTION 6: RELATED CLINICAL TOOLS */}
      <div className="bg-primary/5 border border-primary/20 rounded-[2.5rem] p-10 text-center mt-20 max-w-4xl mx-auto mb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] uppercase tracking-widest font-medium mb-6">
          Authority Tool
        </div>
        <h3 className="text-2xl font-medium text-foreground mb-4">Precision Clinical Tools</h3>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto text-sm leading-relaxed">
          Need more than just age? Verification of renal function is critical for drug dosing and clinical safety. Use our professional-grade Cockcroft-Gault engine.
        </p>
        <Link href="/tools/crcl-calculator">
          <div className="inline-block bg-primary text-white px-10 py-4 rounded-full font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 cursor-pointer">
            Launch CrCl Calculator &rarr;
          </div>
        </Link>
      </div>
    </section>
  );
};
