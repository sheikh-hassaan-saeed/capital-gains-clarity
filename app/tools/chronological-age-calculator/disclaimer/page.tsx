import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Disclaimer - Chronological Age Tool",
  description: "Read our technical disclaimer regarding clinical age precision and gestational correction logic.",
  path: "/tools/chronological-age-calculator/disclaimer",
});

import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export default function Disclaimer() {
  const toolBase = "/tools/chronological-age-calculator";
  
  return (
    <main className="min-h-screen pb-20 pt-16 md:pt-24 text-left">
      <div className="container max-w-4xl px-4">
        <Link 
          href={toolBase} 
          className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Tool
        </Link>
        
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 rounded-2xl bg-primary/10 text-primary">
            <AlertTriangle className="h-8 w-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
            Age Calculator: Disclaimer
          </h1>
        </div>

        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed font-medium space-y-8">
          <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 mb-8">
            <p className="text-slate-900 font-bold italic mb-0">
              IMPORTANT: This tool provides chronological age estimates based on standardized mathematical algorithms. It is not a substitute for professional clinical judgment or legal verification.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Clinical & SLP Use</h2>
            <p>
              Our calculator includes a "Professional Mode" for gestational age correction, commonly used in Speech-Language Pathology (SLP) and Pediatric care. However, Utilitymania is not a medical provider. For specific clinical reports or standardized test scores (e.g., GFTA-3, CELF-5), always verify the results against the specific manual's rounding rules.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Accuracy of Results</h2>
            <p>
              While we use high-precision Gregorian calendar logic that accounts for leap years and varying month lengths, calculations are provided "as is" without warranty. Users assume all responsibility for the application of these results in legal documents, medical files, or personal records.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Not Legal Advice</h2>
            <p>
              This tool does not provide legal advice regarding age-based eligibility for insurance, government benefits, or employment. Please consult official government documentation for legal age verification requirements.
            </p>
          </section>
          
          <p className="text-sm italic mt-8">Last Updated: April 19, 2026</p>
        </div>
      </div>
    </main>
  );
}
