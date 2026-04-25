import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "About Our High-Precision AMA Citation Maker",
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
              The UtilityMania AMA Citation Generator is a specialized digital laboratory dedicated to providing high-precision academic tools for medical students, healthcare professionals, and scientific researchers. In an era where research integrity is paramount, we recognize that the smallest formatting error in a bibliography can undermine the perceived credibility of an otherwise groundbreaking study.
            </p>
            <p>
              Our core mission is to simplify the complex and often counter-intuitive rules of the <strong>AMA Manual of Style (11th Edition)</strong> into an intuitive, real-time interface. We believe that researchers should spend their cognitive energy on the discovery of new life-saving treatments and the analysis of clinical data—not on debugging the placement of a semicolon or the italicization of journal abbreviations.
            </p>
            
            <h2 className="text-3xl font-medium text-[#1E3A8A] pt-8 mb-4 tracking-tight">Our Standard of Academic Precision</h2>
            <p>
              Unlike generic citation bots, every algorithm behind our engine is manually calibrated and verified against official AMA 11th edition samples. We have built specialized logic to handle the most difficult edge cases in medical publishing:
            </p>
            <ul className="space-y-4 list-disc pl-6">
              <li><strong>Author Nuance:</strong> Precise handling of author lists, including the correct pluralization of "et al" and the specific ranking of corporate vs. individual authors.</li>
              <li><strong>Digital Identifiers:</strong> Automated DOI and PMID placement that adheres to the latest 2026 digital citation standards for open-access journals.</li>
              <li><strong>Source Diversity:</strong> From high-impact journals like JAMA and The Lancet to modern AI-assisted research papers and data repositories.</li>
            </ul>

            <h2 className="text-3xl font-medium text-[#1E3A8A] pt-8 mb-4 tracking-tight">Zero-Cost, Independent Research</h2>
            <p>
              UtilityMania is 100% independent. We provide these professional-grade academic tools for free because we believe in the democratization of scientific knowledge. By removing the financial and technical barriers to perfect formatting, we help ensure that students and independent researchers from every corner of the globe can present their work with the same professional polish as established medical institutions.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
