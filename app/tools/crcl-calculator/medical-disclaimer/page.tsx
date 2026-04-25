import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Medical Disclaimer – UtilityMania CrCl",
  description: "Important medical disclaimer for clinical tools including the CrCl Calculator and Pediatric Age tools.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/crcl-calculator/medical-disclaimer",
  },
};

export default function MedicalDisclaimer() {
  return (
    <article className="min-h-screen bg-white pb-20 theme-clinical">
      <div className="bg-slate-50 border-b py-12 md:py-20 mb-12">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-medium uppercase tracking-wider mb-6">
            <ShieldAlert className="h-3 w-3" /> Clinical Safety Notice
          </div>
          <h1 
            className="text-4xl md:text-5xl font-medium text-[#1a1a1a] tracking-tight"
            style={{ lineHeight: '1.3' }}
          >
            CrCl Calculator: Medical Disclaimer
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4">
        <div className="prose prose-slate prose-lg max-w-none space-y-8 font-medium text-gray-600 leading-relaxed">
          <p>
            The information provided on UtilityMania.com (specifically the CrCl Calculator island), is for <span className="text-gray-900 underline decoration-red-200 decoration-2">educational and informational purposes only</span>.
          </p>

          <section>
            <h2 className="text-xl text-gray-900 mb-4">Not Medical Advice</h2>
            <p>
              The tools and content on this site are not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
            </p>
          </section>

          <section>
            <h2 className="text-xl text-gray-900 mb-4">No Clinician-Patient Relationship</h2>
            <p>
              Use of these tools does not establish a doctor-patient relationship. Communications through this website do not create a privileged relationship between you and UtilityMania or its developers.
            </p>
          </section>

          <section>
            <h2 className="text-xl text-gray-900 mb-4">Accuracy of Data</h2>
            <p>
              While we strive for 2026 clinical accuracy, UtilityMania makes no guarantees regarding the results. Clinical decisions should always be verified by a licensed professional against primary medical literature (e.g., Cockcroft-Gault original studies).
            </p>
          </section>

          <section>
            <h2 className="text-xl text-gray-900 mb-4">Assumption of Risk</h2>
            <p>
              By using our calculators, you agree that UtilityMania is not liable for any decisions made or actions taken based on the information provided. The use of any information provided on this site is solely at your own risk.
            </p>
          </section>

          <div className="pt-12 border-t">
            <Link href="/tools/crcl-calculator">
              <Button variant="ghost" className="gap-2 text-[#0056b3] font-medium">
                <ChevronLeft className="h-4 w-4" /> Return to CrCl Tool
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

