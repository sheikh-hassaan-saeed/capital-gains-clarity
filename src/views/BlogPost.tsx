import Link from 'next/link';
import { ArrowLeft, Clock, Calendar, ShieldCheck } from 'lucide-react';


interface BlogPostProps {
  post: {
    title: string;
    date: string;
    content: string;
    slug: string;
  };
  backPath?: string;
  backLabel?: string;
  category?: string;
}

export default function BlogPost({ post, backPath = "/blog", backLabel = "Back to Tax Guides", category = "Tax Strategy" }: BlogPostProps) {
  return (
    <main className="mx-auto max-w-4xl w-full px-4 py-16">
      <div className="mb-12">
        <Link href={backPath} className="inline-flex items-center text-sm font-semibold text-primary hover:underline mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {backLabel}
        </Link>
        
        <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6">
          <span className="flex items-center gap-1.5">
            <Calendar size={14} />
            {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} />
            8 Min Read
          </span>
          <span className="px-2 py-0.5 rounded bg-primary/10 text-primary">{category}</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-16 leading-[1.1] tracking-tight">
          {post.title}
        </h1>
        
        <div className="h-1.5 w-24 bg-primary rounded-full mb-16" />
      </div>

      <div className="flex items-center gap-2 mb-8 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-100 text-xs font-bold uppercase tracking-widest w-fit">
        <ShieldCheck size={14} />
        Expert Reviewed & Fact-Checked
      </div>

      <article 
        className="prose prose-slate max-w-none 
          prose-headings:font-bold
          prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:pb-2 prose-h2:border-b
          prose-h3:text-xl prose-h3:mt-8
          prose-p:leading-relaxed prose-p:text-lg
          prose-li:text-lg
          prose-strong:font-bold
          prose-blockquote:border-primary prose-blockquote:bg-[var(--tw-prose-quote-bg,theme(colors.slate.50))] prose-blockquote:py-2 prose-blockquote:rounded-r-xl
          prose-table:border prose-table:rounded-xl prose-table:overflow-hidden
          prose-th:bg-[var(--tw-prose-th-bg,theme(colors.slate.50))] prose-th:p-4 prose-th:text-primary prose-th:font-bold
          prose-td:p-4 prose-td:border-t
          prose-hr:my-16"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      
      {/* Author Box */}
      <section className="mt-20 border-t border-slate-100 pt-12">
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center bg-slate-50/50 p-8 rounded-3xl border border-slate-100">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold shrink-0">
            SH
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-slate-900">Sheikh Hassaan</h3>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xl">
              Financial Web Developer & Tax Strategy Specialist. Sheikh designs high-precision utilities for asset management and regulatory compliance. Every guide is fact-checked against 2026 IRS publications.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-20 p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-slate-200">
        <div>
          <h2 className="text-2xl font-bold mb-2 text-white">Ready to calculate your taxes?</h2>
          <p className="text-slate-400">Use our free 2026 calculator for precision state and federal estimates.</p>
        </div>
        <Link 
          href="/" 
          className="px-8 py-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold transition-all shadow-lg shadow-primary/20 whitespace-nowrap"
        >
          Open Calculator
        </Link>
      </div>
    </main>
  );
}

