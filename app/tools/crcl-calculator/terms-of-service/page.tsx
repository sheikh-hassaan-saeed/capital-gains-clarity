import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, Gavel } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Terms of Service – UtilityMania CrCl",
  description: "Terms and conditions for using the professional CrCl Calculator tool island.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/crcl-calculator/terms-of-service",
  },
};

export default function TermsOfService() {
  return (
    <article className="min-h-screen bg-white pb-20 theme-clinical">
      <div className="bg-slate-50 border-b py-12 md:py-20 mb-12">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium uppercase tracking-wider mb-6">
            <Gavel className="h-3 w-3" /> Agreement Terms
          </div>
          <h1 
            className="text-4xl md:text-5xl font-medium text-[#1a1a1a] tracking-tight"
            style={{ lineHeight: '1.3' }}
          >
            CrCl Calculator: Terms of Service
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4">
        <div className="prose prose-slate prose-lg max-w-none space-y-8 font-medium text-gray-600 leading-relaxed">
          <p className="lead text-xl text-gray-700">
            By accessing and utilizing the professional CrCl (Creatinine Clearance) Calculator island on UtilityMania, you signify your irrevocable agreement to be bound by these Terms of Service. These terms govern the professional use of our Cockcroft-Gault models and clinical data frameworks.
          </p>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. License for Clinical & Personal Use</h2>
            <p>
              UtilityMania grants you a limited, non-exclusive, non-transferable license to utilize our calculators for clinical reference, academic research, or individual healthcare education. While the results are intended to assist in professional decision-making, they remain a supplemental resource and not a replacement for primary clinical documentation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Prohibited Usage and Technical Integrity</h2>
            <p>
              To maintain the security and availability of our clinical hub, users are strictly prohibited from engaging in the following activities:
            </p>
            <ul>
              <li><strong>Algorithmic Extraction:</strong> You shall not attempt to scrape, frame, or reverse-engineer the Cockcroft-Gault or Adjusted Body Weight calculation logic.</li>
              <li><strong>Automated Queries:</strong> Programmatic access to our clinical endpoints via automated scripts or bots is strictly forbidden without prior written authorization from the UtilityMania Clinical Lab.</li>
              <li><strong>Commercial Resale:</strong> You may not repackage our calculation engine or clinical guides as a standalone paid service.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Intellectual Property Rights</h2>
            <p>
              The visual design, clinical SEO content, proprietary layout architecture, and related source code of the CrCl tool island are the exclusive intellectual property of UtilityMania. Unauthorized reproduction or redistribution of these assets is a violation of international copyright laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Limitation of Liability and 2026 Standards</h2>
            <p>
              UtilityMania and its developers shall not be held liable for any technical inaccuracies, server downtime, or clinical errors arising from the use of our tools. Users assume absolute responsibility for all medical decisions and patient outcomes derived from the application of these results. We reserve the right to update these terms at any time to reflect new 2026 standards in clinical software transparency.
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

