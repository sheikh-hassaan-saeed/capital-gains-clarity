import React from "react";
import { getCoverageTable } from "@/lib/calculators/yard-materials/math";

interface CoverageTableProps {
  materialName?: string;
}

export default function CoverageTable({ materialName = "Material" }: CoverageTableProps) {
  const rows = getCoverageTable();

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
      <div>
        <h3 className="text-base font-bold text-slate-900">
          {materialName} Coverage Table (Cubic Yards Needed)
        </h3>
        <p className="text-xs text-slate-500">
          Quick reference grid for common project areas and target depths. Formula: Area (sq ft) × Depth (in) ÷ 324.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-semibold">
              <th className="py-2.5 px-3">Area (sq ft)</th>
              <th className="py-2.5 px-3">1&quot; Deep</th>
              <th className="py-2.5 px-3">2&quot; Deep</th>
              <th className="py-2.5 px-3 bg-emerald-50/70 text-emerald-900">3&quot; Deep</th>
              <th className="py-2.5 px-3">4&quot; Deep</th>
              <th className="py-2.5 px-3">6&quot; Deep</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-600">
            {rows.map((row) => (
              <tr key={row.sqFt} className="hover:bg-slate-50/50">
                <td className="py-2 px-3 font-medium text-slate-900">{row.sqFt} sq ft</td>
                <td className="py-2 px-3">{row.depth1in} yds</td>
                <td className="py-2 px-3">{row.depth2in} yds</td>
                <td className="py-2 px-3 font-semibold text-emerald-800 bg-emerald-50/30">{row.depth3in} yds</td>
                <td className="py-2 px-3">{row.depth4in} yds</td>
                <td className="py-2 px-3">{row.depth6in} yds</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-[11px] text-slate-400 italic">
        Tip: To account for soil settling and uneven surface grading, add 10% to the cubic yards listed above.
      </p>
    </div>
  );
}
