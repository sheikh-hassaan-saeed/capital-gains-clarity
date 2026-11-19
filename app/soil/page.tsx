import Link from "next/link";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Soil & Compost Calculators – Topsoil, Raised Beds & Dirt",
  description:
    "Free calculators for topsoil, garden bed soil, compost, and fill dirt. Estimate cubic yards, tons, and bags for any yard or lawn project.",
  path: "/soil",
});

export default function SoilHubPage() {
  const tools = [
    {
      title: "Topsoil Calculator",
      path: "/topsoil-calculator",
      desc: "Calculate cubic yards, tons, and 40 lb bags of screened topsoil for new lawns, garden beds, and yard grading.",
    },
    {
      title: "Mulch Calculator",
      path: "/mulch-calculator",
      desc: "Estimate cubic yards, bags, and bulk vs. bagged costs for shredded hardwood, bark, wood chips, and rubber mulch.",
    },
    {
      title: "Raised Bed Soil Planner",
      path: "/projects/raised-bed-calculator",
      desc: "Custom soil recipe planner calculating topsoil, compost, and vermiculite proportions for raised planter boxes.",
    },
    {
      title: "Cubic Yard Calculator",
      path: "/cubic-yard-calculator",
      desc: "Universal volume calculator converting square feet and depth into cubic yards for any soil or landscaping material.",
    },
    {
      title: "Yards to Tons Converter",
      path: "/yards-to-tons",
      desc: "Convert cubic yards to US tons and tons to yards for topsoil, compost, and organic yard amendments.",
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
            Soil, Mulch &amp; Compost <span className="text-emerald-700">Calculators</span>
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Free calculators to estimate volume in cubic yards, weight in tons, and retail bag counts for soil, loam, compost, and landscape mulch.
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
