
import Link from "next/link";
import { Metadata } from "next";
import { AMA_BLOG_POSTS } from "@/lib/config";

export const metadata: Metadata = {
  title: "AMA Citation Manuals & Guides Hub",
  description: "Expert guides on AMA 11th edition formatting, in-text citations, and medical research standards. Master the American Medical Association style.",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/ama-citation-generator/blog/",
  },
  icons: {
    icon: "/ama-citation-favicon.png",
  },
};
import { ArrowRight, Book, Activity, CheckCircle2 } from "lucide-react";

export default function AMABlogIndex() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-20 text-left theme-research">
      <header className="mb-20 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-medium tracking-tight text-[#1E3A8A] mb-6">
          Citation Manual Hub
        </h1>
        <p className="text-xl text-[#334155] leading-relaxed font-medium">
          Master the nuances of the AMA Manual of Style (11th Edition) with our researched-backed formatting guides.
        </p>
      </header>

      <div className="grid gap-10 md:grid-cols-2">
        {AMA_BLOG_POSTS.map((post) => {
          return (
            <Link
              key={post.slug}
              href={post.path}
              className="group relative flex flex-col p-8 md:p-12 rounded-[2.5rem] border border-[#1E3A8A]/10 bg-white shadow-lg shadow-[#1E3A8A]/5 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="p-4 rounded-2xl bg-[#1E3A8A]/10 text-[#1E3A8A] group-hover:bg-[#1E3A8A] group-hover:text-white transition-colors duration-500">
                  <Book className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#334155]">AMA 11th Ed</span>
              </div>

              <h2 className="text-2xl font-medium text-[#1E3A8A] mb-4 group-hover:text-[#1E3A8A]/80 transition-colors leading-tight">
                {post.title}
              </h2>

              <p className="text-[#334155] leading-relaxed mb-8 flex-1 font-medium">
                Deep dive into the American Medical Association's latest formatting requirements for journals, websites, and digital research.
              </p>

              <div className="pt-6 border-t border-[#1E3A8A]/5 flex items-center text-[#1E3A8A] font-bold text-sm tracking-wide">
                Read Full Guide
                <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>

      <footer className="mt-32 text-center p-12 rounded-[3rem] border border-[#1E3A8A]/10 bg-[#1E3A8A]/5">
        <h3 className="text-2xl font-medium text-[#1E3A8A] mb-4">Ready to format?</h3>
        <p className="text-[#334155] mb-8 max-w-md mx-auto font-medium">Use our high-performance generator to create perfectly formatted AMA citations in seconds.</p>
        <Link
          href="/tools/ama-citation-generator"
          className="px-12 py-5 rounded-full bg-[#1E3A8A] text-white font-medium text-lg hover:bg-[#1E3A8A]/90 shadow-xl shadow-[#1E3A8A]/20 inline-block active:scale-95 transition-all"
        >
          Launch Generator
        </Link>
      </footer>
    </div>
  );
}
