import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Privacy Policy – UtilityMania CrCl",
  description: "Learn how we handle data within the CrCl Calculator clinical island.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/crcl-calculator/privacy-policy",
  },
};

export default function PrivacyPolicy() {
  return (
    <article className="min-h-screen bg-white pb-20 theme-clinical">
      <div className="bg-slate-50 border-b py-12 md:py-20 mb-12">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium uppercase tracking-wider mb-6">
            <ShieldCheck className="h-3 w-3" /> Island Data Protection
          </div>
          <h1 
            className="text-4xl md:text-5xl font-medium text-[#1a1a1a] tracking-tight"
            style={{ lineHeight: '1.3' }}
          >
            Privacy Policy
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4">
        <div className="prose prose-slate prose-lg max-w-none space-y-8 font-medium text-gray-600 leading-relaxed">
          <p>
            At UtilityMania, we value your privacy. This policy explains how we handle data within the CrCl Calculator tool island.
          </p>

          <section>
            <h2 className="text-xl text-gray-900 mb-4">No Personal Data Collection</h2>
            <p>
              We do not store names, birthdates, or medical details entered into our calculators. <span className="text-[#0056b3]">All calculations happen in your browser (Client-Side)</span> and are cleared once the page is refreshed.
            </p>
          </section>

          <section>
            <h2 className="text-xl text-gray-900 mb-4">Cookies & Analytics</h2>
            <p>
              We use Google Analytics to monitor traffic. These cookies track non-identifying information to help us improve the platform's utility and performance.
            </p>
          </section>

          <section>
            <h2 className="text-xl text-gray-900 mb-4">Advertising</h2>
            <p>
              We use Google AdSense to serve advertisements. Third-party vendors use cookies to serve ads based on your visit to this and other websites.
            </p>
          </section>

          <section>
            <h2 className="text-xl text-gray-900 mb-4">Data Security</h2>
            <p>
              Because your input data is processed locally, your entries are private and secure from our servers.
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
