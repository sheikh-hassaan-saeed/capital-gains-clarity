import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "About Our High-Precision AMA Citation Maker | Utilitymania",
  description: "Learn about the mission and technical standards behind our professional AMA 11th edition citation suite.",
  path: "/tools/ama-citation-generator/about",
});

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-20 pt-16 font-sans text-left theme-research">
      <main className="container mx-auto max-w-4xl px-4 pt-12 md:pt-20">
        <Link href="/tools/ama-citation-generator" className="inline-flex items-center text-sm font-medium text-[#1E3A8A] hover:underline mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Generator
        </Link>
        <div className="rounded-[2.5rem] border border-[#1E3A8A]/5 bg-white p-10 shadow-xl shadow-[#1E3A8A]/5 md:p-16">
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-[#1E3A8A] mb-12">
            About AMA Citation Generator
          </h1>
          <div className="mt-8 space-y-8 text-[#334155] text-lg leading-relaxed font-medium">
            <p>
              The AMA Citation Generator is a specialized branch of Utilitymania dedicated to providing high-precision academic tools for medical and scientific researchers. 
            </p>
            <p>
              In a world where research integrity is paramount, our mission is to simplify the complex rules of the AMA Manual of Style (11th Edition) into an intuitive, real-time interface. We believe that researchers should spend their time on discovery, not on debugging bibliography punctuation.
            </p>
            <h2 className="text-2xl font-medium text-[#1E3A8A] pt-4">Our Standard of Precision</h2>
            <p>
              Every algorithm behind our citation engine is manually verified against official AMA 11th edition samples. From the nuances of pluralizing "et al" to the specific placement of DOIs and access dates, our tool ensures your work meets the rigorous standards of top-tier medical journals like JAMA and The Lancet.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
