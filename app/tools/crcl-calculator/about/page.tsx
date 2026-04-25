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
          <section>
            <p className="text-xl text-gray-700 leading-relaxed">
              UtilityMania is a specialized platform dedicated to building "Island Tools"—focused, high-utility web applications that solve specific clinical, mathematical, and data-driven problems with extreme precision.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y border-slate-100">
            <div className="space-y-3">
              <div className="bg-[#0056b3] w-10 h-10 rounded-lg flex items-center justify-center text-white">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="text-gray-900 font-medium">Clarity</h3>
              <p className="text-sm text-gray-500">We strip away the noise to focus on the numbers that matter for your decisions.</p>
            </div>
            <div className="space-y-3">
              <div className="bg-[#0056b3] w-10 h-10 rounded-lg flex items-center justify-center text-white">
                <Code className="h-5 w-5" />
              </div>
              <h3 className="text-gray-900 font-medium">Authortiy</h3>
              <p className="text-sm text-gray-500">Built on clinical literature and validated Gregorian calendar algorithms.</p>
            </div>
            <div className="space-y-3">
              <div className="bg-[#0056b3] w-10 h-10 rounded-lg flex items-center justify-center text-white">
                <Activity className="h-5 w-5" />
              </div>
              <h3 className="text-gray-900 font-medium">Modernity</h3>
              <p className="text-sm text-gray-500">Tools that look and feel like 2026, optimized for mobile and desktop professionals.</p>
            </div>
          </div>

          <section>
            <h2 className="text-2xl text-gray-900 mb-6 font-medium">The CrCl Island</h2>
            <p>
              The Creatinine Clearance Calculator was born out of a need for a modern, obesity-aware tool that respects clinical nuance. While standard calculators often provide a one-size-fits-all result, our "Island" approach allows for deep logic like IBW/AjBW auto-detection and manual dosing overrides.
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
