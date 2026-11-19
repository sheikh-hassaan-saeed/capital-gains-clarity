import Link from "next/link";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Hardscape & Paver Calculators – Patios, Walls & Sand",
  description:
    "Free calculators for concrete pavers, retaining walls, bedding sand, and polymeric joint sand. Estimate pavers, blocks, base gravel, and bags.",
  path: "/hardscape",
});

export default function HardscapeHubPage() {
  const tools = [
    {
      title: "Paver Calculator",
      path: "/paver-calculator",
      desc: "Calculate concrete pavers with 10% cut waste, plus gravel sub-base, bedding sand, and polymeric sand in one result.",
    },
    {
      title: "Paver Sand Calculator",
      path: "/paver-sand-calculator",
      desc: "Estimate 1-inch coarse bedding screed sand in tons and cubic yards, plus 50 lb bags of joint sand for patios and paths.",
    },
    {
      title: "Polymeric Sand Calculator",
      path: "/polymeric-sand-calculator",
      desc: "Work out exact 50 lb bags of polymeric sand required from your paver dimensions and joint gap width.",
    },
    {
      title: "Retaining Wall Calculator",
      path: "/retaining-wall-calculator",
      desc: "Calculate retaining wall blocks (with buried base row), capstones, and clean gravel drainage backfill.",
    },
    {
      title: "Patio Project Planner",
      path: "/projects/patio-calculator",
      desc: "Complete end-to-end patio project planner covering excavation, fabric, gravel, sand, pavers, and edge restraints.",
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
            Hardscape &amp; Paving <span className="text-emerald-700">Calculators</span>
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Design and build durable outdoor living spaces with precise calculators for interlocking pavers, retaining walls, screed sand, and base gravel.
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
