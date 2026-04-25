import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Terms of Service - AMA Citation Tool | Utilitymania",
  description: "Review the usage terms and academic integrity guidelines for our professional citation maker.",
  path: "/tools/ama-citation-generator/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-20 pt-16 font-sans text-left theme-research">
      <main className="container mx-auto max-w-4xl px-4 pt-12 md:pt-20">
        <Link href="/tools/ama-citation-generator" className="inline-flex items-center text-sm font-medium text-[#1E3A8A] hover:underline mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Generator
        </Link>
        <div className="rounded-[2.5rem] border border-[#1E3A8A]/5 bg-white p-10 shadow-xl shadow-[#1E3A8A]/5 md:p-16">
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-[#1E3A8A] mb-8">
            Terms of Service
          </h1>
          <div className="space-y-6 text-[#334155] text-base leading-relaxed font-medium">
            <p>Welcome to AMA Citation Generator. By using our tool, you agree to the following terms:</p>
            <section className="space-y-2">
              <h2 className="text-xl font-medium text-[#1E3A8A]">Use of Service</h2>
              <p>
                The generator is provided free of charge for personal, educational, and professional research use. You may not scrape, reverse engineer, or use the tool as part of an automated commercial service without prior written consent.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-medium text-[#1E3A8A]">Accuracy of Content</h2>
              <p>
                While we strive for 100% compliance with the AMA Manual of Style (11th Edition), users are responsible for verifying generated citations against official publication guidelines before submission.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
