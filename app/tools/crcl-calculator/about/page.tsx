import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Info, Search, Code, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us – UtilityMania Clinical Hub",
  description: "Learn about the mission behind UtilityMania's high-precision clinical tools and the CrCl Calculator island.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/crcl-calculator/about",
  },
};

export default function AboutUs() {
  return (
    <article className="min-h-screen bg-white pb-20 theme-clinical">
      <div className="bg-slate-50 border-b py-12 md:py-20 mb-12">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0056b3]/10 text-[#0056b3] text-xs font-medium uppercase tracking-wider mb-6">
            <Info className="h-3 w-3" /> Our Mission
          </div>
          <h1 
            className="text-4xl md:text-5xl font-medium text-[#1a1a1a] tracking-tight"
            style={{ lineHeight: '1.3' }}
          >
            Engineering Clinical Precision
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4">
        <div className="prose prose-slate prose-lg max-w-none space-y-12 font-medium text-gray-600 leading-relaxed">
          <section className="space-y-6">
            <p className="text-xl text-gray-700 leading-relaxed font-semibold">
              The UtilityMania Clinical Hub is a specialized laboratory dedicated to building "Island Tools"—focused, high-authority web applications that solve specific clinical, mathematical, and data-driven problems with absolute precision.
            </p>
            <p>
              In modern healthcare, the margin for error is non-existent. We recognize that medical professionals require tools that are not only mathematically accurate but also clinically context-aware. Our platform bridges the gap between complex peer-reviewed literature and the fast-paced reality of clinical practice, providing researchers and practitioners with validated digital utilities that streamline their decision-making process.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-12 border-y border-slate-100 bg-slate-50/50 rounded-[2.5rem] px-8">
            <div className="space-y-4">
              <div className="bg-[#0056b3] w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#0056b3]/20">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="text-gray-900 font-bold text-lg tracking-tight">Clinical Clarity</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">We strip away unnecessary noise to focus on the numbers that drive critical patient care decisions.</p>
            </div>
            <div className="space-y-4">
              <div className="bg-[#0056b3] w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#0056b3]/20">
                <Code className="h-6 w-6" />
              </div>
              <h3 className="text-gray-900 font-bold text-lg tracking-tight">Academic Authority</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">Built on the Cockcroft-Gault equation and latest obesity-aware pharmacokinetics literature.</p>
            </div>
            <div className="space-y-4">
              <div className="bg-[#0056b3] w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#0056b3]/20">
                <Activity className="h-6 w-6" />
              </div>
              <h3 className="text-gray-900 font-bold text-lg tracking-tight">Modern Interface</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">Optimized for 2026 performance with a clean, medical-grade aesthetic across all devices.</p>
            </div>
          </div>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">The Evolution of the CrCl Island</h2>
            <p>
              The Creatinine Clearance (CrCl) Calculator was born out of a specific need for a modern, obesity-aware tool that respects clinical nuance. While many generic medical calculators provide a one-size-fits-all result, our engine incorporates advanced logic for <strong>Ideal Body Weight (IBW)</strong> and <strong>Adjusted Body Weight (AjBW)</strong> auto-detection.
            </p>
            <p>
              This is particularly critical in renal dosing, where using total body weight in obese patients can lead to significant over-estimation of kidney function. By providing automated guidance based on the patient's BMI and body habitus, we ensure that clinicians are working with the most appropriate data for their pharmacokinetic assessments.
            </p>
          </section>

          <section className="space-y-6 bg-amber-50/50 p-8 rounded-3xl border border-amber-100">
            <h2 className="text-2xl font-bold text-amber-900">Medical Data Integrity</h2>
            <p className="text-amber-800/80 m-0">
              UtilityMania is a strictly independent utility. We do not store patient data, and our tools are designed to be used for educational and research-assistance purposes only. We believe that professional tools should be accessible, free of commercial bias, and built with a "Privacy-First" architecture.
            </p>
          </section>

          <div className="pt-12 border-t">
            <Link href="/tools/crcl-calculator">
              <Button variant="ghost" className="gap-2 text-[#0056b3] font-medium">
                <ChevronLeft className="h-4 w-4" /> Return to Tool
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
