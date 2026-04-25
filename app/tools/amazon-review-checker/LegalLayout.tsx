import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

interface LegalLayoutProps {
  title: string;
  children: React.ReactNode;
}

export default function AmazonLegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <div className="bg-slate-100/50 pb-12 font-sans text-left">
      <main className="container mx-auto max-w-4xl px-4 pt-12 md:pt-20">
        <Link href="/tools/amazon-review-checker" className="inline-flex items-center text-sm font-medium text-sky-600 hover:underline mb-8 group uppercase tracking-widest">
          <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to Analyzer
        </Link>
        <div className="rounded-[2.5rem] border-2 border-white bg-white p-10 shadow-2xl shadow-slate-200/50 md:p-16">
          <div className="flex items-center gap-2 mb-8">
             <div className="w-10 h-10 rounded-2xl bg-sky-50 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-sky-600" />
             </div>
             <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-slate-400">Security Documentation</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-slate-900 mb-12 border-l-8 border-sky-500 pl-8 leading-tight">
            {title}
          </h1>
          <div className="mt-8 prose prose-slate prose-lg max-w-none text-slate-600 
            prose-headings:text-slate-900 prose-headings:font-medium 
            prose-a:text-sky-600 prose-a:font-medium prose-a:no-underline hover:prose-a:underline
            prose-strong:text-slate-900 prose-strong:font-medium">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
