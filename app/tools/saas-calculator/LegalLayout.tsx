import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

interface LegalLayoutProps {
  title: string;
  children: React.ReactNode;
}

export default function LegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <Link 
            href="/tools/saas-calculator" 
            className="inline-flex items-center gap-2 text-emerald-600 font-bold hover:text-emerald-700 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight m-0">{title}</h1>
          </div>
          <p className="text-slate-500 font-medium">SaaS Unit Economics Lab & Compliance</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm p-12 prose prose-slate max-w-none prose-headings:text-slate-900 prose-headings:font-bold prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600">
          {children}
        </div>
      </main>

      <footer className="bg-slate-900 text-white py-12 px-6 mt-16">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-slate-400 text-sm">© 2026 UtilityMania SaaS Lab. All financial models are for estimative purposes.</p>
        </div>
      </footer>
    </div>
  );
}
