import Link from "next/link";
import { Calculator, Percent } from "lucide-react";
import { TOOLS } from "@/lib/config";

export default function ToolsGrid() {
  return (
    <section className="py-16 bg-slate-50 border-y border-slate-100">
      <div className="container mx-auto max-w-5xl px-4">
        <h2 className="text-2xl font-extrabold text-[#1a1a2e] mb-8 text-center sm:text-left">More Precise Calculators</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/" className="group flex items-center gap-6 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all hover:shadow-md hover:border-primary">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <Calculator size={24} />
            </div>
            <div>
              <h3 className="font-bold text-[#1a1a2e]">Capital Gains Tax 2026</h3>
              <p className="text-xs text-muted-foreground mt-1 text-left">Advanced tax estimation for stocks, crypto, and real estate.</p>
            </div>
          </Link>

          {TOOLS.map((tool) => (
            <Link key={tool.slug} href={tool.path} className="group flex items-center gap-6 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all hover:shadow-md hover:border-primary">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Percent size={24} />
              </div>
              <div>
                <h3 className="font-bold text-[#1a1a2e]">{tool.name}</h3>
                <p className="text-xs text-muted-foreground mt-1 text-left">{tool.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
