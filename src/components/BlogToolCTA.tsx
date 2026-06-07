import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";

interface BlogToolCTAProps {
  toolName: string;
  toolPath: string;
  blurb: string;
}

export default function BlogToolCTA({ toolName, toolPath, blurb }: BlogToolCTAProps) {
  return (
    <Link
      href={toolPath}
      className="not-prose group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-6 rounded-3xl border-2 border-indigo-100 bg-indigo-50/50 hover:bg-indigo-50 hover:border-indigo-200 transition-all duration-200 my-10 no-underline"
    >
      <div className="w-11 h-11 rounded-2xl bg-indigo-100 flex items-center justify-center shrink-0">
        <Calculator className="w-5 h-5 text-indigo-600" />
      </div>
      <div className="flex-1">
        <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-500 mb-1">Try it yourself</p>
        <p className="text-base font-bold text-slate-900 m-0">{toolName}</p>
        <p className="text-sm text-slate-500 leading-relaxed m-0 mt-1">{blurb}</p>
      </div>
      <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-indigo-600 shrink-0">
        Open tool <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
