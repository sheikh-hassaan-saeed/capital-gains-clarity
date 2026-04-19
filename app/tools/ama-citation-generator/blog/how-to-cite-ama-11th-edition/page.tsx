
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock, Tag, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "AMA 11th Edition Citation Guide: Rules, Examples & Et Al Rule",
  description: "Master the AMA citation format with our 2026 guide. Learn rules for ama in-text citation, multiple authors (et al), and journal DOI formatting.",
  keywords: "ama citation format, ama 11th edition citation generator, ama style citation, ama in-text citation, ama format citation",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/ama-citation-generator/blog/how-to-cite-ama-11th-edition/",
  },
  icons: {
    icon: "/ama-citation-favicon.png",
  },
};

export default function AMABlogPost() {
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
          <span className="text-[#1E3A8A] truncate">11th Edition Guide</span>
        </nav>

        <article className="space-y-12">
          {/* Article Header */}
          <header className="space-y-6 border-b border-[#E2E8F0] pb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A] text-xs font-bold uppercase tracking-wider">
              <Tag className="w-3 h-3" /> AMA Citation Format
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1E3A8A] leading-tight tracking-tight">
              AMA 11th Edition Citation Guide: Everything You Need to Know
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-[#334155] text-sm font-medium">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> 8 Min Read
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
              Mastering the AMA citation format is a rite of passage for every medical student and researcher. As of 2026, the AMA Manual of Style (11th Edition) remains the definitive standard for health sciences.
            </p>

            <p>
              Unlike APA or MLA, the AMA style uses a numerical system that keeps your medical papers clean and focused on the data. In this guide, we break down the most critical rules for AMA style citation, from superscript numbers to the "et al" rule, to help you build a flawless reference list.
            </p>

            <h2>The Anatomy of an AMA In-Text Citation</h2>
            <p>
              The most recognizable feature of ama in-text citation is the use of Arabic superscript numerals (<sup>1, 2, 3</sup>).
            </p>
            
            <div className="bg-[#1E3A8A]/5 p-8 rounded-3xl border border-[#1E3A8A]/10 my-8">
              <h4 className="text-[#1E3A8A] mt-0">Key Placement Rules:</h4>
              <ul className="space-y-4 mb-0">
                <li><strong>Sequence:</strong> Numbers are assigned in the order they appear in the text. If you cite a source again, use its original number.</li>
                <li><strong>Punctuation:</strong> Place superscript numbers outside periods and commas (e.g., ...as seen in previous trials.<sup>1</sup>), but inside colons and semicolons.</li>
                <li><strong>Multiple Sources:</strong> If citing more than one source at once, use commas without spaces for non-consecutive numbers (<sup>2,5,8</sup>) and hyphens for a range (<sup>1-3</sup>).</li>
              </ul>
            </div>

            <h2>The "Et Al" Rule: How Many Authors?</h2>
            <p>
              One of the most frequent searches for an ama 11th edition citation generator is how to handle multiple authors. The 11th Edition rule is very specific:
            </p>
            <ul>
              <li><strong>1 to 6 Authors:</strong> List all authors' names in the reference list.</li>
              <li><strong>7 or More Authors:</strong> List the first three authors, followed by "et al."</li>
              <li><strong>Format:</strong> Smith JA, Doe JB, Williams RT, et al.</li>
            </ul>
            <p className="text-sm italic bg-[#F9FAFB] p-4 rounded-xl border border-[#E2E8F0]">
              Note: In AMA style, there is no period after the "et al" unless it’s at the end of a sentence!
            </p>

            <h2>Citing Journal Articles (The Gold Standard)</h2>
            <p>
              Most of your ama format citation work will involve journals. The 11th Edition has simplified this by removing the publisher's location.
            </p>

            <div className="bg-[#1E3A8A] p-8 rounded-3xl text-white my-10 shadow-xl shadow-[#1E3A8A]/10 overflow-x-auto">
              <h4 className="!text-white uppercase tracking-widest text-xs mb-4 font-bold">The Formula</h4>
              <p className="text-xl md:text-2xl font-serif leading-relaxed mb-0 !text-white">
                Author(s). Title of article. <span className="italic">Abbreviated Journal Title</span>. Year;Volume(Issue):Pages. doi:10.xxxx/xxxx
              </p>
            </div>

            <p><strong>Example:</strong></p>
            <p className="font-serif text-[#1E3A8A] p-6 bg-[#F9FAFB] rounded-2xl border border-[#E2E8F0]">
              Mark S, Utility M. The rise of digital medical utilities in 2026. <span className="italic">J Med Tech</span>. 2026;15(2):104-110. doi:10.1017/S1460396
            </p>

            <h2>Why Use a Generator for AMA Formatting?</h2>
            <p>
              Manually checking MEDLINE journal abbreviations and DOI punctuation is time-consuming. Using a dedicated ama 11th edition citation generator like UtilityMania ensures:
            </p>
            <ul>
              <li><strong>NLM Standard Abbreviations:</strong> We automatically use the correct short-form for journals (e.g., N Engl J Med instead of New England Journal of Medicine).</li>
              <li><strong>DOI Precision:</strong> In the 11th Edition, DOIs do not end with a period. Our tool handles this automatically.</li>
              <li><strong>Instant Conversion:</strong> Switch between website, journal, and book formats without re-typing your data.</li>
            </ul>

            <div className="not-prose my-16 p-10 bg-[#1E3A8A]/5 rounded-[2.5rem] border-2 border-dashed border-[#1E3A8A]/20 text-center">
              <p className="text-xl text-[#1E3A8A] font-medium mb-6">Finished reading? Create your bibliography now.</p>
              <Link href="/tools/ama-citation-generator" className="inline-flex items-center justify-center px-10 py-4 bg-[#1E3A8A] text-white rounded-2xl font-medium text-lg hover:bg-[#1E3A8A]/90 transition-all shadow-lg active:scale-95">
                Free AMA Citation Generator
              </Link>
            </div>

            <h2>Frequently Asked Questions</h2>
            <div className="space-y-8 mt-8">
              <div className="space-y-2">
                <h4 className="text-[#1E3A8A] font-medium m-0">Do I need to include an access date for websites?</h4>
                <p className="m-0">Yes. For any source with a URL, AMA 11th Edition requires the "Accessed [Date]" format after the publication date.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[#1E3A8A] font-medium m-0">Is the reference list alphabetized?</h4>
                <p className="m-0">No. Unlike APA, an ama style citation list is numerical, following the order of appearance in your paper.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[#1E3A8A] font-medium m-0">What is sentence case?</h4>
                <p className="m-0">For article and book titles, only the first word and proper nouns are capitalized. Journal titles, however, use Title Case (capitalizing all major words).</p>
              </div>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
