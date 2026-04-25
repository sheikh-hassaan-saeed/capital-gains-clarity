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
            Terms of Service
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4">
        <div className="prose prose-slate prose-lg max-w-none space-y-8 font-medium text-gray-600 leading-relaxed">
          <p>
            By accessing the CrCl Calculator tool island on UtilityMania, you agree to these terms.
          </p>

          <section>
            <h2 className="text-xl text-gray-900 mb-4">License to Use</h2>
            <p>
              You are granted a license to use our calculators for clinical reference or personal education. 
            </p>
          </section>

          <section>
            <h2 className="text-xl text-gray-900 mb-4">Prohibited Use</h2>
            <p>
              Scraping, framing, or reverse-engineering the Cockcroft-Gault calculation logic is strictly prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-xl text-gray-900 mb-4">Intellectual Property</h2>
            <p>
              The CrCl tool design, clinical SEO content, and related source code are owned by UtilityMania.
            </p>
          </section>

          <section>
            <h2 className="text-xl text-gray-900 mb-4">Limitation of Liability</h2>
            <p>
              UtilityMania is not responsible for technical inaccuracies or downtime. Users assume all responsibility for clinical decisions made using these tools.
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

