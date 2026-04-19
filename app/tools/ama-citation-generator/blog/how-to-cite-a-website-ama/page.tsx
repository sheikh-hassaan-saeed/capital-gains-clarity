
import { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Clock, Tag, ChevronRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "How to Cite a Website in AMA Style: 11th Edition Guide",
  description: "Learn the exact ama website citation format. Step-by-step guide on how to cite websites with or without authors, including dates and URL rules.",
  keywords: "ama website citation, ama citation website, how to cite a website ama, ama citation generator website, cite ama website",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/ama-citation-generator/blog/how-to-cite-a-website-ama/",
  },
  icons: {
    icon: "/ama-citation-favicon.png",
  },
};

export default function AMAWebsiteBlog() {
  return (
    <div className="min-h-screen bg-white pb-20 pt-16 font-sans text-left theme-research">
      <main className="container mx-auto max-w-4xl px-4 pt-12 md:pt-20">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-[#334155] mb-10 font-medium overflow-x-auto whitespace-nowrap pb-2">
          <Link href="/" className="hover:text-[#1E3A8A]">Home</Link>
          <ChevronRight className="w-4 h-4 shrink-0" />
          <Link href="/tools/ama-citation-generator" className="hover:text-[#1E3A8A]">AMA Generator</Link>
          <ChevronRight className="w-4 h-4 shrink-0" />
          <Link href="/tools/ama-citation-generator/blog" className="hover:text-[#1E3A8A]">Blog</Link>
          <ChevronRight className="w-4 h-4 shrink-0" />
          <span className="text-[#1E3A8A] truncate">Website Citation Guide</span>
        </nav>

        <article className="space-y-12">
          {/* Article Header */}
          <header className="space-y-6 border-b border-[#E2E8F0] pb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A] text-xs font-bold uppercase tracking-wider">
              <Tag className="w-3 h-3" /> Website Citation
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1E3A8A] leading-tight tracking-tight">
              How to Cite a Website in AMA Style (11th Edition)
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-[#334155] text-sm font-medium">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> 7 Min Read
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" /> Updated March 2026
              </div>
            </div>
          </header>

          {/* Article Body */}
          <div className="prose prose-slate prose-lg max-w-none 
            prose-headings:text-[#1E3A8A] prose-headings:font-medium
            prose-p:text-[#334155] prose-p:leading-relaxed prose-p:font-medium
            prose-strong:text-[#1E3A8A] prose-strong:font-bold
            prose-li:text-[#334155] prose-li:font-medium">
            
            <p className="text-xl text-[#334155]/90 font-medium italic border-l-4 border-[#1E3A8A] pl-6 py-2">
              In the digital age of medicine, not all valuable data is found in peer-reviewed journals. Whether you are referencing a CDC report, a Mayo Clinic health article, or a medical news site, knowing the correct ama website citation format is crucial for your bibliography.
            </p>

            <p>
              While using an ama citation generator website is the fastest method, understanding the components of the citation helps you ensure your references are "2026 compliant."
            </p>

            <h2>The Standard AMA Website Formula</h2>
            <p>
              The AMA 11th Edition is very strict about the order of information for online sources. If an author is available, always lead with their name. If not, start with the title of the specific page.
            </p>

            <div className="bg-[#1E3A8A] p-8 rounded-3xl text-white my-10 shadow-xl shadow-[#1E3A8A]/10 overflow-x-auto">
              <h4 className="!text-white uppercase tracking-widest text-xs mb-4 font-bold">The Formula</h4>
              <p className="text-xl md:text-2xl font-serif leading-relaxed mb-0 !text-white">
                Author(s). Title of the specific item/page. Name of the Website. Published [Date]. Updated [Date]. Accessed [Date]. URL
              </p>
            </div>

            <p><strong>Example with an Author:</strong></p>
            <p className="font-serif text-[#1E3A8A] p-6 bg-[#F9FAFB] rounded-2xl border border-[#E2E8F0]">
              Mark S. The future of medical automation in 2026. UtilityMania. Published April 12, 2026. Accessed April 19, 2026. https://www.utilitymania.com/blog/future-automation
            </p>

            <p><strong>Example without an Author (Organization as Author):</strong></p>
            <p className="font-serif text-[#1E3A8A] p-6 bg-[#F9FAFB] rounded-2xl border border-[#E2E8F0]">
              Renal function and drug dosing. Mayo Clinic. Published January 5, 2026. Accessed April 19, 2026. https://www.mayoclinic.org/renal-function
            </p>

            <h2>3 Critical Rules for AMA Website Citations</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-medium text-[#1E3A8A]">1. The "Double Date" Requirement</h3>
                <p>
                  Unlike other styles, AMA usually requires two dates for websites: the Publication/Update Date and the Access Date.
                </p>
                <ul>
                  <li><strong>Published:</strong> When the content was originally posted.</li>
                  <li><strong>Accessed:</strong> The day you actually viewed the site (this protects you if the content changes later).</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-medium text-[#1E3A8A]">2. Proper Capitalization (Sentence Case)</h3>
                <p>
                  In an ama citation website entry, the title of the specific page should be in sentence case (only capitalize the first word and proper nouns). However, the Name of the Website should use Title Case.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-medium text-[#1E3A8A]">3. No Periods After URLs</h3>
                <p>
                  In the 11th Edition, you never place a period after a URL or DOI. This prevents users from accidentally including the period in the link when they copy it.
                </p>
              </div>
            </div>

            <h2>Citing Social Media and Modern Web Sources</h2>
            <p>
              In 2026, medical information is often shared on platforms like X (formerly Twitter) or professional medical blogs.
            </p>
            <ul>
              <li><strong>Social Media:</strong> Use the author's real name if known, then their handle in brackets.</li>
              <li><strong>YouTube/Video:</strong> Include the word "[video]" after the title to clarify the format for the reader.</li>
            </ul>

            <h2>Why UtilityMania is the Best AMA Citation Generator Website</h2>
            <p>
              Manually formatting dates and URLs is tedious. Our ama citation generator website at UtilityMania simplifies the process:
            </p>
            <ul>
              <li><strong>One-Click Access Dates:</strong> We automatically fill in today’s date for your "Accessed" field.</li>
              <li><strong>Smart URL Cleanup:</strong> We strip out tracking codes (like ?utm_source) from your links to keep your references clean.</li>
              <li><strong>Author Detection:</strong> Our tool helps you distinguish between individual authors and organizational publishers.</li>
            </ul>

            <div className="not-prose my-16 p-10 bg-[#1E3A8A]/5 rounded-[2.5rem] border-2 border-dashed border-[#1E3A8A]/20 text-center">
              <p className="text-xl text-[#1E3A8A] font-medium mb-6">Stop formatting manually. Use our AMA Website Citation Tool.</p>
              <Link href="/tools/ama-citation-generator" className="inline-flex items-center justify-center px-10 py-4 bg-[#1E3A8A] text-white rounded-2xl font-medium text-lg hover:bg-[#1E3A8A]/90 transition-all shadow-lg active:scale-95">
                Generate references in one click
              </Link>
            </div>

            <h2>FAQ: AMA Website Citations</h2>
            <div className="space-y-8 mt-8">
              <div className="space-y-2">
                <h4 className="text-[#1E3A8A] font-medium m-0">What if a website has no publication date?</h4>
                <p className="m-0">Use the copyright date (e.g., ©2026) or, if absolutely no date is found, skip the published date and move straight to the Accessed [Date].</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[#1E3A8A] font-medium m-0">Do I need to include "https://" in the citation?</h4>
                <p className="m-0">Yes. The full URL is required for the citation to be functional and compliant with the 11th Edition.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[#1E3A8A] font-medium m-0">How do I cite an online PDF?</h4>
                <p className="m-0">Treat it like a website, but add the file type in brackets—[PDF]—after the title of the document.</p>
              </div>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
