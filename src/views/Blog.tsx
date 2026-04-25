import Link from 'next/link';
import { blogPosts } from '@/lib/blogData';
import { BookOpen, TrendingUp, ShieldCheck, Mail } from "lucide-react";

export default function Blog() {
  return (
    <main className="mx-auto max-w-7xl w-full px-4 py-16">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-600 text-xs font-bold uppercase tracking-wider mb-6">
          <BookOpen className="h-3 w-3" /> Utilitymania Knowledge Hub
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">The Insight Lab</h1>
        <p className="text-xl text-slate-500 max-w-2xl font-medium leading-relaxed">
          Expert analysis, regulatory updates, and technical guides for finance, clinical research, and data science.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-3 mb-24">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-sky-600" />
            Latest Articles
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {blogPosts.map((post) => (
              <article key={post.slug} className="flex flex-col rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-slate-200/50 hover:border-sky-500/20 group">
                <div className="text-xs font-bold text-slate-400 mb-4 tracking-widest uppercase">
                  {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-sky-600 transition-colors leading-tight">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>
                <p className="text-slate-500 mb-8 line-clamp-3 flex-1 text-base leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="mt-auto">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-sky-600 font-bold hover:gap-2 transition-all"
                  >
                    Read Guide <span className="ml-1">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-8">
          <div className="p-8 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500 rounded-full -mr-16 -mt-16 blur-[60px] opacity-20" />
            <h3 className="text-xl font-bold mb-4 !text-white">Stay Informed</h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              We monitor 2026 tax law changes and clinical algorithm updates so you don't have to. Our blog is written by engineers and financial analysts.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-sky-400 font-bold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" /> Fact-Checked Data
              </div>
              <div className="flex items-center gap-3 text-xs text-sky-400 font-bold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" /> 2026 Compliant
              </div>
            </div>
          </div>

          <div className="p-8 rounded-[2rem] border border-slate-100 bg-slate-50/50">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Newsletter coming soon</h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              Get the latest utility updates and financial strategy guides delivered straight to your inbox. No spam, just math.
            </p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="email@example.com" 
                disabled
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm opacity-50 cursor-not-allowed"
              />
              <Mail className="absolute right-3 top-3 w-4 h-4 text-slate-300" />
            </div>
          </div>
        </aside>
      </div>

      <section className="max-w-4xl mx-auto border-t border-slate-100 pt-20 pb-10">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Why Read the Insight Lab?</h2>
        <div className="grid md:grid-cols-2 gap-10 text-slate-600 leading-relaxed">
          <p>
            The digital tool landscape is often cluttered with inaccurate, ad-heavy websites that prioritize clicks over content. At Utilitymania, our blog serves as the educational pillar for our calculation engines. We believe that providing a result is only half the job—explaining the "why" and "how" behind the numbers is what creates true utility.
          </p>
          <p>
            Our writers dive deep into the Cockcroft-Gault equation for medical students, unravel the complexities of Section 121 exclusions for homeowners, and analyze SaaS burn rates for entrepreneurs. Every article is written with technical precision and a commitment to data-driven clarity.
          </p>
        </div>
      </section>
    </main>
  );
}
