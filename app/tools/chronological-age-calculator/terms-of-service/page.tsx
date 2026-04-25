import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Terms of Service - Chronological Age Tool",
  description: "Review the usage terms and intellectual property rights for our age calculation software.",
  path: "/tools/chronological-age-calculator/terms-of-service",
});

import Link from "next/link";
import { ArrowLeft, Scale } from "lucide-react";

export default function TermsOfService() {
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
            <Scale className="h-8 w-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
            Age Calculator: Terms of Service
          </h1>
        </div>

        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed font-medium space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using the Utilitymania Chronological Age Calculator, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our calculator.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Use of Calculator</h2>
            <p>
              Our tool is provided for personal, educational, and clinical informational purposes. While we strive for absolute precision using Gregorian calendar algorithms, you understand that calculations should be verified for critical legal or medical applications.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Intellectual Property</h2>
            <p>
              All content, algorithms, and design elements featured on this site are the property of Utilitymania. Unauthorized reproduction or redistribution of our calculator's code or content is prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Limitation of Liability</h2>
            <p>
              Utilitymania and its developers shall not be liable for any damages arising from the use or inability to use this tool, including but not limited to direct, indirect, or incidental damages.
            </p>
            <p className="text-sm italic mt-4">Last Updated: April 19, 2026</p>
          </section>
        </div>
      </div>
    </main>
  );
}
