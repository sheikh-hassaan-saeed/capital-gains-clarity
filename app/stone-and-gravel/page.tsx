import Link from "next/link";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Stone & Gravel Calculators – Driveways, Paths & Aggregate",
  description:
    "Free calculators for crushed stone, gravel driveways, pea gravel, and sand. Calculate tons, cubic yards, and 50 lb bags with exact stone densities.",
  path: "/stone-and-gravel",
});

export default function StoneAndGravelHubPage() {
  const tools = [
    {
      title: "Gravel Calculator",
      path: "/gravel-calculator",
      desc: "Calculate gravel in tons and cubic yards for driveways, paths, and patio bases with aggregate density picker.",
    },
    {
      title: "Gravel Driveway Calculator",
      path: "/gravel-driveway-calculator",
      desc: "Plan all 3 layers of a gravel driveway: crusher run sub-base, #57 drainage middle course, and surface topping.",
    },
    {
      title: "Pea Gravel Calculator",
      path: "/pea-gravel-calculator",
      desc: "Find tons, yards, and 50 lb bags of smooth 3/8-inch pea gravel for garden paths, play areas, and fire pits.",
    },
    {
      title: "Sand Calculator",
      path: "/sand-calculator",
      desc: "Work out sand in tons and cubic yards for sandboxes, masonry, pool liner bases, and pipe bedding.",
    },
    {
      title: "Yards to Tons Converter",
      path: "/yards-to-tons",
      desc: "Convert cubic yards to tons and tons to yards across 20+ stone and aggregate varieties.",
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
            Stone &amp; Gravel <span className="text-emerald-700">Calculators</span>
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Estimate aggregate tonnage, cubic yards, and dump truck deliveries for crushed limestone, river gravel, pea gravel, and driveway stone.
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
