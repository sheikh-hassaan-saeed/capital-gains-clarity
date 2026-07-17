import Link from "next/link";
import { GLOSSARY_ENTRIES } from "@/lib/content/glossary";
import { constructMetadata } from "@/lib/seo";
import { getCategory } from "@/lib/content/categories";

export const metadata = constructMetadata({
  title: "Glossary",
  description: "Definitions for the AI, finance, and math terms used across Utilitymania's calculators.",
  path: "/glossary",
});

export default function GlossaryIndexPage() {
  const sorted = [...GLOSSARY_ENTRIES].sort((a, b) => a.term.localeCompare(b.term));

  return (
    <main className="bg-[#f8fafc] min-h-screen">
      <div className="container mx-auto max-w-3xl px-4 pt-12 pb-2 text-center space-y-4">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900">Glossary</h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          Plain-language definitions for the terms used across Utilitymania&apos;s calculators.
        </p>
      </div>

      <div className="container mx-auto max-w-3xl px-4 pt-8 pb-20">
        <div className="grid sm:grid-cols-2 gap-4">
          {sorted.map((entry) => (
            <Link
              key={entry.slug}
              href={entry.path}
              className="bg-white border border-slate-100 hover:border-slate-300 rounded-2xl p-5 transition-colors group"
            >
              <p className="font-semibold text-slate-800 group-hover:text-slate-950 text-sm mb-1">{entry.term}</p>
              <p className="text-slate-400 text-xs uppercase tracking-widest">{getCategory(entry.category).title}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
