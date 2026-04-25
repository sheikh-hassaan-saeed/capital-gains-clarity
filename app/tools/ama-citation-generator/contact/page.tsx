import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact AMA Citation Support",
  description: "Get in touch with our citation engineering team for support, feedback, or custom academic tool requests.",
  path: "/tools/ama-citation-generator/contact",
});

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-20 pt-16 font-sans text-left theme-research">
      <main className="container mx-auto max-w-4xl px-4 pt-12 md:pt-20">
        <Link href="/tools/ama-citation-generator" className="inline-flex items-center text-sm font-medium text-[#1E3A8A] hover:underline mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Generator
        </Link>
        <div className="rounded-[2.5rem] border border-[#1E3A8A]/5 bg-white p-10 shadow-xl shadow-[#1E3A8A]/5 md:p-16">
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-[#1E3A8A] mb-8">
            Contact AMA Citation Support
          </h1>
          <div className="space-y-8 text-[#64748B] text-lg leading-relaxed font-medium">
            <p>
              Are you having trouble with a specific citation edge case, or have you discovered a minor formatting discrepancy according to the AMA 11th edition manual? We want to hear from the researchers, students, and academics who use our tools every day. Your feedback is the primary driver behind our continuous algorithmic updates.
            </p>

            <h2 className="text-2xl font-medium text-[#1E3A8A] pt-4">Why Contact Research Support?</h2>
            <p className="text-base text-[#64748B]">
              The AMA Manual of Style is a living document, and academic standards evolve as new publication formats emerge. We encourage you to reach out if you:
            </p>
            <ul className="space-y-4 list-disc pl-6 text-base text-[#64748B]">
              <li>Notice a formatting error for a specific source type (e.g., Clinical Trials, AI Datasets, or Preprint Servers).</li>
              <li>Have suggestions for new citation features, batch processing, or interface accessibility improvements.</li>
              <li>Are interested in technical integration or bulk citation generation for institutional research projects.</li>
              <li>Want to report a bug related to DOI lookups or metadata extraction from academic databases.</li>
            </ul>

            <h2 className="text-2xl font-medium text-[#1E3A8A] pt-4">Institutional & Research Partnerships</h2>
            <p className="text-base text-[#64748B]">
              For universities, research hospitals, and medical libraries, we offer specialized partnership opportunities. If you are interested in using our citation engine for internal departmental repositories or large-scale clinical trials, please specify "Institutional Inquiry" in your subject line. We can provide technical documentation and support for high-volume API requests.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-8 p-10 bg-[#1E3A8A]/5 rounded-[2.5rem] border border-[#1E3A8A]/10 mt-12">
              <div className="w-20 h-20 bg-[#1E3A8A] rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-[#1E3A8A]/20 shrink-0">
                <Mail className="w-10 h-10" />
              </div>
              <div className="text-center sm:text-left flex-1 space-y-4">
                <h3 className="text-[#1E3A8A] text-2xl font-medium">Send an Academic Inquiry</h3>
                <p className="text-sm opacity-80 max-w-md">Our specialized research support team typically responds to all technical and academic inquiries within 24 business hours. We prioritize emails with clear, reproducible formatting issues.</p>
                <a 
                  href="mailto:sheikhhassaansaeed@gmail.com?subject=AMA%20Citation%20Tool%20Inquiry" 
                  className="inline-flex items-center justify-center px-10 py-4 bg-[#1E3A8A] text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-[#1E3A8A]/90 transition-all shadow-xl active:scale-95"
                >
                  Email Support Team
                </a>
              </div>
            </div>
            <p className="text-sm text-[#64748B]/60 font-normal italic pt-4">
              Note: To help us process your request faster, please include the term "AMA Citation Support" and the specific version of the tool you are using in the email subject line.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
