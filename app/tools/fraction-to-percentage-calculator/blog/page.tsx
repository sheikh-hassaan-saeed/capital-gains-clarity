import Link from 'next/link';
import { MATH_BLOG_POSTS } from '@/lib/config';
import { BookOpen } from 'lucide-react';
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Fraction & Percentage Guides: Expert Math Resources",
  description: "Master mathematical conversions with our step-by-step guides, cheat sheets, and real-world examples. Learn the logic behind fractions and percentages.",
  path: "/tools/fraction-to-percentage-calculator/blog",
});

export default function FractionBlog() {
  return (
    <div className="mx-auto max-w-5xl w-full px-4 py-16">
      <div className="mb-12 text-left">
        <div className="text-sm font-bold uppercase tracking-widest text-[#6c63ff] mb-2">Expert Math Resources</div>
        <h1 className="text-4xl font-bold text-[#1a1a2e] mb-4 leading-[1.2] font-sans">Fraction & Percentage Guides</h1>
        <p className="text-lg text-slate-600">
          Master mathematical conversions with our step-by-step guides, cheat sheets, and real-world examples.
        </p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2">
        {MATH_BLOG_POSTS.map((post) => (
          <Link 
            key={post.slug} 
            href={post.path}
            className="flex flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all hover:shadow-md hover:border-[#6c63ff] group"
          >
            <div className="h-10 w-10 rounded-xl bg-[#f7f8fc] flex items-center justify-center text-[#6c63ff] mb-6 group-hover:bg-[#6c63ff] group-hover:text-white transition-colors">
              <BookOpen size={20} />
            </div>
            <h2 className="text-2xl font-bold mb-3 text-[#1a1a2e] leading-tight">
              {post.title}
            </h2>
            <p className="text-slate-500 mb-6 flex-1 text-sm leading-relaxed">
              Expert-driven conversion logic for {post.title.toLowerCase()}. Learn how to calculate results precisely in 2026.
            </p>
            <div className="font-bold text-sm text-[#6c63ff] uppercase tracking-widest group-hover:underline">
              Read Full Guide →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
