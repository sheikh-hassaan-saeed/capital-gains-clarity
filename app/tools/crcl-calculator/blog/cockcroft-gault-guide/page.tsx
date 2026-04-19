import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, BookOpen, Calculator, Calendar, User, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "How to Calculate Creatinine Clearance: Cockcroft-Gault Guide",
  description: "Learn the exact creatinine clearance formula used by clinicians. A deep dive into the Cockcroft-Gault equation, weight adjustments, and manual calculation steps.",
  keywords: "creatinine clearance formula, how to calculate creatinine clearance, cockcroft gault equation, renal function calculation",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/crcl-calculator/blog/cockcroft-gault-guide",
  },
};

export default function CockcroftGaultBlog() {
  return (
    <article className="min-h-screen bg-white pb-20">
      {/* Blog Header/Hero */}
      <div className="bg-slate-50 border-b py-12 md:py-20 mb-12">
        <div className="container mx-auto max-w-3xl px-4">
          <Link href="/tools/crcl-calculator">
            <Button variant="ghost" size="sm" className="mb-8 gap-2 text-muted-foreground hover:text-[#0056b3]">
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
              Mastering the Cockcroft-Gault Equation: The Gold Standard for CrCl Calculation
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 pt-4">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" /> UtilityMania Team
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" /> April 2026
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> 8 min read
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4">
        <div className="prose prose-slate prose-lg leading-[1.8] max-w-none">
          <p className="lead text-xl text-gray-600 leading-[1.8]">
            In clinical practice, precision in drug dosing is non-negotiable. For over 50 years, the Cockcroft-Gault equation has remained the primary method for estimating renal function to determine medication safety.
          </p>

          <p>
            Whether you are a pharmacy student or a practicing clinician, understanding how to calculate creatinine clearance manually is essential for verifying results from an estimated creatinine clearance calculator.
          </p>

          <h2 className="text-[#0056b3]">What is the Creatinine Clearance Formula?</h2>
          <p>
            The formula was developed in 1976 by Donald W. Cockcroft and Henry Gault. It estimates the rate at which the kidneys clear creatinine from the blood, providing a window into the Glomerular Filtration Rate (GFR).
          </p>

          <div className="bg-slate-50 border-l-4 border-[#0056b3] p-8 my-8 rounded-r-xl shadow-sm">
            <h3 className="mt-0 text-xl font-medium">The Standard Formula (for result in mL/min)</h3>
            <div className="space-y-6 pt-4">
              <div>
                <p className="font-medium mb-2">For Men:</p>
                <div className="bg-white p-4 rounded border text-center font-mono text-lg md:text-xl overflow-x-auto">
                  CrCl = [(140 - age) × weight in kg] / [72 × Serum Creatinine (mg/dL)]
                </div>
              </div>
              <div>
                <p className="font-medium mb-2">For Women:</p>
                <div className="bg-white p-4 rounded border text-center font-mono text-lg md:text-xl overflow-x-auto">
                  CrCl = [(140 - age) × weight in kg] / [72 × Serum Creatinine (mg/dL)] × 0.85
                </div>
              </div>
              <p className="text-sm text-gray-500 italic">
                Note: The 0.85 multiplier for women accounts for the generally lower muscle mass compared to men of the same weight.
              </p>
            </div>
          </div>

          <h2 className="text-[#0056b3]">When to Use Adjusted Body Weight (AjBW)</h2>
          <p>
            One of the most common errors in using a clearance creatinine calculator is using the wrong weight for obese patients. If a patient's BMI is over 30, using their actual weight will overestimate their kidney function, leading to potentially dangerous drug doses.
          </p>
          <p>
            In these cases, our corrected creatinine clearance calculator uses the Adjusted Body Weight:
          </p>
          <div className="bg-white p-6 rounded-xl border border-slate-200 text-center font-mono text-lg md:text-xl my-6">
            AjBW = IBW + 0.4 × (Actual Weight - IBW)
          </div>
          <p>
            Using this adjustment ensures that the "Calculated CrCl" reflects the patient's true metabolic capacity.
          </p>

          <h2 className="text-[#0056b3]">Understanding the Serum Creatinine (SCr) Variable</h2>
          <p>
            Serum Creatinine is a byproduct of muscle breakdown. This is why the calculator creatinine clearance results can be skewed by:
          </p>
          <ul>
            <li><span>High Muscle Mass:</span> Bodybuilders may show a "falsely" high SCr, making their kidneys look weaker than they are.</li>
            <li><span>Malnutrition/Elderly:</span> Patients with very low muscle mass may have a "falsely" low SCr, hiding significant kidney impairment.</li>
          </ul>

          <h2 className="text-[#0056b3]">Why UtilityMania’s CrCl Tool is Different</h2>
          <p>
            While many online tools are simple scripts, the UtilityMania CrCl Calculator is built for 2026 clinical standards. We include:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8">
            <div className="p-4 border rounded-xl bg-white shadow-sm">
              <h4 className="font-medium mb-1">Dual Units</h4>
              <p className="text-xs text-gray-500">Toggle between mg/dL and µmol/L seamlessly.</p>
            </div>
            <div className="p-4 border rounded-xl bg-white shadow-sm">
              <h4 className="font-medium mb-1">Auto-Weight</h4>
              <p className="text-xs text-gray-500">Automatically suggests IBW or AjBW based on BMI.</p>
            </div>
            <div className="p-4 border rounded-xl bg-white shadow-sm">
              <h4 className="font-medium mb-1">CKD Stages</h4>
              <p className="text-xs text-gray-500">Instant mapping to 5 stages of Chronic Kidney Disease.</p>
            </div>
          </div>

          <div className="bg-[#0056b3] text-white p-8 rounded-2xl shadow-xl my-16 text-center">
            <h3 className="text-white text-2xl font-medium mb-4">Ready to calculate?</h3>
            <p className="text-white/80 mb-6">Use our Clinical CrCl Calculator for instant, precision results.</p>
            <Link href="/tools/crcl-calculator">
              <Button size="lg" variant="secondary" className="font-medium">
                Launch CrCl Calculator
              </Button>
            </Link>
          </div>

          <h2 className="text-[#0056b3]">Frequently Asked Questions</h2>
          <div className="space-y-8 mt-6">
            <div>
              <h4 className="font-medium text-gray-900">Can I use this formula for pediatric patients?</h4>
              <p>No. The Cockcroft-Gault equation is validated only for adults. For children, you should seek a pediatric creatinine clearance calculator using the Schwartz formula. Coming soon to UtilityMania!</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900">What is the difference between CrCl and eGFR?</h4>
              <p>CrCl (via Cockcroft-Gault) is primarily used for drug dosing, while eGFR (via MDRD or CKD-EPI) is used for staging kidney disease.</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900">How do I calculate results from a 24-hour collection?</h4>
              <p>If you have laboratory results from a urine collection, use our 24 hour urine creatinine clearance calculator section to compare the estimated result with the measured result.</p>
            </div>
          </div>
        </div>
      </div>
    </article >
  );
}
