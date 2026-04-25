import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy - AMA Citation Tool | Utilitymania",
  description: "Read our commitment to academic privacy and data protection while using our citation utilities.",
  path: "/tools/ama-citation-generator/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-20 pt-16 font-sans text-left theme-research">
      <main className="container mx-auto max-w-4xl px-4 pt-12 md:pt-20">
        <Link href="/tools/ama-citation-generator" className="inline-flex items-center text-sm font-medium text-[#1E3A8A] hover:underline mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Generator
        </Link>
        <div className="rounded-[2.5rem] border border-[#1E3A8A]/5 bg-white p-10 shadow-xl shadow-[#1E3A8A]/5 md:p-16">
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-[#1E3A8A] mb-8">
            Privacy Policy
          </h1>
          <div className="space-y-6 text-[#334155] text-base leading-relaxed font-medium">
            <p>Effective Date: April 19, 2026</p>
            <section className="space-y-2">
              <h2 className="text-xl font-medium text-[#1E3A8A]">Academic Research Integrity</h2>
              <p>
                At AMA Citation Generator, we understand the sensitive nature of research data. We do not store, collect, or share any citation inputs you provide. All formatting happens locally in your browser.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-medium text-[#1E3A8A]">Cookies and Analytics</h2>
              <p>
                We use minimal cookies to understand site performance and traffic flow. This data is aggregated and does not identify individual researchers or their search queries.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-medium text-[#1E3A8A]">Third-Party Advertising</h2>
              <p>
                We may use Google AdSense for monetization. Google may use cookies to serve ads based on your web activity. You can manage your ad preferences via Google's My Ad Center.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
