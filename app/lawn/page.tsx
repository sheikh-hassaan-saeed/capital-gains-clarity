import Link from "next/link";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Lawn & Turfgrass Calculators – Sod, Topsoil & Grass Seed",
  description:
    "Free calculators for sod pallets, grass seed, lawn topdressing, and turf establishment. Estimate rolls, pallets, and soil amendments.",
  path: "/lawn",
});

export default function LawnHubPage() {
  const tools = [
    {
      title: "Sod Calculator",
      path: "/sod-calculator",
      desc: "Calculate square footage, rolls, slabs, and pallets of sod for a new lawn with 10% cutting waste and pricing.",
    },
    {
      title: "New Lawn Project Planner",
      path: "/projects/new-lawn-calculator",
      desc: "Compare sod vs. seed, calculate topsoil amending layers, starter fertilizer, and straw mulch in one plan.",
    },
    {
      title: "Topsoil Calculator",
      path: "/topsoil-calculator",
      desc: "Calculate cubic yards and tons of screened topsoil for lawn grading, topdressing, and establishing deep root systems.",
    },
  ];

  return (
    <main className="bg-[#f8fafc] min-h-screen py-12">
      <div className="container mx-auto max-w-4xl px-4 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            Category Hub
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-2">
            Lawn &amp; Turfgrass <span className="text-emerald-700">Calculators</span>
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Everything you need to calculate materials for planting, sodding, topdressing, and renovating residential lawns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tools.map((t) => (
            <Link
              key={t.path}
              href={t.path}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-emerald-500 hover:shadow-md transition group"
            >
              <h2 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition">
                {t.title} →
              </h2>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {t.desc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
