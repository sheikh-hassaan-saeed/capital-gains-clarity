"use client";

import React, { useState, useMemo } from "react";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { convertYardsAndTons } from "@/lib/calculators/yard-materials/calculators";
import { MATERIALS } from "@/lib/calculators/yard-materials/materials";

export default function YardsToTonsClient() {
  const [direction, setDirection] = useState<"yards-to-tons" | "tons-to-yards">("yards-to-tons");
  const [value, setValue] = useState<number>(10);
  const [materialId, setMaterialId] = useState<string>("crushed-stone-57");

  const result = useMemo(() => {
    return convertYardsAndTons({
      value,
      direction,
      materialId,
    });
  }, [value, direction, materialId]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Quick Answer:</strong>
        {direction === "yards-to-tons" ? (
          <>
            <strong>{value} cubic yards</strong> of {result.material.name} equals{" "}
            <strong className="font-bold underline decoration-emerald-500">{result.tons} US tons</strong>{" "}
            ({result.lbs.toLocaleString()} lbs or {result.cubicFeet} cubic feet).
          </>
        ) : (
          <>
            <strong>{value} tons</strong> of {result.material.name} equals{" "}
            <strong className="font-bold underline decoration-emerald-500">{result.cubicYards} cubic yards</strong>{" "}
            ({result.cubicFeet} cubic feet or {result.cubicMeters} m³).
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Conversion Direction
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setDirection("yards-to-tons")}
              className={`rounded-xl border p-3 text-left transition ${
                direction === "yards-to-tons"
                  ? "border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <div className="text-xs font-bold text-slate-800">Cubic Yards → Tons</div>
              <p className="text-[11px] text-slate-500 mt-0.5">You know volume, need quarry weight</p>
            </button>

            <button
              type="button"
              onClick={() => setDirection("tons-to-yards")}
              className={`rounded-xl border p-3 text-left transition ${
                direction === "tons-to-yards"
                  ? "border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <div className="text-xs font-bold text-slate-800">Tons → Cubic Yards</div>
              <p className="text-[11px] text-slate-500 mt-0.5">You know weight, need coverage volume</p>
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              2. Quantity & Material
            </h2>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {direction === "yards-to-tons" ? "Cubic Yards" : "Weight in Tons"}
              </label>
              <input
                type="number"
                inputMode="decimal"
                min="0.1"
                step="any"
                value={value || ""}
                onChange={(e) => setValue(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                placeholder={direction === "yards-to-tons" ? "e.g. 10 yards" : "e.g. 13.5 tons"}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Select Material (20+ Sourced Densities)
              </label>
              <select
                value={materialId}
                onChange={(e) => setMaterialId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              >
                {MATERIALS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.tonsPerCubicYard} tons/yd | {m.lbsPerCubicYard} lbs/yd)
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1">{result.material.description}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white p-6 shadow-md relative overflow-hidden">
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
              Converted Result
            </div>

            {direction === "yards-to-tons" ? (
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-white tracking-tight">
                    {result.tons}
                  </span>
                  <span className="text-xl text-emerald-200 font-semibold">Tons</span>
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  Equals <strong>{result.lbs.toLocaleString()} lbs</strong> ({result.cubicYards} cu yds)
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-white tracking-tight">
                    {result.cubicYards}
                  </span>
                  <span className="text-xl text-emerald-200 font-semibold">Cubic Yards</span>
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  Equals <strong>{result.cubicFeet} cu ft</strong> ({result.cubicMeters} m³)
                </p>
              </div>
            )}

            <div className="mt-4 space-y-2 border-t border-emerald-800/80 pt-4 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-white/10">
                <span className="text-slate-300">Material Density:</span>
                <strong className="text-white font-bold">{result.material.tonsPerCubicYard} tons / cu yd</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-white/10">
                <span className="text-slate-300">Pounds per Yard:</span>
                <strong className="text-white font-bold">{result.material.lbsPerCubicYard.toLocaleString()} lbs / cu yd</strong>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-300">Metric Equivalent:</span>
                <strong className="text-white font-bold">{result.material.kgPerCubicMeter} kg / m³</strong>
              </div>
            </div>

            <div className="mt-4">
              <ShoppingListActions
                toolName="Yards to Tons Converter"
                items={[
                  { label: "Cubic Yards", value: `${result.cubicYards} cu yd` },
                  { label: "Weight in Tons", value: `${result.tons} tons` },
                  { label: "Total Pounds", value: `${result.lbs.toLocaleString()} lbs` },
                  { label: "Material", value: result.material.name },
                ]}
                shareParams={{ v: value, d: direction, m: materialId }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Complete Material Density Reference Table */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
        <h3 className="text-base font-bold text-slate-900">
          Landscaping Materials Density & Weight Reference Table
        </h3>
        <p className="text-xs text-slate-500">
          Benchmark densities per cubic yard sourced from USDA NRCS, NSSGA, and university cooperative extensions.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-semibold">
                <th className="py-2.5 px-3">Material Name</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Lbs / Cu Yd</th>
                <th className="py-2.5 px-3 bg-emerald-50/70 text-emerald-900">Tons / Cu Yd</th>
                <th className="py-2.5 px-3">Typical Compaction</th>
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
    </div>
  );
}
