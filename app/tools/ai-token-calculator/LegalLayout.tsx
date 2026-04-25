import Link from "next/link";
import { ArrowLeft, Cpu } from "lucide-react";

interface LegalLayoutProps {
  title: string;
  children: React.ReactNode;
}

export default function AILegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <div className="bg-slate-50 pb-12 font-sans text-left">
      <main className="container mx-auto max-w-4xl px-4 pt-12 md:pt-20">
        <Link href="/tools/ai-token-calculator" className="inline-flex items-center text-sm font-bold text-indigo-600 hover:underline mb-8 group uppercase tracking-widest">
          <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to Estimator
        </Link>
        <div className="rounded-[2.5rem] border-2 border-slate-100 bg-white p-10 shadow-2xl shadow-slate-200/50 md:p-16">
          <div className="flex items-center gap-4 mb-10">
             <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center">
                <Cpu className="w-6 h-6 text-indigo-600" />
             </div>
             <span className="text-xs uppercase tracking-[0.3em] font-bold text-slate-400">Technical Documentation</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-12 border-l-8 border-indigo-500 pl-8 leading-tight">
            {title}
          </h1>
          <div className="mt-8 prose prose-indigo prose-lg max-w-none text-slate-600 
            prose-headings:text-slate-900 prose-headings:font-bold 
            prose-a:text-indigo-600 prose-a:font-bold prose-a:no-underline hover:prose-a:underline
            prose-strong:text-slate-900 prose-strong:font-bold">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
