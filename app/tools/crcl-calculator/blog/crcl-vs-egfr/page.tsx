import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Info, HelpCircle, ArrowRightLeft, BookOpen, User, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const metadata: Metadata = {
  title: "CrCl vs. eGFR: Which Kidney Function Test is Best?",
  description: "Stop the confusion between CrCl and eGFR. Learn why pharmacists use the estimated creatinine clearance calculator for dosing while doctors use eGFR for staging.",
  keywords: "crcl vs egfr, estimated creatinine clearance calculator, difference between crcl and gfr, mdrd vs cockcroft gault",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/crcl-calculator/blog/crcl-vs-egfr",
  },
};

export default function CrClVsEgfrBlog() {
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
              CrCl vs. eGFR: Clearing the Confusion for Better Clinical Decisions
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 pt-4 font-medium">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" /> UtilityMania Team
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" /> April 2026
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> 7 min read
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4">
        <div className="prose prose-slate prose-lg max-w-none">
          <p className="lead text-xl text-gray-600 mb-8" style={{ lineHeight: '1.8' }}>
            In modern medicine, we have two primary ways to look at kidney function: Creatinine Clearance (CrCl) and Estimated Glomerular Filtration Rate (eGFR). While they both measure how well the kidneys filter waste, they are not interchangeable.
          </p>

          <p style={{ lineHeight: '1.8' }}>
            If you use an estimated creatinine clearance calculator when you should have used eGFR (or vice versa), you risk misstaging a patient's kidney disease or incorrectly dosing a critical medication. Here is the breakdown of which one to trust and when.
          </p>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>What is the Fundamental Difference?</h2>
          <p style={{ lineHeight: '1.8' }}>
            The core difference lies in the math and the purpose:
          </p>
          <ul className="space-y-4" style={{ lineHeight: '1.8' }}>
            <li><span className="font-medium text-gray-900">CrCl (Cockcroft-Gault):</span> This is an estimate of the actual volume of blood cleared of creatinine per unit of time. It is measured in <span className="text-[#0056b3] font-medium italic">mL/min</span>.</li>
            <li><span className="font-medium text-gray-900">eGFR (MDRD or CKD-EPI):</span> This is a normalized value, adjusted for the average human body surface area (1.73 m²). It is measured in <span className="text-[#0056b3] font-medium italic">mL/min/1.73m²</span>.</li>
          </ul>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>When to Use the CrCl Calculator</h2>
          <p style={{ lineHeight: '1.8' }}>
            The creatinine clearance calculator remains the gold standard for <span className="font-medium text-gray-900">Drug Dosing</span>. Most FDA-approved drug labels (like those for Xarelto, Eliquis, or Vancomycin) were studied and written based on the Cockcroft-Gault CrCl formula.
          </p>
          <p style={{ lineHeight: '1.8' }}>
            Even if a lab report provides an eGFR, pharmacists and doctors often recalculate the CrCl using our estimated creatinine clearance calculator to ensure the dose matches the clinical trials.
          </p>
          <div className="bg-blue-50 border-l-4 border-[#0056b3] p-6 my-8 rounded">
            <p className="font-medium text-[#0056b3] mb-2 uppercase text-xs tracking-widest">Use CrCl for:</p>
            <ul className="mb-0 space-y-2">
              <li className="text-gray-700">Determining the starting dose of antibiotics.</li>
              <li className="text-gray-700">Adjusting anticoagulants (blood thinners).</li>
              <li className="text-gray-700">Calculating chemotherapy doses.</li>
            </ul>
          </div>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>When to Use eGFR</h2>
          <p style={{ lineHeight: '1.8' }}>
            eGFR is the superior metric for <span className="font-medium text-gray-900">Staging Chronic Kidney Disease (CKD)</span>. Because it is normalized to body surface area, it allows doctors to compare a 200lb man and a 110lb woman on the same scale to see how healthy their kidney tissue actually is.
          </p>
          <div className="bg-slate-50 border-l-4 border-slate-300 p-6 my-8 rounded">
            <p className="font-medium text-slate-600 mb-2 uppercase text-xs tracking-widest">Use eGFR for:</p>
            <ul className="mb-0 space-y-2">
              <li className="text-gray-700">Diagnosing the stage of kidney disease (Stage 1 through 5).</li>
              <li className="text-gray-700">Long-term monitoring of kidney health in diabetic patients.</li>
              <li className="text-gray-700">Referring a patient to a nephrologist.</li>
            </ul>
          </div>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>The Danger of "The Gap"</h2>
          <p style={{ lineHeight: '1.8' }}>
            In very large or very small patients, the difference between CrCl and eGFR can be 30% or more.
          </p>
          <ul className="space-y-4" style={{ lineHeight: '1.8' }}>
            <li><span className="font-medium text-gray-900">Large Patients:</span> eGFR may underestimate their actual clearance.</li>
            <li><span className="font-medium text-gray-900">Small Patients:</span> eGFR may overestimate their actual clearance.</li>
          </ul>
          <p style={{ lineHeight: '1.8' }}>
            This is why our tool at UtilityMania provides a BSA (Body Surface Area) calculation alongside the CrCl. It helps clinicians see if the patient deviates significantly from the "standard" 1.73 m² human.
          </p>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>Summary Table: CrCl vs. eGFR</h2>
          <div className="border rounded-xl overflow-hidden bg-white shadow-sm my-10">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="font-medium text-gray-900">Feature</TableHead>
                  <TableHead className="font-medium text-gray-900">CrCl (Cockcroft-Gault)</TableHead>
                  <TableHead className="font-medium text-gray-900">eGFR (CKD-EPI / MDRD)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Primary Use</TableCell>
                  <TableCell>Medication Dosing</TableCell>
                  <TableCell>CKD Staging</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Units</TableCell>
                  <TableCell>mL/min</TableCell>
                  <TableCell>mL/min/1.73m²</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Normalized?</TableCell>
                  <TableCell>No</TableCell>
                  <TableCell>Yes (to BSA)</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Best Tool</TableCell>
                  <TableCell className="text-[#0056b3] font-medium underline">UtilityMania CrCl Calculator</TableCell>
                  <TableCell>Lab Report / eGFR Calc</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>

          <div className="bg-[#0056b3] text-white p-8 rounded-2xl shadow-xl my-16 text-center">
            <h3 className="text-white text-2xl font-medium mb-4">Need a dose calculation?</h3>
            <p className="text-white/80 mb-6 font-medium">Use our professional CrCl Calculator for accurate mL/min results.</p>
            <Link href="/tools/crcl-calculator">
              <Button size="lg" variant="secondary" className="font-medium">
                Calculate CrCl Now
              </Button>
            </Link>
          </div>

          <h2 className="text-[#0056b3] mt-12 mb-6 font-medium" style={{ lineHeight: '1.4' }}>FAQ: Choosing the Right Metric</h2>
          <div className="space-y-10 mt-8">
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <p className="font-medium text-gray-900 mb-2">Q: Can I use eGFR for drug dosing?</p>
              <p className="text-gray-600">A: Some modern guidelines are moving toward eGFR, but the Cockcroft-Gault creatinine clearance calculator remains the legal and clinical standard for most FDA-labeled medications. When in doubt, calculate both.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <p className="font-medium text-gray-900 mb-2">Q: Why does my lab report show eGFR but not CrCl?</p>
              <p className="text-gray-600">A: Labs use eGFR because it doesn't require the patient's weight, which the lab often doesn't know. To get the CrCl, you must use a tool like ours and input the weight manually.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <p className="font-medium text-gray-900 mb-2">Q: Does age affect both results?</p>
              <p className="text-gray-600">A: Yes. Both formulas account for the natural decline in kidney function that occurs as we age.</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
