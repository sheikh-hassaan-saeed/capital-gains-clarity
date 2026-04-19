
import { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Clock, Tag, ChevronRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "AMA Works Cited vs. Reference List: 2026 Style Guide",
  description: "Confused about ama works cited? Learn the difference between a bibliography and a reference list in AMA 11th edition style.",
  keywords: "ama works cited, ama bibliography, ama referencing, ama reference style, citation bib ama",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/ama-citation-generator/blog/ama-works-cited-vs-reference-list/",
  },
  icons: {
    icon: "/ama-citation-favicon.png",
  },
};

export default function AMAWorksCitedBlog() {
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
          <span className="text-[#1E3A8A] truncate">Works Cited vs Reference List</span>
        </nav>

        <article className="space-y-12">
          {/* Article Header */}
          <header className="space-y-6 border-b border-[#E2E8F0] pb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A] text-xs font-bold uppercase tracking-wider">
              <Tag className="w-3 h-3" /> AMA Reference Style
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1E3A8A] leading-tight tracking-tight">
              AMA Works Cited vs. Reference List: Which One Should You Use?
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-[#334155] text-sm font-medium">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> 6 Min Read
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
              When you reach the end of a medical research paper, you know you need to list your sources. But what should you call that page? Is it an AMA Works Cited page, an AMA Bibliography, or an AMA Reference List?
            </p>

            <p>
              In 2026, academic precision is key. Using the wrong title can make your paper look unprofessional to journal editors. In this guide, we’ll explain the subtle differences and show you how to format your ama referencing section to meet 11th Edition standards.
            </p>

            <h2>The Official Verdict: It’s a "Reference List"</h2>
            <p>
              According to the AMA Manual of Style (11th Edition), the list of sources at the end of a clinical paper should be titled "References." 
            </p>
            <ul>
              <li><strong>Reference List:</strong> Includes only the sources you actually cited in your text.</li>
              <li><strong>Works Cited:</strong> This is an MLA term. While some students search for an ama works cited page, using this title in a medical journal is technically a "style clash."</li>
              <li><strong>Bibliography:</strong> This is a broader term that includes every source you read while researching, even if you didn't cite them directly.</li>
            </ul>
            <p className="text-sm italic bg-[#F9FAFB] p-6 rounded-2xl border border-[#E2E8F0] text-[#1E3A8A]">
              <strong>Pro Tip:</strong> If you are writing for a medical journal, stick to "References." If you are a student, check your professor's specific rubric—they might ask for a "Bibliography" if they want to see the full scope of your research.
            </p>

            <h2>Formatting Your AMA Referencing Page</h2>
            <p>
              Regardless of the title, the ama reference style follows strict numerical formatting rules that differ from APA or Chicago.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose my-10">
              {[
                { t: "Numerical Order", d: "In an ama bibliography, you do not alphabetize. List sources numerically based on order of appearance." },
                { t: "No Hanging Indents", d: "AMA usually aligns numbers to the left margin. Most journals prefer a simple numbered list." },
                { t: "NLM Shorthand", d: "Journal titles must be abbreviated correctly (e.g., JAMA, N Engl J Med)." }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-white border border-[#E2E8F0] rounded-2xl shadow-sm">
                  <h4 className="text-[#1E3A8A] font-bold mb-2">{item.t}</h4>
                  <p className="text-sm text-[#334155] leading-relaxed">{item.d}</p>
                </div>
              ))}
            </div>

            <h2>How to Create an AMA Works Cited Page in Seconds</h2>
            <p>
              If your assignment specifically asks for an AMA Works Cited list, follow these steps using UtilityMania:
            </p>
            <ol>
              <li><strong>Collect your sources:</strong> Gather your DOIs, URLs, and Book ISBNs.</li>
              <li><strong>Input into the Generator:</strong> Use our ama reference generator to format each entry.</li>
              <li><strong>Order by Appearance:</strong> Ensure your list matches the superscript numbers in your essay.</li>
              <li><strong>Title the Page:</strong> Change the header from "References" to "Works Cited" per your instructor's request.</li>
            </ol>

            <h2>Why a Dedicated AMA Bibliography Tool is Essential</h2>
            <p>
              The competition for "works cited" tools is high because the formatting is complex. UtilityMania’s ama referencing engine ensures:
            </p>
            <ul>
              <li><strong>Comma Precision:</strong> No extra periods after author initials.</li>
              <li><strong>Italicization Logic:</strong> Automatic italics for journal and book titles.</li>
              <li><strong>DOI Integration:</strong> Ensures your digital citations are permanent and clickable.</li>
            </ul>

            <div className="not-prose my-16 p-10 bg-[#1E3A8A]/5 rounded-[2.5rem] border-2 border-dashed border-[#1E3A8A]/20 text-center">
              <p className="text-xl text-[#1E3A8A] font-medium mb-6">Create a flawless, numerical AMA Reference List today.</p>
              <Link href="/tools/ama-citation-generator" className="inline-flex items-center justify-center px-10 py-4 bg-[#1E3A8A] text-white rounded-2xl font-medium text-lg hover:bg-[#1E3A8A]/90 transition-all shadow-lg active:scale-95">
                Generate AMA Bibliography
              </Link>
            </div>

            <h2>FAQ: AMA Reference Style</h2>
            <div className="space-y-8 mt-8">
              <div className="space-y-2">
                <h4 className="text-[#1E3A8A] font-medium m-0">Can I use "Works Cited" for my medical residency application?</h4>
                <p className="m-0">It is safer to use "References" or "Peer-Reviewed Publications" to show you are familiar with the ama style citation standard.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[#1E3A8A] font-medium m-0">Does every number in the text need a matching reference?</h4>
                <p className="m-0">Yes. Every superscript number (<sup>1</sup>) must correspond to the exact same numbered entry in your ama bibliography.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[#1E3A8A] font-medium m-0">How do I cite a source more than once?</h4>
                <p className="m-0">You don't create a new number. Simply reuse the original number assigned to that source the first time it was cited.</p>
              </div>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
