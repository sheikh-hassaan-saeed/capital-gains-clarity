import Link from 'next/link';
import { SAAS_BLOG_POSTS } from '@/lib/config';
import { BookOpen } from 'lucide-react';
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "SaaS Economics & Growth Guides | Utilitymania",
  description: "Master LTV, CAC, and retention with our expert 2026 SaaS growth playbooks and strategy manuals.",
  path: "/tools/saas-calculator/blog",
});

export default function SaaSBlog() {
  return (
    <div className="mx-auto max-w-5xl w-full px-4 py-16">
      <div className="mb-12 text-left">
        <div className="text-sm font-bold uppercase tracking-widest text-emerald-600 mb-2">VC-Grade Insights</div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4 leading-[1.2]">SaaS Unit Economics Guides</h1>
        <p className="text-lg text-slate-600">
          Master LTV, CAC, and retention with our 2026 SaaS growth playbooks.
        </p>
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
