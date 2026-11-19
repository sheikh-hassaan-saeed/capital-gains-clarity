"use client";

import React, { useState, useMemo } from "react";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { calculateNewLawnProject } from "@/lib/calculators/yard-materials/calculators";

export default function NewLawnProjectClient() {
  const [squareFeet, setSquareFeet] = useState<number>(2000);
  const [method, setMethod] = useState<"sod" | "seed">("sod");
  const [topsoilAmendDepthInches, setTopsoilAmendDepthInches] = useState<number>(2);
  const [seedType, setSeedType] = useState<"fescue" | "bluegrass" | "bermuda">("fescue");

  const result = useMemo(() => {
    return calculateNewLawnProject({
      squareFeet,
      method,
      topsoilAmendDepthInches,
      seedType,
    });
  }, [squareFeet, method, topsoilAmendDepthInches, seedType]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Project Overview:</strong>
        Prepping a {squareFeet.toLocaleString()} sq ft lawn with {topsoilAmendDepthInches}&quot; of fresh topsoil requires{" "}
        <strong className="font-bold underline decoration-emerald-500">{result.topsoil.cubicYards} cu yds</strong> ({result.topsoil.tons} tons) of loam, plus{" "}
        {method === "sod" ? (
          <>
            <strong>{result.sod?.wholePallets} pallets</strong> of sod ({result.sod?.rolls} rolls) and {result.fertilizerLbs} lbs of starter fertilizer.
          </>
        ) : (
          <>
            <strong>{result.seed?.lbsNeeded} lbs</strong> of {seedType} grass seed, {result.seed?.strawBales} straw mulch bales, and {result.fertilizerLbs} lbs of starter fertilizer.
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            Lawn Area & Installation Method
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Total Lawn Area (square feet)</label>
            <input
              type="number"
              min="100"
              step="50"
              value={squareFeet || ""}
              onChange={(e) => setSquareFeet(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              placeholder="e.g. 2000"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Turf Establishment Method</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMethod("sod")}
                className={`rounded-xl border p-3 text-left transition ${
                  method === "sod"
                    ? "border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <div className="text-xs font-bold text-slate-800">Fresh Sod Turf</div>
                <p className="text-[11px] text-slate-500 mt-0.5">Instant green lawn, walk on in 2 weeks</p>
              </button>

              <button
                type="button"
                onClick={() => setMethod("seed")}
                className={`rounded-xl border p-3 text-left transition ${
                  method === "seed"
                    ? "border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <div className="text-xs font-bold text-slate-800">Grass Seed & Straw</div>
                <p className="text-[11px] text-slate-500 mt-0.5">Budget friendly, 8-12 weeks to establish</p>
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Topsoil Amending Layer Depth</label>
              <select
                value={topsoilAmendDepthInches}
                onChange={(e) => setTopsoilAmendDepthInches(parseFloat(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              >
                <option value={1}>1&quot; (Light topsoil dressing)</option>
                <option value={2}>2&quot; (Recommended prep for good soil)</option>
                <option value={4}>4&quot; (Full root zone for poor/clay soil)</option>
              </select>
            </div>

            {method === "seed" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Grass Seed Species</label>
                <select
                  value={seedType}
                  onChange={(e) => setSeedType(e.target.value as any)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                >
                  <option value="fescue">Tall Fescue / Turf-Type Fescue (8–10 lbs / 1,000 sq ft)</option>
                  <option value="bluegrass">Kentucky Bluegrass (2–3 lbs / 1,000 sq ft)</option>
                  <option value="bermuda">Bermudagrass (Warm Season, 2–3 lbs / 1,000 sq ft)</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Master Shopping List */}
        <div className="lg:col-span-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            New Lawn Master Shopping List
          </h2>

          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600 font-medium">1. Screened Topsoil Amending Layer:</span>
              <strong className="text-emerald-700 font-bold">{result.topsoil.cubicYards} cu yd ({result.topsoil.tons} tons)</strong>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600 font-medium">2. Starter Lawn Fertilizer:</span>
              <strong className="text-slate-900">{result.fertilizerLbs} lbs (High phosphorus for roots)</strong>
            </div>

            {method === "sod" && (
              <>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">3. Fresh Sod Pallets (+10% cuts):</span>
                  <strong className="text-emerald-700 font-bold">{result.sod?.wholePallets} pallets ({result.sod?.grossSquareFeet} sq ft)</strong>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-600 font-medium">4. Standard Rolls:</span>
                  <strong className="text-slate-900">{result.sod?.rolls} rolls (2&apos; × 5&apos;)</strong>
                </div>
              </>
            )}

            {method === "seed" && (
              <>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">3. Grass Seed ({seedType}):</span>
                  <strong className="text-emerald-700 font-bold">{result.seed?.lbsNeeded} lbs of seed</strong>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-600 font-medium">4. Clean Straw Mulch Cover:</span>
                  <strong className="text-slate-900">{result.seed?.strawBales} bales (prevents seed wash-off)</strong>
                </div>
              </>
            )}
          </div>

          <div className="pt-2">
            <ShoppingListActions
              toolName="New Lawn Project Planner"
              items={[
                { label: "Topsoil Required", value: `${result.topsoil.cubicYards} cu yd (${result.topsoil.tons} tons)` },
                { label: "Starter Fertilizer", value: `${result.fertilizerLbs} lbs` },
                {
                  label: method === "sod" ? "Sod Pallets" : "Grass Seed",
                  value: method === "sod" ? `${result.sod?.wholePallets} pallets` : `${result.seed?.lbsNeeded} lbs`,
                },
              ]}
              shareParams={{ a: squareFeet, m: method, t: topsoilAmendDepthInches }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
