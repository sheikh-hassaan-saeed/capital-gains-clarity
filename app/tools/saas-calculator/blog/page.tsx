import Link from 'next/link';
import { SAAS_BLOG_POSTS } from '@/lib/config';
import { BookOpen } from 'lucide-react';
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "SaaS Economics & Growth Guides",
  description: "Master LTV, CAC, and retention with our expert 2026 SaaS growth playbooks and strategy manuals.",
  path: "/tools/saas-calculator/blog",
});

export default function SaaSBlog() {
  return (
    <div className="mx-auto max-w-5xl w-full px-4 py-16">
      <div className="mb-16 text-left max-w-4xl">
        <div className="text-sm font-bold uppercase tracking-widest text-emerald-600 mb-2">VC-Grade Insights</div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-[1.1] tracking-tight">SaaS Calculator: <span className="text-emerald-600">Economics Hub</span></h1>
        <p className="text-xl text-slate-600 leading-relaxed mb-12">
          Master the financial foundations of modern software. In 2026, unit economics are the differentiator between growth and survival. Our guides help you navigate the math of LTV, CAC, and retention.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-16 p-10 bg-slate-50 rounded-[2.5rem] border-2 border-slate-100 shadow-inner">
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900">2026 Benchmarking</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Our guides utilize the latest 2026 market data, accounting for the new "Inference Tax" and shifted capital efficiency standards.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900">Growth Optimization</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Learn how to transition from basic metric tracking to strategic financial modeling for your Series A/B rounds.
            </p>
          </div>
        </div>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {SAAS_BLOG_POSTS.map((post) => (
          <Link 
            key={post.slug} 
            href={post.path}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-xl hover:border-emerald-500 group"
          >
            <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <BookOpen size={20} />
            </div>
            <h2 className="text-xl font-bold mb-3 text-slate-900 leading-tight">
              {post.title}
            </h2>
            <p className="text-slate-600 mb-6 flex-1 text-sm leading-relaxed">
              Master your SaaS metrics with our deep dive into {post.title.toLowerCase()}. Optimized for 2026 valuations.
            </p>
            <div className="font-bold text-sm text-emerald-600 uppercase tracking-widest group-hover:underline">
              Read Guide →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
