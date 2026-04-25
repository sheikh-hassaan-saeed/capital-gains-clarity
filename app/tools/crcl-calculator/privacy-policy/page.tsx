import Link from "next/link";
import { ChevronLeft, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy: Clinical Data Protection Standards",
  description: "Learn how we handle patient data and calculation privacy within the CrCl Calculator clinical island. Zero-retention and client-side processing explained.",
  path: "/tools/crcl-calculator/privacy-policy",
});

export default function PrivacyPolicy() {
  return (
    <article className="min-h-screen bg-white pb-20 theme-clinical text-left">
      <div className="bg-slate-50 border-b py-12 md:py-20 mb-12 text-center">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
            <ShieldCheck className="h-4 w-4" /> Island Data Protection
          </div>
          <h1 
            className="text-4xl md:text-5xl font-bold text-[#1a1a1a] tracking-tight"
            style={{ lineHeight: '1.3' }}
          >
            CrCl Calculator: Clinical Privacy Policy
          </h1>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4">
        <div className="prose prose-slate prose-lg max-w-none space-y-10 font-medium text-gray-600 leading-relaxed">
          <p className="lead text-xl text-gray-700">
            At UtilityMania, we recognize the sensitive nature of clinical data. This policy outlines our "Zero-Retention" architecture specifically designed for the CrCl (Creatinine Clearance) tool island.
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Protected Health Information (PHI) Collection</h2>
            <p>
              Our systems are engineered to ensure that no Protected Health Information (PHI) is ever transmitted to or stored on our servers. When you enter a patient's age, weight, or serum creatinine level, that data remains strictly in your device's volatile memory.
            </p>
            <div className="p-6 bg-blue-50 border-l-4 border-blue-500 rounded-r-2xl italic text-blue-900 text-sm">
              "We prioritize Clinical Data Sovereignty. All calculations are executed via local JavaScript (Client-Side), ensuring that the underlying patient data is cleared the moment the browser tab is closed or refreshed."
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Locally-Processed Algorithms</h2>
            <p>
              Unlike legacy cloud-based calculators, our Cockcroft-Gault and Adjusted Body Weight algorithms run locally. This means your internet connection is only used to load the tool interface—the actual mathematical heavy lifting happens on your CPU. This architecture effectively eliminates the risk of data interception during transit for the purpose of storing calculation history.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies & Usage Analytics</h2>
            <p>
              To maintain the high performance of our clinical hub, we use minimal third-party cookies (via Google Analytics) to track non-identifying technical metrics. These include page load speeds, device types, and geographical region (at the city/country level). We use this data solely to optimize our server responses and prioritize feature updates for our global user base of healthcare providers.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">GDPR and CCPA Alignment</h2>
            <p>
              While we do not store personal data, we adhere to the spirit of the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA). Users have full control over their browser-based data, and since we do not create "user accounts" or "calculation profiles" for this tool, there is no centralized database for a user to opt-out of—your privacy is guaranteed by the code itself.
            </p>
          </section>

          <div className="pt-12 border-t">
            <Link href="/tools/crcl-calculator">
              <Button variant="ghost" className="gap-2 text-[#0056b3] font-bold text-lg hover:bg-blue-50">
                <ChevronLeft className="h-5 w-5" /> Return to CrCl Tool
              </Button>
            </Link>
          </div>
          
          <div className="mt-12 text-sm text-gray-400 italic font-normal">
            Last Updated: April 25, 2026. This policy applies exclusively to the /tools/crcl-calculator path and its associated guides.
          </div>
        </div>
      </div>
    </article>
  );
}
