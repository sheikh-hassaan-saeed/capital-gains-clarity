
import { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Clock, Tag, ChevronRight, AlertCircle, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "5 Common AMA Citation Mistakes & How to Fix Them (2026)",
  description: "Don't let small errors ruin your medical paper. Learn the top 5 ama style citation mistakes involving punctuation, abbreviations, and DOIs.",
  keywords: "ama style citation, ama citing, ama bibliography, ama referencing, cite ama",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/ama-citation-generator/blog/5-common-ama-citation-mistakes/",
  },
  icons: {
    icon: "/ama-citation-favicon.png",
  },
};

export default function AMAMistakesBlog() {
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
          <span className="text-[#1E3A8A] truncate">Common Mistakes</span>
        </nav>

        <article className="space-y-12">
          {/* Article Header */}
          <header className="space-y-6 border-b border-[#E2E8F0] pb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider border border-red-100">
              <AlertCircle className="w-3 h-3" /> Punctuation Alert
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1E3A8A] leading-tight tracking-tight">
              5 Common AMA Citation Mistakes: Is Your Reference List Journal-Ready?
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
            
            <p className="text-xl text-[#334155]/90 font-medium italic border-l-4 border-red-500 pl-6 py-2">
              Even for seasoned researchers, ama citing can be a minefield of small punctuation rules and formatting quirks. A single misplaced period or a non-standard journal abbreviation can be the difference between a "Perfect" grade and a "Revision Required" notice.
            </p>

            <p>
              In 2026, automated tools have made ama referencing easier, but manual errors still creep in. Here are the 5 most common mistakes we see at UtilityMania and how you can fix them before hitting "Submit."
            </p>

            <div className="space-y-12 my-16">
              <section className="p-8 bg-[#F9FAFB] rounded-3xl border border-[#E2E8F0]">
                <h2 className="mt-0 text-[#1E3A8A]">1. Misplacing Superscript Numbers</h2>
                <p>One of the most frequent errors in ama style citation is putting the superscript number inside the punctuation.</p>
                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                    <span className="text-xs font-bold text-red-600 uppercase mb-2 block">The Mistake</span>
                    <p className="m-0 font-serif text-[#334155]">The study was conclusive<sup>1</sup>.</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                    <span className="text-xs font-bold text-green-600 uppercase mb-2 block">The Fix</span>
                    <p className="m-0 font-serif text-[#1E3A8A]">The study was conclusive.<sup>1</sup></p>
                  </div>
                </div>
                <p className="mt-4 text-sm italic">The Rule: Superscript numbers should appear outside periods and commas, but inside colons and semicolons.</p>
              </section>

              <section>
                <h2 className="text-[#1E3A8A]">2. Using Full Journal Names</h2>
                <p>If your ama bibliography contains the "New England Journal of Medicine," it is technically incorrect.</p>
                <p><strong>The Fix:</strong> You must use the NLM (National Library of Medicine) abbreviation. In this case, it should be: <span className="text-[#1E3A8A] font-bold">N Engl J Med</span>.</p>
                <div className="bg-[#1E3A8A]/5 p-6 rounded-2xl border border-[#1E3A8A]/10 mt-4">
                  <p className="m-0 text-sm"><strong>Pro Tip:</strong> Our ama citation maker has a built-in database of over 10,000 abbreviated journal titles to handle this for you automatically.</p>
                </div>
              </section>

              <section>
                <h2 className="text-[#1E3A8A]">3. Capitalizing Every Word in a Title</h2>
                <p>In APA style, you use Title Case. In AMA, we use Sentence Case for article titles.</p>
                <ul className="space-y-2">
                  <li><strong>The Mistake:</strong> The Rise Of Digital Health Tools In 2026.</li>
                  <li><strong>The Fix:</strong> The rise of digital health tools in 2026.</li>
                </ul>
                <p className="text-sm italic border-t pt-4">The Rule: Only capitalize the first word, proper nouns, and the first word after a colon.</p>
              </section>

              <section className="p-8 bg-[#1E3A8A] text-white rounded-3xl shadow-xl">
                <h2 className="!text-white mt-0 font-bold">4. Adding a Period After the DOI or URL</h2>
                <p className="!text-white/90">This is a new standard in the 11th Edition that many older ama referencing guides miss.</p>
                <div className="space-y-3 mt-6">
                  <p className="m-0 font-mono text-xs !text-white/70">The Mistake: ...doi:10.1017/S1460396.</p>
                  <p className="m-0 font-mono text-sm font-bold !text-white">The Fix: ...doi:10.1017/S1460396</p>
                </div>
                <p className="mt-6 !text-white/80 text-sm">Why? Adding a period at the end of a digital link can break the hyperlink for the reader. Always leave it "naked" at the end of the citation.</p>
              </section>

              <section>
                <h2 className="text-[#1E3A8A]">5. Messing Up the "Et Al" Punctuation</h2>
                <p>When you have 7 or more authors and you cite ama style, the punctuation around "et al" is critical.</p>
                <ul className="space-y-2">
                  <li><strong>The Mistake:</strong> Smith JA, Doe JB, Brown P, et al..</li>
                  <li><strong>The Fix:</strong> Smith JA, Doe JB, Brown P, et al.</li>
                </ul>
                <p className="text-sm italic mt-4">The Rule: There is no period after "et" and only one period after "al" (unless it’s the end of a sentence). Also, ensure there is no comma between the last author and "et al."</p>
              </section>
            </div>

            <h2>How UtilityMania Guarantees a Perfect AMA Bibliography</h2>
            <p>If you are worried about these 5 mistakes, our ama style citation engine is programmed to catch them for you:</p>
            <ul>
              <li><strong>Logic-Check:</strong> We automatically convert titles to sentence case.</li>
              <li><strong>Punctuation-Bot:</strong> We strip periods from the end of URLs and DOIs.</li>
              <li><strong>The "Et Al" Switch:</strong> Once you enter a 7th author, the tool automatically collapses the list to the "Top 3 + et al" format.</li>
            </ul>

            <div className="not-prose my-16 p-10 bg-[#1E3A8A]/5 rounded-[2.5rem] border-2 border-dashed border-[#1E3A8A]/20 text-center">
              <p className="text-xl text-[#1E3A8A] font-medium mb-6">Want a mistake-free list? Run your sources through our 11th Edition AMA Generator now.</p>
              <Link href="/tools/ama-citation-generator" className="inline-flex items-center justify-center px-10 py-4 bg-[#1E3A8A] text-white rounded-2xl font-medium text-lg hover:bg-[#1E3A8A]/90 transition-all shadow-lg active:scale-95">
                Generate Perfect AMA Citations
              </Link>
            </div>

            <h2>FAQ: Citing Like a Pro</h2>
            <div className="space-y-8 mt-8">
              <div className="space-y-2">
                <h4 className="text-[#1E3A8A] font-medium m-0">Do I need a bibliography if I only have one source?</h4>
                <p className="m-0">Yes. Even a single source requires a "References" section at the end of your paper with a corresponding number 1 in the text.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[#1E3A8A] font-medium m-0">Can I cite a source that hasn't been published yet?</h4>
                <p className="m-0">Yes. Use the format for "Forthcoming" or "Preprint" works, and include the DOI if the journal has assigned one "Ahead of Print."</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[#1E3A8A] font-medium m-0">Is it "AMA 11" or "AMA 11th Edition"?</h4>
                <p className="m-0">Both are used, but your ama bibliography should simply be titled "References."</p>
              </div>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
