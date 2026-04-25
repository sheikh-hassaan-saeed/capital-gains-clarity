import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

interface LegalLayoutProps {
  title: string;
  children: React.ReactNode;
}

export default function LegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-slate-50 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <Link 
            href="/tools/fraction-to-percentage-calculator" 
            className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:gap-3 transition-all mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Calculator
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
              <BookOpen className="w-6 h-6" />
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight m-0">{title}</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose prose-slate prose-lg max-w-none prose-headings:text-slate-900 prose-headings:font-black prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600">
          {children}
        </div>
      </main>

      <footer className="bg-slate-50 border-t border-slate-100 py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-slate-400 text-sm font-medium">© 2026 UtilityMania Math Lab. Educational excellence through precision.</p>
        </div>
      </footer>
    </div>
  );
}
