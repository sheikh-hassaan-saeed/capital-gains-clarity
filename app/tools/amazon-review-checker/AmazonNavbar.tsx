import Link from "next/link";
import { ExternalLink, Home, Calculator, BookOpen } from "lucide-react";

export default function AmazonNavbar() {
  return (
    <nav className="bg-slate-900 text-slate-400 py-2 border-b border-slate-800">
      <div className="container mx-auto max-w-5xl px-6 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-[10px] uppercase tracking-widest font-medium hover:text-white transition-colors flex items-center gap-2">
            <Home className="w-3 h-3" />
            UtilityMania Home
          </Link>
          <Link href="/blog" className="text-[10px] uppercase tracking-widest font-medium hover:text-white transition-colors flex items-center gap-2">
            <BookOpen className="w-3 h-3" />
            Tax Guides
          </Link>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="group relative">
            <button className="text-[10px] uppercase tracking-widest font-medium hover:text-white transition-colors flex items-center gap-2">
              <Calculator className="w-3 h-3" />
              More Tools
            </button>
            <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[100] p-2">
              <Link href="/tools/fraction-to-percentage-calculator" className="block px-4 py-2 text-[10px] uppercase tracking-wider text-slate-600 hover:bg-slate-50 hover:text-sky-600 rounded-lg">Fraction Calculator</Link>
              <Link href="/tools/japanese-name-generator" className="block px-4 py-2 text-[10px] uppercase tracking-wider text-slate-600 hover:bg-slate-50 hover:text-sky-600 rounded-lg">Japanese Names</Link>
              <Link href="/tools/chronological-age-calculator" className="block px-4 py-2 text-[10px] uppercase tracking-wider text-slate-600 hover:bg-slate-50 hover:text-sky-600 rounded-lg">Age Calculator</Link>
              <Link href="/tools/crcl-calculator" className="block px-4 py-2 text-[10px] uppercase tracking-wider text-slate-600 hover:bg-slate-50 hover:text-sky-600 rounded-lg">CrCl Calculator</Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
