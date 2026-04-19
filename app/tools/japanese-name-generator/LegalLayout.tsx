import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface LegalLayoutProps {
  title: string;
  children: React.ReactNode;
}

export default function JapaneseLegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-zen pb-20 pt-16 font-sans text-left">
      <main className="container mx-auto max-w-4xl px-4 pt-12 md:pt-20">
        <Link href="/tools/japanese-name-generator" className="inline-flex items-center text-sm font-bold text-primary hover:underline mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Generator
        </Link>
        <div className="rounded-[2.5rem] border border-slate-100 bg-white p-10 shadow-soft md:p-16">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[#1a1a2e] mb-12 italic border-l-8 border-primary pl-8 leading-[1.1]">
            {title}
          </h1>
          <div className="mt-8 prose prose-slate prose-lg max-w-none text-slate-600 leading-[1.8] space-y-8
            prose-headings:text-[#1a1a2e] prose-headings:font-bold prose-headings:italic
            prose-a:text-primary prose-a:font-bold prose-a:no-underline hover:prose-a:underline">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
