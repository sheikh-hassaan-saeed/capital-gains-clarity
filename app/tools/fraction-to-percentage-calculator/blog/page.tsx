import Link from 'next/link';
import { MATH_BLOG_POSTS } from '@/lib/config';
import { BookOpen } from 'lucide-react';
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Fraction & Percentage Guides: Expert Resources",
  description: "Master mathematical conversions with our step-by-step guides, cheat sheets, and real-world examples. Learn the logic behind fractions and percentages.",
  path: "/tools/fraction-to-percentage-calculator/blog",
});

export default function FractionBlog() {
  return (
    <div className="mx-auto max-w-5xl w-full px-4 py-16">
      <div className="mb-16 text-left">
        <div className="text-sm font-bold uppercase tracking-widest text-[#6c63ff] mb-4">The Mathematical Insight Lab</div>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-6 leading-[1.2] font-sans">Fraction Calculator: <br className="hidden md:block" /> Mathematical Hub</h1>
        <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mb-8">
          Welcome to our specialized repository of mathematical conversion logic. In 2026, the demand for high-precision calculation has never been higher. Whether you are a student mastering the basics or a professional requiring quick conversion cheat sheets, our expert-authored guides provide the deterministic clarity you need.
        </p>
        <div className="p-6 bg-slate-50 border-l-4 border-[#6c63ff] rounded-r-2xl italic text-slate-600 text-sm">
          "Mathematics is not just about numbers; it's about the patterns and logic that define our physical world. Our guides focus on the 'why' behind the conversion, not just the 'how'."
        </div>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 mb-20">
        {MATH_BLOG_POSTS.map((post) => (
          <Link 
            key={post.slug} 
            href={post.path}
            className="flex flex-col rounded-3xl border border-slate-100 bg-white p-10 shadow-sm transition-all hover:shadow-xl hover:shadow-indigo-100 hover:border-[#6c63ff] group"
          >
            <div className="h-12 w-12 rounded-2xl bg-[#f7f8fc] flex items-center justify-center text-[#6c63ff] mb-8 group-hover:bg-[#6c63ff] group-hover:text-white transition-colors">
              <BookOpen size={24} />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-[#1a1a2e] leading-tight">
              {post.title}
            </h2>
            <p className="text-slate-500 mb-8 flex-1 text-base leading-relaxed font-medium">
              Explore the deterministic methodology behind {post.title.toLowerCase()}. We break down the division and multiplication steps required for perfect accuracy in every conversion.
            </p>
            <div className="font-bold text-xs text-[#6c63ff] uppercase tracking-widest group-hover:gap-2 flex items-center transition-all">
              Read Full Mathematical Guide <span className="ml-2">→</span>
            </div>
          </Link>
        ))}
      </div>

      <section className="bg-slate-900 text-white p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#6c63ff] rounded-full -mr-32 -mt-32 blur-[100px] opacity-20" />
        <h2 className="text-3xl font-bold mb-6 !text-white">Why Use Our Math Resources?</h2>
        <div className="grid md:grid-cols-2 gap-10 text-slate-400 leading-relaxed text-base">
          <p>
            The internet is full of "instant" calculators that don't explain their work. At Utilitymania, we believe that education is the key to error prevention. Our blog posts are designed to teach you the manual borrowing and division methods so that you can verify results even when you don't have access to digital tools.
          </p>
          <p>
            Every guide is updated for the 2026 academic standards, ensuring that the terminology and examples used are relevant for modern students and researchers. From mixed fractions to complex percentage decreases, we cover the full spectrum of conversion logic.
          </p>
        </div>
      </section>
    </div>
  );
}
