import { constructMetadata } from "@/lib/seo";
import { MATERIALS } from "@/lib/calculators/yard-materials/materials";

export const metadata = constructMetadata({
  title: "YardMath Methodology – Formulas, Bulk Densities & Sources",
  description:
    "Our calculation formulas, material bulk densities, compaction allowances, and academic/government sources for landscaping and aggregate calculators.",
  path: "/methodology",
});

export default function MethodologyPage() {
  return (
    <main className="bg-[#f8fafc] min-h-screen py-12">
      <div className="container mx-auto max-w-4xl px-4 space-y-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            Trust &amp; Transparency
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-2">
            Calculation Methodology &amp; <span className="text-emerald-700">Material Densities</span>
          </h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            At YardMath, accuracy is our product. Every calculator is built on verified mathematical formulas, standard civil engineering conventions, and empirical material densities vetted by government agencies and university agricultural extensions.
          </p>
        </div>

        {/* 1. Mathematical Formulas */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Mathematical Volume Formulas
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            A cubic yard is a measure of three-dimensional volume equal to 27 cubic feet (3 ft × 3 ft × 3 ft). Because landscape areas are measured in square feet and depths in inches, we convert all dimensions to common units:
          </p>

          <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 font-mono text-xs text-slate-800 space-y-2">
            <div>
              <strong>Standard Cubic Yards Formula:</strong>
              <div className="text-emerald-800 font-bold mt-0.5">
                Cubic Yards = Length (ft) × Width (ft) × Depth (in) ÷ 12 ÷ 27
              </div>
            </div>
            <div className="pt-2 border-t border-slate-200">
              <strong>Simplified Factor (The 324 Constant):</strong>
              <div className="text-slate-700 mt-0.5">
                Since 12 × 27 = 324, the formula simplifies to: <span className="font-bold text-emerald-800">Area (sq ft) × Depth (in) ÷ 324</span>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-200">
              <strong>Bags to Cubic Yard:</strong>
              <div className="text-slate-700 mt-0.5">
                1 Cubic Yard = 27 Cubic Feet = 13.5 bags (2 cu ft each) = 9 bags (3 cu ft each).
              </div>
            </div>
          </div>
        </div>

        {/* 2. Sourced Densities Table */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
            2. Verified Material Bulk Densities
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Aggregates, soils, and mulches vary substantially in weight based on grain size, mineral composition, and moisture content. The table below lists the baseline densities and compaction factors utilized across our calculation suite:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-semibold">
                  <th className="py-2.5 px-3">Material Name</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Lbs / Cu Yd</th>
                  <th className="py-2.5 px-3 bg-emerald-50/70 text-emerald-900">Tons / Cu Yd</th>
                  <th className="py-2.5 px-3">Compaction / Settling</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {MATERIALS.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50/50">
                    <td className="py-2 px-3 font-medium text-slate-900">{m.name}</td>
                    <td className="py-2 px-3 capitalize">{m.category}</td>
                    <td className="py-2 px-3">{m.lbsPerCubicYard.toLocaleString()} lbs</td>
                    <td className="py-2 px-3 font-semibold text-emerald-800 bg-emerald-50/30">{m.tonsPerCubicYard} tons</td>
                    <td className="py-2 px-3">{m.compactionFactor ? `${((m.compactionFactor - 1) * 100).toFixed(0)}%` : "0%"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. Authoritative Sources */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
            3. Authoritative Reference Sources
          </h2>
          <ul className="text-xs text-slate-600 space-y-2 list-disc pl-5">
            <li>
              <strong>USDA Natural Resources Conservation Service (NRCS):</strong> Soil Survey Division Staff, <em>Soil Survey Manual</em> (Handbook No. 18), establishing bulk density norms for sandy loam, clay, and organic soils.
            </li>
            <li>
              <strong>National Stone, Sand &amp; Gravel Association (NSSGA):</strong> Aggregate Handbook and ASTM C33 standard specifications for crushed stone sizes (#57, #3, #4, #8, and Crusher Run).
            </li>
            <li>
              <strong>Interlocking Concrete Pavement Institute (ICPI):</strong> Technical Specifications 2 &amp; 9 for flexible pavement bases, 1-inch ASTM C33 bedding sand layers, and polymeric sand stabilization.
            </li>
            <li>
              <strong>Clemson University Cooperative Extension:</strong> Home &amp; Garden Information Center (HGIC 1604) on landscape mulch application depths and wood decomposition rates.
            </li>
            <li>
              <strong>National Concrete Masonry Association (NCMA):</strong> Design Manual for Segmental Retaining Walls, specifying minimum 1-foot vertical drainage gravel backfill and buried base course requirements.
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
