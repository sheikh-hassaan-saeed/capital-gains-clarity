import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact AMA Citation Support | Utilitymania",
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
            Contact Us
          </h1>
          <div className="space-y-8 text-[#64748B] text-lg leading-relaxed font-medium">
            <p>
              Have feedback or found a bug in the AMA 11th edition formatting? We want to hear from researchers like you.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-6 p-8 bg-[#1E3A8A]/5 rounded-3xl border border-[#1E3A8A]/10">
              <div className="w-16 h-16 bg-[#1E3A8A] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#1E3A8A]/20">
                <Mail className="w-8 h-8" />
              </div>
              <div className="text-center sm:text-left flex-1">
                <h3 className="text-[#1E3A8A] text-xl font-medium mb-1">Send us an Inquiry</h3>
                <p className="text-sm opacity-80 mb-4">Our research support team typically responds within 24 hours.</p>
                <a 
                  href="mailto:sheikhhassaansaeed@gmail.com?subject=AMA%20Citation%20Tool%20Inquiry" 
                  className="inline-flex items-center justify-center px-8 py-3 bg-[#1E3A8A] text-white rounded-xl font-medium hover:bg-[#1E3A8A]/90 transition-all shadow-md active:scale-95"
                >
                  Email Us
                </a>
              </div>
            </div>
            <p className="text-base text-[#64748B]/80 font-normal italic">
              Please include "AMA Citation Tool" in the subject line for faster response times.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
