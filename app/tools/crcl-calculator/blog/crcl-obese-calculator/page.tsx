import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Calendar, User, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "CrCl in Obese Patients: Using Adjusted Body Weight Correctly",
  description: "Don't overestimate kidney function. Learn how to use the CrCl obese calculator logic and why Adjusted Body Weight (AjBW) is the clinical standard.",
  keywords: "CrCl obese calculator, corrected creatinine clearance calculator, crcl adjusted body weight, ideal body weight vs actual body weight",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/crcl-calculator/blog/crcl-obese-calculator",
  },
};

export default function ObeseCrClBlog() {
  return (
    <article className="min-h-screen bg-white pb-20 theme-clinical">
      {/* Blog Header/Hero */}
      <div className="bg-slate-50 border-b py-12 md:py-20 mb-12">
        <div className="container mx-auto max-w-3xl px-4">
          <Link href="/tools/crcl-calculator">
            <Button variant="ghost" size="sm" className="mb-8 gap-2 text-muted-foreground hover:text-[#0056b3] font-medium">
              <ChevronLeft className="h-4 w-4" /> Back to Calculator
            </Button>
          </Link>
          
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0056b3]/10 text-[#0056b3] text-xs font-medium uppercase tracking-wider">
              Clinical Guide
            </div>
            <h1 
              className="text-4xl md:text-5xl font-medium text-[#1a1a1a] tracking-tight"
              style={{ lineHeight: '1.3' }}
            >
              Calculating CrCl in Obese Patients: Solving the "Weight Problem"
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 pt-4 font-medium">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" /> UtilityMania Team
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" /> April 2026
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> 6 min read
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4">
        <div className="prose prose-slate prose-lg max-w-none">
          <p className="lead text-xl text-gray-600 mb-8" style={{ lineHeight: '1.8' }}>
            In the world of renal pharmacology, one size does not fit all. For patients with a high Body Mass Index (BMI), using a standard creatinine clearance calculator with actual body weight can lead to a dangerous overestimation of kidney function.
          </p>

          <p style={{ lineHeight: '1.8' }}>
            This "Obesity Trap" can result in drug overdoses for medications cleared by the kidneys. This guide explains when and why you must use a corrected creatinine clearance calculator approach using Ideal (IBW) or Adjusted (AjBW) body weight.
          </p>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>The Problem with "Actual Body Weight"</h2>
          <p style={{ lineHeight: '1.8' }}>
            The Cockcroft-Gault equation was originally validated in a population of non-obese men. Because adipose tissue (fat) does not produce creatinine at the same rate as muscle tissue, using a patient’s total actual weight in the formula "tricks" the math into thinking the kidneys are much stronger than they actually are.
          </p>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>When to Switch? The 120% Rule</h2>
          <p style={{ lineHeight: '1.8' }}>
            Clinicians generally follow the "120% Rule" to decide which weight to plug into the estimated creatinine clearance calculator:
          </p>
          <ul className="space-y-4" style={{ lineHeight: '1.8' }}>
            <li><span className="font-medium text-gray-900 border-b border-[#0056b3]/20">Underweight (BMI &lt; 18.5):</span> Use Actual Body Weight (ABW).</li>
            <li><span className="font-medium text-gray-900 border-b border-[#0056b3]/20">Normal Weight:</span> Use Ideal Body Weight (IBW).</li>
            <li><span className="font-medium text-gray-900 border-b border-[#0056b3]/20">Obese (ABW &gt; 120% of IBW):</span> You must use Adjusted Body Weight (AjBW).</li>
          </ul>

          <div className="bg-slate-50 border-l-4 border-[#0056b3] p-8 my-10 rounded-r-xl shadow-sm">
            <h3 className="mt-0 text-xl font-medium mb-4">The Adjusted Body Weight (AjBW) Formula</h3>
            <p className="mb-6">To find the correct weight for an obese patient, use this calculation:</p>
            <div className="bg-white p-6 rounded border text-center font-mono text-lg md:text-xl overflow-x-auto text-[#0056b3]">
              AjBW = IBW + 0.4 × (Actual Weight - IBW)
            </div>
            <p className="text-sm text-gray-500 mt-6 leading-relaxed">
              The 0.4 (or 40%) factor accounts for the small amount of extra kidney filtration capacity that comes with increased body size, without overcounting the fat mass.
            </p>
          </div>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>How our Corrected Creatinine Clearance Calculator Helps</h2>
          <p style={{ lineHeight: '1.8' }}>
            Manually switching between IBW, ABW, and AjBW is prone to human error. Our tool at UtilityMania is built with "Smart Weight Logic":
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
            <div className="p-6 border rounded-xl bg-white shadow-sm">
              <h4 className="font-medium mb-2">Auto-Detection</h4>
              <p className="text-sm text-gray-500 font-medium">If your height and weight inputs result in a BMI &gt; 30, the tool alerts you instantly.</p>
            </div>
            <div className="p-6 border rounded-xl bg-white shadow-sm">
              <h4 className="font-medium mb-2">Manual Override</h4>
              <p className="text-sm text-gray-500 font-medium">You can toggle between Ideal and Adjusted weight to see how calculations fluctuate.</p>
            </div>
            <div className="p-6 border rounded-xl bg-white shadow-sm">
              <h4 className="font-medium mb-2">Safety First</h4>
              <p className="text-sm text-gray-500 font-medium">We highlight exactly which weight was used in the final clinical reasoning.</p>
            </div>
          </div>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>Clinical Impact: Why It Matters for High-Risk Drugs</h2>
          <p style={{ lineHeight: '1.8' }}>
            Using a corrected creatinine clearance calculator is critical for drugs with a narrow therapeutic index, including:
          </p>
          <ul style={{ lineHeight: '1.8' }}>
            <li><span className="font-medium">Vancomycin & Gentamicin:</span> High-potency antibiotics.</li>
            <li><span className="font-medium">Enoxaparin:</span> Standard blood thinners.</li>
            <li><span className="font-medium">DOACs:</span> Direct Oral Anticoagulants like Apixaban or Rivaroxaban.</li>
          </ul>
          <p style={{ lineHeight: '1.8' }}>
            For these medications, a 20% error in CrCl calculation can be the difference between a therapeutic dose and toxic accumulation.
          </p>

          <div className="bg-[#0056b3] text-white p-8 rounded-2xl shadow-xl my-16 text-center">
            <h3 className="text-white text-2xl font-medium mb-4">Stop guessing with manual math.</h3>
            <p className="text-white/80 mb-6 font-medium italic">Use our Obesity-Aware CrCl Tool now for precision safety.</p>
            <Link href="/tools/crcl-calculator">
              <Button size="lg" variant="secondary" className="font-medium">
                Launch CrCl Tool
              </Button>
            </Link>
          </div>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>FAQ: Obese CrCl Calculation</h2>
          <div className="space-y-10 mt-8">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <p className="font-medium text-gray-900 mb-2">Q: Why don't we just use eGFR for obese patients?</p>
              <p className="text-gray-600">A: While eGFR is great for chronic disease staging, most FDA-approved drug labeling is still based on the Cockcroft-Gault creatinine clearance calculator results. For dosing, CrCl remains the gold standard.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <p className="font-medium text-gray-900 mb-2">Q: Does height matter in a CrCl calculator?</p>
              <p className="text-gray-600">A: Yes! Height is used to calculate Ideal Body Weight. Without height, you cannot determine if a patient is technically "obese" relative to their frame.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <p className="font-medium text-gray-900 mb-2">Q: What if the patient is a bodybuilder?</p>
              <p className="text-gray-600">A: Muscle mass increases serum creatinine. In highly muscular patients, even a corrected creatinine clearance calculator might underestimate kidney function. In these rare cases, a 24-hour urine creatinine clearance calculator test is the most accurate path.</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
