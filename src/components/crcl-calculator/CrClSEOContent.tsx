import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from 'next/link';

export const CrClSEOContent = () => {
  return (
    <div className="mt-16 space-y-16 pb-20 border-t pt-16 theme-clinical">
      {/* Section 1: The How-To Pillar */}
      <section className="prose prose-slate leading-[1.8] max-w-none">
        <h2 className="text-3xl font-medium text-gray-900 mb-6" style={{ lineHeight: '1.5' }}>
          How to Calculate Creatinine Clearance (CrCl) Manually
        </h2>
        <p className="text-gray-600 border-l-4 border-[#0056b3] pl-4 italic bg-slate-50 py-4 font-medium">
          To understand the estimated creatinine clearance calculator results, you can use the Cockcroft-Gault equation. This is the gold standard used by clinicians globally.
        </p>
        
        <div className="my-8 bg-white border rounded-xl p-6 shadow-sm space-y-4 text-center">
          <div className="font-mono text-lg md:text-xl text-[#0056b3]">
            CrCl (Male) = [(140 - Age) × Weight (kg)] / [72 × Serum Creatinine (mg/dL)]
          </div>
          <div className="font-mono text-lg md:text-xl text-[#0056b3]">
            CrCl (Female) = CrCl (Male) × 0.85
          </div>
        </div>

        <div className="bg-blue-50 p-6 rounded-lg border border-blue-100 italic font-medium">
          <span className="text-[#0056b3]">Pro Tip:</span> For a corrected creatinine clearance calculator result in obese patients, clinicians often substitute Actual Body Weight with Adjusted Body Weight to prevent overestimation of kidney function.
        </div>
      </section>

      {/* Section 2: 24-Hour Urine vs Cockcroft-Gault */}
      <section className="prose prose-slate leading-[1.8] max-w-none">
        <h2 className="text-3xl font-medium text-gray-900 mb-6" style={{ lineHeight: '1.5' }}>
          24-Hour Urine Creatinine Clearance vs. Cockcroft-Gault
        </h2>
        <p className="text-gray-600 font-medium">
          While our tool provides an estimated creatinine clearance, some doctors require a 24-hour urine creatinine clearance calculator for higher precision.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <h3 className="text-xl font-medium text-[#0056b3] mt-0">Estimated CrCl</h3>
            <p className="text-sm text-gray-600 leading-[1.8] mb-0 font-medium">
              Based on a single blood test (Serum Creatinine). Fast and convenient for routine drug dosing and initial screening.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <h3 className="text-xl font-medium text-[#0056b3] mt-0">24-Hour Urine Test</h3>
            <p className="text-sm text-gray-600 leading-[1.8] mb-0 font-medium">
              Requires collecting all urine for 24 hours. This is the urine creatinine clearance calculator method used when a patient has unusual muscle mass or diet that might skew a blood test.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Comparison Table */}
      <section className="space-y-6">
        <h2 className="text-3xl font-medium text-gray-900" style={{ lineHeight: '1.5' }}>
          Feature Comparison: Clinical Methods
        </h2>
        <div className="border rounded-xl overflow-hidden bg-white shadow-sm">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="font-medium text-gray-900">Feature</TableHead>
                <TableHead className="font-medium text-gray-900">Estimated CrCl (Cockcroft-Gault)</TableHead>
                <TableHead className="font-medium text-gray-900">24-Hour Urine Clearance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Data Needed</TableCell>
                <TableCell className="font-medium">Age, Weight, Serum Cr</TableCell>
                <TableCell className="font-medium">24hr Urine Vol, Urine Cr</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Speed</TableCell>
                <TableCell className="text-green-600 font-medium">Instant</TableCell>
                <TableCell className="font-medium">24+ Hours</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Best For</TableCell>
                <TableCell className="font-medium">Daily Drug Dosing</TableCell>
                <TableCell className="font-medium">Detailed Kidney Assessment</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>

      {/* Section 3: Clinical FAQ */}
      <section className="space-y-6">
        <h2 className="text-3xl font-medium text-gray-900" style={{ lineHeight: '1.5' }}>
          Frequently Asked Questions about CrCl Calculation
        </h2>
        <Accordion type="single" collapsible className="w-full space-y-4">
          <AccordionItem value="item-1" className="border rounded-xl px-6 bg-white shadow-sm">
            <AccordionTrigger className="text-left font-medium text-gray-800 hover:text-[#0056b3] transition-colors">
              What is a normal range for a creatinine clearance calculator?
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 leading-[1.8] font-medium">
              Generally, a normal CrCl is between 95–135 mL/min for men and 85–125 mL/min for women. Results below 60 mL/min typically indicate some degree of kidney impairment.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-2" className="border rounded-xl px-6 bg-white shadow-sm">
            <AccordionTrigger className="text-left font-medium text-gray-800 hover:text-[#0056b3] transition-colors">
              Do you have a pediatric creatinine clearance calculator?
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 leading-[1.8] font-medium">
              The Cockcroft-Gault formula used here is for adults (18+). For children, the Schwartz Formula is the standard pediatric creatinine clearance calculator method. Coming soon to UtilityMania!
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-3" className="border rounded-xl px-6 bg-white shadow-sm">
            <AccordionTrigger className="text-left font-medium text-gray-800 hover:text-[#0056b3] transition-colors">
              How does the Cockcroft-Gault creatinine clearance calculator handle weight?
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 leading-[1.8] font-medium">
              Our tool is a corrected creatinine clearance calculator. It checks your BMI; if you are overweight, it automatically suggests using Ideal Body Weight (IBW) or Adjusted Body Weight (AjBW) for a more accurate clinical result.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Section 5: Internal Guide Links */}
      <section className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-2xl font-medium text-gray-900 mb-6 mt-0" style={{ lineHeight: '1.4' }}>
          Clinical Authority: Professional CrCl Resources
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/tools/crcl-calculator/blog/cockcroft-gault-guide" className="group p-4 bg-white border rounded-xl hover:border-[#0056b3] transition-all shadow-sm">
            <h3 className="text-gray-900 group-hover:text-[#0056b3] font-medium m-0 text-base transition-colors">Mastering the Cockcroft-Gault Equation</h3>
            <p className="text-xs text-gray-500 mt-2 mb-0 font-medium">Learn the exact manual calculation steps and clinical history.</p>
          </Link>
          <Link href="/tools/crcl-calculator/blog/crcl-obese-calculator" className="group p-4 bg-white border rounded-xl hover:border-[#0056b3] transition-all shadow-sm">
            <h3 className="text-gray-900 group-hover:text-[#0056b3] font-medium m-0 text-base transition-colors">CrCl in Obese Patients Guide</h3>
            <p className="text-xs text-gray-500 mt-2 mb-0 font-medium">How to handle Adjusted Body Weight (AjBW) correctly.</p>
          </Link>
          <Link href="/tools/crcl-calculator/blog/crcl-vs-egfr" className="group p-4 bg-white border rounded-xl hover:border-[#0056b3] transition-all shadow-sm">
            <h3 className="text-gray-900 group-hover:text-[#0056b3] font-medium m-0 text-base transition-colors">CrCl vs eGFR Comparison</h3>
            <p className="text-xs text-gray-500 mt-2 mb-0 font-medium">Stop the confusion between dosing and CKD staging metrics.</p>
          </Link>
          <Link href="/tools/crcl-calculator/blog/serum-creatinine-false-alarms" className="group p-4 bg-white border rounded-xl hover:border-[#0056b3] transition-all shadow-sm">
            <h3 className="text-gray-900 group-hover:text-[#0056b3] font-medium m-0 text-base transition-colors">5 Creatinine False Alarms</h3>
            <p className="text-xs text-gray-500 mt-2 mb-0 font-medium">Lifestyle factors that can skew your renal function results.</p>
          </Link>
        </div>
      </section>
    </div>
  );
};
