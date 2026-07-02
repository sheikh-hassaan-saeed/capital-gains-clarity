import Link from "next/link";
import { 
  Calculator, 
  Percent, 
  Languages, 
  Calendar, 
  Stethoscope, 
  Quote, 
  ShoppingCart, 
  Cpu, 
  BarChart3,
  ChevronRight,
  Scale,
  ShoppingBag,
  DollarSign
} from "lucide-react";
import { TOOLS } from "@/lib/config";

const ICON_MAP: Record<string, any> = {
  "fraction-to-percentage-calculator": { icon: Percent, color: "text-blue-600", bg: "bg-blue-50" },
  "japanese-name-generator": { icon: Languages, color: "text-rose-600", bg: "bg-rose-50" },
  "chronological-age-calculator": { icon: Calendar, color: "text-emerald-600", bg: "bg-emerald-50" },
  "crcl-calculator": { icon: Stethoscope, color: "text-cyan-600", bg: "bg-cyan-50" },
  "ama-citation-generator": { icon: Quote, color: "text-indigo-600", bg: "bg-indigo-50" },
  "review-intelligence": { icon: ShoppingCart, color: "text-sky-600", bg: "bg-sky-50" },
  "ai-token-calculator": { icon: Cpu, color: "text-violet-600", bg: "bg-violet-50" },
  "saas-calculator": { icon: BarChart3, color: "text-slate-900", bg: "bg-slate-100" },
  "s-corp-tax-calculator": { icon: Scale, color: "text-emerald-600", bg: "bg-emerald-50" },
  "weighted-overtime-calculator": { icon: Percent, color: "text-blue-600", bg: "bg-blue-50" },
  "france-vat-refund-calculator": { icon: ShoppingBag, color: "text-rose-600", bg: "bg-rose-50" },
  "vat-calculator-ireland": { icon: Calculator, color: "text-teal-600", bg: "bg-teal-50" },
  "bonus-tax-calculator": { icon: DollarSign, color: "text-amber-600", bg: "bg-amber-50" },
};

export default function ToolsGrid() {
  return (
    <section className="py-24 bg-white border-y border-slate-100">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 text-center md:text-left">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Professional <span className="text-primary">Utilities</span></h2>
            <p className="text-slate-500 mt-2 font-medium">High-precision tools for professionals and researchers.</p>
          </div>
          <div className="hidden md:block">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
              Updated for 2026
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/" className="group relative overflow-hidden flex flex-col p-8 rounded-3xl bg-slate-900 text-white shadow-2xl transition-all hover:-translate-y-1 hover:shadow-primary/20">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary mb-6 group-hover:scale-110 transition-transform">
              <Calculator size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Capital Gains Tax 2026</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-8">Advanced tax estimation for stocks, crypto, and real estate with 2026 state-specific logic.</p>
            <div className="mt-auto flex items-center text-primary text-xs font-bold uppercase tracking-widest">
              Launch Tool <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="absolute top-0 right-0 p-4">
              <span className="text-[10px] font-black bg-white/10 px-2 py-1 rounded-md uppercase">Featured</span>
            </div>
          </Link>

          {TOOLS.map((tool) => {
            const config = ICON_MAP[tool.slug] || { icon: Calculator, color: "text-slate-600", bg: "bg-slate-50" };
            const Icon = config.icon;
            
            return (
              <Link 
                key={tool.slug} 
                href={tool.path} 
                className="group flex flex-col p-8 rounded-3xl bg-white border border-slate-100 shadow-sm transition-all hover:shadow-xl hover:border-primary/20 hover:-translate-y-1"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${config.bg} ${config.color} mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{tool.name}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{tool.description}</p>
                <div className="mt-8 pt-6 border-t border-slate-50 flex items-center text-slate-400 group-hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest">
                  Try Now <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-24 pt-16 border-t border-slate-100">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-slate-100" />
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">State Specific Calculators</h2>
            <div className="h-px flex-1 bg-slate-100" />
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { name: "New Jersey", path: "/tax/new-jersey" },
              { name: "New York", path: "/tax/new-york" },
              { name: "Pennsylvania", path: "/tax/pennsylvania" },
              { name: "Virginia", path: "/tax/virginia" },
              { name: "Minnesota", path: "/tax/minnesota" },
              { name: "Texas", path: "/tax/texas" },
            ].map((state) => (
              <Link 
                key={state.path} 
                href={state.path}
                className="px-8 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-sm font-bold text-slate-600 hover:bg-white hover:border-primary hover:text-primary transition-all shadow-sm hover:shadow-md"
              >
                {state.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
